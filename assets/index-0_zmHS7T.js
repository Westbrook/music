(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e=>e,n=e.trustedTypes,r=n?n.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,i=`$lit$`,a=`lit$${Math.random().toFixed(9).slice(2)}$`,o=`?`+a,s=`<${o}>`,c=document,l=()=>c.createComment(``),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=`[ 	
\f\r]`,m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=/-->/g,te=/>/g,h=RegExp(`>|${p}(?:([^\\s"'>=/]+)(${p}*=${p}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ne=/'/g,re=/"/g,ie=/^(?:script|style|textarea|title)$/i,ae=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),g=ae(1),_=ae(2),v=Symbol.for(`lit-noChange`),y=Symbol.for(`lit-nothing`),oe=new WeakMap,b=c.createTreeWalker(c,129);function se(e,t){if(!d(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return r===void 0?t:r.createHTML(t)}var ce=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:t===3?`<math>`:``,l=m;for(let t=0;t<n;t++){let n=e[t],u,d,f=-1,p=0;for(;p<n.length&&(l.lastIndex=p,d=l.exec(n),d!==null);)p=l.lastIndex,l===m?d[1]===`!--`?l=ee:d[1]===void 0?d[2]===void 0?d[3]!==void 0&&(l=h):(ie.test(d[2])&&(o=RegExp(`</`+d[2],`g`)),l=h):l=te:l===h?d[0]===`>`?(l=o??m,f=-1):d[1]===void 0?f=-2:(f=l.lastIndex-d[2].length,u=d[1],l=d[3]===void 0?h:d[3]===`"`?re:ne):l===re||l===ne?l=h:l===ee||l===te?l=m:(l=h,o=void 0);let ae=l===h&&e[t+1].startsWith(`/>`)?` `:``;c+=l===m?n+s:f>=0?(r.push(u),n.slice(0,f)+i+n.slice(f)+a+ae):n+a+(f===-2?t:ae)}return[se(e,c+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},le=class e{constructor({strings:t,_$litType$:r},s){let c;this.parts=[];let u=0,d=0,f=t.length-1,p=this.parts,[m,ee]=ce(t,r);if(this.el=e.createElement(m,s),b.currentNode=this.el.content,r===2||r===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(c=b.nextNode())!==null&&p.length<f;){if(c.nodeType===1){if(c.hasAttributes())for(let e of c.getAttributeNames())if(e.endsWith(i)){let t=ee[d++],n=c.getAttribute(e).split(a),r=/([.?@])?(.*)/.exec(t);p.push({type:1,index:u,name:r[2],strings:n,ctor:r[1]===`.`?pe:r[1]===`?`?me:r[1]===`@`?he:fe}),c.removeAttribute(e)}else e.startsWith(a)&&(p.push({type:6,index:u}),c.removeAttribute(e));if(ie.test(c.tagName)){let e=c.textContent.split(a),t=e.length-1;if(t>0){c.textContent=n?n.emptyScript:``;for(let n=0;n<t;n++)c.append(e[n],l()),b.nextNode(),p.push({type:2,index:++u});c.append(e[t],l())}}}else if(c.nodeType===8){if(c.data===o)p.push({type:2,index:u});else{let e=-1;for(;(e=c.data.indexOf(a,e+1))!==-1;)p.push({type:7,index:u}),e+=a.length-1}}u++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function x(e,t,n=e,r){if(t===v)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=u(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=x(e,i._$AS(e,t.values),i,r)),t}var ue=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??c).importNode(t,!0);b.currentNode=r;let i=b.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new de(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ge(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=b.nextNode(),a++)}return b.currentNode=c,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},de=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=x(this,e,t),u(e)?e===y||e==null||e===``?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==v&&this._(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&u(this._$AH)?this._$AA.nextSibling.data=e:this.T(c.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=le.createElement(se(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ue(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=oe.get(e.strings);return t===void 0&&oe.set(e.strings,t=new le(e)),t}k(t){d(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(l()),this.O(l()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let n=t(e).nextSibling;t(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},fe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=y}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=x(this,e,t,0),a=!u(e)||e!==this._$AH&&e!==v,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=x(this,r[n+o],t,o),s===v&&(s=this._$AH[o]),a||=!u(s)||s!==this._$AH[o],s===y?e=y:e!==y&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},pe=class extends fe{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},me=class extends fe{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},he=class extends fe{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=x(this,e,t,0)??y)===v)return;let n=this._$AH,r=e===y&&n!==y||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==y&&(n===y||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ge=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){x(this,e)}},S={M:i,P:a,A:o,C:1,L:ce,R:ue,D:f,V:x,I:de,H:fe,N:me,U:he,B:pe,F:ge};(0,e.litHtmlPolyfillSupport)?.(le,de),(e.litHtmlVersions??=[]).push(`3.3.3`);var _e=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new de(t.insertBefore(l(),e),e,void 0,n??{})}return i._$AI(e),i},ve=null,ye={boundAttributeSuffix:S.M,marker:S.P,markerMatch:S.A,HTML_RESULT:S.C,getTemplateHtml:S.L,overrideDirectiveResolve:(e,t)=>class extends e{_$AS(e,n){return t(this,n)}},patchDirectiveResolve:(e,t)=>{if(e.prototype._$AS.name!==t.name){ve??=e.prototype._$AS.name;for(let n=e.prototype;n!==Object.prototype;n=Object.getPrototypeOf(n))if(n.hasOwnProperty(ve))return void(n[ve]=t);throw Error(`Internal error: It is possible that both dev mode and production mode Lit was mixed together during SSR. Please comment on the issue: https://github.com/lit/lit/issues/4527`)}},setDirectiveClass(e,t){e._$litDirective$=t},getAttributePartCommittedValue:(e,t,n)=>{let r=v;return e.j=e=>r=e,e._$AI(t,e,n),r},connectedDisconnectable:e=>({...e,_$AU:!0}),resolveDirective:S.V,AttributePart:S.H,PropertyPart:S.B,BooleanAttributePart:S.N,EventPart:S.U,ElementPart:S.F,TemplateInstance:S.R,isIterable:S.D,ChildPart:S.I},C={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},be=e=>(...t)=>({_$litDirective$:e,values:t}),xe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Se}=S,Ce=e=>e,we=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Te=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Ee=e=>e?._$litType$?.h!=null,De=e=>e.strings===void 0,Oe=()=>document.createComment(``),ke=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Se(r.insertBefore(Oe(),i),r.insertBefore(Oe(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Ce(e).nextSibling;Ce(r).insertBefore(e,i),e=t}}}return n},w=(e,t,n=e)=>(e._$AI(t,n),e),Ae={},je=(e,t=Ae)=>e._$AH=t,Me=e=>e._$AH,Ne=e=>{e._$AR(),e._$AA.remove()},{TemplateInstance:Pe,isIterable:Fe,resolveDirective:Ie,ChildPart:Le,ElementPart:Re}=ye,ze=(e,t,n={})=>{if(t._$litPart$!==void 0)throw Error(`container already contains a live render`);let r,i,a,o=[],s=document.createTreeWalker(t,NodeFilter.SHOW_COMMENT),c;for(;(c=s.nextNode())!==null;){let t=c.data;if(t.startsWith(`lit-part`)){if(o.length===0&&r!==void 0)throw Error(`There must be only one root part per container. Found a part marker (${c}) when we already have a root part marker (${i})`);a=Be(e,c,o,n),r===void 0&&(r=a),i??=c}else if(t.startsWith(`lit-node`))He(c,o,n);else if(t.startsWith(`/lit-part`)){if(o.length===1&&a!==r)throw Error(`internal error`);a=Ve(c,a,o)}}if(r===void 0){let e=t instanceof ShadowRoot?`{container.host.localName}'s shadow root`:t instanceof DocumentFragment?`DocumentFragment`:t.localName;console.error(`There should be exactly one root part in a render container, but we didn't find any in ${e}.`)}t._$litPart$=r},Be=(e,t,n,r)=>{let i,a;if(n.length===0)a=new Le(t,null,void 0,r),i=e;else{let e=n[n.length-1];if(e.type===`template-instance`)a=new Le(t,null,e.instance,r),e.instance._$AV.push(a),i=e.result.values[e.instancePartIndex++],e.templatePartIndex++;else if(e.type===`iterable`){a=new Le(t,null,e.part,r);let n=e.iterator.next();if(n.done)throw i=void 0,e.done=!0,Error(`Unhandled shorter than expected iterable`);i=n.value,e.part._$AH.push(a)}else a=new Le(t,null,e.part,r)}if(i=Ie(a,i),i===v)n.push({part:a,type:`leaf`});else if(we(i))n.push({part:a,type:`leaf`}),a._$AH=i;else if(Te(i)){if(Ee(i))throw Error(`compiled templates are not supported`);let e=`lit-part `+We(i);if(t.data!==e)throw Error(`Hydration value mismatch: Unexpected TemplateResult rendered to part`);{let e=new Pe(Le.prototype._$AC(i),a);n.push({type:`template-instance`,instance:e,part:a,templatePartIndex:0,instancePartIndex:0,result:i}),a._$AH=e}}else Fe(i)?(n.push({part:a,type:`iterable`,value:i,iterator:i[Symbol.iterator](),done:!1}),a._$AH=[]):(n.push({part:a,type:`leaf`}),a._$AH=i??``);return a},Ve=(e,t,n)=>{if(t===void 0)throw Error(`unbalanced part marker`);t._$AB=e;let r=n.pop();if(r.type===`iterable`&&!r.iterator.next().done)throw Error(`unexpected longer than expected iterable`);if(n.length>0)return n[n.length-1].part},He=(e,t,n)=>{let r=/lit-node (\d+)/.exec(e.data),i=parseInt(r[1]),a=e.nextElementSibling;if(a===null)throw Error(`could not find node for attribute parts`);a.removeAttribute(`defer-hydration`);let o=t[t.length-1];if(o.type!==`template-instance`)throw Error(`Hydration value mismatch: Primitive found where TemplateResult expected. This usually occurs due to conditional rendering that resulted in a different value or template being rendered between the server and client.`);{let e=o.instance;for(;;){let t=e._$AD.parts[o.templatePartIndex];if(t===void 0||t.type!==C.ATTRIBUTE&&t.type!==C.ELEMENT||t.index!==i)break;if(t.type===C.ATTRIBUTE){let r=new t.ctor(a,t.name,t.strings,o.instance,n),i=De(r)?o.result.values[o.instancePartIndex]:o.result.values,s=r.type!==C.EVENT&&r.type!==C.PROPERTY;r._$AI(i,r,o.instancePartIndex,s),o.instancePartIndex+=t.strings.length-1,e._$AV.push(r)}else{let t=new Re(a,o.instance,n);Ie(t,o.result.values[o.instancePartIndex++]),e._$AV.push(t)}o.templatePartIndex++}}},Ue=new WeakMap,We=e=>{let t=Ue.get(e.strings);if(t!==void 0)return t;let n=new Uint32Array(2).fill(5381);for(let t of e.strings)for(let e=0;e<t.length;e++)n[e%2]=33*n[e%2]^t.charCodeAt(e);let r=String.fromCharCode(...new Uint8Array(n.buffer));return t=btoa(r),Ue.set(e.strings,t),t};globalThis.litElementHydrateSupport=({LitElement:e})=>{let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),`observedAttributes`).get;Object.defineProperty(e,"observedAttributes",{get(){return[...t.call(this),`defer-hydration`]}});let n=e.prototype.attributeChangedCallback;e.prototype.attributeChangedCallback=function(e,t,i){e===`defer-hydration`&&i===null&&r.call(this),n.call(this,e,t,i)};let r=e.prototype.connectedCallback;e.prototype.connectedCallback=function(){this.hasAttribute(`defer-hydration`)||r.call(this)};let i=e.prototype.createRenderRoot;e.prototype.createRenderRoot=function(){return this.shadowRoot?(this._$AG=!0,this.shadowRoot):i.call(this)};let a=Object.getPrototypeOf(e.prototype).update;e.prototype.update=function(e){let t=this.render();if(a.call(this,e),this._$AG){this._$AG=!1;for(let e of this.getAttributeNames())if(e.startsWith(`hydrate-internals-`)){let t=e.slice(18);this.removeAttribute(t),this.removeAttribute(e)}ze(t,this.renderRoot,this.renderOptions)}else _e(t,this.renderRoot,this.renderOptions)}};function Ge(e){let t=new Map,n=new Map,r=[],i=new Set,a=e=>{let r=t.get(e.tagName);if(r&&r.elementClass!==e.elementClass)throw Error(`Conflicting constructors for ${e.tagName}.`);if(t.set(e.tagName,e),i.has(e))return;i.add(e);let o=n.get(e.tagName)??new Set;n.set(e.tagName,o);for(let t of e.dependencies??[])o.add(t.tagName),a(t)};for(let t of e)a(t);let o=new Set,s=new Set,c=e=>{if(!(o.has(e)||s.has(e))){s.add(e);for(let t of n.get(e)??[])c(t);s.delete(e),o.add(e),r.push(t.get(e))}};for(let e of t.keys())c(e);return Object.freeze(r)}function Ke(e,t){let n=Ge(t),r=new Map;for(let t of n){let n=r.get(t.elementClass);if(n&&n!==t.tagName)throw Error(`One constructor cannot define both ${n} and ${t.tagName}.`);r.set(t.elementClass,t.tagName);let i=e.get(t.tagName);if(i&&i!==t.elementClass)throw Error(`A different version of ${t.tagName} is already registered.`)}for(let t of n)e.get(t.tagName)||e.define(t.tagName,t.elementClass)}function T(e,t){Ke(e,[t])}function qe(e){let t=e,n=e.getRootNode();return`customElementRegistry`in t?t.customElementRegistry:`customElementRegistry`in n?n.customElementRegistry:e.ownerDocument.defaultView?.customElements}var Je=new WeakMap,Ye=e=>{Je.set(e,e.ownerDocument)},Xe=e=>{Je.delete(e)},Ze=`en-internal-registry-initialized`,Qe=new WeakMap;function $e(e,t){let n=Qe.get(e);n||Qe.set(e,n=new Map);let r=n.get(t);return r||(r=new Set,n.set(t,r),et(e.whenDefined(t),n,t,r)),r}function et(e,t,n,r){e.then(()=>{t.delete(n);for(let e of r)e.target.deref()?.definitionReady(e.epoch);r.clear()})}var tt=class{host;changed;subscriptions=new Map;epoch=0;documents=new Set;queued=!1;attempted=new WeakSet;constructor(e,t){this.host=e,this.changed=t,e.addController(this)}watch(e){let t=new Set,n=new Set;for(let r of e){if(!r.localName.includes(`-`)||r.matches(`:defined`))continue;let e=qe(r);if(!e){e===null&&this.host.isConnected&&n.add(r.ownerDocument);continue}if(e.get(r.localName)){this.attempted.has(r)||(this.attempted.add(r),e.upgrade(r));continue}let i=$e(e,r.localName);if(t.add(i),!this.subscriptions.has(i)){let e={target:new WeakRef(this),epoch:this.epoch};i.add(e),this.subscriptions.set(i,e)}}for(let[e,n]of this.subscriptions)t.has(e)||(e.delete(n),this.subscriptions.delete(e));for(let e of this.documents)n.has(e)||e.removeEventListener(Ze,this.initialized,!0);for(let e of n)this.documents.has(e)||e.addEventListener(Ze,this.initialized,!0);this.documents=n}initialized=()=>{this.definitionReady(this.epoch)};definitionReady(e){e===this.epoch&&this.host.isConnected&&!this.queued&&(this.queued=!0,queueMicrotask(()=>{this.queued=!1,e===this.epoch&&this.host.isConnected&&this.changed()}))}hostConnected(){this.definitionReady(this.epoch)}hostDisconnected(){++this.epoch;for(let e of this.documents)e.removeEventListener(Ze,this.initialized,!0);this.documents.clear();for(let[e,t]of this.subscriptions)e.delete(t);this.subscriptions.clear(),this.queued=!1}},nt=globalThis,rt=nt.ShadowRoot&&(nt.ShadyCSS===void 0||nt.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,it=Symbol(),at=new WeakMap,ot=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==it)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(rt&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=at.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&at.set(t,e))}return e}toString(){return this.cssText}},E=e=>new ot(typeof e==`string`?e:e+``,void 0,it),D=(e,...t)=>new ot(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,it),st=(e,t)=>{if(rt)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=nt.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ct=rt?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return E(t)})(e):e,{is:lt,defineProperty:ut,getOwnPropertyDescriptor:dt,getOwnPropertyNames:ft,getOwnPropertySymbols:pt,getPrototypeOf:mt}=Object,ht=globalThis,gt=ht.trustedTypes,_t=gt?gt.emptyScript:``,vt=ht.reactiveElementPolyfillSupport,O=(e,t)=>e,yt={toAttribute(e,t){switch(t){case Boolean:e=e?_t:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},bt=(e,t)=>!lt(e,t),xt={attribute:!0,type:String,converter:yt,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??=Symbol(`metadata`),ht.litPropertyMetadata??=new WeakMap;var k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ut(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=dt(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xt}static _$Ei(){if(this.hasOwnProperty(O(`elementProperties`)))return;let e=mt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(O(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O(`properties`))){let e=this.properties,t=[...ft(e),...pt(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ct(e))}else e!==void 0&&t.push(ct(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return st(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?yt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?yt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??bt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:`open`},k[O(`elementProperties`)]=new Map,k[O(`finalized`)]=new Map,vt?.({ReactiveElement:k}),(ht.reactiveElementVersions??=[]).push(`2.1.2`);var St=globalThis,A=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=_e(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return v}};A._$litElement$=!0,A.finalized=!0,St.litElementHydrateSupport?.({LitElement:A}),(0,St.litElementPolyfillSupport)?.({LitElement:A}),(St.litElementVersions??=[]).push(`4.2.2`);function Ct(e){return g`<div class="en-accordion" part="base"><slot @slotchange=${e}></slot></div>`}var wt=new WeakMap,Tt=new WeakMap,Et=new WeakMap;function Dt(e){let t=e.defaultView;if(!t?.customElements)throw Error(`Element scopes require a document with a browser window. Supply the owning browser document explicitly.`);return t}function Ot(e,t){if(t.nodeType!==11)throw Error(`Dormant creation accepts only inert template fragments.`);let n=e.createElement(`template`);n.content.append(t.cloneNode(!0));let r=e.createElement(`div`,{customElementRegistry:null});r.innerHTML=n.innerHTML;let i=e.createDocumentFragment();return i.append(...r.childNodes),i}function kt(e){let t=Dt(e),n=wt.get(t);if(n)return n;let r={native:!1,importMode:`global`,dormant:!1};try{let n=new t.CustomElementRegistry,i=e.createElement(`div`,{customElementRegistry:n}),a=i.attachShadow({mode:`open`,customElementRegistry:n}),o=`en-registry-capability`,s=t.HTMLElement;class c extends s{}if(i.customElementRegistry!==n||a.customElementRegistry!==n)throw Error(`Registry association unavailable`);if(i.innerHTML=`<${o}></${o}>`,n.define(o,c),n.upgrade(i),!(i.firstElementChild instanceof c))throw Error(`Scoped upgrade unavailable`);let l=e.createElement(`template`);l.innerHTML=`<${o}></${o}>`;let u=`options`;try{let t=e.importNode(l.content,{customElementRegistry:n,selfOnly:!1}),r=e.importNode(l.content,{customElementRegistry:n,selfOnly:!0});if(!(t.firstElementChild instanceof c)||r.childNodes.length)throw Error(`Import options ignored`)}catch{let t=e.implementation.createHTMLDocument();if(n.initialize(t),!(t.importNode(l.content,!0).firstElementChild instanceof c))throw Error(`Scoped import unavailable`);u=`document`}let d=!1;try{let t=Ot(e,l.content),r=t.firstElementChild,i=e.createElement(`div`,{customElementRegistry:null});i.append(t),d=i.customElementRegistry===null&&r.customElementRegistry===null&&!(r instanceof c),n.initialize(i),n.upgrade(i),d&&=i.customElementRegistry===n&&r instanceof c}catch{}r={native:!0,importMode:u,dormant:d}}catch{}return r=Object.freeze(r),wt.set(t,r),r}function At(e,t){if(t===Dt(e).customElements)return e;let n=kt(e);if(!n.native)throw Error(`Scoped element construction is unavailable in this document.`);if(t===null){if(!n.dormant)throw Error(`Dormant template construction is unavailable; initialize the root before rendering.`);let t=Et.get(e);return t||(t=e.implementation.createHTMLDocument(),t.importNode=((t,n=!1)=>{if(!n)throw Error(`Dormant template imports must be deep.`);return Ot(e,t)}),Et.set(e,t)),t}let r=Tt.get(e);r||(r=new WeakMap,Tt.set(e,r));let i=r.get(t);return i||(i=e.implementation.createHTMLDocument(),n.importMode===`options`?i.importNode=((n,r=!1)=>e.importNode(n,{customElementRegistry:t,selfOnly:!r})):t.initialize(i),r.set(t,i)),i}var jt=`data-en-static-styles`,Mt=new WeakMap,Nt=new WeakMap;function Pt(e){let t=e.constructor;if(Mt.has(t))return Mt.get(t);let n=t.elementStyles,r=n.length>0&&n.every(e=>`cssText`in e&&typeof e.cssText==`string`&&!/@(?:import|namespace)\b/i.test(e.cssText))?n:null;return Mt.set(t,r),r}var Ft=class{#e;#t=!1;#n;#r;#i;#a;#o=[];#s=``;constructor(e){this.#e=e,e.addController(this)}hostConnected(){if(this.#i&&this.#i!==this.#e.ownerDocument){this.#l();return}if(this.#t)return;let e=this.#e.shadowRoot,t=e?.firstElementChild;e&&t?.localName===`style`&&t.getAttribute(`data-en-static-styles`)===`v1`&&(this.#r=e,this.#n=t)}hostUpdated(){if(this.#t)return;this.#t=!0;let e=this.#e.renderRoot;if(!this.#n&&e&&`adoptedStyleSheets`in e&&e.adoptedStyleSheets.length){let t=Pt(this.#e);t&&(this.#r=e,this.#i=this.#e.ownerDocument,this.#a=t,this.#o=t.map(e=>e.styleSheet).filter(e=>!!e))}this.#e.updateComplete.then(()=>this.#c(),()=>{this.#n=void 0})}#c(){let e=this.#r,t=this.#n;if(this.#n=void 0,!rt||!e||e!==this.#e.shadowRoot||!t||t.parentNode!==e||t.getAttribute(`data-en-static-styles`)!==`v1`||!(`adoptedStyleSheets`in e)||[...e.querySelectorAll(`style, link[rel~="stylesheet" i]`)].some(e=>e!==t)||t.getAttributeNames().some(e=>e!==`data-en-static-styles`&&e!==`nonce`)||!t.sheet||t.sheet.disabled)return;let n=Pt(this.#e);if(!n)return;let r=[...e.adoptedStyleSheets];try{let t=n.map(e=>e.styleSheet);if(t.some(e=>e===void 0))return;let i=t.filter(e=>!r.includes(e));e.adoptedStyleSheets=[...i,...r],this.#o=i}catch{try{e.adoptedStyleSheets=r}catch{}return}this.#i=this.#e.ownerDocument,this.#a=n,this.#s=t.nonce,t.remove()}#l(){let e=this.#r,t=this.#a;if(!e||e!==this.#e.renderRoot||!t)return;let n=Nt.get(t);n===void 0&&(n=t.map(e=>e.cssText).join(``),Nt.set(t,n));let r=this.#e.ownerDocument.createElement(`style`);r.setAttribute(jt,`v1`),this.#s&&(r.nonce=this.#s),r.textContent=n,e.insertBefore(r,e.firstChild);try{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(e=>!this.#o.includes(e))}catch{}this.#i=void 0,this.#a=void 0,this.#o=[]}},It=Symbol.for(`@en-reve/elements/render-creation-context/v1`);function Lt(e){return e===`inherit`||e===`small`||e===`large`?e:`medium`}var j=class extends A{#e;#t;#n;static{Object.defineProperty(this.prototype,It,{enumerable:!1,configurable:!1,writable:!1,value:function(e,t,n){if(!(#n in this))return;let r=this.#n;if(r&&r.root===e&&r.registry===n&&Object.getOwnPropertyDescriptor(this,`renderRoot`)?.value===e&&e.host===this&&this.ownerDocument===t&&e.ownerDocument===t&&e.customElementRegistry===n)return t.defaultView?.customElements}})}#r(){let e=this.ownerDocument,t=e?.defaultView?.customElements,n=this.customElementRegistry;if(!t||n==null||n===t)return;let r=this.getRootNode(),i=r.host;if(i&&r.ownerDocument===e&&i.ownerDocument===e&&r.customElementRegistry===n&&Object.getOwnPropertyDescriptor(i,`renderRoot`)?.value===r)for(let a=i;a;a=Object.getPrototypeOf(a)){let o=Object.getOwnPropertyDescriptor(a,It);if(!o)continue;if(!(`value`in o)||typeof o.value!=`function`)return;let s=Reflect.apply(o.value,i,[r,e,n]),c=this.getRenderRegistry(),l=e.defaultView?.customElements;if(c!==void 0||this.constructor.shadowRootOptions.customElementRegistry!==void 0||this.shadowRoot||this.#t||this.renderRoot||this.ownerDocument!==e||this.getRootNode()!==r||this.customElementRegistry!==n||r.host!==i||r.ownerDocument!==e||i.ownerDocument!==e||r.customElementRegistry!==n||Object.getOwnPropertyDescriptor(i,`renderRoot`)?.value!==r||l!==t)throw Error(`The render context changed while resolving its containing root registry.`);return s===l?l:void 0}}#i(e,t,n){let r=this.ownerDocument.defaultView?.customElements,i=this.#n;return t!==null&&(t===r||t===n?.defaultView?.customElements||i?.root===e&&i.registry===t)?(this.#n={root:e,registry:t},r??t):(this.#n=void 0,t)}getRenderCreationRegistry(){let e=this.renderRoot;if(!e)return;let t=`customElementRegistry`in e?e.customElementRegistry:qe(this);return t===void 0?void 0:this.#i(e,t)}getRenderRegistry(){return this.constructor.shadowRootOptions.customElementRegistry}attachShadow(e){if(this.#e!==void 0&&`customElementRegistry`in e&&e.customElementRegistry!==this.#e)throw Error(`Conflicting explicit shadow registry options.`);return this.#t=super.attachShadow(this.#e===void 0?e:{...e,customElementRegistry:this.#e})}createRenderRoot(){let e=this.getRenderRegistry(),t=this.shadowRoot,n=t&&`customElementRegistry`in t?t.customElementRegistry:void 0;if(t&&e!==void 0&&e!==(n===void 0?this.ownerDocument?.defaultView?.customElements:n))throw Error(`The explicitly requested render registry conflicts with the existing shadow root.`);let r=t&&n!==void 0?n:e===void 0?qe(this):e;e!==void 0||t||this.#t||this.renderRoot||this.constructor.shadowRootOptions.customElementRegistry!==void 0||(r=this.#r()??r),r!==void 0&&this.ownerDocument?.defaultView&&(this.renderOptions.creationScope=At(this.ownerDocument,t?this.#i(t,r):r),this.#e=r);try{return super.createRenderRoot()}catch(e){let t=this.shadowRoot??this.#t,n=this.ownerDocument.defaultView,r=this.constructor.elementStyles;if(e.name!==`NotAllowedError`||!t||!n||n.HTMLElement.prototype.isPrototypeOf(this)||!r.every(e=>`cssText`in e))throw e;let i=this.ownerDocument.createElement(`style`);i.textContent=r.map(e=>`cssText`in e?e.cssText:``).join(``);let a=globalThis.litNonce;return a&&(i.nonce=a),t.append(i),this.renderOptions.renderBefore??=t.firstChild,t}}update(e){this.#e===null&&this.renderRoot?.customElementRegistry&&(this.#e=this.renderRoot.customElementRegistry,this.renderOptions.creationScope=At(this.ownerDocument,this.#i(this.renderRoot,this.#e))),super.update(e)}connectedCallback(){Ye(this),super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),Xe(this)}adoptedCallback(e,t){let n=this.renderRoot??this.shadowRoot??this.#t;if(n){let t=`customElementRegistry`in n?n.customElementRegistry:qe(this);if(t!==void 0){let r=this.#i(n,t,e);this.#e=t,this.ownerDocument.defaultView&&(this.renderOptions.creationScope=At(this.ownerDocument,r))}}}staticStyles=new Ft(this);static properties={size:{reflect:!0,useDefault:!0,noAccessor:!0,converter:{fromAttribute:Lt,toAttribute:Lt}}};#a=`medium`;get size(){return this.#a}set size(e){let t=this.#a,n=Lt(e);this.#a=n;let r=this.getAttribute(`size`)===n?void 0:Object.assign(Object.create(this.constructor.getPropertyOptions(`size`)),{hasChanged:()=>!0});this.requestUpdate(`size`,t,r)}};function Rt(e,t){return Object.is(e,t)}var M=null,N=!1,zt=1,Bt=Symbol(`SIGNAL`);function P(e){let t=M;return M=e,t}function Vt(){return M}function Ht(){return N}var Ut={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Wt(e){if(N)throw Error(typeof ngDevMode<`u`&&ngDevMode?`Assertion error: signal read during notification phase`:``);if(M===null)return;M.consumerOnSignalRead(e);let t=M.nextProducerIndex++;F(M),t<M.producerNode.length&&M.producerNode[t]!==e&&tn(M)&&en(M.producerNode[t],M.producerIndexOfThis[t]),M.producerNode[t]!==e&&(M.producerNode[t]=e,M.producerIndexOfThis[t]=tn(M)?$t(e,M,t):0),M.producerLastReadVersion[t]=e.version}function Gt(){zt++}function Kt(e){(e.dirty||e.lastCleanEpoch!==zt)&&(!e.producerMustRecompute(e)&&!Qt(e)?(e.dirty=!1,e.lastCleanEpoch=zt):(e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=zt))}function qt(e){if(e.liveConsumerNode===void 0)return;let t=N;N=!0;try{for(let t of e.liveConsumerNode)t.dirty||Yt(t)}finally{N=t}}function Jt(){return M?.consumerAllowSignalWrites!==!1}function Yt(e){e.dirty=!0,qt(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function Xt(e){return e&&(e.nextProducerIndex=0),P(e)}function Zt(e,t){if(P(t),e&&e.producerNode!==void 0&&e.producerIndexOfThis!==void 0&&e.producerLastReadVersion!==void 0){if(tn(e))for(let t=e.nextProducerIndex;t<e.producerNode.length;t++)en(e.producerNode[t],e.producerIndexOfThis[t]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function Qt(e){F(e);for(let t=0;t<e.producerNode.length;t++){let n=e.producerNode[t],r=e.producerLastReadVersion[t];if(r!==n.version||(Kt(n),r!==n.version))return!0}return!1}function $t(e,t,n){if(nn(e),F(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)e.producerIndexOfThis[t]=$t(e.producerNode[t],e,t)}return e.liveConsumerIndexOfThis.push(n),e.liveConsumerNode.push(t)-1}function en(e,t){if(nn(e),F(e),typeof ngDevMode<`u`&&ngDevMode&&t>=e.liveConsumerNode.length)throw Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)en(e.producerNode[t],e.producerIndexOfThis[t])}let n=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[n],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[n],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){let n=e.liveConsumerIndexOfThis[t],r=e.liveConsumerNode[t];F(r),r.producerIndexOfThis[n]=t}}function tn(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function F(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function nn(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function rn(e){if(Kt(e),Wt(e),e.value===cn)throw e.error;return e.value}function an(e){let t=Object.create(ln);t.computation=e;let n=()=>rn(t);return n[Bt]=t,n}var on=Symbol(`UNSET`),sn=Symbol(`COMPUTING`),cn=Symbol(`ERRORED`),ln={...Ut,value:on,dirty:!0,error:null,equal:Rt,producerMustRecompute(e){return e.value===on||e.value===sn},producerRecomputeValue(e){if(e.value===sn)throw Error(`Detected cycle in computations.`);let t=e.value;e.value=sn;let n=Xt(e),r,i=!1;try{r=e.computation.call(e.wrapper),i=t!==on&&t!==cn&&e.equal.call(e.wrapper,t,r)}catch(t){r=cn,e.error=t}finally{Zt(e,n)}i?e.value=t:(e.value=r,e.version++)}};function un(){throw Error()}var dn=un;function fn(){dn()}function pn(e){let t=Object.create(gn);t.value=e;let n=()=>(Wt(t),t.value);return n[Bt]=t,n}function mn(){return Wt(this),this.value}function hn(e,t){Jt()||fn(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,_n(e))}var gn={...Ut,equal:Rt,value:void 0};function _n(e){e.version++,Gt(),qt(e)}var I=Symbol(`node`),L;(e=>{class t{[I];#e(){}static{e.isState=e=>typeof e==`object`&&#e in e}constructor(t,n={}){let r=pn(t)[Bt];if(this[I]=r,r.wrapper=this,n){let t=n.equals;t&&(r.equal=t),r.watched=n[e.subtle.watched],r.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.get`);return mn.call(this[I])}set(t){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.set`);if(Ht())throw Error(`Writes to signals not permitted during Watcher callback`);hn(this[I],t)}}e.State=t;class n{[I];#e(){}static{e.isComputed=e=>typeof e==`object`&&#e in e}constructor(t,n){let r=an(t)[Bt];if(r.consumerAllowSignalWrites=!0,this[I]=r,r.wrapper=this,n){let t=n.equals;t&&(r.equal=t),r.watched=n[e.subtle.watched],r.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw TypeError(`Wrong receiver type for Signal.Computed.prototype.get`);return rn(this[I])}}e.Computed=n,(t=>{t.untrack=function(e){let t,n=null;try{n=P(null),t=e()}finally{P(n)}return t},t.introspectSources=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called introspectSources without a Computed or Watcher argument`);return t[I].producerNode?.map(e=>e.wrapper)??[]},t.introspectSinks=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called introspectSinks without a Signal argument`);return t[I].liveConsumerNode?.map(e=>e.wrapper)??[]},t.hasSinks=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called hasSinks without a Signal argument`);let n=t[I].liveConsumerNode;return n?n.length>0:!1},t.hasSources=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called hasSources without a Computed or Watcher argument`);let n=t[I].producerNode;return n?n.length>0:!1};class n{[I];#e(){}static{e.isWatcher=e=>#e in e}constructor(e){let t=Object.create(Ut);t.wrapper=this,t.consumerMarkedDirty=e,t.consumerIsAlwaysLive=!0,t.consumerAllowSignalWrites=!1,t.producerNode=[],this[I]=t}#t(t){for(let n of t)if(!(0,e.isComputed)(n)&&!(0,e.isState)(n))throw TypeError(`Called watch/unwatch without a Computed or State argument`)}watch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);this.#t(t);let n=this[I];n.dirty=!1;let r=P(n);for(let e of t)Wt(e[I]);P(r)}unwatch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);this.#t(t);let n=this[I];F(n);for(let e=n.producerNode.length-1;e>=0;e--)if(t.includes(n.producerNode[e].wrapper)){en(n.producerNode[e],n.producerIndexOfThis[e]);let t=n.producerNode.length-1;if(n.producerNode[e]=n.producerNode[t],n.producerIndexOfThis[e]=n.producerIndexOfThis[t],n.producerNode.length--,n.producerIndexOfThis.length--,n.nextProducerIndex--,e<n.producerNode.length){let t=n.producerIndexOfThis[e],r=n.producerNode[e];nn(r),r.liveConsumerIndexOfThis[t]=e}}}getPending(){if(!(0,e.isWatcher)(this))throw TypeError(`Called getPending without Watcher receiver`);return this[I].producerNode.filter(e=>e.dirty).map(e=>e.wrapper)}}t.Watcher=n,t.currentComputed=function(){return Vt()?.wrapper},t.watched=Symbol(`watched`),t.unwatched=Symbol(`unwatched`)})(e.subtle||={})})(L||={});function vn(e,t={}){let n=t.normalize??(e=>e),r=t.equals??Object.is,i=n(e),a=new L.State(Object.freeze({value:i,revision:0})),o=e=>{let t=n(e),i=a.get();return!r(i.value,t)&&(a.set(Object.freeze({value:t,revision:i.revision+1})),!0)};return{value:new L.Computed(()=>a.get().value),view:new L.Computed(()=>a.get()),set:o,reset:()=>o(i)}}function yn(e=[],{multiple:t=!1}={}){let n=(e,t)=>e===t||Object.is(e,t),r=vn(e,{normalize:e=>{let n=[...new Set(e)];if(!t&&n.length>1)throw RangeError(`Single selection accepts at most one key.`);return Object.freeze(n)},equals:(e,t)=>e.length===t.length&&e.every((e,r)=>n(e,t[r]))});return{selected:r.value,view:new L.Computed(()=>{let{value:e,revision:t}=r.view.get();return Object.freeze({selected:e,revision:t})}),setSelected:r.set,toggle:e=>{let i=r.value.get();return r.set(i.includes(e)?i.filter(t=>!n(t,e)):t?[...i,e]:[e])},selectOnly:e=>r.set([e]),clear:()=>r.set([]),has:e=>r.value.get().includes(e),reset:r.reset}}var bn=new WeakMap;function xn(e,t,n,r){return new((e.ownerDocument?.defaultView?.CustomEvent)??globalThis.CustomEvent)(t,{detail:n,bubbles:!0,composed:!0,cancelable:r})}function R(e,t,n={}){if(Object.is(t.previous,t.proposed))return`unchanged`;let r=Object.freeze({...n.extraDetail,previous:t.previous,proposed:t.proposed,reason:t.reason}),i=xn(e,n.eventName??`en-change`,r,!0),a={authorRevision:t.getRevision(),acceptedEpoch:bn.get(e)?.acceptedEpoch??0},o=bn.get(e);o||(o={acceptedEpoch:0,frames:[]},bn.set(e,o));let s=o;s.frames.push(a);let c=!1,l=()=>s.frames[s.frames.length-1]===a&&t.getRevision()===a.authorRevision&&s.acceptedEpoch===a.acceptedEpoch,u=()=>{c=!0,t.rollback(t.previous)};try{if(t.stage(t.proposed),!l())return c=!0,`superseded`;let n=e.dispatchEvent(i);if(!l())return c=!0,`superseded`;if(!n)return u(),`canceled`;let r=t.canCommit?.(t.proposed)??!0;if(r||i.preventDefault(),!l())return c=!0,`superseded`;if(!r)return u(),`canceled`;s.acceptedEpoch+=1;let o=s.acceptedEpoch;return c=!0,t.commit?.(t.proposed),t.getRevision()!==a.authorRevision||s.acceptedEpoch!==o?`superseded`:`committed`}catch(e){if(!c&&l())try{u()}catch(t){throw AggregateError([e,t],`Change transaction and its rollback both failed.`)}throw e}finally{s.frames.pop(),s.frames.length===0&&bn.delete(e)}}function Sn(e,t){e.dispatchEvent(xn(e,`en-input`,Object.freeze({...t}),!1))}var Cn={active:!1,lastError:null},wn=class{original;name=`ReactionError`;constructor(e){this.original=e}},Tn=(e,t,n=Object.is)=>{let r=new L.Computed(e,{equals:n}),i=r.get(),a=async()=>{if(await 0,a===void 0)return;let e=r.get();if(!n(e,i))try{t(e,i)}catch(e){if(Cn)console.error(e),Cn.lastError=e;else throw new wn(e)}finally{i=e}o.watch()},o=new L.subtle.Watcher(()=>a?.());return o.watch(r),()=>{o.unwatch(r),a=void 0}},En=class{#e;#t;#n;#r=0;#i=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get snapshot(){return this.#t()}hostConnected(){if(this.#i)return;this.#n?.();let e=++this.#r;this.#n=Tn(this.#t,()=>{!this.#i&&e===this.#r&&this.#e.requestUpdate()}),this.#e.requestUpdate()}hostDisconnected(){++this.#r,this.#n?.(),this.#n=void 0}dispose(){this.#i=!0,this.hostDisconnected(),this.#e.removeController(this)}},Dn=Object.freeze({"--en-border-invalid-width":`2px`,"--en-border-width":`1px`,"--en-calendar-hover-opacity":`0.1`,"--en-calendar-pressed-opacity":`0.16`,"--en-palette-accent":`rgb(36 87 214 / 1)`,"--en-palette-action":`rgb(36 87 214 / 1)`,"--en-color-action":`rgb(36 87 214 / 1)`,"--en-palette-surface":`rgb(255 255 255 / 1)`,"--en-color-surface":`rgb(255 255 255 / 1)`,"--en-color-accent-border":`rgb(181.65277272 203.4391786 246.40882708 / 1)`,"--en-color-accent-subtle":`rgb(227.10943415 235.68356672 252.33563096 / 1)`,"--en-palette-emphasis":`rgb(0 0 0 / 1)`,"--en-color-action-hover":`rgb(31.04856826 77.00062118 191.430243 / 1)`,"--en-color-action-pressed":`rgb(26.20372458 67.21650774 169.34637937 / 1)`,"--en-color-action-text":`rgb(36 87 214 / 1)`,"--en-palette-boundary":`rgb(123 135 152 / 1)`,"--en-color-boundary":`rgb(123 135 152 / 1)`,"--en-color-brand":`rgb(36 87 214 / 1)`,"--en-palette-canvas":`rgb(247 248 250 / 1)`,"--en-color-canvas":`rgb(247 248 250 / 1)`,"--en-palette-danger-text":`rgb(180 35 24 / 1)`,"--en-color-danger-text":`rgb(180 35 24 / 1)`,"--en-palette-focus":`rgb(36 87 214 / 1)`,"--en-color-focus":`rgb(36 87 214 / 1)`,"--en-color-focus-halo":`rgb(36 87 214 / 1)`,"--en-palette-line":`rgb(214 220 228 / 1)`,"--en-color-line":`rgb(214 220 228 / 1)`,"--en-color-link":`rgb(36 87 214 / 1)`,"--en-palette-foreground-dark":`rgb(16 27 57 / 1)`,"--en-palette-foreground-light":`rgb(255 255 255 / 1)`,"--en-color-on-action":`rgb(255 255 255 / 1)`,"--en-color-on-brand":`rgb(255 255 255 / 1)`,"--en-color-scrim":`rgb(0 0 0 / 0.45)`,"--en-palette-selected":`rgb(231 238 255 / 1)`,"--en-color-selected":`rgb(231 238 255 / 1)`,"--en-palette-success-text":`rgb(20 108 67 / 1)`,"--en-color-success-text":`rgb(20 108 67 / 1)`,"--en-palette-surface-raised":`rgb(255 255 255 / 1)`,"--en-color-surface-raised":`rgb(255 255 255 / 1)`,"--en-palette-surface-subtle":`rgb(238 241 245 / 1)`,"--en-color-surface-subtle":`rgb(238 241 245 / 1)`,"--en-palette-text":`rgb(27 31 36 / 1)`,"--en-color-text":`rgb(27 31 36 / 1)`,"--en-palette-text-muted":`rgb(86 97 113 / 1)`,"--en-color-text-muted":`rgb(86 97 113 / 1)`,"--en-palette-warning-text":`rgb(138 75 5 / 1)`,"--en-color-warning-text":`rgb(138 75 5 / 1)`,"--en-duration-press":`80ms`,"--en-motion-press-offset":`0px`,"--en-motion-press-scale":`1`,"--en-shadow-none":`0px 0px 0px 0px rgb(0 0 0 / 0)`,"--en-duration-release":`80ms`,"--en-rhythm-base":`0.25rem`,"--en-space-3":`0.75rem`,"--en-space-4":`1rem`,"--en-radius-container":`1rem`,"--en-focus-halo-width":`0px`,"--en-focus-offset":`2px`,"--en-focus-width":`2px`,"--en-space-control-inline":`0.75rem`,"--en-radius-control":`0.5rem`,"--en-size-icon":`1.125rem`,"--en-space-12":`3rem`,"--en-space-2":`0.5rem`,"--en-space-6":`1.5rem`,"--en-size-control-min":`2.5rem`,"--en-duration-immediate":`0ms`,"--en-duration-enter":`0ms`,"--en-ease-standard":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-duration-exit":`0ms`,"--en-ease-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-space-0-5":`0.125rem`,"--en-space-1":`0.25rem`,"--en-space-1-5":`0.375rem`,"--en-space-8":`2rem`,"--en-focus-accent-width":`0px`,"--en-layout-form-max":`28rem`,"--en-layout-panel-preferred":`20rem`,"--en-size-navigation-indicator":`0px`,"--en-space-0":`0rem`,"--en-shadow-overlay":`0px 4px 16px 0px rgb(0 0 0 / 0.18)`,"--en-space-control-block":`0.375rem`,"--en-focus-inset-offset":`-2px`,"--en-font-ui-weight":`400`,"--en-font-label-strong-weight":`600`,"--en-space-actions":`0.375rem`,"--en-space-panel":`1.5rem`,"--en-size-switch-block":`1.5rem`,"--en-size-switch-inline":`2.5rem`,"--en-size-switch-thumb":`1rem`,"--en-duration-fast":`120ms`,"--en-duration-focus-enter":`0ms`,"--en-duration-focus-exit":`0ms`,"--en-duration-regular":`180ms`,"--en-duration-slow":`240ms`,"--en-duration-spin":`800ms`,"--en-ease-focus-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-focus-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-focus-scroll-margin-block":`1rem`,"--en-focus-scroll-margin-inline":`1rem`,"--en-font-body-family":`system-ui, sans-serif`,"--en-font-body-line-height":`1.5`,"--en-font-body-size":`1rem`,"--en-size-type-scale-large":`1.125`,"--en-font-body-size-large":`1.125rem`,"--en-size-type-scale-medium":`1`,"--en-font-body-size-medium":`1rem`,"--en-size-type-scale-small":`0.9375`,"--en-font-body-size-small":`0.9375rem`,"--en-font-body-style":`normal`,"--en-font-body-tracking":`0px`,"--en-font-body-weight":`400`,"--en-font-code-family":`ui-monospace, monospace`,"--en-font-data-family":`system-ui, sans-serif`,"--en-font-data-line-height":`1.5`,"--en-font-data-size":`0.875rem`,"--en-font-data-size-large":`0.984375rem`,"--en-font-data-size-medium":`0.875rem`,"--en-font-data-size-small":`0.8203125rem`,"--en-font-data-style":`normal`,"--en-font-data-tracking":`0px`,"--en-font-data-weight":`400`,"--en-font-heading-large-family":`system-ui, sans-serif`,"--en-font-heading-large-line-height":`1.2`,"--en-font-heading-large-size":`2rem`,"--en-font-heading-large-size-large":`2.25rem`,"--en-font-heading-large-size-medium":`2rem`,"--en-font-heading-large-size-small":`1.875rem`,"--en-font-heading-large-style":`normal`,"--en-font-heading-large-tracking":`0px`,"--en-font-heading-large-weight":`600`,"--en-font-heading-medium-family":`system-ui, sans-serif`,"--en-font-heading-medium-line-height":`1.3`,"--en-font-heading-medium-size":`1.5rem`,"--en-font-heading-medium-size-large":`1.6875rem`,"--en-font-heading-medium-size-medium":`1.5rem`,"--en-font-heading-medium-size-small":`1.40625rem`,"--en-font-heading-medium-style":`normal`,"--en-font-heading-medium-tracking":`0px`,"--en-font-heading-medium-weight":`600`,"--en-font-heading-small-family":`system-ui, sans-serif`,"--en-font-heading-small-line-height":`1.4`,"--en-font-heading-small-size":`1.125rem`,"--en-font-heading-small-size-large":`1.265625rem`,"--en-font-heading-small-size-medium":`1.125rem`,"--en-font-heading-small-size-small":`1.0546875rem`,"--en-font-heading-small-style":`normal`,"--en-font-heading-small-tracking":`0px`,"--en-font-heading-small-weight":`600`,"--en-font-ui-family":`system-ui, sans-serif`,"--en-font-input-family":`system-ui, sans-serif`,"--en-font-ui-line-height":`1.5`,"--en-font-input-line-height":`1.5`,"--en-font-ui-size":`1rem`,"--en-font-input-size":`1rem`,"--en-font-input-size-large":`1.125rem`,"--en-font-input-size-medium":`1rem`,"--en-font-input-size-small":`1rem`,"--en-font-ui-style":`normal`,"--en-font-input-style":`normal`,"--en-font-ui-tracking":`0px`,"--en-font-input-tracking":`0px`,"--en-font-input-weight":`400`,"--en-font-label-strong-family":`system-ui, sans-serif`,"--en-font-label-strong-line-height":`1.5`,"--en-font-label-strong-size":`1rem`,"--en-font-label-strong-style":`normal`,"--en-font-label-strong-tracking":`0px`,"--en-font-metadata-family":`system-ui, sans-serif`,"--en-font-metadata-line-height":`1.5`,"--en-font-metadata-size":`0.8125rem`,"--en-font-metadata-size-large":`0.9140625rem`,"--en-font-metadata-size-medium":`0.8125rem`,"--en-font-metadata-size-small":`0.8125rem`,"--en-font-metadata-style":`normal`,"--en-font-metadata-tracking":`0px`,"--en-font-metadata-weight":`400`,"--en-font-ui-size-large":`1.125rem`,"--en-font-ui-size-medium":`1rem`,"--en-font-ui-size-small":`1rem`,"--en-layout-article-max":`48rem`,"--en-layout-dialog-collapse":`48rem`,"--en-size-scale-large":`1.25`,"--en-layout-form-max-large":`35rem`,"--en-size-scale-medium":`1`,"--en-layout-form-max-medium":`28rem`,"--en-size-scale-small":`0.875`,"--en-layout-form-max-small":`24.5rem`,"--en-layout-panel-preferred-large":`25rem`,"--en-layout-panel-preferred-medium":`20rem`,"--en-layout-panel-preferred-small":`17.5rem`,"--en-layout-prose-max":`66ch`,"--en-motion-surface-offset":`0px`,"--en-motion-surface-scale":`1`,"--en-palette-on-action":`rgb(255 255 255 / 1)`,"--en-radius-choice":`2px`,"--en-radius-choice-large":`2.5px`,"--en-radius-choice-medium":`2px`,"--en-radius-choice-small":`1.75px`,"--en-radius-container-large":`1.25rem`,"--en-radius-container-medium":`1rem`,"--en-radius-container-small":`0.875rem`,"--en-radius-control-large":`0.625rem`,"--en-radius-control-medium":`0.5rem`,"--en-radius-control-small":`0.4375rem`,"--en-radius-dialog":`1.25rem`,"--en-radius-dialog-large":`1.5625rem`,"--en-radius-dialog-medium":`1.25rem`,"--en-radius-dialog-small":`1.09375rem`,"--en-radius-pill":`9999px`,"--en-shadow-dialog":`0px 12px 40px 0px rgb(0 0 0 / 0.18)`,"--en-size-avatar":`2.5rem`,"--en-size-avatar-large":`3.125rem`,"--en-size-avatar-medium":`2.5rem`,"--en-size-avatar-small":`2.1875rem`,"--en-size-choice-dot":`8px`,"--en-size-choice-dot-large":`10px`,"--en-size-choice-dot-medium":`8px`,"--en-size-choice-dot-small":`7px`,"--en-size-choice-mark-block":`10px`,"--en-size-choice-mark-block-large":`12.5px`,"--en-size-choice-mark-block-medium":`10px`,"--en-size-choice-mark-block-small":`8.75px`,"--en-size-choice-mark-inline":`6px`,"--en-size-choice-mark-inline-large":`7.5px`,"--en-size-choice-mark-inline-medium":`6px`,"--en-size-choice-mark-inline-small":`5.25px`,"--en-size-choice-mark-stroke":`2px`,"--en-size-control-large":`3.125rem`,"--en-size-control-medium":`2.5rem`,"--en-size-control-small":`2.1875rem`,"--en-size-icon-large":`1.40625rem`,"--en-size-icon-medium":`1.125rem`,"--en-size-icon-small":`0.984375rem`,"--en-size-icon-stroke":`1.5px`,"--en-size-progress":`0.5rem`,"--en-size-progress-large":`0.625rem`,"--en-size-progress-medium":`0.5rem`,"--en-size-progress-small":`0.4375rem`,"--en-size-quote-border":`2px`,"--en-size-range-length":`12rem`,"--en-size-range-track":`4px`,"--en-size-range-track-large":`5px`,"--en-size-range-track-medium":`4px`,"--en-size-range-track-small":`3.5px`,"--en-size-skeleton-line":`1rem`,"--en-size-skeleton-line-large":`1.25rem`,"--en-size-skeleton-line-medium":`1rem`,"--en-size-skeleton-line-small":`0.875rem`,"--en-size-spinner":`1.25rem`,"--en-size-spinner-large":`1.5625rem`,"--en-size-spinner-medium":`1.25rem`,"--en-size-spinner-small":`1.09375rem`,"--en-size-spinner-stroke":`2px`,"--en-size-target-min":`24px`,"--en-size-splitter":`24px`,"--en-size-splitter-large":`30px`,"--en-size-splitter-medium":`24px`,"--en-size-splitter-small":`21px`,"--en-size-swatch":`4rem`,"--en-size-swatch-large":`5rem`,"--en-size-swatch-medium":`4rem`,"--en-size-swatch-small":`3.5rem`,"--en-size-switch-block-large":`1.875rem`,"--en-size-switch-block-medium":`1.5rem`,"--en-size-switch-block-small":`1.3125rem`,"--en-size-switch-inline-large":`3.125rem`,"--en-size-switch-inline-medium":`2.5rem`,"--en-size-switch-inline-small":`2.1875rem`,"--en-size-switch-thumb-large":`1.25rem`,"--en-size-switch-thumb-medium":`1rem`,"--en-size-switch-thumb-small":`0.875rem`,"--en-size-tab-indicator":`2px`,"--en-size-target-touch":`2.75rem`,"--en-space-16":`4rem`,"--en-space-2-5":`0.625rem`,"--en-space-5":`1.25rem`,"--en-space-actions-large":`0.46875rem`,"--en-space-actions-medium":`0.375rem`,"--en-space-actions-small":`0.328125rem`,"--en-space-badge-block":`0.125rem`,"--en-space-badge-block-large":`0.15625rem`,"--en-space-badge-block-medium":`0.125rem`,"--en-space-badge-block-small":`0.109375rem`,"--en-space-badge-inline":`0.5rem`,"--en-space-badge-inline-large":`0.625rem`,"--en-space-badge-inline-medium":`0.5rem`,"--en-space-badge-inline-small":`0.4375rem`,"--en-space-control-block-large":`0.46875rem`,"--en-space-control-block-medium":`0.375rem`,"--en-space-control-block-small":`0.328125rem`,"--en-space-control-description":`0.375rem`,"--en-space-control-description-large":`0.46875rem`,"--en-space-control-description-medium":`0.375rem`,"--en-space-control-description-small":`0.328125rem`,"--en-space-control-inline-large":`0.9375rem`,"--en-space-control-inline-medium":`0.75rem`,"--en-space-control-inline-small":`0.65625rem`,"--en-space-fields":`1.5rem`,"--en-space-fields-large":`1.875rem`,"--en-space-fields-medium":`1.5rem`,"--en-space-fields-small":`1.3125rem`,"--en-space-icon-label":`0.5rem`,"--en-space-icon-label-large":`0.625rem`,"--en-space-icon-label-medium":`0.5rem`,"--en-space-icon-label-small":`0.4375rem`,"--en-space-label-control":`0.5rem`,"--en-space-label-control-large":`0.625rem`,"--en-space-label-control-medium":`0.5rem`,"--en-space-label-control-small":`0.4375rem`,"--en-space-panel-large":`1.875rem`,"--en-space-panel-medium":`1.5rem`,"--en-space-panel-small":`1.3125rem`,"--en-space-rows":`0.75rem`,"--en-space-rows-large":`0.9375rem`,"--en-space-rows-medium":`0.75rem`,"--en-space-rows-small":`0.65625rem`,"--en-space-sections":`2rem`,"--en-space-sections-large":`2.5rem`,"--en-space-sections-medium":`2rem`,"--en-space-sections-small":`1.75rem`,"--en-space-switch-inset":`0.1875rem`,"--en-space-switch-inset-large":`0.234375rem`,"--en-space-switch-inset-medium":`0.1875rem`,"--en-space-switch-inset-small":`0.1640625rem`});function On(e){if(!Object.hasOwn(Dn,e))throw RangeError(`Unknown token `+e);return Dn[e]}var kn=Object.freeze([`small`,`medium`,`large`]);Object.freeze({small:.875,medium:1,large:1.25}),Object.freeze({small:.9375,medium:1,large:1.125});var An=Object.freeze({"size.control":`size.control-min`,"size.icon":`size.icon`,"size.avatar":`size.avatar`,"size.swatch":`size.swatch`,"size.spinner":`size.spinner`,"size.progress":`size.progress`,"size.skeleton-line":`size.skeleton-line`,"size.splitter":`size.splitter`,"size.switch-inline":`size.switch-inline`,"size.switch-block":`size.switch-block`,"size.switch-thumb":`size.switch-thumb`,"size.choice-mark-inline":`size.choice-mark-inline`,"size.choice-mark-block":`size.choice-mark-block`,"size.choice-dot":`size.choice-dot`,"size.range-track":`size.range-track`,"space.switch-inset":`space.switch-inset`,"space.control-inline":`space.control-inline`,"space.control-block":`space.control-block`,"space.panel":`space.panel`,"space.rows":`space.rows`,"space.actions":`space.actions`,"space.fields":`space.fields`,"space.sections":`space.sections`,"space.icon-label":`space.icon-label`,"space.label-control":`space.label-control`,"space.control-description":`space.control-description`,"space.badge-inline":`space.badge-inline`,"space.badge-block":`space.badge-block`,"radius.control":`radius.control`,"radius.container":`radius.container`,"radius.dialog":`radius.dialog`,"radius.choice":`radius.choice`,"layout.form-max":`layout.form-max`,"layout.panel-preferred":`layout.panel-preferred`,"font.ui.size":`font.ui.size`,"font.input.size":`font.input.size`,"font.data.size":`font.data.size`,"font.metadata.size":`font.metadata.size`,"font.body.size":`font.body.size`,"font.heading-small.size":`font.heading-small.size`,"font.heading-medium.size":`font.heading-medium.size`,"font.heading-large.size":`font.heading-large.size`}),jn=Object.freeze(Object.entries(An).map(([e,t])=>Object.freeze({role:`--en-${e.replaceAll(`.`,`-`)}`,base:`--en-${t.replaceAll(`.`,`-`)}`,variants:Object.freeze(Object.fromEntries(kn.map(t=>[t,`--en-${e.replaceAll(`.`,`-`)}-${t}`])))})));function Mn(e){let t=On(e);if(!t)throw Error(`Missing stylesheet token default: ${e}`);return`var(${e}, ${t})`}var Nn=new Map(jn.map(({base:e,role:t})=>[e,`--_en-sized-${t.slice(5)}`]));function Pn(e){let t=Mn(e),n=Nn.get(e);return n?`var(${n}, ${t})`:t}function Fn(e){return E(Mn(e))}function z(e){return E(Pn(e))}function B(e,t){return D`var(${E(e)}, ${t})`}var In=D`scale var(--_en-press-duration, 0ms) ${z(`--en-ease-standard`)}, translate var(--_en-press-duration, 0ms) ${z(`--en-ease-standard`)}`;function Ln(e,t,n){return D`
    ${e} { --_en-press-duration: clamp(0ms, ${n.release}, 200ms); }
    ${t} { scale: clamp(.9, ${n.scale}, 1); translate: 0 clamp(-2px, ${n.offset}, 2px); --_en-press-duration: clamp(0ms, ${n.press}, 200ms); }
    :host([data-press='none']) ${e} { scale: none !important; translate: none !important; }
    @media (prefers-reduced-motion: reduce) { ${e} { scale: none !important; translate: none !important; transition: none !important; } }
  `}function V(e,t,n){return D`
    ${e} { --_en-press-shadow: 0 0 0 0 transparent; box-shadow: var(--_en-press-shadow); transition: ${In}; }
    ${t} { ${n.paint} --_en-press-shadow: ${n.shadow}; }
    ${Ln(e,t,n)}
    @media (forced-colors: active) { ${t} { background-color: Highlight; color: HighlightText; box-shadow: none; } }
  `}function Rn(e,t,n){return e?B(`--en-${e}-focus-${t}`,n):n}function zn(e){let t=Rn(e.family,`width`,z(`--en-focus-width`));return{width:t,offset:Rn(e.family,`offset`,e.inset?D`calc(0px - ${t})`:z(`--en-focus-offset`)),color:Rn(e.family,`color`,z(`--en-color-focus`)),haloWidth:e.halo===!1?D`0px`:Rn(e.family,`halo-width`,z(`--en-focus-halo-width`)),haloColor:Rn(e.family,`halo-color`,z(`--en-color-focus-halo`))}}function H(e={}){let t=zn(e);return D`max(0px, calc(${t.width} + ${t.offset}), ${t.haloWidth})`}var Bn=D`max(${H()}, ${H({family:`button`})}, ${H({family:`input`})}, ${H({family:`option`,inset:!0})}, ${H({family:`overlay`})})`;function Vn(e,t={}){return D`${e} {
    scroll-margin-block: max(${z(`--en-focus-scroll-margin-block`)}, ${H(t)});
    scroll-margin-inline: max(${z(`--en-focus-scroll-margin-inline`)}, ${H(t)});
  }`}function U(e,t={}){return Hn(D`${e}:focus-visible`,{...t,restSelector:t.restSelector??e})}function Hn(e,t={}){let n=zn(t),r=t.restSelector,i=r&&t.halo!==!1,a=t.baseShadow??D`var(--_en-press-shadow, 0 0 0 0 transparent)`,o=D`${t.baseTransitions??In},`;return D`
    ${r?Vn(r,t):D``}
    ${i?D`${r} {
      box-shadow: 0 0 0 0 ${n.haloColor}, ${a};
      transition: ${o} box-shadow ${z(`--en-duration-focus-exit`)} ${z(`--en-ease-focus-exit`)};
    }`:D``}
    ${e} {
      outline: ${n.width} solid ${n.color};
      outline-offset: ${n.offset};
      box-shadow: 0 0 0 ${n.haloWidth} ${n.haloColor}, ${a};
      ${i?D`transition: ${o} box-shadow ${z(`--en-duration-focus-enter`)} ${z(`--en-ease-focus-enter`)};`:D``}
    }
    ${i?D`@media (prefers-reduced-motion: reduce) {
      ${r}, ${e} { transition: none; }
    }`:D``}
    @media (forced-colors: active) {
      ${e} { outline-color: Highlight; box-shadow: none; }
      ${i?D`${r}, ${e} { box-shadow: none; transition: none; }`:D``}
    }
  `}function W(e){let t=jn.filter(({role:t})=>e.cssText.includes(`var(--_en-sized-${t.slice(5)},`)).map(({role:e,variants:t})=>`--_en-sized-${e.slice(5)}: calc(${Fn(t.small).cssText} * var(--_en-size-small, 0) + ${Fn(t.medium).cssText} * var(--_en-size-medium, 1) + ${Fn(t.large).cssText} * var(--_en-size-large, 0));`).join(`
`);return t?D`:host, .en-foundation { ${E(t)} } ${e}`:e}var Un=W(D`.en-body, .en-prose, .en-heading-small, .en-heading-medium, .en-heading-large, .en-metadata, .en-data {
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
`),Wn=D`:host { display: block; min-inline-size: 0; }`,Gn=D`:host { display: inline-block; vertical-align: middle; max-inline-size: 100%; }`,Kn=D`:host { display: inline-flex; align-items: center; justify-content: center; color: inherit; line-height: 0; vertical-align: middle; }`,G=W(D`
  ${D`
  :host, .en-foundation { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='inherit']), .en-foundation[data-size='inherit'] { --_en-size-small: inherit; --_en-size-medium: inherit; --_en-size-large: inherit; }
  :host([size='small']), .en-foundation[data-size='small'] { --_en-size-small: 1; --_en-size-medium: 0; --_en-size-large: 0; }
  :host([size='medium']), .en-foundation[data-size='medium'] { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='large']), .en-foundation[data-size='large'] { --_en-size-small: 0; --_en-size-medium: 0; --_en-size-large: 1; }
`}
  :host, .en-foundation {
    box-sizing: border-box;
    color: ${z(`--en-color-text`)};
    font-family: ${z(`--en-font-ui-family`)};
    font-style: ${z(`--en-font-ui-style`)};
    letter-spacing: ${z(`--en-font-ui-tracking`)};
    font-size: ${z(`--en-font-ui-size`)};
    font-weight: ${z(`--en-font-ui-weight`)};
    line-height: ${z(`--en-font-ui-line-height`)};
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
  ${Vn(D`:where(:host([tabindex]), .en-foundation[tabindex]),
    :where(:host, .en-foundation) :where(button, input, textarea, select, a[href], [tabindex])`)}
  :host(:focus-visible), .en-foundation:focus-visible {
    outline: ${z(`--en-focus-width`)} solid ${z(`--en-color-focus`)};
    outline-offset: ${z(`--en-focus-offset`)};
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
`),K={segmented:{scale:D`var(--en-segmented-pressed-scale, 1)`,offset:D`var(--en-segmented-pressed-offset, 0px)`,press:D`var(--en-segmented-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-segmented-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-segmented-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-segmented-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-segmented-pressed-color, ${z(`--en-color-text`)}); border-color: var(--en-segmented-pressed-border-color, ${z(`--en-color-boundary`)});`},accordion:{scale:D`var(--en-accordion-pressed-scale, 1)`,offset:D`var(--en-accordion-pressed-offset, 0px)`,press:D`var(--en-accordion-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-accordion-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-accordion-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-accordion-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-accordion-pressed-color, ${z(`--en-color-text`)});`},tab:{scale:D`var(--en-tab-pressed-scale, 1)`,offset:D`var(--en-tab-pressed-offset, 0px)`,press:D`var(--en-tab-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-tab-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-tab-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-tab-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-tab-pressed-color, var(--en-tab-color, ${z(`--en-color-action-text`)}));`},rating:{scale:D`var(--en-rating-pressed-scale, var(--_en-source-rating-pressed-scale, 1))`,offset:D`var(--en-rating-pressed-offset, var(--_en-source-rating-pressed-offset, 0px))`,press:D`var(--en-rating-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-rating-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-rating-pressed-shadow, var(--_en-source-rating-pressed-shadow, 0 0 0 0 transparent))`,paint:D`background: var(--en-rating-pressed-background, var(--_en-source-rating-pressed-background, ${z(`--en-color-accent-subtle`)})); color: var(--en-rating-pressed-color, ${z(`--en-color-text`)});`},"combobox-trigger":{scale:D`var(--en-combobox-trigger-pressed-scale, 1)`,offset:D`var(--en-combobox-trigger-pressed-offset, 0px)`,press:D`var(--en-combobox-trigger-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-combobox-trigger-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-combobox-trigger-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-combobox-trigger-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-combobox-trigger-pressed-color, ${z(`--en-color-text`)});`},navigation:{scale:D`var(--en-navigation-pressed-scale, 1)`,offset:D`var(--en-navigation-pressed-offset, 0px)`,press:D`var(--en-navigation-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-navigation-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-navigation-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-navigation-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-navigation-pressed-color, ${z(`--en-color-action-text`)});`},"editor-token":{scale:D`var(--en-editor-token-pressed-scale, 1)`,offset:D`var(--en-editor-token-pressed-offset, 0px)`,press:D`var(--en-editor-token-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-editor-token-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-editor-token-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-editor-token-pressed-background, ${z(`--en-color-accent-subtle`)}); color: var(--en-editor-token-pressed-color, var(--en-editor-token-color, ${z(`--en-color-text`)})); border-color: var(--en-editor-token-pressed-border-color, var(--en-editor-token-border-color, ${z(`--en-color-line`)}));`},option:{scale:D`var(--en-option-pressed-scale, 1)`,offset:D`var(--en-option-pressed-offset, 0px)`,press:D`var(--en-option-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-option-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-option-pressed-shadow, 0 0 0 0 transparent)`,paint:D``},calendar:{scale:D`var(--en-calendar-pressed-scale, 1)`,offset:D`var(--en-calendar-pressed-offset, 0px)`,press:D`var(--en-calendar-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-calendar-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-calendar-pressed-shadow, 0 0 0 0 transparent)`,paint:D``},checkbox:{scale:D`var(--en-checkbox-pressed-scale, 1)`,offset:D`var(--en-checkbox-pressed-offset, 0px)`,press:D`var(--en-checkbox-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-checkbox-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-checkbox-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:D`border-color: var(--en-checkbox-pressed-border-color, ${z(`--en-color-action-pressed`)});`},radio:{scale:D`var(--en-radio-pressed-scale, 1)`,offset:D`var(--en-radio-pressed-offset, 0px)`,press:D`var(--en-radio-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-radio-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-radio-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:D`border-color: var(--en-radio-pressed-border-color, ${z(`--en-color-action-pressed`)});`},switch:{scale:D`var(--en-switch-pressed-scale, 1)`,offset:D`var(--en-switch-pressed-offset, 0px)`,press:D`var(--en-switch-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-switch-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-switch-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:D`border-color: var(--en-switch-pressed-border-color, ${z(`--en-color-action-pressed`)});`},select:{scale:D`var(--en-select-pressed-scale, 1)`,offset:D`var(--en-select-pressed-offset, 0px)`,press:D`var(--en-select-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-select-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-select-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-select-pressed-background, var(--en-input-background, ${z(`--en-color-accent-subtle`)})); color: var(--en-select-pressed-color, var(--en-input-color, ${z(`--en-color-text`)}));`},"number-step":{scale:D`var(--en-number-step-pressed-scale, var(--en-button-pressed-scale, 1))`,offset:D`var(--en-number-step-pressed-offset, var(--en-button-pressed-offset, 0px))`,press:D`var(--en-number-step-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-number-step-release-duration, ${z(`--en-duration-release`)})`,shadow:D`var(--en-number-step-pressed-shadow, 0 0 0 0 transparent)`,paint:D`background: var(--en-number-step-pressed-background, var(--en-button-pressed-background, ${z(`--en-color-accent-subtle`)}));`}};function qn(e){return D`
    ${e.motion===!1?D``:V(e.base,D`${e.pressed}:not([aria-disabled='true']):not(:disabled):not([data-press='none']):not([data-reorderable])`,K.option)}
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
      font-weight: ${B(`--en-option-font-weight`,D`inherit`)};
    }
    ${e.selected?D`${e.selected} {
      --_en-option-selected-background: ${B(`--en-option-selected-background`,B(`--en-option-background`,z(`--en-color-selected`)))};
      --_en-option-selected-color: ${B(`--en-option-selected-color`,B(`--en-option-color`,e.selectedColor??e.restColor))};
      font-weight: ${B(`--en-option-selected-font-weight`,B(`--en-option-font-weight`,z(`--en-font-label-strong-weight`)))};
    }`:D``}
    @media (hover: hover) { ${e.hover} {
      --_en-option-hover-background: ${B(`--en-option-hover-background`,B(`--en-option-background`,e.hoverBackground))};
      /* With neither override set, the state slot is invalid and falls through
         to active/selected/rest paint, rather than resetting it. */
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    } }
    ${e.focus?D`${e.focus} {
      --_en-option-hover-background: ${B(`--en-option-hover-background`,B(`--en-option-background`,e.hoverBackground))};
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    }`:D``}
    ${e.active?D`${e.active} {
      --_en-option-active-background: var(--en-option-active-background, var(--en-option-background));
      --_en-option-active-color: var(--en-option-active-color, var(--en-option-color));
    }`:D``}
    ${e.pressed} {
      --_en-option-pressed-background: var(--en-option-pressed-background, var(--en-option-background, color-mix(in srgb, ${e.hoverBackground} 82%, currentColor)));
      --_en-option-pressed-color: var(--en-option-pressed-color, var(--en-option-color));
    }
    ${e.disabled} {
      --_en-option-disabled-background: var(--en-option-disabled-background, var(--en-option-background));
      --_en-option-disabled-color: ${B(`--en-option-disabled-color`,B(`--en-option-color`,z(`--en-color-text-muted`)))};
    }
  `}function q(e=!1){return e?D`max(${z(`--en-size-target-min`)}, ${z(`--en-size-target-touch`)})`:z(`--en-size-target-min`)}function J(e=!1,t=z(`--en-size-control-min`)){return D`max(${B(`--en-control-min-size`,t)}, ${q(e)})`}var Jn=In,Yn=D`
  .en-button {
    --_en-button-shadow: var(--en-button-shadow, 0 0 0 0 transparent);
    --_en-button-state-background: var(--en-button-rest-background);
    --_en-button-state-color: var(--en-button-rest-color);
    padding-inline: ${B(`--en-button-inline-padding`,B(`--en-control-inline-padding`,z(`--en-space-control-inline`)))};
    display: inline-flex;
    min-inline-size: ${z(`--en-size-target-min`)};
    align-items: center;
    justify-content: center;
    gap: ${z(`--en-space-icon-label`)};
    border-color: ${B(`--en-button-border-color`,z(`--en-color-action`))};
    border-radius: ${B(`--en-button-radius`,B(`--en-control-radius`,z(`--en-radius-control`)))};
    background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-action`))});
    color: var(--_en-button-state-color, ${B(`--en-button-color`,z(`--en-color-on-action`))});
    font-weight: ${z(`--en-font-label-strong-weight`)};
    text-align: center;
    text-decoration: none;
    white-space: normal;
    overflow-wrap: break-word;
    cursor: pointer;
    transition: background-color ${z(`--en-duration-fast`)} ${z(`--en-ease-standard`)},
      border-color ${z(`--en-duration-fast`)} ${z(`--en-ease-standard`)}, ${Jn};
  }
  @media (hover: hover) { .en-button:where(:not(:disabled):not([aria-disabled='true']):hover) { background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-action-hover`))}); } }
  .en-button:where(:not(:disabled):not([aria-disabled='true']):active) { background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-action-pressed`))}); }
  .en-button--secondary, .en-button[data-variant='secondary'] {
    background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-surface-subtle`))});
    color: var(--_en-button-state-color, ${B(`--en-button-color`,z(`--en-color-text`))});
    border-color: ${B(`--en-button-border-color`,z(`--en-color-boundary`))};
  }
  .en-button--quiet, .en-button[data-variant='ghost'] {
    background: var(--_en-button-state-background, none);
    color: var(--_en-button-state-color, ${B(`--en-button-color`,z(`--en-color-action-text`))});
    border-color: ${B(`--en-button-border-color`,z(`--en-color-line`))};
  }
  @media (hover: hover) { :is(.en-button--secondary, .en-button--quiet, .en-button[data-variant='secondary'], .en-button[data-variant='ghost']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-selected`))});
  } }
  .en-button--danger, .en-button[data-variant='danger'] {
    background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-surface`))});
    color: var(--_en-button-state-color, ${B(`--en-button-color`,z(`--en-color-danger-text`))});
    border-color: ${B(`--en-button-border-color`,z(`--en-color-danger-text`))};
  }
  @media (hover: hover) { :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${B(`--en-button-background`,z(`--en-color-surface-subtle`))});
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
    background: var(--en-button-pressed-background, var(--en-button-background, color-mix(in srgb, ${z(`--en-color-surface`)} 82%, currentColor)));
  }
  :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):active {
    background: var(--en-button-pressed-background, var(--en-button-background, ${z(`--en-color-danger-text`)}));
    color: var(--en-button-pressed-color, var(--en-button-color, ${z(`--en-color-surface`)}));
  }
  .en-button:not(:disabled):not([aria-disabled='true']):active {
    --_en-button-shadow: var(--en-button-pressed-shadow, var(--en-button-shadow, 0 0 0 0 transparent));
  }
  /* Transform the complete control, including its surface, border and glyphs.
     Popup semantics do not imply a universal motion policy: a theme may refine
     their held geometry independently. Layout allocation remains unchanged. */
  ${Ln(D`.en-button`,D`.en-button:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,{scale:D`var(--en-button-pressed-scale, ${z(`--en-motion-press-scale`)})`,offset:D`var(--en-button-pressed-offset, ${z(`--en-motion-press-offset`)})`,press:D`var(--en-button-press-duration, ${z(`--en-duration-press`)})`,release:D`var(--en-button-release-duration, ${z(`--en-duration-release`)})`})}
  .en-button[aria-haspopup]:not([aria-haspopup='false']):not(:disabled):not([aria-disabled='true']):not([data-press='none']):active {
    scale: clamp(.9, var(--en-button-popup-pressed-scale, var(--en-button-pressed-scale, ${z(`--en-motion-press-scale`)})), 1);
    translate: 0 clamp(-2px, var(--en-button-popup-pressed-offset, var(--en-button-pressed-offset, ${z(`--en-motion-press-offset`)})), 2px);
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
  .en-icon-button { padding-inline: ${z(`--en-space-2`)}; min-inline-size: max(${B(`--en-control-min-size`,z(`--en-size-control-min`))}, ${z(`--en-size-target-min`)}); }
  /* Explicit button mode; existing stepper/overlay icon recipes retain their layout. */
  .en-button[data-icon-only] {
    --_en-icon-button-side: max(var(--_en-text-control-block-size), calc(max(${B(`--en-icon-size`,z(`--en-size-icon`))}, ${z(`--en-size-spinner`)}) + 2 * ${z(`--en-space-control-block`)} + 2 * ${z(`--en-border-width`)}));
    min-inline-size: var(--_en-icon-button-side);
    min-block-size: var(--_en-icon-button-side);
    inline-size: max-content;
    aspect-ratio: 1;
    padding: ${z(`--en-space-control-block`)};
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

`,Xn=D`background-color ${z(`--en-duration-fast`)} ${z(`--en-ease-standard`)}, border-color ${z(`--en-duration-fast`)} ${z(`--en-ease-standard`)}, ${Jn}`,Zn=U(D`.en-button`,{family:`button`,baseTransitions:Xn,baseShadow:D`var(--_en-button-shadow, 0 0 0 0 transparent)`}),Qn=D`@media (hover: hover) { .en-button:not(:disabled):not([aria-disabled='true']):hover { background: Highlight !important; color: HighlightText !important; } }`,$n=D`
  ${Zn}
  ${U(D`.en-accordion-trigger`,{family:`button`})}
  ${U(D`:where(.en-input, .en-textarea, .en-select, .en-color-control)`,{family:`input`})}
  ${U(D`.en-option`,{family:`option`})}
  ${U(D`:where(.en-link, .en-control:not(.en-color-control), .en-checkbox, .en-radio, .en-switch,
    .en-range, .en-tab, .en-split-separator, .en-rating-item)`)}
`,er=zn({family:`input`}),tr=D`
  .en-field-focus-frame {
    position: relative;
    min-inline-size: 0;
    --_en-field-focus-accent-width: ${B(`--en-input-focus-accent-width`,z(`--en-focus-accent-width`))};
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
    block-size: max(var(--_en-field-focus-accent-width), ${B(`--en-control-radius`,z(`--en-radius-control`))});
    border-end-start-radius: ${B(`--en-control-radius`,z(`--en-radius-control`))};
    border-end-end-radius: ${B(`--en-control-radius`,z(`--en-radius-control`))};
    border-block-end: var(--_en-field-focus-accent-width) solid ${B(`--en-input-focus-accent-color`,z(`--en-color-focus`))};
    clip-path: inset(calc(100% - var(--_en-field-focus-accent-width)) 0 0 0);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform ${z(`--en-duration-focus-exit`)} ${z(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame {
    box-shadow: 0 0 0 0 ${er.haloColor};
    transition: box-shadow ${z(`--en-duration-focus-exit`)} ${z(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame:focus-within {
    box-shadow: 0 0 0 ${er.haloWidth} ${er.haloColor};
    transition-duration: ${z(`--en-duration-focus-enter`)};
    transition-timing-function: ${z(`--en-ease-focus-enter`)};
  }
  .en-field-focus-frame:focus-within::after {
    transform: scaleX(1);
    transition-duration: ${z(`--en-duration-focus-enter`)};
    transition-timing-function: ${z(`--en-ease-focus-enter`)};
  }
  @media (prefers-reduced-motion: reduce) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after,
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { transition: none; }
  }
  @media (forced-colors: active) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after { border-block-end-color: Highlight; transition: none; }
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { box-shadow: none; transition: none; }
  }
`,nr=D`max(0px, ${B(`--en-segmented-control-frame-inset`,z(`--en-space-1`))})`,rr=D`calc(${nr} + ${z(`--en-border-width`)})`;function ir(e=!1,t=!1){let n=q(e),r=z(`--en-space-control-block`),i=z(`--en-border-width`),a=D`calc(${z(`--en-space-1`)} + ${i})`,o=t?D`max(${a}, ${rr})`:a;return D`max(
    ${B(`--en-control-min-size`,z(`--en-size-control-min`))},
    calc(${n} + 2 * ${o}),
    calc(${z(`--en-font-input-size`)} * ${z(`--en-font-input-line-height`)} + 2 * ${r} + 2 * ${i}),
    calc(${z(`--en-font-ui-size`)} * ${z(`--en-font-ui-line-height`)} + 2 * max(${r}, ${o}) + 2 * ${i})
  )`}var ar=W(D`
  /* Recompute for both frame and item; descendant overrides stay effective. */
  .en-segmented-control, .en-segmented-item {
    --_en-text-control-block-size: ${ir(!1,!0)};
  }
  .en-option, .en-tab, .en-accordion-trigger {
    min-inline-size: ${z(`--en-size-target-min`)};
    min-block-size: ${J()};
    padding-block: ${z(`--en-space-control-block`)};
    padding-inline: ${z(`--en-space-control-inline`)};
    color: ${B(`--en-option-color`,z(`--en-color-text`))};
    font: inherit;
    text-align: start;
    overflow-wrap: break-word;
    cursor: pointer;
  }
  .en-option {
    display: flex;
    align-items: center;
    gap: ${z(`--en-space-icon-label`)};
    border-radius: ${B(`--en-option-radius`,z(`--en-radius-control`))};
    background: ${B(`--en-option-background`,z(`--en-color-surface`))};
  }
  ${qn({base:D`.en-option`,selected:D`.en-option[aria-selected='true'], .en-option[aria-checked='true'], .en-option[data-selected]`,hover:D`.en-option:not([aria-disabled='true']):hover`,active:D`.en-option[data-active]`,pressed:D`.en-option:not([aria-disabled='true']):active`,disabled:D`.en-option[aria-disabled='true']`,restBackground:z(`--en-color-surface`),restColor:z(`--en-color-text`),hoverBackground:z(`--en-color-surface-subtle`)})}
  /* Keep the native recipe's visible keyboard candidate fallback. */
  .en-option[data-active] { --_en-option-active-background: var(--en-option-active-background, var(--en-option-background, ${z(`--en-color-surface-subtle`)})); }
  .en-option[aria-disabled='true'] { cursor: default; }
  .en-listbox, .en-tree { display: flex; flex-direction: column; gap: ${z(`--en-space-1`)}; min-inline-size: 0; }
  .en-tree-group { padding-inline-start: ${z(`--en-space-4`)}; }
  .en-choice-group, .en-rating, .en-toolbar, .en-segmented { display: flex; align-items: center; flex-wrap: wrap; gap: ${z(`--en-space-actions`)}; min-inline-size: 0; }
  .en-choice-group[data-orientation='vertical'], .en-choice-group[aria-orientation='vertical'] { flex-direction: column; align-items: stretch; }
  .en-choice-group > slot, .en-rating > slot, .en-toolbar > slot, .en-segmented > slot { display: contents; }
  .en-rating-item, .en-rating-clear, .en-segmented-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: ${z(`--en-size-target-min`)};
    min-block-size: ${J()};
    border: ${z(`--en-border-width`)} solid transparent;
    border-radius: ${z(`--en-radius-control`)};
    color: ${z(`--en-color-text`)};
    cursor: pointer;
    overflow-wrap: break-word;
  }
  .en-rating-values {
    display: flex;
    flex-wrap: wrap;
    gap: ${z(`--en-space-0-5`)};
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  /* Preserve each target instead of squeezing stars to keep a row on one line. */
  .en-rating-item {
    --_en-rating-target-min: ${z(`--en-size-target-min`)};
    --_en-rating-target-size: max(${J()}, var(--_en-rating-target-min), calc(${z(`--en-size-icon`)} + 2 * ${z(`--en-space-control-block`)} + 2 * ${z(`--en-border-width`)}));
    flex: 0 0 auto;
    inline-size: var(--_en-rating-target-size);
    block-size: var(--_en-rating-target-size);
    padding: ${z(`--en-space-control-block`)};
    border-radius: ${B(`--en-rating-star-radius`,z(`--en-radius-control`))};
  }
  .en-rating-clear { max-inline-size: 100%; }
  .en-rating-clear, .en-segmented-item { padding: ${z(`--en-space-control-block`)} ${z(`--en-space-control-inline`)}; }
  .en-rating-clear { color: ${z(`--en-color-text-muted`)}; }
  .en-rating-clear:has(:checked) { background: ${z(`--en-color-selected`)}; color: ${z(`--en-color-action-text`)}; border-color: ${z(`--en-color-accent-border`)}; }
  .en-rating-star { font-size: ${z(`--en-size-icon`)}; line-height: 1; color: ${z(`--en-color-text-muted`)}; }
  .en-rating-star[data-filled] { color: ${z(`--en-color-action-text`)}; }
  .en-rating-item:has(:disabled), .en-rating-clear:has(:disabled), .en-segmented-item[data-disabled] { cursor: default; color: ${z(`--en-color-text-muted`)}; }
  .en-rating-item:has(:disabled) .en-rating-star { color: ${z(`--en-color-text-muted`)}; }
  ${Hn(D`.en-rating-item:has(:focus-visible), .en-rating-clear:has(:focus-visible), .en-segmented-item:has(:focus-visible)`)}
  .en-segmented-control { display: flex; align-items: stretch; flex-wrap: wrap; gap: ${z(`--en-space-0-5`)}; min-inline-size: 0; min-block-size: var(--_en-text-control-block-size); padding: ${nr}; border: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; border-radius: ${B(`--en-control-radius`,z(`--en-radius-control`))}; background: ${z(`--en-color-surface-subtle`)}; }
  .en-segmented-item {
    flex: 1 1 auto;
    /* The shared control height includes the frame; each label keeps its target floor. */
    min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${rr}), ${z(`--en-size-target-min`)});
    padding-block: max(0px, calc(${z(`--en-space-control-block`)} - ${rr}));
    border-radius: max(0px, ${B(`--en-control-radius`,z(`--en-radius-control`))} - ${rr});
    text-align: center;
  }
  .en-segmented-item[data-selected] { background: ${z(`--en-color-surface`)}; border-color: ${z(`--en-color-boundary`)}; color: ${z(`--en-color-action-text`)}; font-weight: ${z(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-segmented-item:not([data-disabled]):hover { background: ${z(`--en-color-selected`)}; } }
  .en-segmented-item:not([data-disabled]):active, .en-rating-item:not(:has(:disabled)):active, .en-rating-clear:not(:has(:disabled)):active, .en-accordion-trigger:not(:disabled):not([aria-disabled='true']):active { background: ${z(`--en-color-accent-subtle`)}; }
  .en-segmented-item[data-disabled] { color: ${z(`--en-color-text-muted`)}; }
  .en-segmented-label { min-inline-size: 0; }
  .en-tabs { min-inline-size: 0; isolation: isolate; }
  .en-tab-list { position: relative; display: flex; flex-wrap: wrap; gap: ${z(`--en-space-1`)}; min-inline-size: 0; border-block-end: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; }
  .en-tab-list > slot { display: contents; }
  /* Raise focus paint within the tabs, including over following rows and panels.
     Slotted hosts and native tabs are flex items; their z-index needs no positioning. */
  .en-tab-list:focus-within { z-index: 1; }
  .en-tab-list > slot::slotted(:focus-within), .en-tab-list > .en-tab:focus-within { z-index: 1; }
  .en-tab-list[aria-orientation='vertical'], .en-tab-list[data-orientation='vertical'] { flex-direction: column; border-block-end: 0; border-inline-end: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; }
  .en-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${z(`--en-space-icon-label`)};
    border: 0;
    border-block-end: ${z(`--en-size-tab-indicator`)} solid ${z(`--en-color-line`)};
    background: ${B(`--en-tab-background`,z(`--en-color-surface`))};
    color: ${B(`--en-tab-color`,z(`--en-color-text`))};
  }
  @media (hover: hover) { .en-tab:not([aria-disabled='true']):hover { background: ${B(`--en-tab-hover-background`,B(`--en-tab-background`,z(`--en-color-surface-subtle`)))}; color: ${B(`--en-tab-hover-color`,B(`--en-tab-color`,z(`--en-color-text`)))}; } }
  .en-tab[aria-selected='true'], :host([role='tab'][aria-selected='true']) .en-tab {
    color: ${B(`--en-tab-selected-color`,B(`--en-tab-color`,z(`--en-color-action-text`)))};
    border-block-end-color: ${B(`--en-tab-indicator-color`,z(`--en-color-action`))};
    background: ${B(`--en-tab-selected-background`,B(`--en-tab-background`,z(`--en-color-selected`)))};
    font-weight: ${z(`--en-font-label-strong-weight`)};
  }
  .en-tab:not([aria-disabled='true']):not(:host([aria-disabled='true']) *):active { background: ${B(`--en-tab-pressed-background`,z(`--en-color-accent-subtle`))}; }
  .en-tab[aria-disabled='true'], :host([role='tab'][aria-disabled='true']) .en-tab { color: ${z(`--en-color-text-muted`)}; cursor: default; }
  .en-tab-panel { min-inline-size: 0; padding-block: ${z(`--en-space-4`)}; }
  .en-accordion { display: flex; flex-direction: column; min-inline-size: 0; isolation: isolate; }
  .en-accordion > slot { display: contents; }
  /* Keep the focused item's outline above adjacent surfaces within this group.
     Slotted hosts are flex items, so no positioned containing block is needed. */
  .en-accordion > slot::slotted(:focus-within) { z-index: 1; }
  .en-accordion-item { border-block-end: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; min-inline-size: 0; }
  .en-accordion-trigger { display: flex; align-items: center; justify-content: space-between; gap: ${z(`--en-space-icon-label`)}; inline-size: 100%; border: 0; background: ${z(`--en-color-surface`)}; font-weight: ${z(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-accordion-trigger:hover { background: ${z(`--en-color-surface-subtle`)}; } }
  .en-accordion-trigger[aria-disabled='true'], .en-accordion-trigger:disabled { color: ${z(`--en-color-text-muted`)}; cursor: default; }
  .en-accordion-panel { padding-block: ${z(`--en-space-3`)} ${z(`--en-space-4`)}; padding-inline: ${z(`--en-space-control-inline`)}; }
  ${$n}
  @media (any-pointer: coarse) {
    .en-option, .en-tab, .en-accordion-trigger, .en-rating-item, .en-rating-clear { min-inline-size: ${q(!0)}; min-block-size: ${J(!0)}; }
    .en-segmented-control, .en-segmented-item { --_en-text-control-block-size: ${ir(!0,!0)}; }
    .en-segmented-item { min-inline-size: ${q(!0)}; min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${rr}), ${q(!0)}); }
    .en-rating-item { --_en-rating-target-min: ${q(!0)}; min-inline-size: ${q(!0)}; }
  }
  ${V(D`:is(.en-segmented-item)`,D`.en-segmented-item:not([data-disabled]):not([data-press='none']):active`,K.segmented)}
  ${V(D`:is(.en-rating-item, .en-rating-clear)`,D`:is(.en-rating-item, .en-rating-clear):not(:has(:disabled)):not([data-press='none']):active`,K.rating)}
  ${V(D`.en-accordion-trigger`,D`.en-accordion-trigger:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,K.accordion)}
  ${V(D`.en-tab`,D`.en-tab:not([aria-disabled='true']):not(:host([aria-disabled='true']) *):not([data-press='none']):active`,K.tab)}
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
`);T(customElements,{tagName:`en-accordion`,elementClass:class extends j{static properties={value:{attribute:!1,noAccessor:!0},multiple:{type:Boolean,reflect:!0}};static styles=[G,Wn,ar];model=yn([],{multiple:!0});authorRevision=0;presentedValue=[];items=[];observer;upgrades=new tt(this,()=>this.readItems());constructor(){super(),this.multiple=!1,new En(this,()=>this.model.view.get())}get value(){return this.model.selected.get()}set value(e){this.authorRevision+=1;let t=this.presentedValue,n=Array.isArray(e)?e.filter(e=>typeof e==`string`):[];this.model.setSelected(n),this.presentedValue=this.value,this.requestUpdate(`value`,t)}disconnectedCallback(){this.observer?.disconnect();for(let e of this.items)e.setOwner(void 0);super.disconnectedCallback()}connectedCallback(){super.connectedCallback();for(let e of this.items)e.setOwner(this);this.observer=new MutationObserver(()=>this.readItems()),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`value`,`slot`]})}toggleItem(e){this.requestItemOpen(e,!this.value.includes(e.value),`toggle`)}requestItemOpen(e,t,n=`api`){if(!this.items.includes(e)||e.disabled||!e.value)return`canceled`;let r=e.value,i=this.multiple,a=this.value;if(a.includes(r)===t)return`unchanged`;let o=Object.freeze(t?this.multiple?[...a,r]:[r]:a.filter(e=>e!==r));return R(this,{previous:a,proposed:o,reason:n,getRevision:()=>this.authorRevision,canCommit:()=>this.isConnected&&!e.disabled&&e.value===r&&this.multiple===i&&!!this.renderRoot.querySelector(`slot`)?.assignedElements({flatten:!0}).includes(e),stage:e=>{this.model.setSelected(e)},rollback:e=>{this.model.setSelected(e)},commit:()=>{let e=this.presentedValue;this.presentedValue=this.value,this.requestUpdate(`value`,e),this.syncItems()}})}readItems(){for(let e of this.items)e.setOwner(void 0);let e=this.renderRoot.querySelector(`slot`)?.assignedElements({flatten:!0})??[];this.upgrades.watch(e),this.items=e.filter(e=>e.localName===`en-accordion-item`&&e.matches(`:defined`)&&typeof e.setOwner==`function`&&`open`in e);for(let e of this.items)e.setOwner(this);this.syncItems()}syncItems(){for(let e of this.items)e.open=this.presentedValue.includes(e.value)}updated(e){(e.has(`value`)||e.has(`multiple`))&&this.syncItems()}render(){return Ct(()=>this.readItems())}}});function or(e,t){return g`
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
    </section>`}function sr(e=!1){let t=vn(e);return{open:t.value,view:new L.Computed(()=>{let{value:e,revision:n}=t.view.get();return Object.freeze({open:e,revision:n})}),setOpen:t.set,toggle:()=>t.set(!t.value.get()),reset:t.reset}}T(customElements,{tagName:`en-accordion-item`,elementClass:class extends j{static properties={value:{type:String,reflect:!0},label:{type:String},open:{type:Boolean,reflect:!0,noAccessor:!0},disabled:{type:Boolean,reflect:!0},headingLevel:{type:Number,attribute:`heading-level`}};static styles=[G,Wn,ar];model=sr(!1);authorRevision=0;presentedOpen=!1;owner;constructor(){super(),this.value=``,this.label=``,this.disabled=!1,this.headingLevel=3,new En(this,()=>this.model.view.get())}get open(){return this.model.open.get()}set open(e){this.authorRevision+=1;let t=this.presentedOpen;this.model.setOpen(!!e),this.presentedOpen=this.open,this.requestUpdate(`open`,t)}setOwner(e){this.owner=e}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}requestOpen(e){return this.changeOpen(!!e,`api`)}toggle(){this.disabled||(this.owner?this.owner.toggleItem(this):this.changeOpen(!this.open,`toggle`))}changeOpen(e,t){if(this.disabled)return`canceled`;if(this.owner)return this.owner.requestItemOpen(this,e,t);let n=this.parentNode;return R(this,{previous:this.open,proposed:e,reason:t,getRevision:()=>this.authorRevision,canCommit:()=>this.isConnected&&this.parentNode===n&&!this.disabled&&!this.owner,stage:e=>{this.model.setOpen(e)},rollback:e=>{this.model.setOpen(e)},commit:()=>{let e=this.presentedOpen;this.presentedOpen=this.open,this.requestUpdate(`open`,e)}})}updated(e){if(e.has(`open`)&&!this.presentedOpen){let e=this.renderRoot.querySelector(`#panel`),t=this.ownerDocument.activeElement;(t&&e?.contains(t)||t&&this.contains(t)&&t.slot!==`heading`&&t.slot!==`label`)&&this.focus()}}render(){let e=Math.max(1,Math.min(6,Math.trunc(this.headingLevel)||3));return or({open:this.presentedOpen,disabled:this.disabled,label:this.label,headingLevel:e},()=>this.toggle())}}});var cr=W(D`
  .en-spinner {
    display: inline-block;
    flex: none;
    inline-size: ${z(`--en-size-spinner`)};
    block-size: ${z(`--en-size-spinner`)};
    border: ${z(`--en-size-spinner-stroke`)} solid currentColor;
    border-inline-end-color: ${z(`--en-color-line`)};
    border-radius: ${z(`--en-radius-pill`)};
    animation: en-style-spin ${z(`--en-duration-spin`)} linear infinite;
  }
  @keyframes en-style-spin { to { transform: rotate(1turn); } }
  .en-skeleton { display: block; inline-size: 100%; block-size: ${B(`--en-skeleton-size`,z(`--en-size-skeleton-line`))}; background: ${B(`--en-skeleton-color`,z(`--en-color-surface-subtle`))}; border-radius: ${z(`--en-radius-control`)}; }
  .en-skeleton[data-shape='circle'] { inline-size: ${B(`--en-skeleton-size`,z(`--en-size-avatar`))}; block-size: ${B(`--en-skeleton-size`,z(`--en-size-avatar`))}; border-radius: ${z(`--en-radius-pill`)}; }
  .en-skeleton[data-shape='rectangle'] { block-size: ${B(`--en-skeleton-size`,z(`--en-space-16`))}; }
  @media (prefers-reduced-motion: reduce) { .en-spinner { animation: none; } }
  @media (forced-colors: active) { .en-spinner { border-color: CanvasText; border-inline-end-color: GrayText; } .en-skeleton { background: Canvas; border: ${z(`--en-border-width`)} solid GrayText; } }
`),lr=W(D`
  .en-alert { display: flex; align-items: flex-start; gap: ${z(`--en-space-3`)}; min-inline-size: 0; padding: ${z(`--en-space-4`)}; border: ${z(`--en-border-width`)} solid ${B(`--en-alert-border-color`,z(`--en-color-accent-border`))}; border-radius: ${z(`--en-radius-container`)}; background: ${B(`--en-alert-background`,z(`--en-color-surface`))}; color: ${B(`--en-alert-color`,z(`--en-color-text`))}; }
  .en-alert__icon { flex: none; color: ${z(`--en-color-action`)}; }
  .en-alert__content { min-inline-size: 0; flex: 1 1 auto; overflow-wrap: break-word; }
  .en-alert__close { flex: none; margin-inline-start: auto; }
  .en-alert[data-variant='success'] { border-color: ${B(`--en-alert-border-color`,z(`--en-color-success-text`))}; }
  .en-alert[data-variant='warning'] { border-color: ${B(`--en-alert-border-color`,z(`--en-color-warning-text`))}; }
  .en-alert[data-variant='danger'] { border-color: ${B(`--en-alert-border-color`,z(`--en-color-danger-text`))}; }
  .en-alert[data-variant='success'] .en-alert__icon { color: ${z(`--en-color-success-text`)}; }
  .en-alert[data-variant='warning'] .en-alert__icon { color: ${z(`--en-color-warning-text`)}; }
  .en-alert[data-variant='danger'] .en-alert__icon { color: ${z(`--en-color-danger-text`)}; }
  .en-badge { display: inline-flex; align-items: center; gap: ${z(`--en-space-icon-label`)}; max-inline-size: 100%; padding-block: ${z(`--en-space-badge-block`)}; padding-inline: ${z(`--en-space-badge-inline`)}; border: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; border-radius: ${B(`--en-badge-radius`,z(`--en-radius-control`))}; background: ${B(`--en-badge-background`,z(`--en-color-surface-subtle`))}; color: ${B(`--en-badge-color`,z(`--en-color-text`))}; font-size: ${z(`--en-font-metadata-size`)}; line-height: ${z(`--en-font-metadata-line-height`)}; overflow-wrap: break-word; }
  .en-badge__prefix { display: contents; }
  .en-badge__label { min-inline-size: 0; }
  .en-badge[data-variant='accent'] { background: ${B(`--en-badge-background`,z(`--en-color-accent-subtle`))}; color: ${B(`--en-badge-color`,z(`--en-color-action-text`))}; }
  .en-badge:is([data-variant='success'], [data-variant='warning'], [data-variant='danger']) { background: ${B(`--en-badge-background`,z(`--en-color-surface`))}; }
  .en-badge[data-variant='success'] { color: ${B(`--en-badge-color`,z(`--en-color-success-text`))}; }
  .en-badge[data-variant='warning'] { color: ${B(`--en-badge-color`,z(`--en-color-warning-text`))}; }
  .en-badge[data-variant='danger'] { color: ${B(`--en-badge-color`,z(`--en-color-danger-text`))}; }
  .en-progress, .en-progress-track { display: block; inline-size: 100%; block-size: ${B(`--en-progress-size`,z(`--en-size-progress`))}; overflow: hidden; border: 0; border-radius: ${z(`--en-radius-pill`)}; background: ${B(`--en-progress-track-color`,D`var(--_en-source-progress-track-color, ${z(`--en-color-surface-subtle`)})`)}; }
  .en-progress { appearance: none; accent-color: ${B(`--en-progress-color`,z(`--en-color-action`))}; }
  .en-progress-fill { display: block; inline-size: clamp(0%, var(--en-progress-value, 0%), 100%); block-size: 100%; border-radius: inherit; background: ${B(`--en-progress-color`,z(`--en-color-action`))}; }
  .en-progress::-webkit-progress-bar { background: ${B(`--en-progress-track-color`,D`var(--_en-source-progress-track-color, ${z(`--en-color-surface-subtle`)})`)}; border-radius: inherit; }
  .en-progress::-webkit-progress-value { background: ${B(`--en-progress-color`,z(`--en-color-action`))}; border-radius: inherit; }
  .en-progress::-moz-progress-bar { background: ${B(`--en-progress-color`,z(`--en-color-action`))}; border-radius: inherit; }
  ${cr}
  @media (forced-colors: active) {
    .en-alert, .en-alert[data-variant], .en-badge, .en-badge[data-variant] { color: CanvasText; background: Canvas; border-color: CanvasText; }
    .en-alert__icon, .en-alert[data-variant] .en-alert__icon { color: CanvasText; }
    .en-progress, .en-progress-track { background: Canvas; border: ${z(`--en-border-width`)} solid CanvasText; }
    .en-progress-fill { background: Highlight; }
    .en-progress::-webkit-progress-bar { background: Canvas; }
    .en-progress::-webkit-progress-value { background: Highlight; }
    .en-progress::-moz-progress-bar { background: Highlight; }
  }
`),ur=W(D`
  .en-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; inline-size: ${B(`--en-icon-size`,z(`--en-size-icon`))}; block-size: ${B(`--en-icon-size`,z(`--en-size-icon`))}; vertical-align: middle; color: inherit; }
  svg.en-icon[data-logical]:dir(rtl) { scale:-1 1; }
  .en-icon > :where(svg, img), .en-icon ::slotted(svg), .en-icon ::slotted(img) { display: block; inline-size: 100%; block-size: 100%; }
  svg.en-icon, .en-icon > svg, .en-icon ::slotted(svg) { display: block; stroke-width: ${z(`--en-size-icon-stroke`)}; }
  .en-avatar { display: inline-grid; place-items: center; vertical-align: middle; flex: none; inline-size: ${B(`--en-avatar-size`,z(`--en-size-avatar`))}; block-size: ${B(`--en-avatar-size`,z(`--en-size-avatar`))}; overflow: hidden; border-radius: ${B(`--en-avatar-radius`,z(`--en-radius-pill`))}; background: ${z(`--en-color-surface-subtle`)}; color: ${z(`--en-color-text`)}; }
  .en-avatar__image { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
  .en-avatar__fallback { font-weight: ${z(`--en-font-label-strong-weight`)}; }
  .en-media { display: block; max-inline-size: 100%; block-size: auto; border-radius: ${B(`--en-media-radius`,z(`--en-radius-container`))}; aspect-ratio: ${B(`--en-media-aspect-ratio`,D`auto`)}; }
  @media (forced-colors: active) { .en-avatar { color: CanvasText; background: Canvas; border: ${z(`--en-border-width`)} solid CanvasText; } }
`);D`
  ${W(D`
  .en-swatch { display: inline-block; vertical-align: middle; inline-size: max(${B(`--en-swatch-size`,z(`--en-size-swatch`))}, ${J(!1,z(`--en-size-target-min`))}); min-inline-size: ${J(!1,z(`--en-size-target-min`))}; }
  .en-swatch__sample { position: relative; display: block; appearance: none; inline-size: 100%; block-size: max(${B(`--en-swatch-size`,z(`--en-size-swatch`))}, ${J(!1,z(`--en-size-target-min`))}); min-inline-size: ${J(!1,z(`--en-size-target-min`))}; padding: 0; margin: 0; overflow: hidden; border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)}; border-radius: ${z(`--en-radius-control`)}; background: transparent; color: inherit; cursor: pointer; }
  @media (any-pointer: coarse) {
    .en-swatch { display: inline-block; vertical-align: middle; inline-size:max(${B(`--en-swatch-size`,z(`--en-size-swatch`))},${J(!0,z(`--en-size-target-min`))}); min-inline-size:${J(!0,z(`--en-size-target-min`))}; }
    .en-swatch__sample { min-inline-size:${J(!0,z(`--en-size-target-min`))}; min-block-size:${J(!0,z(`--en-size-target-min`))}; }
  }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ${z(`--en-color-action`)}; } }
  .en-swatch__sample:not(:disabled):active { border-width: max(2px, ${z(`--en-border-width`)}); }
  .en-swatch__sample:disabled { cursor: default; }
  .en-swatch__color { display: block; inline-size: 100%; block-size: 100%; }
  ${$n}
  @media (forced-colors: active) {
    .en-swatch__sample { border-color: ButtonText; background: Canvas; }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ButtonText; background: Canvas; } }
    .en-swatch__sample:disabled { border-color: GrayText; }
    .en-swatch__color { forced-color-adjust: none; }
  }
`)}
  :host { inline-size: max(${B(`--en-swatch-size`,z(`--en-size-swatch`))}, ${J(!1,z(`--en-size-target-min`))}); min-inline-size: ${J(!1,z(`--en-size-target-min`))}; }
  @media (any-pointer: coarse) {
    :host { inline-size: max(${B(`--en-swatch-size`,z(`--en-size-swatch`))}, ${J(!0,z(`--en-size-target-min`))}); min-inline-size: ${J(!0,z(`--en-size-target-min`))}; }
  }
`;var dr=e=>g`
  <span class="en-badge" part="base" data-variant=${e}>
    <slot class="en-badge__prefix" name="prefix"></slot><span class="en-badge__label" part="label"><slot name="label"><slot></slot></slot></span>
  </span>
`;T(customElements,{tagName:`en-badge`,elementClass:class extends j{static properties={variant:{reflect:!0}};static styles=[G,Gn,lr];constructor(){super(),this.variant=`neutral`}render(){return dr(this.variant)}}});function fr(e,t,n,r){return D`
    ${e} {
      --_en-inset-gap: max(${z(`--en-space-1`)}, ${H({family:`button`})});
      --_en-inset-radius: max(0px, calc(${n} - ${r} - var(--_en-inset-gap)));
      --_en-inset-size: max(${q()}, calc(${ir()} - 2 * var(--_en-inset-gap)));
      --_en-inset-padding: max(0px, calc(${z(`--en-space-control-block`)} - var(--_en-inset-gap)));
    }
    ${t} {
      --_en-inset-action-radius: var(--_en-inset-radius);
      --_en-inset-action-size: var(--_en-inset-size);
      --_en-inset-action-padding: var(--_en-inset-padding);
      margin: var(--_en-inset-gap);
      flex-shrink: 0;
    }
    @media (any-pointer: coarse) {
      ${e} { --_en-inset-size: max(${q(!0)}, calc(${ir(!0)} - 2 * var(--_en-inset-gap))); }
    }
  `}var pr=D`
  .en-button {
    padding-block: var(--_en-inset-action-padding, ${z(`--en-space-control-block`)});
    border-radius: var(--_en-inset-action-radius, ${B(`--en-button-radius`,B(`--en-control-radius`,z(`--en-radius-control`)))});
  }
  .en-button:not(.en-icon-button) { min-block-size: var(--_en-inset-action-size, var(--_en-text-control-block-size)); }
  .en-button.en-icon-button:not([data-icon-only]) {
    min-block-size: var(--_en-inset-action-size, ${J()});
    min-inline-size: var(--_en-inset-action-size, ${J()});
  }
  .en-button[data-icon-only] {
    min-block-size: var(--_en-inset-action-size, var(--_en-icon-button-side));
    min-inline-size: var(--_en-inset-action-size, var(--_en-icon-button-side));
  }
  @media (any-pointer: coarse) {
    .en-button.en-icon-button:not([data-icon-only]) {
      min-block-size: var(--_en-inset-action-size, ${J(!0)});
      min-inline-size: var(--_en-inset-action-size, ${J(!0)});
    }
  }
`;function mr(e,t=!1){return D`${e} { --_en-text-control-block-size: ${ir(t)}; }`}function hr(e){return D`${e} {
    box-sizing: border-box;
    min-inline-size: 0;
    min-block-size: ${J()};
    max-inline-size: 100%;
    padding-block: ${z(`--en-space-control-block`)};
    padding-inline: ${B(`--en-control-inline-padding`,z(`--en-space-control-inline`))};
    border: ${z(`--en-border-width`)} solid ${B(`--en-control-border-color`,z(`--en-color-boundary`))};
    border-radius: ${B(`--en-control-radius`,z(`--en-radius-control`))};
    background: ${B(`--en-control-background`,z(`--en-color-surface`))};
    color: ${B(`--en-control-color`,z(`--en-color-text`))};
    font: inherit;
    text-align: start;
  }`}function gr(e){return D`${e} { min-block-size: var(--_en-text-control-block-size); }`}function _r(e){return D`${e} {
    color: ${z(`--en-color-text-muted`)};
    background: ${z(`--en-color-surface-subtle`)};
    border-color: ${z(`--en-color-boundary`)};
    cursor: default;
  }`}function vr(e){return D`${e} { min-block-size: ${J(!0)}; }`}function yr(e){return D`${e} { min-inline-size: ${J(!0)}; }`}function br(e){return D`${e} { transition: none; }`}function xr(e){return D`${e} { color: CanvasText !important; background: Canvas !important; border-color: ButtonText !important; }`}function Sr(e){return D`${e} { color: GrayText !important; border-color: GrayText !important; }`}var Cr=W(D`
  ${mr(D`.en-button:not(.en-icon-button), .en-button[data-icon-only]`)}
  ${hr(D`.en-button`)}
  ${gr(D`.en-button:not(.en-icon-button)`)}
  ${Yn}
  ${_r(D`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
  ${Zn}
  @media (any-pointer: coarse) {
    ${mr(D`.en-button:not(.en-icon-button), .en-button[data-icon-only]`,!0)}
    ${vr(D`.en-button`)}
    ${gr(D`.en-button:not(.en-icon-button)`)}
    ${yr(D`.en-icon-button`)}
  }
  @media (prefers-reduced-motion: reduce) { ${br(D`.en-button`)} }
  @media (forced-colors: active) {
    ${xr(D`.en-button`)}
    ${Sr(D`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
    ${Qn}
  }
  ${pr}
`),Y=e=>e??y,wr=e=>g`
  <button
    class=${e.iconOnly?`en-button en-icon-button`:`en-button`}
    ?data-icon-only=${e.iconOnly}
    part="control"
    type="button"
    tabindex=${e.tabIndex??0}
    data-variant=${e.variant}
    data-size=${e.size}
    ?disabled=${e.disabled||e.loading}
    aria-pressed=${Y(e.pressed??void 0)}
    aria-busy=${e.loading?`true`:`false`}
    aria-haspopup=${Y(e.popupRole??void 0)}
    aria-expanded=${Y(e.popupExpanded??void 0)}
    aria-disabled=${Y(e.ariaDisabled??void 0)}
    aria-invalid=${Y(e.ariaInvalid??void 0)}
  >
    ${e.loading?g`<span class="en-spinner" part="indicator" aria-hidden="true"></span>`:null}
    <slot class="en-button__prefix" name="prefix"></slot>
    <span class="en-button__label" part="label"><slot name="label"><slot></slot></slot></span>
    <slot class="en-button__suffix" name="suffix"></slot>
  </button>
`,Tr=new WeakMap;function Er(e,t){Tr.set(e,{write:t})}function Dr(e){let t=e.getRootNode();return(t.nodeType===9||t.nodeType===11&&`host`in t)&&`getElementById`in t?t:null}var Or=new WeakMap,kr=class{root;subscribers=new Map;resolved=new Map;observer;constructor(e){this.root=e;let t=(e.nodeType===9?e:e.ownerDocument)?.defaultView?.MutationObserver;this.observer=t?new t(e=>{let t=new Set;for(let n of e){if(n.type===`childList`){if(![...n.addedNodes,...n.removedNodes].some(e=>e.nodeType===1))continue;for(let e of this.subscribers.keys())t.add(e);break}n.oldValue&&t.add(n.oldValue);let e=n.target.id;e&&t.add(e)}for(let e of t)this.notify(e)}):void 0,this.observer?.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`],attributeOldValue:!0})}notify(e){let t=this.subscribers.get(e);if(!t)return;let n=this.root.getElementById(e);if(!(this.resolved.has(e)&&this.resolved.get(e)===n)){this.resolved.set(e,n);for(let r of[...t])this.subscribers.get(e)===t&&t.has(r)&&r(n)}}subscribe(e,t){let n=this.subscribers.get(e);n||this.subscribers.set(e,n=new Set),n.add(t);let r=this.root.getElementById(e);if(!this.resolved.has(e)||this.resolved.get(e)!==r){this.resolved.set(e,r);for(let t of[...n])this.subscribers.get(e)===n&&n.has(t)&&t(r)}else t(r);let i=!1;return()=>{i||(i=!0,n.delete(t),!n.size&&this.subscribers.get(e)===n&&(this.subscribers.delete(e),this.resolved.delete(e)),this.subscribers.size||(this.observer?.disconnect(),Or.get(this.root)===this&&Or.delete(this.root)))}}};function Ar(e,t,n){if(!e||!t)return n(null),()=>{};if(!(e.nodeType===9?e:e.ownerDocument)?.defaultView?.MutationObserver)return n(e.getElementById(t)),()=>{};let r=Or.get(e);return r||Or.set(e,r=new kr(e)),r.subscribe(t,n)}var jr=class{host;getControl;root=null;ids=``;subscriptions=[];control=null;constructor(e,t){this.host=e,this.getControl=t,e.addController(this)}hostConnected(){this.host.requestUpdate()}hostUpdated(){if(!this.host.isConnected)return;let e=this.getControl();e!==this.control&&(this.clearControl(),this.control=e);let t=Dr(this.host),n=this.host.getAttribute(`aria-describedby`)??``;(t!==this.root||n!==this.ids)&&(this.unsubscribe(),this.root=t,this.ids=n,this.subscriptions=[...new Set(n.split(/\s+/).filter(Boolean))].map(e=>Ar(t,e,()=>this.forward()))),this.forward()}hostDisconnected(){this.unsubscribe(),this.clearControl()}forward(){if(!this.host.isConnected||!this.control||!(`ariaDescribedByElements`in this.control))return;let e=this.host.ariaDescribedByElements,t=this.control.ariaDescribedByElements;(t?.length!==e?.length||t?.some((t,n)=>t!==e?.[n]))&&(this.control.ariaDescribedByElements=e)}clearControl(){this.control&&`ariaDescribedByElements`in this.control&&(this.control.ariaDescribedByElements=null),this.control=null}unsubscribe(){for(let e of this.subscriptions)e();this.subscriptions=[],this.root=null,this.ids=``}},Mr={tagName:`en-button`,elementClass:class extends j{static properties={variant:{reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},iconOnly:{type:Boolean,attribute:`icon-only`,reflect:!0},popupRole:{attribute:`aria-haspopup`},pressedSemantics:{attribute:`aria-pressed`},popupExpanded:{attribute:`aria-expanded`},disabledSemantics:{attribute:`aria-disabled`},invalidSemantics:{attribute:`aria-invalid`},descriptionIds:{attribute:`aria-describedby`,hasChanged:()=>!0}};static styles=[G,Gn,Cr,cr];tabStop=0;descriptions=new jr(this,()=>this.renderRoot?.querySelector(`button`)??null);constructor(){super(),this.variant=`primary`,this.disabled=!1,this.loading=!1,this.iconOnly=!1,this.popupRole=null,this.pressedSemantics=null,this.popupExpanded=null,this.disabledSemantics=null,this.invalidSemantics=null,this.addEventListener(`click`,e=>{this.getAttribute(`aria-disabled`)===`true`&&(e.preventDefault(),e.stopImmediatePropagation())},{capture:!0}),this.descriptionIds=null,Er(this,e=>{if(this.tabStop===e)return;this.tabStop=e;let t=this.renderRoot?.querySelector(`button`);t&&(t.tabIndex=e),this.requestUpdate()})}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}get buttonPressed(){return[`true`,`false`,`mixed`].includes(this.pressedSemantics??``)?this.pressedSemantics:null}render(){return wr({variant:this.variant,size:this.size,disabled:this.disabled,loading:this.loading,iconOnly:this.iconOnly,popupRole:this.popupRole,popupExpanded:this.popupExpanded,ariaDisabled:this.disabledSemantics,ariaInvalid:this.invalidSemantics,tabIndex:this.tabStop,pressed:this.buttonPressed})}updated(){let e=this.renderRoot.querySelector(`button`);if(!e)return;let t=this.disabled||this.loading;e.disabled!==t&&(e.disabled=t),e.tabIndex!==this.tabStop&&(e.tabIndex=this.tabStop);for(let[t,n]of[[`aria-pressed`,this.buttonPressed],[`aria-haspopup`,this.popupRole],[`aria-expanded`,this.popupExpanded],[`aria-disabled`,this.disabledSemantics],[`aria-invalid`,this.invalidSemantics]])n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}}};T(customElements,Mr);var Nr=W(D`.en-panel, .en-card {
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
`),Pr=`data-en-optional-slots`;function Fr(e,t){let n=e.getAttribute(Pr);if(n===null)return;let r;try{r=JSON.parse(n)}catch{throw TypeError(`Invalid optional-slot SSR metadata.`)}if(!r||typeof r!=`object`)throw TypeError(`Invalid optional-slot SSR metadata.`);let i=r;if(i.version!==1||!i.slots||typeof i.slots!=`object`||Array.isArray(i.slots)||Object.keys(i.slots).length!==t.length||t.some(e=>typeof i.slots?.[e]!=`boolean`))throw TypeError(`Invalid optional-slot SSR metadata.`);return Object.freeze(Object.fromEntries(t.map(e=>[e,i.slots[e]])))}var Ir=e=>g`
  <div class="en-card" part="base">
    <div class="en-card__header" part="header" ?hidden=${!e.hasHeader}>
      <slot name="header" @slotchange=${e.onSlotChange}></slot>
    </div>
    <div class="en-card__body" part="content"><slot></slot></div>
    <div class="en-card__footer" part="footer" ?hidden=${!e.hasFooter}>
      <slot name="footer" @slotchange=${e.onSlotChange}></slot>
    </div>
  </div>
`;T(customElements,{tagName:`en-card`,elementClass:class extends j{static properties={hasHeader:{state:!0},hasFooter:{state:!0}};static styles=[G,Wn,Nr];constructor(){super(),this.hasHeader=!0,this.hasFooter=!0}willUpdate(){if(this.hasUpdated)return;let e=Fr(this,[`header`,`footer`]);e&&(this.hasHeader=e.header,this.hasFooter=e.footer)}firstUpdated(){this.removeAttribute(Pr);for(let e of this.renderRoot.querySelectorAll(`slot[name]`))this.syncSlotPresence(e)}syncSlotPresence(e){let t=e.assignedNodes({flatten:!0}).some(e=>e.nodeType===1||!!e.textContent?.trim());e.name===`header`&&(this.hasHeader=t),e.name===`footer`&&(this.hasFooter=t)}onSlotChange=e=>{this.syncSlotPresence(e.currentTarget)};render(){return Ir({hasHeader:this.hasHeader,hasFooter:this.hasFooter,onSlotChange:this.onSlotChange})}}});function Lr(e,t){e.inert===t&&(e.inert=!t)}function Rr(e){let t=e.currentTarget;e.target===t&&(e.newState===`open`&&Lr(t,!0),queueMicrotask(()=>{if(!t.isConnected)return;let e=t.localName===`dialog`?t.open:t.matches(`:popover-open`);Lr(t,e)}))}var X=B(`--en-input-border-width`,z(`--en-border-width`)),zr=B(`--en-input-invalid-border-width`,z(`--en-border-invalid-width`)),Br=B(`--en-input-radius`,B(`--en-control-radius`,z(`--en-radius-control`))),Vr=B(`--en-input-border-color`,B(`--en-control-border-color`,z(`--en-color-boundary`))),Hr=B(`--en-input-hover-border-color`,Vr);function Ur(e,t){return D`
    ${e} { border-radius: ${Br}; border-width: ${X}; border-color: ${Vr}; --_en-field-bottom-fallback: ${Vr}; }
    @media (hover: hover) {
      ${e}:hover:where(:not(:disabled):not([aria-disabled='true']):not(:has(:disabled))) { border-color: ${Hr}; --_en-field-bottom-fallback: ${Hr}; }
    }
    ${t} { border-color: ${B(`--en-input-invalid-border-color`,z(`--en-color-danger-text`))}; }
  `}function Wr(e){return D`
    @media (forced-colors: none) {
      ${e} { border-block-end-color: var(--en-input-bottom-border-color, var(--_en-field-bottom-fallback)); }
      @media (hover: hover) {
        :is(${e}):hover { border-block-end-color: var(--en-input-hover-bottom-border-color, var(--en-input-bottom-border-color, var(--_en-field-bottom-fallback))); }
      }
    }
  `}var Gr=D`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,Kr=D`
  .en-description { margin: 0; font-size: ${z(`--en-font-ui-size`)}; line-height: ${z(`--en-font-body-line-height`)}; overflow-wrap: break-word; display: flow-root; color: ${z(`--en-color-text-muted`)}; }
  .en-description-fallback,
  .en-description > slot::slotted(:not([hidden])) { display: block; margin-block-start: var(--_en-field-gap, ${B(`--en-field-gap`,z(`--en-space-label-control`))}); }
  .en-description-fallback:empty { display: none; }
  @media (forced-colors: active) { .en-description { color: CanvasText; } }
`,qr=D`input:is(.en-checkbox, .en-radio, .en-switch)`,Jr=D`${qr}:enabled:not([aria-disabled='true'])`,Yr=D`.en-choice:has(> ${qr})`,Xr=D`.en-choice:has(> ${Jr})`,Zr=D`.en-choice:has(> ${qr}:is(:disabled, [aria-disabled='true']))`;function Z(e,t=D``){return D`${t}:where(${e}) > .en-label,
    ${t}:where(${e}) > :where(.en-choice-content) > .en-label`}var Qr=B(`--en-choice-label-color`,z(`--en-color-text`)),$r=D`
  @media (forced-colors: none) {
    ${Z(Yr)} { color: ${Qr}; }
    @media (hover: hover) {
      ${Z(D`${Xr}:hover`)} { color: ${B(`--en-choice-label-hover-color`,Qr)}; }
    }
    ${Z(D`.en-choice:has(> ${Jr}:focus-visible)`)} { color: ${B(`--en-choice-label-focus-color`,Qr)}; }
    ${Z(D`${Xr}:is(:active, :has(> ${Jr}:active))`)} { color: ${B(`--en-choice-label-pressed-color`,Qr)}; }
    /* Equal selector weight makes disabled > pressed > focus-visible > hover > rest.
       Native :disabled also observes fieldsets and the radio group's owned input. */
    ${Z(Zr)},
    ${Z(Yr,D`:host([aria-disabled='true']) `)} { color: ${B(`--en-choice-label-disabled-color`,Qr)}; }
  }
`,ei=D`clamp(0ms, var(--en-dialog-enter-duration, ${z(`--en-duration-enter`)}), 500ms)`,ti=D`clamp(0ms, var(--en-dialog-exit-duration, ${z(`--en-duration-exit`)}), 500ms)`,Q=D`clamp(0px, ${z(`--en-motion-surface-offset`)}, 8px)`,ni=D`clamp(.95, ${z(`--en-motion-surface-scale`)}, 1)`,ri=D`var(--_en-surface-duration, 0ms) var(--_en-surface-ease, linear)`,ii=D`opacity var(--_en-surface-opacity-duration, 0ms) var(--_en-surface-ease, linear), translate ${ri}, scale ${ri}, display ${ri} allow-discrete, overlay ${ri} allow-discrete`;function ai(e,t,n,r,i=D``,a=`popup`){let o=a===`dialog`?D`clamp(0ms, var(--en-dialog-enter-duration, ${z(`--en-duration-enter`)}), 500ms)`:D`clamp(0ms, var(--en-popup-enter-duration, ${z(`--en-duration-enter`)}), 500ms)`,s=a===`dialog`?D`clamp(0ms, var(--en-dialog-exit-duration, ${z(`--en-duration-exit`)}), 500ms)`:D`clamp(0ms, var(--en-popup-exit-duration, ${z(`--en-duration-exit`)}), 500ms)`,c=a===`dialog`?D`var(--en-dialog-enter-ease, ${z(`--en-ease-enter`)})`:D`var(--en-popup-enter-ease, ${z(`--en-ease-enter`)})`,l=a===`dialog`?D`var(--en-dialog-exit-ease, ${z(`--en-ease-exit`)})`:D`var(--en-popup-exit-ease, ${z(`--en-ease-exit`)})`,u=D`:where(${e})${i}`,d=D`${t}${i}`,f=D`${n}${i}`;return D`
    @supports (transition-behavior: allow-discrete) and (overlay: auto) {
      ${u} {
        --_en-surface-duration: ${s};
        --_en-surface-opacity-duration: ${s};
        --_en-surface-ease: ${l};
        opacity: 0;
        transition: ${ii};
      }
      ${d} {
        --_en-surface-duration: ${o};
        /* Modal and menu entry keep content opaque. Fade surfaces reverse
           from their current opacity when reopened during exit. */
        --_en-surface-opacity-duration: ${r===`fade`?o:D`0ms`};
        --_en-surface-ease: ${c};
        opacity: 1;
      }
      ${f} { pointer-events: none; }
      ${r===`elevation`?D`
        /* Opaque command content and its primary focus contour are immediate.
           Elevation adds entry paint without corrupting measured iPhone geometry. */
        @keyframes en-surface-elevation { from { box-shadow: none; } }
        ${d} { animation: en-surface-elevation ${o} ${c}; }
      `:D``}
      @starting-style { ${d} { opacity: ${r===`fade`?0:1}; } }
    }
    @media (prefers-reduced-motion: reduce) {
      ${u} { transition: none !important; animation: none !important; }
    }
    @media (forced-colors: active) {
      ${u} { animation: none; }
    }
  `}var oi=D`
  ${ai(D`dialog:is(.en-dialog, .en-drawer)`,D`dialog:is(.en-dialog, .en-drawer)[open]`,D`dialog:is(.en-dialog, .en-drawer):not([open])`,`move`,D``,`dialog`)}
  @supports (transition-behavior: allow-discrete) and (overlay: auto) {
    dialog:is(.en-dialog, .en-drawer) {
      --_en-surface-x: 0px;
      --_en-surface-y: ${Q};
      translate: var(--_en-surface-x) var(--_en-surface-y);
      scale: ${ni};
    }
    /* Share modal travel distance; attachment selects its axis and sign.
       Keep the drawer unscaled so its attached edge stays flush. */
    dialog.en-drawer { --_en-surface-x: ${Q}; --_en-surface-y: 0px; scale: 1; }
    dialog.en-drawer:is([data-placement='start'], [data-placement='left']) { --_en-surface-x: calc(-1 * ${Q}); }
    dialog.en-drawer[data-placement='end']:dir(rtl) { --_en-surface-x: calc(-1 * ${Q}); }
    dialog.en-drawer[data-placement='start']:dir(rtl) { --_en-surface-x: ${Q}; }
    dialog.en-drawer:is([data-placement='top'], [data-placement='bottom']) { --_en-surface-x: 0px; --_en-surface-y: ${Q}; }
    dialog.en-drawer[data-placement='top'] { --_en-surface-y: calc(-1 * ${Q}); }
    dialog:is(.en-dialog, .en-drawer)[open] { translate: 0px 0px; scale: 1; }
    @starting-style {
      dialog:is(.en-dialog, .en-drawer)[open] {
        translate: var(--_en-surface-x) var(--_en-surface-y);
        scale: ${ni};
      }
      dialog.en-drawer[open] { scale: 1; }
    }
    dialog:is(.en-dialog, .en-drawer)::backdrop {
      opacity: 0;
      transition: opacity ${ti} var(--en-dialog-exit-ease, ${z(`--en-ease-exit`)}), display ${ti} allow-discrete, overlay ${ti} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer)[open]::backdrop {
      opacity: 1;
      transition: opacity ${ei} var(--en-dialog-enter-ease, ${z(`--en-ease-enter`)}), display ${ei} allow-discrete, overlay ${ei} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer):not([open])::backdrop { pointer-events: none; }
    @starting-style { dialog:is(.en-dialog, .en-drawer)[open]::backdrop { opacity: 0; } }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog:is(.en-dialog, .en-drawer) { translate: none !important; scale: none !important; }
    dialog:is(.en-dialog, .en-drawer)::backdrop { transition: none !important; }
  }
`,si=D`
  .en-radio {
    flex: none;
    inline-size: ${B(`--en-choice-size`,z(`--en-size-icon`))};
    block-size: ${B(`--en-choice-size`,z(`--en-size-icon`))};
    margin: 0;
    accent-color: ${z(`--en-color-action`)};
    appearance: none;
    display: inline-grid;
    /* Keep the inline baseline independent of the checked-state grid dot. */
    vertical-align: middle;
    place-items: center;
    box-sizing: border-box;
    border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)};
    border-radius: ${z(`--en-radius-pill`)};
    background: ${z(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-radio:checked { border-color: ${B(`--en-radio-selected-color`,z(`--en-color-action`))}; }
  .en-radio:checked::before { content: ''; inline-size: ${z(`--en-size-choice-dot`)}; block-size: ${z(`--en-size-choice-dot`)}; border-radius: ${z(`--en-radius-pill`)}; background: ${B(`--en-radio-selected-color`,z(`--en-color-action`))}; }
  .en-radio:not(:disabled):active { border-color: ${z(`--en-color-action-pressed`)}; }
  .en-radio:disabled { cursor: default; background: ${z(`--en-color-surface-subtle`)}; border-color: ${z(`--en-color-boundary`)}; }
  .en-radio:disabled::before { background: ${z(`--en-color-text-muted`)}; }
  ${V(D`.en-radio`,D`.en-radio:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-radio)`,K.radio)}
  @media (forced-colors: active) {
    .en-radio { accent-color: auto; background: Canvas; border-color: CanvasText; }
    .en-radio:checked { background: Canvas; border-color: CanvasText; }
    .en-radio:checked::before { background: CanvasText; }
    .en-radio:not(:disabled):active { border-color: Highlight; box-shadow: none; }
    .en-radio:disabled { background: Canvas; border-color: GrayText; }
    .en-radio:disabled::before { background: GrayText; }
    .en-radio:focus-visible { outline-color: CanvasText; }
  }
`,ci=D`var(--en-slider-track-size, var(--_en-source-slider-track-size, ${z(`--en-size-range-track`)}))`,li=D`var(--en-slider-thumb-size, var(--_en-source-slider-thumb-size, ${z(`--en-size-icon`)}))`,ui=D`
  block-size: ${ci};
  border: 0;
  border-radius: var(--en-slider-track-radius, var(--_en-source-slider-track-radius, ${z(`--en-radius-pill`)}));
  background: linear-gradient(var(--_en-slider-fill-direction, to right), var(--_en-slider-fill-paint) 0%, var(--_en-slider-fill-paint) clamp(0%, var(--en-slider-value-percent, 0%), 100%), var(--_en-slider-track-paint) clamp(0%, var(--en-slider-value-percent, 0%), 100%), var(--_en-slider-track-paint) 100%);
  box-shadow: var(--_en-slider-track-shadow);
`,di=D`
  box-sizing: border-box;
  inline-size: ${li};
  block-size: ${li};
  border: var(--en-slider-thumb-border-width, var(--_en-source-slider-thumb-border-width, ${z(`--en-border-width`)})) solid var(--_en-slider-thumb-border);
  border-radius: var(--en-slider-thumb-radius, var(--_en-source-slider-thumb-radius, ${z(`--en-radius-pill`)}));
  background: var(--_en-slider-thumb-paint);
  box-shadow: var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none));
`,fi=D`
  opacity: var(--en-slider-disabled-thumb-opacity, var(--_en-source-slider-disabled-thumb-opacity, 1));
  background: var(--en-slider-disabled-thumb-background, var(--_en-source-slider-disabled-thumb-background, ${z(`--en-color-text-muted`)}));
  border-color: var(--en-slider-disabled-thumb-border-color, var(--_en-source-slider-disabled-thumb-border-color, ${z(`--en-color-text-muted`)}));
  box-shadow: var(--en-slider-disabled-thumb-shadow, var(--_en-source-slider-disabled-thumb-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none))));
`,pi=D`outline: ${z(`--en-focus-width`)} solid ${z(`--en-color-focus`)}; outline-offset: ${z(`--en-focus-offset`)};`,mi=D`
  .en-range {
    --_en-slider-track-paint: var(--en-slider-track-background, var(--_en-source-slider-track-background, ${z(`--en-color-boundary`)}));
    /* Unpinned native sliders retain the original unfilled track. */
    --_en-slider-fill-paint: var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)));
    --_en-slider-thumb-paint: var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${z(`--en-color-action`)}));
    --_en-slider-track-shadow: var(--en-slider-track-shadow, var(--_en-source-slider-track-shadow, none));
    --_en-slider-thumb-border: var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${z(`--en-color-action`)}));
    --_en-slider-fill-direction: to right;
  }
  .en-range:dir(rtl) { --_en-slider-fill-direction: to left; }
  .en-range-row[data-orientation='vertical'] > .en-range { --_en-slider-fill-direction: to top; }
  @media (hover: hover) {
    .en-range:enabled:not([aria-disabled='true']):hover {
      --_en-slider-thumb-border: var(--en-slider-hover-thumb-border-color, var(--_en-source-slider-hover-thumb-border-color, var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${z(`--en-color-action`)}))));
      --_en-slider-thumb-paint: var(--en-slider-hover-thumb-background, var(--_en-source-slider-hover-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${z(`--en-color-action`)}))));
      --_en-slider-fill-paint: var(--en-slider-hover-fill-background, var(--_en-source-slider-hover-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
    }
  }
  .en-range:enabled:not([aria-disabled='true']):active {
    --_en-slider-thumb-border: var(--en-slider-pressed-thumb-border-color, var(--_en-source-slider-pressed-thumb-border-color, var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${z(`--en-color-action`)}))));
    --_en-slider-thumb-paint: var(--en-slider-pressed-thumb-background, var(--_en-source-slider-pressed-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${z(`--en-color-action`)}))));
    --_en-slider-fill-paint: var(--en-slider-pressed-fill-background, var(--_en-source-slider-pressed-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
  }
  @media (hover: hover) {
    .en-range:enabled:not([aria-disabled='true']):hover:active {
      --_en-slider-thumb-paint: var(--en-slider-hover-pressed-thumb-background, var(--_en-source-slider-hover-pressed-thumb-background, var(--en-slider-pressed-thumb-background, var(--_en-source-slider-pressed-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${z(`--en-color-action`)}))))));
      --_en-slider-fill-paint: var(--en-slider-hover-pressed-fill-background, var(--_en-source-slider-hover-pressed-fill-background, var(--en-slider-pressed-fill-background, var(--_en-source-slider-pressed-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))))));
    }
  }
  .en-range:disabled {
    opacity: var(--en-slider-disabled-opacity, var(--_en-source-slider-disabled-opacity, 1));
    --_en-slider-track-shadow: var(--en-slider-disabled-track-shadow, var(--_en-source-slider-disabled-track-shadow, var(--en-slider-track-shadow, var(--_en-source-slider-track-shadow, none))));
    --_en-slider-track-paint: var(--en-slider-disabled-track-background, var(--_en-source-slider-disabled-track-background, var(--en-slider-track-background, var(--_en-source-slider-track-background, ${z(`--en-color-boundary`)}))));
    --_en-slider-disabled-fill-paint: var(--en-slider-disabled-fill-background, var(--_en-source-slider-disabled-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
    --_en-slider-fill-paint: color-mix(in srgb, var(--_en-slider-disabled-fill-paint) calc(100% * clamp(0, var(--en-slider-disabled-fill-opacity, var(--_en-source-slider-disabled-fill-opacity, 1)), 1)), var(--_en-slider-track-paint));
  }
  @supports selector(input::-webkit-slider-thumb) {
    .en-range { appearance: none; background: none; cursor: pointer; }
    .en-range::-webkit-slider-runnable-track { ${ui} }
    .en-range::-webkit-slider-thumb { appearance: none; ${di} margin-block-start: calc((${ci} - ${li}) / 2); }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-webkit-slider-thumb { ${pi} }
    @media (hover: hover) { .en-range:enabled:not([aria-disabled='true']):hover::-webkit-slider-thumb { box-shadow: var(--en-slider-thumb-hover-shadow, var(--_en-source-slider-thumb-hover-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); } }
    .en-range:enabled:not([aria-disabled='true']):focus-visible::-webkit-slider-thumb { box-shadow: var(--en-slider-thumb-focus-shadow, var(--_en-source-slider-thumb-focus-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); }
    .en-range:disabled::-webkit-slider-thumb { ${fi} }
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
    .en-range::-moz-range-track { ${ui} }
    .en-range::-moz-range-progress { background: transparent; border: 0; }
    .en-range::-moz-range-thumb { ${di} }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-moz-range-thumb { ${pi} }
    @media (hover: hover) { .en-range:enabled:not([aria-disabled='true']):hover::-moz-range-thumb { box-shadow: var(--en-slider-thumb-hover-shadow, var(--_en-source-slider-thumb-hover-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); } }
    .en-range:enabled:not([aria-disabled='true']):focus-visible::-moz-range-thumb { box-shadow: var(--en-slider-thumb-focus-shadow, var(--_en-source-slider-thumb-focus-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); }
    .en-range:disabled::-moz-range-thumb { ${fi} }
    @media (forced-colors: active) {
      .en-range::-moz-range-track { background: ButtonText; box-shadow: none; }
      .en-range::-moz-range-thumb { background: Highlight; border-color: Highlight; box-shadow: none; }
      .en-range:disabled::-moz-range-thumb { background: GrayText; border-color: GrayText; box-shadow: none; }
      .en-range:focus-visible::-moz-range-thumb { outline-color: CanvasText; }
      .en-range:enabled:not([aria-disabled='true']):is(:hover, :focus-visible)::-moz-range-thumb { box-shadow: none; }
    }
  }
  .en-range:disabled { cursor: default; }
   .en-range::-webkit-slider-thumb { transition: background-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, border-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, box-shadow var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, scale clamp(0ms, var(--en-slider-thumb-release-duration, 80ms), 200ms) ${z(`--en-ease-standard`)}; }
   .en-range:not(:disabled):active::-webkit-slider-thumb { scale: clamp(.9, var(--en-slider-thumb-pressed-scale, 1), 1.25); transition-duration: var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), clamp(0ms, var(--en-slider-thumb-press-duration, 80ms), 200ms); }
  @media (prefers-reduced-motion: reduce) {  .en-range::-webkit-slider-thumb { scale: none !important; transition: none !important; } }
  :host([data-press=none])  .en-range::-webkit-slider-thumb { scale: none !important; }

   .en-range::-moz-range-thumb { transition: background-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, border-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, box-shadow var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${z(`--en-ease-standard`)}, scale clamp(0ms, var(--en-slider-thumb-release-duration, 80ms), 200ms) ${z(`--en-ease-standard`)}; }
   .en-range:not(:disabled):active::-moz-range-thumb { scale: clamp(.9, var(--en-slider-thumb-pressed-scale, 1), 1.25); transition-duration: var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), clamp(0ms, var(--en-slider-thumb-press-duration, 80ms), 200ms); }
  @media (prefers-reduced-motion: reduce) {  .en-range::-moz-range-thumb { scale: none !important; transition: none !important; } }
  :host([data-press=none])  .en-range::-moz-range-thumb { scale: none !important; }

`,hi=D`
  .en-link {
    color: ${z(`--en-color-link`)};
    text-decoration: underline;
    text-underline-offset: ${z(`--en-space-0-5`)};
    overflow-wrap: break-word;
  }
  .en-link:not([aria-disabled='true']):active { text-decoration-thickness: .2em; }
  .en-link:visited { color: ${z(`--en-color-link`)}; }
`,gi=D`.en-link[aria-disabled='true'] { color: ${z(`--en-color-text-muted`)}; cursor: default; }`,_i=D`.en-link, .en-link:visited { color: LinkText; }`,vi=B(`--en-input-inline-padding`,B(`--en-control-inline-padding`,z(`--en-space-control-inline`))),yi=Br,bi=D`max(0px, ${yi} - ${X})`,xi=D`max(
  ${z(`--en-space-control-block`)},
  calc((var(--_en-text-control-block-size) - ${z(`--en-font-input-size`)} * ${z(`--en-font-input-line-height`)}) / 2 - ${X})
)`,Si=W(D`
  /* Compute on each consumer so local token/part overrides retain their scope. */
  ${mr(D`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`)}
  ${hr(D`.en-control, .en-button, .en-input, .en-textarea, .en-select`)}
  ${gr(D`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
  /* Field tokens customize inputs without changing action and choice surfaces.
     Family refinements take precedence over shared control defaults. */
  .en-input, .en-textarea, .en-select {
    padding-inline: ${vi};
    background: ${B(`--en-input-background`,B(`--en-control-background`,z(`--en-color-surface`)))};
    color: ${B(`--en-input-color`,B(`--en-control-color`,z(`--en-color-text`)))};
  }
  ${Yn}
  ${hi}
  ${_r(D`:is(.en-button, .en-input, .en-textarea, .en-select, .en-control):is(:disabled, [aria-disabled='true'])`)}
  ${gi}
  .en-input, .en-textarea, .en-select {
    inline-size: 100%;
    font: ${z(`--en-font-input-weight`)} ${z(`--en-font-input-size`)} / ${z(`--en-font-input-line-height`)} ${z(`--en-font-input-family`)}; font-style: ${z(`--en-font-input-style`)}; letter-spacing: ${z(`--en-font-input-tracking`)};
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
    padding-block: ${xi};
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
  .en-input::placeholder, .en-textarea::placeholder { color: ${z(`--en-color-text-muted`)}; opacity: 1; }
  .en-text-input, .en-textarea { padding-block: ${xi}; }
  .en-textarea { resize: block; }
  .en-input[aria-invalid='true'], .en-textarea[aria-invalid='true'], .en-select[aria-invalid='true'], .en-control[data-invalid] {
    border-color: ${z(`--en-color-danger-text`)};
  }
  .en-input:user-invalid, .en-textarea:user-invalid, .en-select:user-invalid { border-color: ${z(`--en-color-danger-text`)}; }
  /* The text-field marker keeps stronger invalid geometry out of other native controls.
     Preserve border + padding on each edge, including scoped padding/base-border tokens. */
  .en-text-input:is([aria-invalid='true'], :user-invalid) {
    border-width: ${zr};
    padding-block: max(0px, calc(${xi} + ${X} - ${zr}));
    padding-inline: max(0px, calc(${vi} + ${X} - ${zr}));
  }
  ${Ur(D`:is(.en-input, .en-textarea, .en-select, .en-number-group)`,D`:is(.en-input, .en-textarea, .en-select)[aria-invalid='true'], :is(.en-input, .en-textarea, .en-select):user-invalid, .en-number-group[data-invalid]`)}
  .en-input-group { display: flex; align-items: stretch; gap: ${z(`--en-space-1`)}; min-inline-size: 0; }
  .en-input-group > .en-input { flex: 1 1 auto; inline-size: 0; min-inline-size: 0; }
  .en-number-group {
    gap: 0;
    padding: 0;
    border: ${X} solid ${B(`--en-input-border-color`,B(`--en-control-border-color`,z(`--en-color-boundary`)))};
    border-radius: ${yi};
    background: ${B(`--en-input-background`,B(`--en-control-background`,z(`--en-color-surface`)))};
  }
  .en-number-group[data-invalid] { border-color: ${B(`--en-input-invalid-border-color`,z(`--en-color-danger-text`))}; }
  ${Wr(D`
    :is(.en-input, .en-textarea, .en-select):where(:not(:disabled):not([aria-disabled='true']):not([data-invalid]):not([aria-invalid='true']):not(:user-invalid)),
    .en-number-group:where(:not([data-invalid]):not([aria-invalid='true']):not([aria-disabled='true']):has(> .en-number-input:enabled:not([aria-disabled='true']):not([aria-invalid='true']):not(:user-invalid)))
  `)}
  .en-number-group > :is(.en-number-input, .en-number-step, button.en-button.en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${X}), ${z(`--en-size-target-min`)}); }
  .en-number-group > .en-number-input { border: 0; border-radius: 0; background: none; appearance: textfield; }
  .en-number-input::-webkit-inner-spin-button, .en-number-input::-webkit-outer-spin-button { appearance: none; margin: 0; }
  .en-number-step {
    flex: none;
    min-inline-size: ${J()};
    padding-inline: ${z(`--en-space-control-block`)};
    border: 0;
    border-inline-start: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)};
    border-radius: 0;
    background: ${z(`--en-color-surface-subtle`)};
    color: ${z(`--en-color-text`)};
  }
  /* Match the frame's override as well as its token. Keep overflow visible so
     consumer-defined outward focus contours remain intact. */
  .en-number-step:not(:disabled):not([aria-disabled='true']):active { background: var(--en-button-pressed-background, ${z(`--en-color-accent-subtle`)}); }
  .en-number-step:last-child { border-start-end-radius: ${bi}; border-end-end-radius: ${bi}; }
  .en-number-step:first-child { border-inline-start: 0; border-inline-end: ${z(`--en-border-width`)} solid ${z(`--en-color-line`)}; border-start-start-radius: ${bi}; border-end-start-radius: ${bi}; }

  .en-color-control { cursor: pointer; padding: ${z(`--en-space-control-block`)}; block-size: var(--_en-text-control-block-size); }
  .en-color-control::-webkit-color-swatch-wrapper { padding: 0; }
  .en-color-control::-webkit-color-swatch { border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)}; border-radius: max(0px, ${z(`--en-radius-control`)} - ${z(`--en-space-control-block`)}); }
  .en-color-control::-moz-color-swatch { border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)}; border-radius: max(0px, ${z(`--en-radius-control`)} - ${z(`--en-space-control-block`)}); }
  ${si}
  .en-checkbox, .en-switch {
    flex: none;
    inline-size: ${B(`--en-choice-size`,z(`--en-size-icon`))};
    block-size: ${B(`--en-choice-size`,z(`--en-size-icon`))};
    margin: 0;
    accent-color: ${z(`--en-color-action`)};
  }
  .en-checkbox {
    appearance: none;
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)};
    background: ${z(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-checkbox { border-radius: ${z(`--en-radius-choice`)}; }
  .en-checkbox:checked, .en-checkbox:indeterminate { background: ${z(`--en-color-action`)}; border-color: ${z(`--en-color-action`)}; }
  .en-checkbox:checked::before {
    content: '';
    box-sizing: border-box;
    inline-size: ${z(`--en-size-choice-mark-inline`)};
    block-size: ${z(`--en-size-choice-mark-block`)};
    /* The check is directional artwork, not an inline-layout edge; never mirror it in RTL. */
    border-right: ${z(`--en-size-choice-mark-stroke`)} solid ${z(`--en-color-on-action`)};
    border-bottom: ${z(`--en-size-choice-mark-stroke`)} solid ${z(`--en-color-on-action`)};
    transform: rotate(45deg);
  }
  .en-checkbox:indeterminate::before { content: ''; inline-size: ${z(`--en-size-choice-mark-block`)}; block-size: 0; border: 0; border-block-end: ${z(`--en-size-choice-mark-stroke`)} solid ${z(`--en-color-on-action`)}; transform: none; }
  .en-checkbox:disabled { cursor: default; background: ${z(`--en-color-surface-subtle`)}; border-color: ${z(`--en-color-boundary`)}; }
  .en-checkbox:disabled::before { border-color: ${z(`--en-color-text-muted`)}; }
  .en-switch {
    position: relative;
    appearance: none;
    box-sizing: border-box;
    inline-size: ${B(`--en-switch-inline-size`,z(`--en-size-switch-inline`))};
    block-size: ${B(`--en-switch-block-size`,z(`--en-size-switch-block`))};
    border: ${z(`--en-border-width`)} solid ${z(`--en-color-boundary`)};
    border-radius: ${z(`--en-radius-pill`)};
    background: ${z(`--en-color-surface-subtle`)};
    cursor: pointer;
  }
  .en-switch::before {
    content: '';
    pointer-events: none;
    position: absolute;
    inset-block-start: ${z(`--en-space-switch-inset`)};
    inset-inline-start: ${z(`--en-space-switch-inset`)};
    --_en-switch-thumb-inline: ${B(`--en-switch-thumb-size`,z(`--en-size-switch-thumb`))};
    inline-size: var(--_en-switch-thumb-inline);
    block-size: ${B(`--en-switch-thumb-size`,z(`--en-size-switch-thumb`))};
    border-radius: ${z(`--en-radius-pill`)};
    background: ${z(`--en-color-text-muted`)};
    transition: inset-inline-start var(--_en-press-duration, ${z(`--en-duration-fast`)}) ${z(`--en-ease-standard`)}, inline-size var(--_en-press-duration, ${z(`--en-duration-fast`)}) ${z(`--en-ease-standard`)};
  }
  .en-switch:checked { background: ${z(`--en-color-action`)}; border-color: ${z(`--en-color-action`)}; }
  .en-switch:checked::before { inset-inline-start: calc(100% - var(--_en-switch-thumb-inline) - ${z(`--en-space-switch-inset`)}); background: ${z(`--en-color-on-action`)}; }
  .en-switch:not(:disabled):is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: clamp(0px, var(--en-switch-thumb-pressed-size, var(--en-switch-thumb-size, ${z(`--en-size-switch-thumb`)})), calc(100% - 2 * ${z(`--en-space-switch-inset`)})); }
  @media (prefers-reduced-motion: reduce) { .en-switch:is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: var(--en-switch-thumb-size, ${z(`--en-size-switch-thumb`)}); transition: none; } }
  :host([data-press=none]) .en-switch:is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: var(--en-switch-thumb-size, ${z(`--en-size-switch-thumb`)}); }
  .en-switch:disabled { cursor: default; border-color: ${z(`--en-color-boundary`)}; background: ${z(`--en-color-surface-subtle`)}; }
  :is(.en-checkbox, .en-switch):not(:disabled):active { border-color: ${z(`--en-color-action-pressed`)}; }
  .en-switch:disabled::before { background: ${z(`--en-color-text-muted`)}; }
  .en-range { inline-size: 100%; min-inline-size: ${z(`--en-size-target-min`)}; min-block-size: ${J()}; margin: 0; accent-color: ${z(`--en-color-action`)}; }
  .en-range-row { display: flex; align-items: center; gap: ${z(`--en-space-3`)}; min-inline-size: 0; }
  .en-range-row > .en-range { flex: 1 1 auto; inline-size: 0; }
  .en-range-row[data-editable] { flex-wrap: wrap; }
  .en-range-row > .en-range-editor {
    flex: 0 1 calc(3 * ${z(`--en-size-control-min`)});
    inline-size: calc(3 * ${z(`--en-size-control-min`)});
    min-inline-size: min(100%, ${z(`--en-size-target-min`)});
    font-variant-numeric: tabular-nums;
  }
  /* The value axis alone becomes vertical. Labels, output and number editing
     retain the surrounding writing direction and normal text layout. */
  .en-range-row[data-orientation='vertical'] { flex-direction: column; flex-wrap: nowrap; }
  .en-range-row[data-orientation='vertical'] > .en-range {
    writing-mode: vertical-lr;
    direction: rtl;
    flex: none;
    inline-size: ${B(`--en-slider-length`,z(`--en-size-range-length`))};
    min-inline-size: ${J()};
    block-size: ${J()};
  }
  .en-range-row[data-orientation='vertical'] > .en-range-editor {
    flex: none;
    inline-size: min(100%, calc(3 * ${z(`--en-size-control-min`)}));
  }
  .en-range-error[data-pending] { visibility: hidden; }
  .en-range-row > output { flex: none; font-variant-numeric: tabular-nums; color: ${z(`--en-color-text`)}; }
  ${V(D`.en-checkbox`,D`.en-checkbox:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-checkbox)`,K.checkbox)}
  ${V(D`.en-switch`,D`.en-switch:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-switch)`,K.switch)}
  ${V(D`.en-select`,D`.en-select:not(:disabled):not([data-press='none']):active`,K.select)}
  ${V(D`.en-number-step`,D`.en-number-step:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,K[`number-step`])}
  ${$n}
  ${tr}
  ${U(D`.en-number-group > .en-number-input`,{family:`input`,inset:!0,halo:!1})}
  ${U(D`.en-number-group > .en-number-step`,{family:`button`,inset:!0,halo:!1})}
  ${mi}
  @media (any-pointer: coarse) {
    ${mr(D`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`,!0)}
    ${vr(D`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-range`)}
    .en-range-row[data-orientation='vertical'] > .en-range { min-inline-size: ${J(!0)}; }
    ${gr(D`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
    .en-color-control { block-size: var(--_en-text-control-block-size); }
    ${yr(D`.en-icon-button, .en-number-step`)}
    .en-number-group > :is(.en-number-input, .en-number-step, button.en-button.en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${X}), ${q(!0)}); }
  }
  @media (prefers-reduced-motion: reduce) { ${br(D`.en-button, .en-switch::before`)} }
  @media (forced-colors: active) {
    ${xr(D`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-number-group`)}
    ${_i}
    ${Sr(D`:is(.en-button, .en-control, .en-input, .en-textarea, .en-select):is(:disabled, [aria-disabled='true']), .en-link[aria-disabled='true']`)}
    ${Qn}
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
  ${pr}
`),Ci=B(`--en-option-list-radius`,B(`--en-overlay-radius`,z(`--en-radius-container`))),wi=D`max(${B(`--en-option-list-padding`,B(`--en-overlay-padding`,z(`--en-space-1`)))}, ${H({family:`option`,inset:!0})})`;W(D`
  .en-select { min-inline-size: 0; max-inline-size: 100%; white-space: nowrap; text-overflow: ellipsis; }
  .en-select > button { display: none; }
  /* Styling the closed control does not replace its OS picker. Keep this
     fallback outside base-select; ordinary select pseudos are not portable. */
  @supports selector(:has(> .en-select)) {
    @supports not ((appearance: base-select) and selector(::picker(select))) {
      .en-select {
        -webkit-appearance: none;
        appearance: none;
        padding-inline-end: calc(${vi} + ${z(`--en-size-icon`)} + ${z(`--en-space-icon-label`)});
        min-block-size: max(var(--_en-text-control-block-size), calc(${z(`--en-size-icon`)} + 2 * ${z(`--en-space-control-block`)} + 2 * ${z(`--en-border-width`)}));
      }
      .en-field-focus-frame:has(> .en-select)::before {
        content: '';
        position: absolute;
        z-index: 1;
        inset-inline-end: calc(${vi} + ${z(`--en-border-width`)});
        inset-block-start: 50%;
        translate: 0 -50%;
        inline-size: ${z(`--en-size-icon`)};
        block-size: ${z(`--en-size-icon`)};
        color: ${z(`--en-color-text-muted`)};
        background-color: currentColor;
        mask: ${Gr} center / contain no-repeat;
        pointer-events: none;
      }
      @media (forced-colors: active) {
        .en-field-focus-frame:has(> .en-select)::before { forced-color-adjust: none; color: ButtonText; }
        .en-field-focus-frame:has(> .en-select:disabled)::before { color: GrayText; }
      }
    }
  }
  @supports (appearance: base-select) and selector(::picker(select)) {
    .en-select, .en-select::picker(select) { appearance: ${B(`--en-select-appearance`,D`base-select`)}; }
    .en-select { align-items: center; gap: ${z(`--en-space-icon-label`)}; }
    /* Give the browser-owned label a shrinkable box separate from the caret.
       The implicit select button's anonymous text cannot be truncated reliably. */
    .en-select > button { all: unset; display: block; flex: 1; min-inline-size: 0; }
    .en-select selectedcontent { display: block; min-inline-size: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .en-select::picker(select) {
      padding: ${wi};
      border: ${z(`--en-border-width`)} solid ${B(`--en-option-list-border-color`,B(`--en-overlay-border-color`,z(`--en-color-boundary`)))};
      border-radius: ${Ci};
      background: ${B(`--en-option-list-background`,B(`--en-overlay-background`,z(`--en-color-surface-raised`)))};
      color: ${B(`--en-option-list-color`,B(`--en-overlay-color`,z(`--en-color-text`)))};
      box-shadow: ${B(`--en-option-list-shadow`,z(`--en-shadow-overlay`))};
      max-block-size: min(${B(`--en-option-list-max-block-size`,B(`--en-overlay-max-block-size`,z(`--en-layout-panel-preferred`)))}, calc(100dvh - ${z(`--en-space-8`)}));
      overflow: auto;
    }
    ${ai(D`.en-select`,D`.en-select:open`,D`.en-select:not(:open)`,`fade`,D`::picker(select)`)}
    .en-select option {
      white-space: normal; overflow-wrap: anywhere;
      position: relative;
      min-block-size: ${J()};
      padding: ${B(`--en-option-block-padding`,z(`--en-space-control-block`))} ${B(`--en-option-inline-padding`,z(`--en-space-control-inline`))};
      border-radius: ${B(`--en-option-radius`,D`max(0px, ${Ci} - ${wi} - ${z(`--en-border-width`)})`)};
    }
    .en-select option + option { margin-block-start: ${B(`--en-option-list-gap`,D`0px`)}; }
    ${qn({base:D`.en-select option`,selected:D`.en-select option:checked`,hover:D`.en-select option:not(:disabled):hover`,focus:D`.en-select option:not(:disabled):focus-visible`,pressed:D`.en-select option:not(:disabled):active`,disabled:D`.en-select option:disabled`,restBackground:D`transparent`,restColor:B(`--en-option-list-color`,B(`--en-overlay-color`,D`inherit`)),selectedColor:B(`--en-option-list-color`,B(`--en-overlay-color`,z(`--en-color-action-text`))),hoverBackground:z(`--en-color-selected`)})}
    .en-select option:not(:disabled):focus-visible { z-index: 1; }
    @media (hover: hover) { .en-select option:not(:disabled):hover { z-index: 1; } }
    /* Native :active is pressed activation, not the combobox's keyboard candidate. */
    ${Hn(D`.en-select option:not(:disabled):focus-visible`,{family:`option`,inset:!0,restSelector:D`.en-select option`})}
    @media (hover: hover) { ${Hn(D`.en-select option:not(:disabled):hover`,{family:`option`,inset:!0,restSelector:D`.en-select option`})} }
    .en-select::picker-icon {
      content: '';
      inline-size: ${z(`--en-size-icon`)};
      block-size: ${z(`--en-size-icon`)};
      flex: none;
      color: ${z(`--en-color-text-muted`)};
      background-color: currentColor;
      mask: ${Gr} center / contain no-repeat;
    }
    @media (any-pointer: coarse) { .en-select option { min-block-size: ${J(!0)}; } }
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
`);var Ti=W(D`
  .en-field, .en-rating-field { --_en-field-gap: ${B(`--en-field-gap`,z(`--en-space-label-control`))}; }
  .en-field { display: flex; flex-direction: column; min-inline-size: 0; gap: 0; }
  .en-field > :not(:first-child):not(.en-description),
  .en-choice-content > :not(:first-child):not(.en-description) { margin-block-start: var(--_en-field-gap); }
  /* A fieldset legend already separates its first content through its margin. */
  .en-field > .en-legend + :not(.en-description) { margin-block-start: 0; }
  .en-label { display: block; color: ${z(`--en-color-text`)}; font-weight: ${z(`--en-font-label-strong-weight`)}; overflow-wrap: break-word; }
  ${Kr}
  ${$r}
  .en-error { margin: 0; font-size: ${z(`--en-font-ui-size`)}; line-height: ${z(`--en-font-body-line-height`)}; overflow-wrap: break-word; }
  .en-error { color: ${z(`--en-color-danger-text`)}; }
  .en-choice { display: flex; align-items: center; gap: ${z(`--en-space-icon-label`)}; min-block-size: ${J()}; min-inline-size: ${z(`--en-size-target-min`)}; cursor: pointer; }
  .en-choice > :where(.en-label, .en-choice-content) { min-inline-size: 0; }
  .en-choice-content { --_en-field-gap: ${B(`--en-field-gap`,z(`--en-space-control-description`))}; display: flex; flex-direction: column; gap: 0; }
  .en-fieldset { margin: 0; padding: 0; min-inline-size: 0; border: 0; }
  .en-legend { padding: 0; margin-block-end: ${z(`--en-space-label-control`)}; font-weight: ${z(`--en-font-label-strong-weight`)}; }
  .en-form-stack { display: flex; flex-direction: column; gap: ${z(`--en-space-fields`)}; }
  .en-validation-summary { padding: ${z(`--en-space-panel`)}; border: ${z(`--en-border-width`)} solid ${z(`--en-color-danger-text`)}; border-radius: ${z(`--en-radius-container`)}; }
  .en-validation-summary :where(ul, ol) { padding-inline-start: ${z(`--en-space-6`)}; }
  @media (any-pointer: coarse) { .en-choice { min-block-size: ${J(!0)}; min-inline-size: ${q(!0)}; } }
  @media (forced-colors: active) { .en-label, .en-error { color: CanvasText; } .en-validation-summary { border-color: CanvasText; } }
`),Ei=W(D`
  .en-adorned { display:flex !important; align-items:center; border:${X} solid ${B(`--en-input-border-color`,z(`--en-color-boundary`))}; border-radius:${Br}; background:${B(`--en-input-background`,z(`--en-color-surface`))}; --_en-field-bottom-fallback:${B(`--en-input-border-color`,z(`--en-color-boundary`))}; }
  .en-adorned > input { flex:1; min-inline-size:0; border:0; background:transparent; }
  .en-adorned:has(:focus-visible) { outline:var(--en-input-focus-width, ${z(`--en-focus-width`)}) solid var(--en-input-focus-color, ${z(`--en-color-focus`)}); outline-offset:var(--en-input-focus-offset, ${z(`--en-focus-offset`)}); }
  .en-adorned > input:focus-visible { outline:none; box-shadow:none; }
  .en-adorned[data-invalid] { border-color:var(--en-input-invalid-border-color, ${z(`--en-color-danger-text`)}); }
  ${Wr(D`.en-adorned:where(:not([data-invalid]):not([aria-invalid='true']):not([aria-disabled='true']):has(> input:enabled:not([aria-disabled='true']):not([aria-invalid='true']):not(:user-invalid)))`)}
  .en-adorned slot::slotted(*) { margin-inline:${z(`--en-space-2`)}; }
  ${fr(D`.en-adorned`,D`.en-adorned slot[name='help-action']::slotted(*)`,Br,X)}
`),Di=`(width < ${On(`--en-layout-dialog-collapse`)})`,Oi=W(D`
  .en-dialog, .en-drawer, .en-popover, .en-tooltip {
    /* A companion may supply this library-owned source default on the surface.
       Reset it here so nested overlays cannot inherit another surface's width. */
    --_en-source-overlay-max-inline-size: initial;
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: min(${B(`--en-overlay-max-inline-size`,D`var(--_en-source-overlay-max-inline-size, ${z(`--en-layout-form-max`)})`)}, calc(100% - ${z(`--en-space-8`)}));
    max-block-size: ${B(`--en-overlay-max-block-size`,D`calc(100dvh - ${z(`--en-space-8`)})`)};
    padding: ${B(`--en-overlay-padding`,z(`--en-space-panel`))};
    border: ${z(`--en-border-width`)} solid ${B(`--en-overlay-border-color`,z(`--en-color-boundary`))};
    border-radius: ${B(`--en-overlay-radius`,z(`--en-radius-dialog`))};
    background: ${B(`--en-overlay-background`,z(`--en-color-surface-raised`))};
    color: ${B(`--en-overlay-color`,z(`--en-color-text`))};
    font: inherit;
    text-align: start;
    overflow: auto;
    box-shadow: ${z(`--en-shadow-overlay`)};
  }
  ${ai(D`.en-popover[popover]`,D`.en-popover:popover-open`,D`.en-popover[popover]:not(:popover-open)`,`fade`)}
  ${ai(D`.en-tooltip[popover]`,D`.en-tooltip:popover-open`,D`.en-tooltip[popover]:not(:popover-open)`,`fade`)}
  ${oi}
  .en-dialog { position: fixed; inset: 0; margin: auto; box-shadow: ${z(`--en-shadow-dialog`)}; }
  dialog.en-dialog, dialog.en-drawer { flex-direction: column; gap: ${z(`--en-space-4`)}; }
  dialog.en-dialog[open], dialog.en-drawer[open] { display: flex; }
  dialog.en-dialog:not([open]), dialog.en-drawer:not([open]) { display: none; }
  .en-dialog::backdrop, .en-drawer::backdrop { background: ${z(`--en-color-scrim`)}; }
  /* Optional guidance contributes flex items only when native slot content exists.
     The stable description target adds no flex gap of its own. */
  .en-overlay-description, .en-overlay-description > slot { display: contents; }
  .en-overlay-description-fallback,
  .en-overlay-description > slot::slotted(:not([hidden])) { display: block; margin: 0; overflow-wrap: break-word; }
  .en-overlay-description-fallback:empty { display: none; }
  .en-overlay-header, .en-overlay-footer { display: flex; align-items: center; flex-wrap: wrap; gap: ${z(`--en-space-3`)}; min-inline-size: 0; }
  .en-overlay-header { justify-content: space-between; }
  .en-overlay-footer { justify-content: flex-end; gap: ${z(`--en-space-actions`)}; }
  .en-overlay-header > slot, .en-overlay-footer > slot { display: contents; }
  .en-overlay-body {
    --_en-overlay-focus-clearance: ${Bn};
    min-inline-size: 0;
    min-block-size: 0;
    /* Expand the scrollport without moving content or changing the surrounding gaps. */
    margin: calc(0px - var(--_en-overlay-focus-clearance));
    padding: var(--_en-overlay-focus-clearance);
    scroll-padding: var(--_en-overlay-focus-clearance);
    overflow: auto;
  }
  .en-overlay-close { margin-inline-start: auto; }
  .en-popover { position: fixed; display: flex; flex-direction: column; margin: 0; row-gap: ${z(`--en-space-4`)}; border-radius: ${B(`--en-overlay-radius`,z(`--en-radius-container`))}; }
  [popover].en-popover:not(:popover-open), [popover].en-tooltip:not(:popover-open) { display: none; }
  .en-tooltip { position: fixed; inline-size: max-content; margin: 0; row-gap: ${z(`--en-space-2`)}; padding: ${B(`--en-overlay-padding`,z(`--en-space-2`))}; border-radius: ${B(`--en-overlay-radius`,z(`--en-radius-control`))}; overflow-wrap: break-word; }
  .en-overlay-content { display:contents; }
  [data-arrow].en-popover, [data-arrow].en-tooltip { overflow:visible; padding:0; }
  [data-arrow] > .en-overlay-content {
    display:flex; flex-direction:column; gap:inherit; min-block-size:0; min-inline-size:0;
    max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${B(`--en-overlay-padding`,z(`--en-space-panel`))};
  }
  .en-tooltip[data-arrow] > .en-overlay-content { display:block; padding:${B(`--en-overlay-padding`,z(`--en-space-2`))}; }
  .en-overlay-arrow {
    position:absolute; width:calc(2 * ${B(`--en-overlay-arrow-size`,z(`--en-space-2`))});
    height:${B(`--en-overlay-arrow-size`,z(`--en-space-2`))};
    overflow:visible; pointer-events:none; visibility:hidden; transform-origin:50% 0;
    fill:${B(`--en-overlay-background`,z(`--en-color-surface-raised`))};
    stroke:${B(`--en-overlay-border-color`,z(`--en-color-boundary`))}; stroke-width:${z(`--en-border-width`)};
  }
  @media (forced-colors:active) { .en-overlay-arrow { fill:Canvas; stroke:CanvasText; } }
  /* An outside separator is clipped at viewport-flush edges, even for a drawer
     that fills the whole viewport. Keep it separate from the immediate focus cue. */
  :where(.en-drawer) { outline: ${z(`--en-border-width`)} solid ${B(`--en-overlay-border-color`,z(`--en-color-boundary`))}; outline-offset: 0; }
  ${U(D`:where(.en-dialog, .en-drawer)`,{family:`overlay`,baseShadow:z(`--en-shadow-dialog`),baseTransitions:ii})}
  ${U(D`.en-popover`,{family:`overlay`,baseShadow:z(`--en-shadow-overlay`),baseTransitions:ii})}
  .en-drawer {
    position: fixed;
    margin: 0;
    inset: auto;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: min(${B(`--en-overlay-max-inline-size`,z(`--en-layout-form-max`))}, 100%);
    max-inline-size: 100%;
    block-size: 100%;
    max-block-size: 100%;
    border-radius: 0;
    border-width: 0;
    box-shadow: ${z(`--en-shadow-dialog`)};
  }
  .en-drawer[data-placement='start'] { inset-inline-end: auto; inset-inline-start: 0; }
  .en-drawer[data-placement='left'] { inset-inline: auto; left: 0; right: auto; }
  .en-drawer[data-placement='right'] { inset-inline: auto; left: auto; right: 0; }
  .en-drawer[data-placement='top'], .en-drawer[data-placement='bottom'] { inset-inline: 0; inline-size: 100%; block-size: auto; max-block-size: ${B(`--en-overlay-max-block-size`,D`calc(100dvh - ${z(`--en-space-8`)})`)}; }
  .en-drawer[data-placement='top'] { inset-block-start: 0; inset-block-end: auto; }
  .en-drawer[data-placement='bottom'] { inset-block-start: auto; inset-block-end: 0; }
  @media (forced-colors: active) {
    .en-dialog, .en-drawer, .en-popover, .en-tooltip { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-drawer) { outline-color: CanvasText; }
    :where(.en-dialog, .en-drawer, .en-popover):focus-visible { outline-color: Highlight; }
  }
`);function ki(e){return g`
    <dialog class=${e.surfaceClass} part=${e.surfacePart??`surface`} data-placement=${e.placement}
      role=${e.kind??`dialog`} aria-describedby="en-overlay-description"
      aria-labelledby="en-overlay-heading" closedby=${e.closedBy}
      inert @beforetoggle=${Rr} @cancel=${e.cancel} @close=${e.close}
      @pointerdown=${e.pointerDown} @pointerup=${e.pointerUp}
      @pointercancel=${e.pointerCancel} @keydown=${e.keyDown}>
      <div class="en-overlay-header" part="header">
        <h2 class="en-heading-small" id="en-overlay-heading" part="heading"><slot name="label">${e.label}</slot></h2>
        ${e.dismissible?g`
          <en-button class="en-overlay-close" variant="ghost" icon-only size="inherit"
            exportparts="control:close" @click=${e.dismiss}>
            <en-icon slot="prefix" name="close" size="inherit"></en-icon>
            <span slot="label">${e.closeLabel}</span>
          </en-button>
        `:null}
      </div>
      <div id="en-overlay-description" class="en-overlay-description" part="description"><slot name="description"><span class="en-overlay-description-fallback">${e.description||y}</span></slot></div>
      <div class="en-overlay-body" part="body">${e.body??g`<slot></slot>`}</div>
      ${e.footer===y?y:g`<div class="en-overlay-footer" part="footer">${e.footer??g`<slot name="footer"></slot>`}</div>`}
    </dialog>`}function Ai(e,t,n){return!(!e.isConnected||!n?.isConnected||Dr(e)?.getElementById(t)!==n||n.disabled||n.loading||n.matches(`:disabled,[aria-disabled="true"]`))}function ji(e,t){return e?.defaultPrevented||!t?!1:(e?.preventDefault(),!0)}var Mi=class{host;options;#e=null;#t=``;#n;#r=null;#i={};#a={};constructor(e,t){this.host=e,this.options=t,e.addController(this)}hostConnected(){this.hostUpdated()}hostUpdated(){if(!this.host.isConnected)return;let e=Dr(this.host),t=typeof this.options.id()==`string`?this.options.id():``;this.#n&&e===this.#e&&t===this.#t||(this.#n?.(),this.#n=void 0,this.#e=e,this.#t=t,this.#n=Ar(e,t,this.accept)),this.sync()}hostDisconnected(){this.#n?.(),this.#n=void 0,this.#e=null,this.#t=``,this.detach()}accept=e=>{let t=this.host.isConnected&&e?.namespaceURI===`http://www.w3.org/1999/xhtml`&&(e.localName===`button`||e.localName===`en-button`)?e:null;t!==this.#r&&(this.detach(),this.#r=t,t&&(this.#i=Object.fromEntries([`aria-haspopup`,`aria-expanded`].map(e=>[e,t.getAttribute(e)])),t.addEventListener(`click`,this.click),this.sync()))};click=e=>{let t=this.#r,n=()=>!!(this.host.isConnected&&t?.isConnected&&t===this.#r&&this.options.id()===this.#t&&Dr(this.host)===this.#e&&this.#e?.getElementById(this.#t)===t&&Ai(this.host,this.#t,t));t&&ji(e,n())&&this.options.activate(t,n)};sync(){if(this.#r)for(let[e,t]of Object.entries({"aria-haspopup":`dialog`,"aria-expanded":String(this.options.open())}))this.#r.getAttribute(e)!==t&&this.#r.setAttribute(e,t),this.#a[e]=t}detach(){let e=this.#r;if(e){e.removeEventListener(`click`,this.click);for(let[t,n]of Object.entries(this.#i))e.getAttribute(t)===this.#a[t]&&(n===null?e.removeAttribute(t):e.setAttribute(t,n))}this.#r=null,this.#i={},this.#a={}}};function Ni(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function Pi(e){if(!e?.isConnected||e.matches(`:disabled, [hidden], [aria-disabled="true"]`))return;let t=e;for(;t;){if(`inert`in t&&(t.inert||t.hidden))return;t=t.parentNode??(`host`in t?t.host:null)}e.getClientRects().length&&e.focus({preventScroll:!0})}function Fi(e,t){for(;t;){if(t===e)return!0;t=`assignedSlot`in t&&t.assignedSlot||t.parentNode||(`host`in t?t.host:null)}return!1}var Ii=class extends j{static properties={for:{type:String,reflect:!0},kind:{reflect:!0},description:{},initialFocus:{attribute:`initial-focus`},open:{type:Boolean,reflect:!0,noAccessor:!0},label:{type:String,useDefault:!0},closeLabel:{type:String,attribute:`close-label`,useDefault:!0},closedBy:{type:String,attribute:`closedby`,reflect:!0,noAccessor:!0},dismissible:{type:Boolean},backdropDismiss:{type:Boolean,attribute:`backdrop-dismiss`,noAccessor:!0},presentation:{type:String,reflect:!0},responsiveQuery:{type:String,attribute:`responsive-query`}};static styles=[G,Un,Si,Oi];#e=!1;#t=0;#n=0;#r=0;#i=!1;#a=null;#o=null;#s=null;#c=new Mi(this,{id:()=>this.for,open:()=>this.#r?this.#i:this.open,activate:(e,t)=>{let n=!this.triggerToggles||!this.open;this.requestOpen(n,`trigger`,t)===`committed`&&n&&this.open&&t()&&(this.#s={element:e,revision:this.#n})}});#l=null;#u=`close-request`;#d=`closerequest`;#f=null;#p=``;#m=!1;get open(){return this.#e}set open(e){let t=this.#e;this.#s=null,this.#e=!!e,this.#t++,this.#n++,this.#e&&!this.dialog?.open&&(this.#i=!1),this.requestUpdate(`open`,t)}get closedBy(){return this.#d}set closedBy(e){let t=this.#d;this.#d=e===`any`||e===`none`?e:`closerequest`,this.requestUpdate(`closedBy`,t),this.requestUpdate(`backdropDismiss`,t===`any`)}get backdropDismiss(){return this.closedBy===`any`}set backdropDismiss(e){this.closedBy=e?`any`:`closerequest`}constructor(){super(),this.for=``,this.kind=`dialog`,this.description=``,this.initialFocus=``,this.label=``,this.closeLabel=`Close`,this.dismissible=!0,this.presentation=`dialog`,this.responsiveQuery=Di}show(e=`programmatic`){return this.requestOpen(!0,e)}hide(e=`programmatic`){return this.requestOpen(!1,e)}requestOpen(e,t,n){if(e===this.open)return`unchanged`;let r=this.open,i=this.#i;this.#r++;try{return R(this,{previous:r,proposed:e,reason:t,canCommit:n,getRevision:()=>this.#t,stage:e=>{this.#e=e,e&&!this.dialog?.open&&(this.#i=!1)},rollback:t=>{this.#e=t,this.#i=i,this.requestUpdate(`open`,e)},commit:()=>{this.#s=null,this.#n++,this.requestUpdate(`open`,r)}})}finally{this.#r--,this.#r||this.requestUpdate(`open`,r)}}get triggerToggles(){return!1}get openRevision(){return this.#n}get surfaceClass(){return this.#m?`en-drawer`:`en-dialog`}get placement(){return this.#m?`bottom`:``}get dialog(){return this.renderRoot?.querySelector(`dialog`)??null}get effectiveClosedBy(){return this.dismissible?this.closedBy:`none`}get supportsNativeClosedBy(){let e=this.ownerDocument?.defaultView?.HTMLDialogElement?.prototype;return e!==void 0&&`closedBy`in e}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observePresentation(),this.updateComplete.then(()=>{this.isConnected&&this.syncDialog()})}disconnectedCallback(){this.#i=!1,this.dialog?.close(),this.#a=null,this.#o=null,this.#s=null,this.#l=null,this.stopObservingPresentation(),super.disconnectedCallback()}updated(e){this.observePresentation(),this.syncDialog()}observePresentation(){let e=this.ownerDocument?.defaultView;if(!this.isConnected||!e?.matchMedia)return;if(this.presentation!==`responsive`){this.stopObservingPresentation(),this.setCompactPresentation(!1);return}let t=this.responsiveQuery.trim()||Di;this.#f&&this.#p===t||(this.stopObservingPresentation(),this.#p=t,this.#f=e.matchMedia(t),this.#f.addEventListener(`change`,this.#h),this.setCompactPresentation(this.#f.matches))}stopObservingPresentation(){this.#f?.removeEventListener(`change`,this.#h),this.#f=null,this.#p=``}setCompactPresentation(e){let t=this.#m;t!==e&&(this.#m=e,this.requestUpdate(`compactPresentation`,t))}#h=e=>{this.setCompactPresentation(e.matches)};syncDialog(){let e=this.dialog;if(!(!e||!this.isConnected||this.#r)){if(this.#i&&!e.open)this.reconcileNativeClose();else if(this.open&&!e.open){let t=Ni(this.ownerDocument);this.#o=t&&`focus`in t?t:null;let n=this.#s;this.#s=null,this.#a=n?.revision===this.#n&&n.element.isConnected?n.element:this.#o,Lr(e,!0),e.showModal();let r=this.initialFocus?[...this.querySelectorAll(`[id]`)].find(e=>e.id===this.initialFocus):null;r&&!r.matches(`[disabled], [hidden], [inert]`)&&!r.closest(`[hidden], [inert]`)&&r.focus({preventScroll:!0}),this.#i=!0}else if(!this.open&&e.open){let t=Ni(this.ownerDocument),n=t===this||Fi(e,t);this.#i=!1,e.close(),Lr(e,!1),n&&Pi(this.#a),this.#a=null,this.#o=null}}}#g=e=>{e.preventDefault();let t=this.#u;this.#u=`close-request`,this.effectiveClosedBy!==`none`&&(t!==`backdrop`||this.effectiveClosedBy===`any`)&&this.hide(t)};#_=()=>{this.isConnected&&this.#i&&!this.dialog?.open&&this.reconcileNativeClose()};reconcileNativeClose(){this.#i=!1,this.dialog&&Lr(this.dialog,!1),this.open=!1;let e=Ni(this.ownerDocument);(e===this.#o||e===this.ownerDocument.body||e===this.dialog)&&Pi(this.#a),this.#a=null,this.#o=null}#v(e){let t=this.dialog;if(!t||e.target!==t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}#y=e=>{let t=this.#v(e);this.#l=t&&e.isPrimary&&e.button===0?e.pointerId:null,this.#u=t?`backdrop`:`close-request`};#b=e=>{let t=this.#l===e.pointerId&&this.#v(e);this.#l=null,this.#u=t?`backdrop`:`close-request`,t&&this.effectiveClosedBy===`any`&&!this.supportsNativeClosedBy&&this.hide(`backdrop`),queueMicrotask(()=>{this.#u=`close-request`})};#x=()=>{this.#l=null,this.#u=`close-request`};#S=e=>{e.key===`Escape`&&!e.defaultPrevented&&(this.#u=`escape`)};get dialogView(){return{kind:this.kind===`alertdialog`?`alertdialog`:`dialog`,description:this.description,surfaceClass:this.surfaceClass,placement:this.#m?`bottom`:this.placement,label:this.label,closeLabel:this.closeLabel,dismissible:this.dismissible,closedBy:this.supportsNativeClosedBy?this.effectiveClosedBy:`closerequest`,cancel:this.#g,close:this.#_,dismiss:()=>this.hide(`close-button`),pointerDown:this.#y,pointerUp:this.#b,pointerCancel:this.#x,keyDown:this.#S}}render(){return ki(this.dialogView)}},Li=class extends Ii{static properties={...Ii.properties,placement:{type:String,reflect:!0,noAccessor:!0}};#e=`end`;get placement(){return this.#e}set placement(e){let t=this.#e;this.#e=[`start`,`end`,`left`,`right`,`top`,`bottom`].includes(e)?e:`end`,this.requestUpdate(`placement`,t)}get surfaceClass(){return`en-drawer`}},Ri={bold:_`<path d="M7 4h6a4 4 0 0 1 0 8H7V4Zm0 8h7a4 4 0 0 1 0 8H7v-8Z" />`,italic:_`<path d="M10 4h9M5 20h9M15 4 9 20" />`,underline:_`<path d="M6 3v8a6 6 0 0 0 12 0V3M4 21h16" />`,"align-start":_`<path d="M4 5h16M4 10h10M4 15h16M4 20h10" />`,"align-center":_`<path d="M4 5h16M7 10h10M4 15h16M7 20h10" />`,"align-end":_`<path d="M4 5h16M10 10h10M4 15h16M10 20h10" />`,heading:_`<path d="M5 4v16M19 4v16M5 12h14" />`,paragraph:_`<path d="M13 4H9a5 5 0 0 0 0 10h4M13 4v16M18 4v16M9 4h12" />`,"bullet-list":_`<circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /><path d="M9 6h12M9 12h12M9 18h12" />`,"ordered-list":_`<path d="m3 4 1-1v6M3 9h3M3 15a1.5 1.5 0 0 1 3 0c0 1-3 3-3 4h3M10 6h11M10 12h11M10 18h11" />`,link:_`<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2" />`,unlink:_`<path d="m12 5 2-2a4 4 0 0 1 6 6l-2 2M6 13l-2 2a4 4 0 0 0 6 6l2-2M3 3l18 18" />`,undo:_`<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12" transform="translate(0 -2)" />`,redo:_`<path d="m15 4 6 6-6 6M21 10H10a6 6 0 0 0 0 12" transform="translate(0 -2)" />`,file:_`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" />`,calendar:_`<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M7 3v4m10-4v4M3 11h18"></path>`,check:_`<path d="m5 12 4 4L19 6" />`,plus:_`<path d="M12 5v14M5 12h14" />`,close:_`<path d="m6 6 12 12M18 6 6 18" />`,"chevron-left":_`<path d="m15 6-6 6 6 6" />`,"chevron-right":_`<path d="m9 6 6 6-6 6" />`,"chevron-down":_`<path d="m6 9 6 6 6-6" />`,"arrow-right":_`<path d="M4 12h16m-6-6 6 6-6 6" />`,search:_`<circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" />`,info:_`<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v1" />`,warning:_`<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3v1" />`,sparkles:_`<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3ZM20 2v4m-2-2h4" />`},zi=(e,t)=>g`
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
    role=${t?`img`:y}
    aria-label=${t||y}
    aria-hidden=${t?y:`true`}
  >${Ri[e]??y}</svg>
`;T(customElements,{tagName:`en-drawer`,elementClass:Li,dependencies:[Mr,{tagName:`en-icon`,elementClass:class extends j{static properties={name:{type:String},label:{type:String}};static styles=[G,Kn,ur];constructor(){super(),this.name=`info`,this.label=``}render(){return zi(this.name,this.label)}}}]});var Bi=W(D`
  ${hi}
  ${gi}
  ${U(D`:where(.en-link)`)}
  @media (forced-colors: active) {
    ${_i}
    ${Sr(D`.en-link[aria-disabled='true']`)}
  }
`),Vi=e=>g`
  <a
    class="en-link"
    part="control"
    href=${Y(e.href)}
    target=${Y(e.target)}
    rel=${Y(e.rel||(e.target===`_blank`?`noopener`:void 0))}
    download=${Y(e.download)}
  ><slot name="prefix"></slot><slot></slot><slot name="suffix"></slot></a>
`;T(customElements,{tagName:`en-link`,elementClass:class extends j{static properties={href:{type:String},target:{type:String},rel:{type:String},download:{type:String}};static styles=[G,Gn,Bi];constructor(){super(),this.href=void 0,this.target=void 0,this.rel=``,this.download=void 0}focus(e){this.renderRoot.querySelector(`a`)?.focus(e)}render(){return Vi(this)}}});function Hi(e,t){return t?{...e,flags:{...e.flags,customError:!0},message:t}:e}var Ui=class{host;sync;constraintMessage;message=``;shown=!1;constructor(e,t,n){this.host=e,this.sync=t,this.constraintMessage=n,e.addEventListener(`invalid`,t=>{t.target===e&&(this.shown=!0,e.requestUpdate())})}get error(){return this.message}set error(e){let t=this.message;this.message=String(e??``),this.sync(),this.host.requestUpdate(`error`,t)}get visible(){return this.message||(this.shown?this.constraintMessage():``)}reset(){this.shown=!1,this.host.requestUpdate()}},Wi=class{host;attribute;read;serialize;write;dirty=!1;applying=!1;reflecting=!1;constructor(e,t,n,r,i){this.host=e,this.attribute=t,this.read=n,this.serialize=r,this.write=i}get value(){return this.read(this.host.getAttribute(this.attribute))}set value(e){let t=this.serialize(e);this.reflecting=!0;try{t===null?this.host.removeAttribute(this.attribute):this.host.setAttribute(this.attribute,t)}finally{this.reflecting=!1}this.attributeChanged()}get isDirty(){return this.dirty}markDirty(){this.applying||(this.dirty=!0)}attributeChanged(){this.reflecting||(this.dirty||this.apply(),this.host.requestUpdate())}reset(){this.dirty=!1,this.apply()}apply(e=this.value){let t=this.applying;this.applying=!0;try{this.write(e)}finally{this.applying=t}}},Gi=`data-en-selection-children`,Ki=`en-selection-`,qi={select:`en-select-option`,segmented:`en-segmented-item`,choice:`en-choice-option`,checkbox:`en-choice-option`},Ji=e=>e.replace(/[\t\n\f\r ]+/g,` `).replace(/^ | $/g,``);function Yi(e){return/^en-selection-(?:ssr|client)-(?:0|[1-9]\d*)$/.test(e)}function Xi(e,t){let n=e===`segmented`||e===`checkbox`,r=new Set,i=new Set;return Object.freeze(t.map(t=>{let a=t.attributes,o=e=>Object.prototype.hasOwnProperty.call(a,e);if(t.tagName!==qi[e])throw TypeError(`Expected direct ${qi[e]} children.`);if(!t.key||i.has(t.key))throw TypeError(`Repeated or missing selection child key.`);if(i.add(t.key),!o(`value`)||n&&a.value===``)throw TypeError(`${qi[e]} requires an explicit ${n?`nonempty `:``}value.`);if(r.has(a.value))throw TypeError(`Selection child values must be unique.`);if(r.add(a.value),o(`selected`)||o(`checked`))throw TypeError(`Selection children do not own selected or checked state; set the parent value instead.`);if(o(`slot`)&&!(n&&Yi(a.slot)))throw TypeError(`Selection child slot attributes are reserved for internal label projection.`);if(a.hidden?.toLowerCase()===`until-found`)throw TypeError(`Selection children do not support hidden=until-found.`);if(n&&(t.interactive||Zi(t.tagName,a)))throw TypeError(`Projected choice labels must contain noninteractive content only.`);if(n&&(o(`inert`)||a[`aria-hidden`]?.toLowerCase()===`true`))throw TypeError(`Projected choice roots must not be inert or aria-hidden; use hidden to make a choice unavailable.`);return Object.freeze({key:t.key,value:a.value,label:e===`segmented`?``:Ji(t.text)||Ji(a.label??``),...e===`checkbox`?{description:t.descriptionAssigned?Ji(t.description??``):Ji(t.description??``)||Ji(a.description??``)}:{},disabled:o(`disabled`),hidden:o(`hidden`)})}))}function Zi(e,t){let n=e=>Object.prototype.hasOwnProperty.call(t,e);return[`button`,`input`,`select`,`textarea`,`summary`,`iframe`,`embed`,`object`,`en-button`,`en-checkbox`,`en-switch`,`en-select`,`en-text-field`,`en-toggle-button`].includes(e)||[`button`,`link`,`checkbox`,`radio`,`switch`,`textbox`,`combobox`,`slider`,`spinbutton`].includes(t.role??``)||(e===`a`||e===`area`)&&n(`href`)||(e===`audio`||e===`video`)&&n(`controls`)||n(`tabindex`)||n(`contenteditable`)&&t.contenteditable!==`false`}var Qi=new WeakMap,$i=new WeakMap,ea=class{#e;#t;get projectsContent(){return this.#t===`segmented`||this.#t===`checkbox`}#n=new WeakMap;#r=new Map;#i=0;#a;#o={active:!1,items:[],error:``};#s=!1;#c=!1;#l;constructor(e,t){if(this.#e=e,this.#t=t,Qi.has(e))throw TypeError(`Only one selection child controller can own a host.`);Qi.set(e,this),e.addController(this)}get view(){return this.#o}get initialValue(){return this.#l}prepare(e){if(e.version!==1||e.kind!==this.#t||typeof e.value!=`string`||!Array.isArray(e.items))throw TypeError(`Invalid selection child SSR snapshot.`);let t=new Set,n=new Set;for(let r of e.items){if(!r||typeof r.key!=`string`||!r.key||t.has(r.key)||typeof r.value!=`string`||n.has(r.value)||this.projectsContent&&!r.value||typeof r.label!=`string`||r.description!==void 0&&typeof r.description!=`string`||typeof r.disabled!=`boolean`||typeof r.hidden!=`boolean`)throw TypeError(`Invalid selection child SSR record.`);t.add(r.key),n.add(r.value)}this.#o={active:e.items.length>0,items:e.items.map(e=>Object.freeze({...e})),error:``},this.#s=!0,this.#c=!0,this.#l=e.value,this.#e.requestUpdate()}hostConnected(){let e=this.#e.getAttribute(Gi);if(e!==null&&!this.#s){this.prepare(JSON.parse(e)),this.#c=!1;let t=this.#f();this.#o.items.forEach(e=>{let n=t.find(t=>this.projectsContent?t.getAttribute(`slot`)===`en-selection-${e.key}`&&t.getAttribute(`value`)===e.value:t.getAttribute(`value`)===e.value);if(!n)return;this.#n.set(n,e.key);let r=n.getAttribute(`slot`);this.projectsContent&&r===`en-selection-${e.key}`&&this.#u(n,r)})}this.#s||this.refresh();let t=this.#e.ownerDocument.defaultView?.MutationObserver;t&&(this.#a??=new t(()=>this.refresh()),this.#a.observe(this.#e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[`value`,`label`,`description`,`role`,`alt`,`aria-label`,`disabled`,`hidden`,`selected`,`checked`,`slot`,`tabindex`,`contenteditable`,`href`,`controls`,`inert`,`aria-hidden`]}))}hostUpdated(){this.#s&&(this.#s=!1,this.#e.removeAttribute(Gi)),this.refresh()}hostDisconnected(){this.#a?.disconnect();for(let[e,t]of this.#r)this.#d(e,t)}#u(e,t){$i.set(e,this),this.#r.set(e,t),e.getAttribute(`slot`)!==t&&e.setAttribute(`slot`,t)}#d(e,t){$i.get(e)===this&&(e.getAttribute(`slot`)===t&&e.removeAttribute(`slot`),$i.delete(e)),this.#r.delete(e)}#f(){return[...this.#e.children??[]].filter(e=>e.localName===qi[this.#t])}current(){if(this.#c)return this.#o;let e=this.#f();if(!e.length)return{active:!1,items:[],error:``};try{let t=e.map(e=>{let t=this.#n.get(e);t||(t=`client-${++this.#i}`,this.#n.set(e,t));let n=Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])),r=this.#r.get(e);if(r!==void 0&&$i.get(e)===this){if(n.slot!==r)throw TypeError(`Do not replace or remove an internally owned selection child slot.`);delete n.slot}let i=this.projectsContent&&[...e.querySelectorAll(`*`)].some(e=>Zi(e.localName,Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])))),a=this.#t===`checkbox`?ta([...e.childNodes].map(na)):void 0;return{key:t,tagName:e.localName,attributes:n,text:a?.label??e.textContent??``,description:a?.description,descriptionAssigned:a?.descriptionAssigned,interactive:i}});return{active:!0,items:Xi(this.#t,t),error:``}}catch(e){return{active:!0,items:[],error:e instanceof Error?e.message:String(e)}}}refresh(){if(this.#s)return;let e=this.current(),t=this.#f();for(let[e,n]of this.#r)t.includes(e)||this.#d(e,n);!e.error&&this.projectsContent&&t.forEach((t,n)=>{let r=`${Ki}${e.items[n].key}`;this.#u(t,r)}),JSON.stringify(e)!==JSON.stringify(this.#o)&&(this.#o=e,this.#e.requestUpdate())}};function ta(e){let t=e=>{let n=e.attributes??{};return`hidden`in n||`inert`in n||n[`aria-hidden`]===`true`?``:n[`aria-label`]??n.alt??e.text??(e.children??[]).map(t).join(``)};for(let t of e){if(t.attributes?.slot&&t.attributes.slot!==`description`)throw TypeError(`Checkbox content supports the default label and description slot only.`);let e=t=>!!t.attributes?.slot||(t.children??[]).some(e);if((t.children??[]).some(e))throw TypeError(`Place checkbox description slots directly inside en-choice-option.`)}return{descriptionAssigned:e.some(e=>e.attributes?.slot===`description`),label:e.filter(e=>e.attributes?.slot!==`description`).map(t).join(``),description:e.filter(e=>e.attributes?.slot===`description`).map(t).join(` `)}}function na(e){return e.nodeType===3?{text:e.textContent??``}:e.nodeType===1?{attributes:Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])),children:[...e.childNodes].map(na)}:{}}var ra=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`],ia=class{#e;#t;#n=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get disabled(){return this.#n||(this.#t.disabled?.()??!1)}hostUpdated(){this.sync()}sync(){let{internals:e}=this.#t;if(typeof e.setFormValue!=`function`)return;let t=this.disabled?null:this.#t.value();e.setFormValue(t,this.#t.state?this.#t.state():t);let n=this.#t.control?.()??null;if(n&&(n.disabled=this.disabled),typeof e.setValidity!=`function`)return;if(this.disabled){e.setValidity({});return}let r=this.#t.validate?.();if(r){let t=Object.values(r.flags).some(Boolean);if(t&&!r.message)throw TypeError(`Invalid form state requires a localized validation message.`);e.setValidity(r.flags,t?r.message:``,r.anchor)}else if(n){let t={};for(let e of ra)n.validity[e]&&(t[e]=!0);e.setValidity(t,n.validationMessage,n)}else e.setValidity({})}formDisabled(e){this.#n=e,this.sync(),this.#e.requestUpdate()}formReset(){this.#t.onReset(),this.sync(),this.#e.requestUpdate()}formStateRestore(e,t){this.#t.onRestore?.(e,t),this.sync(),this.#e.requestUpdate()}};function aa(e,t,n,r){if(n===0||t<0)return;let i;switch(e){case`ArrowDown`:i=t+1;break;case`ArrowUp`:i=t-1;break;case`ArrowRight`:i=t+(r?-1:1);break;case`ArrowLeft`:i=t+(r?1:-1);break;case`Home`:i=0;break;case`End`:i=n-1;break;default:return}return(i+n)%n}function oa(e,t=`description`){return g`<div id="description" part=${t} class="en-description"><slot name="description"><span class="en-description-fallback">${e||y}</span></slot></div>`}var sa=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},ca=be(class extends xe{constructor(e){if(super(e),e.type!==C.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Me(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=w(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=w(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=w(i[d],a[m]),ke(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=w(i[f],a[p]),ke(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=sa(o,p,m),u=sa(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=ke(e,i[d]);w(t,a[p]),c[p]=t}else c[p]=w(n,a[p]),ke(e,i[d],n),i[t]=null;p++}else Ne(i[f]),f--}else Ne(i[d]),d++;for(;p<=m;){let t=ke(e,c[m+1]);w(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Ne(e)}return this.ut=o,je(e,c),v}});function la(e,t,n,r,i,a){let o=e.items.filter(e=>!e.hidden);return g`<fieldset class="en-fieldset en-field" part="field" ?disabled=${e.disabled}
      aria-describedby=${e.error?`description child-error`:`description`} aria-invalid=${e.error?`true`:y}>
    <legend class="en-legend en-label" part="label"><slot name="label">${e.label}</slot></legend>
    <div class="en-segmented-control" part="options" @click=${a} @keydown=${n} @focusin=${r} @focusout=${i}>
      ${ca(e.items,e=>e.key??e.value,n=>g`
        <label class="en-segmented-item" part=${[`option`,n===o[0]?`option-start`:`option-joined`,n===o.at(-1)?`option-end`:``,n.value===e.value?`option-selected`:``,e.disabled||n.disabled?`option-disabled`:`option-enabled`].filter(Boolean).join(` `)} data-selected=${n.value===e.value?``:y}
          data-disabled=${e.disabled||n.disabled?``:y} ?hidden=${n.hidden}>
          <input class="en-segmented-input en-sr-only" part="control" type="radio" name=${n.disabled||n.hidden?y:`choice`}
            value=${n.value} ?checked=${n.value===e.value} ?disabled=${e.disabled||n.disabled||n.hidden}
            ?required=${e.required} tabindex=${!e.disabled&&!n.disabled&&!n.hidden&&n.value===e.tabValue?0:-1}
            aria-describedby=${e.error?`description child-error`:`description`} aria-invalid=${e.error?`true`:y} @change=${t}>
          <span class="en-segmented-label" part="option-label" ?data-rich=${n.projected}>${n.projected?g`<slot name=${`${Ki}${n.key}`}></slot>`:n.label||y}</span>
        </label>`)}
    </div>
    ${oa(e.description)}
    ${e.error?g`<p id="child-error" class="en-error" part="error" role="status">${e.error}</p>`:y}
  </fieldset>`}function ua(e,t,n){let r,i=1/0;for(let a=0;a<n.length;a++){let o=n[a],s=Math.max(o.left-e,0,e-o.right),c=Math.max(o.top-t,0,t-o.bottom),l=s*s+c*c;l<i&&(i=l,r=a)}return r}var da=class extends j{static properties={error:{noAccessor:!0},value:{noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},items:{attribute:!1},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},name:{reflect:!0},label:{},description:{},validationText:{attribute:`validation-text`}};static styles=[G,Wn,Ti,ar];static formAssociated=!0;valueDefaults=new Wi(this,`value`,e=>e??``,e=>String(e),e=>{this.value=e});feedback=new Ui(this,()=>{this.formController?.sync()},()=>this.validationMessage);get error(){return this.feedback.error}set error(e){this.feedback.error=e}get visibleError(){return this.feedback.visible}get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=String(e??``)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}model=vn(``);childOptions=new ea(this,`segmented`);hydrationChoice=this.captureHydrationChoice();hydrationRevision=0;removedFocus;signals=new En(this,()=>this.model.view.get());internals=typeof this.attachInternals==`function`?this.attachInternals():void 0;revision=0;fieldsetDisabled=!1;focusedValue;formController=this.internals?new ia(this,{internals:this.internals,value:()=>this.selectedItem&&!this.selectedItem.disabled&&!this.selectedItem.hidden?this.value:null,state:()=>this.value,disabled:()=>this.effectiveDisabled,onReset:()=>{this.feedback.reset(),this.valueDefaults.reset(),this.focusedValue=void 0,this.syncControls()},onRestore:e=>{typeof e==`string`&&(this.value=e),this.syncControls()},validate:()=>Hi({flags:this.childOptions.current().error?{customError:!0}:this.required&&(!this.selectedItem||this.selectedItem.disabled||this.selectedItem.hidden)?{valueMissing:!0}:{},message:this.childOptions.current().error||this.validationText||`Please select an option.`,anchor:this.controls.find(e=>!e.disabled)},this.error)}):void 0;constructor(){super(),this.items=[],this.disabled=!1,this.required=!1,this.name=``,this.label=``,this.description=``,this.validationText=`Please select an option.`}connectedCallback(){this.hydrationRevision=this.revision,super.connectedCallback()}captureHydrationChoice(){if(!this.hasAttribute(`data-en-selection-children`)||!this.shadowRoot)return;let e=[...this.shadowRoot.querySelectorAll(`input[type="radio"]`)];return{value:e.find(e=>e.checked)?.value??``,baseline:e.find(e=>e.defaultChecked)?.value??``}}get effectiveItems(){return this.childOptions.view.active?this.childOptions.view.items.map(e=>({...e,projected:!0})):this.items}currentItems(){let e=this.childOptions.current();return e.active?e.items:this.items}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty(),++this.revision,this.setValue(String(e??``))}setValue(e){let t=this.value;this.model.set(e),this.requestUpdate(`value`,t),this.syncControls(),this.formController?.sync()}get selectedItem(){return this.currentItems()?.find(e=>e.value===this.value)}get effectiveDisabled(){return this.disabled||this.fieldsetDisabled}get controls(){return[...this.renderRoot?.querySelectorAll(`input[type="radio"]`)??[]]}get tabValue(){let e=this.effectiveItems?.filter(e=>!e.disabled&&!e.hidden)??[];return e.find(e=>e.value===this.focusedValue)?.value??e.find(e=>e.value===this.value)?.value??e[0]?.value}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get willValidate(){return this.internals?.willValidate??!1}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.formController?.sync(),this.internals?.checkValidity?.()??!0}reportValidity(){return this.formController?.sync(),this.internals?.reportValidity?.()??!0}focus(e){this.controls.find(e=>e.value===this.tabValue&&!e.disabled)?.focus(e)}formDisabledCallback(e){this.fieldsetDisabled=e,this.formController?.formDisabled(e),this.requestUpdate()}formResetCallback(){this.formController?.formReset()}formStateRestoreCallback(e,t=`restore`){this.formController?.formStateRestore(e,t)}syncControls(){if(this.hydrationChoice&&!this.hasUpdated)return;let e=this.tabValue;for(let t of this.controls)t.checked=t.value===this.value,t.tabIndex=!this.effectiveDisabled&&!t.disabled&&t.value===e?0:-1}propose(e,t){let n=this.currentItems().find(t=>t.value===e);this.effectiveDisabled||!n||n.disabled||n.hidden||(this.valueDefaults.markDirty(),!this.effectiveDisabled&&n&&!n.disabled&&!n.hidden&&R(this,{previous:this.value,proposed:e,reason:t,getRevision:()=>this.revision,stage:e=>this.setValue(e),rollback:e=>this.setValue(e),canCommit:e=>!this.effectiveDisabled&&this.currentItems().some(t=>t.value===e&&!t.disabled&&!t.hidden)}),this.syncControls(),this.requestUpdate())}handleClick=e=>{if(e.defaultPrevented||e.button!==0||e.detail<=0||e.target!==e.currentTarget||this.effectiveDisabled)return;let t=this.controls.flatMap(e=>{let t=e.closest(`label`);if(!t)return[];let n=t.getBoundingClientRect();return n.width>0&&n.height>0?[{control:e,rect:n}]:[]}),n=ua(e.clientX,e.clientY,t.map(({rect:e})=>e)),r=n===void 0?void 0:t[n]?.control;r&&!r.disabled&&(r.focus(),r.click())};handleChange=e=>{let t=e.target;this.focusedValue=t.value,this.propose(t.value,`select`)};handleFocusIn=e=>{let t=e.target;t.type===`radio`&&(this.focusedValue=t.value,this.syncControls())};handleFocusOut=e=>{let t=e.relatedTarget;t&&this.renderRoot.contains(t)||(this.focusedValue=void 0,this.syncControls())};handleKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||this.effectiveDisabled)return;let t=this.controls.filter(e=>!e.disabled),n=t.indexOf(e.target),r=this.ownerDocument.defaultView?.getComputedStyle(this).direction===`rtl`,i=aa(e.key,n,t.length,r);if(i===void 0)return;e.preventDefault();let a=t[i];a&&(this.focusedValue=a.value,this.propose(a.value,`keyboard`),a.focus())};willUpdate(e){super.willUpdate(e);let t=this.hydrationChoice;t&&(this.hydrationChoice=void 0,this.revision===this.hydrationRevision&&this.value===this.childOptions.initialValue&&t.value!==t.baseline&&this.propose(t.value,`hydrate`));let n=this.shadowRoot?.activeElement;n&&this.controls.includes(n)&&(this.removedFocus={control:n,index:this.controls.indexOf(n),root:this.getRootNode()})}updated(e){this.syncControls(),this.formController?.sync();let t=this.removedFocus;if(this.removedFocus=void 0,t&&(!t.control.isConnected||t.control.disabled)&&this.canRecoverFocus(t)){let e=this.controls.filter(e=>!e.disabled&&e.closest(`label`)?.getClientRects().length);e[Math.min(t.index,e.length-1)]?.focus()}}canRecoverFocus(e){let t=this.ownerDocument;if(!this.isConnected||this.effectiveDisabled||this.getRootNode()!==e.root||!t.hasFocus())return!1;let n=this.shadowRoot?.activeElement;if(n&&n!==e.control)return!1;let r=this,i=this.getRootNode();for(;;){let e=i.activeElement,n=e===null||i===t&&(e===t.body||e===t.documentElement);if(e!==r&&!n)return!1;if(i===t)return!0;r=i.host,i=r.getRootNode()}}render(){return la({items:this.effectiveItems,value:this.value,tabValue:this.tabValue,label:this.label,description:this.description,disabled:this.effectiveDisabled,required:this.required,error:this.visibleError||this.childOptions.view.error},this.handleChange,this.handleKeyDown,this.handleFocusIn,this.handleFocusOut,this.handleClick)}},fa=class extends A{staticStyles=new Ft(this);static properties={value:{noAccessor:!0,reflect:!0,useDefault:!0},disabled:{type:Boolean,noAccessor:!0,reflect:!0,useDefault:!0},label:{type:String,noAccessor:!0,reflect:!0,useDefault:!0}};#e=``;get value(){return this.#e}set value(e){let t=this.#e;this.#e=String(e??``),this.getAttribute(`value`)!==this.#e&&this.setAttribute(`value`,this.#e);let n=this.getAttribute(`value`)===this.#e?void 0:Object.assign(Object.create(this.constructor.getPropertyOptions(`value`)),{hasChanged:()=>!0});this.requestUpdate(`value`,t,n)}#t=!1;get disabled(){return this.#t}set disabled(e){let t=this.#t;this.#t=!!e,this.hasAttribute(`disabled`)!==this.#t&&this.toggleAttribute(`disabled`,this.#t),this.requestUpdate(`disabled`,t)}#n=``;get label(){return this.#n}set label(e){let t=this.#n;this.#n=String(e??``),this.getAttribute(`label`)!==this.#n&&this.setAttribute(`label`,this.#n),this.requestUpdate(`label`,t)}},pa={tagName:`en-segmented-item`,elementClass:class extends fa{static styles=D`:host { display: contents; } :host([hidden]) { display: none !important; }`;render(){return g`<slot>${this.label||y}</slot>`}}};T(customElements,{tagName:`en-segmented-control`,elementClass:da,dependencies:[pa]}),T(customElements,pa);function ma(e=``){let t=new L.State(Object.freeze({value:e,draft:e,isComposing:!1,dirty:!1,revision:0,deferredAuthorWrite:!1})),n=e=>{let n=t.get(),r={...n,...e};return r.value===n.value&&r.draft===n.draft&&r.isComposing===n.isComposing&&r.deferredAuthorWrite===n.deferredAuthorWrite?!1:(t.set(Object.freeze({...r,dirty:r.value!==r.draft,revision:n.revision+1})),!0)},r=e=>t.get().isComposing?n({value:e,deferredAuthorWrite:!0}):n({value:e,draft:e,deferredAuthorWrite:!1});return{value:new L.Computed(()=>t.get().value),draft:new L.Computed(()=>t.get().draft),isComposing:new L.Computed(()=>t.get().isComposing),hasDeferredValue:new L.Computed(()=>t.get().deferredAuthorWrite),view:new L.Computed(()=>{let{deferredAuthorWrite:e,...n}=t.get();return Object.freeze(n)}),setValue:r,stageValue:e=>n({value:e}),setDraft:e=>n({draft:e}),startComposition:()=>n({isComposing:!0}),endComposition:e=>{let r=t.get();return n({draft:r.deferredAuthorWrite?r.value:e??r.draft,isComposing:!1,deferredAuthorWrite:!1})},acceptDraft:()=>!t.get().isComposing&&r(t.get().draft),reset:()=>r(e)}}var ha=class{#e;#t;#n=null;#r;#i=!1;#a;#o=new WeakSet;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}hostConnected(){this.#i=!0}hostUpdated(){this.#c(),this.sync()}hostDisconnected(){this.#i=!1,this.#l(),this.#r?.abort(),this.#r=void 0,this.#n=null}sync(){let e=this.#n;if(!e||this.#t.model.isComposing.get())return;let t=this.#t.model.draft.get();e.value!==t&&(this.#a=void 0,e.value=t)}#s(e,t,n){let r=this.#t.model.view.get().revision,i=Object.freeze({value:e,isComposing:t,inputType:n});return this.#t.dispatchInput!==!1&&Sn(this.#e,i),this.#t.onInput?.(i),this.#t.model.view.get().revision===r}#c(){if(!this.#i)return;let e=this.#t.control();if(e===this.#n||(this.#l(),this.#r?.abort(),this.#n=e,!e))return;let t=e.ownerDocument.defaultView?.AbortController??globalThis.AbortController;this.#r=new t;let n={signal:this.#r.signal},r=this.#t.model;if(e.addEventListener(`compositionstart`,()=>{this.#a=void 0,r.startComposition(),r.setDraft(e.value),this.#e.requestUpdate()},n),e.addEventListener(`compositionend`,()=>{let t=e.value,n=r.hasDeferredValue.get();r.endComposition(t),this.#a=t,this.#s(t,!1,`insertCompositionText`)&&!n&&t!==r.value.get()&&this.#t.onCommit?.(t,`compositionend`),this.sync(),this.#e.requestUpdate()},n),e.addEventListener(`input`,t=>{let n=t;n.isComposing&&!r.isComposing.get()&&r.startComposition();let i=e.value;r.setDraft(i);let a=r.isComposing.get(),o=this.#s(i,a,n.inputType??``),s=!a&&i===this.#a;a||(this.#a=void 0),o&&!a&&!s&&i!==r.value.get()&&this.#t.onCommit?.(i,`input`),this.sync(),this.#e.requestUpdate()},n),e.addEventListener(`change`,()=>{r.isComposing.get()||(r.setDraft(e.value),e.value!==r.value.get()&&this.#t.onCommit?.(e.value,`change`),this.sync(),this.#e.requestUpdate())},n),!this.#o.has(e)&&(this.#o.add(e),(this.#t.adoptInitialValue?.(e)??e.value!==e.defaultValue)&&e.value!==r.draft.get())){let t=e.value;r.setDraft(t),this.#s(t,!1,`hydrate`)&&t!==r.value.get()&&this.#t.onCommit?.(t,`hydrate`)}}#l(){this.#t.model.isComposing.get()&&this.#t.model.endComposition(this.#n?.value),this.#a=void 0}},ga=class extends j{static properties={error:{noAccessor:!0},value:{type:Number,noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},disabled:{type:Boolean,reflect:!0},name:{reflect:!0},label:{},description:{}};static styles=[G,Wn,Si,Ti,ar];static formAssociated=!0;valueDefaults=new Wi(this,`value`,e=>Number(e??0),e=>String(e),e=>{this.value=e});feedback=new Ui(this,()=>{this.formController?.sync()},()=>this.validationMessage);get error(){return this.feedback.error}set error(e){this.feedback.error=e}get visibleError(){return this.feedback.visible}get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=Number(e)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}model=vn(0);signals=new En(this,()=>this.model.view.get());internals=typeof this.attachInternals==`function`?this.attachInternals():void 0;authorRevision=0;formDisabled=!1;formController=this.internals?new ia(this,{internals:this.internals,value:()=>String(this.value),disabled:()=>this.effectiveDisabled,control:()=>this.validationControl,validate:()=>Hi({anchor:this.validationAnchor??void 0,...this.validateForm()},this.error),onReset:()=>{this.feedback.reset(),this.valueDefaults.reset(),this.syncControl()},onRestore:e=>{typeof e==`string`&&(this.value=Number(e)),this.syncControl()}}):void 0;constructor(){super(),this.disabled=!1,this.name=``,this.label=``,this.description=``,this.addEventListener(`en-input`,()=>this.valueDefaults.markDirty(),{capture:!0})}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty(),++this.authorRevision,this.setValue(this.normalizeValue(Number(e))),this.onValueWrite(),this.formController?.sync()}setValue(e){let t=this.value;this.model.set(e),this.requestUpdate(`value`,t),this.formController?.sync()}get effectiveDisabled(){return this.disabled||this.formDisabled}onValueWrite(){}validateForm(){return{flags:{}}}get validationControl(){return null}get validationAnchor(){return this.validationControl}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get willValidate(){return this.internals?.willValidate??!1}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.formController?.sync(),this.internals?.checkValidity?.()??!0}reportValidity(){return this.formController?.sync(),this.internals?.reportValidity?.()??!0}formDisabledCallback(e){this.formDisabled=e,this.formController?.formDisabled(e),this.requestUpdate(),queueMicrotask(()=>this.requestUpdate())}formResetCallback(){this.formController?.formReset()}formStateRestoreCallback(e,t=`restore`){this.formController?.formStateRestore(e,t)}propose(e,t){let n=this.normalizeValue(e);if(this.effectiveDisabled)return;this.valueDefaults.markDirty();let r=this.isConnected;R(this,{previous:this.value,proposed:n,reason:t,getRevision:()=>this.authorRevision,stage:e=>{this.setValue(e),this.syncControl()},rollback:e=>{this.setValue(e),this.syncControl()},canCommit:e=>!this.effectiveDisabled&&(!r||this.isConnected)&&this.normalizeValue(e)===e,commit:()=>{this.onValueWrite(),this.formController?.sync()}}),this.syncControl()}updated(e){this.syncControl(),this.formController?.sync()}};function _a(e,t,n){let r=Number.isFinite(e)?e:0;return{min:r,max:Math.max(r,Number.isFinite(t)?t:100),step:Number.isFinite(n)&&n>0?n:1}}function va(e){let[t=``,n=`0`]=Math.abs(e).toString().split(`e`);return Math.max(0,(t.split(`.`)[1]?.length??0)-Number(n))}function ya(e,t){let n=Number.isFinite(e)?e:t.min,r=Math.min(t.max,Math.max(t.min,n)),i=Math.round((r-t.min)/t.step),a=Math.floor(Number(((t.max-t.min)/t.step).toFixed(12))),o=t.min+Math.min(i,a)*t.step,s=Math.max(va(t.min),va(t.step));return s<=100?Number(o.toFixed(s)):o}function ba(e,t,n){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)||n<=t||e<=t)return 0;if(e>=n)return 100;let r=n-t,i=Number.isFinite(r)?(e-t)/r:(e/2-t/2)/(n/2-t/2);return Math.max(0,Math.min(100,i*100))}function xa(e){let t=(e,t)=>e.trim()&&Number.isFinite(Number(e))?Number(e):t,n=ba(e.valueAsNumber,t(e.min,0),t(e.max,100));e.style.setProperty(`--en-slider-value-percent`,`${n}%`)}function Sa(e,t,n){let r=e.editorError&&e.showEditorError?`description editor-error`:`description`;return g`<div part="field" class="en-field">
    <label id="label" part="label" class="en-label" for="control"><slot name="label"><slot>${e.label}</slot></slot></label>
    <div part="row" class="en-range-row" data-orientation=${e.orientation} data-editable=${e.editable?``:y}>
      <input id="control" part="control" class="en-range" type="range"
        style=${`--en-slider-value-percent: ${ba(e.value,e.min,e.max)}%;`}
        value=${String(e.value)} min=${e.min} max=${e.max} step=${e.step}
        ?disabled=${e.disabled} aria-orientation=${e.orientation} aria-valuetext=${e.valueText||y}
        aria-describedby=${e.applicationError?`description editor-error`:`description`}
        aria-invalid=${e.applicationError?`true`:y} @input=${t.rangeInput}>
      ${e.editable?n??g`
        <span id="editor-label" part="editor-label" class="en-sr-only"><slot name="editor-label">${e.editorLabel}</slot></span>
        <input id="editor" part="editor" class="en-input en-range-editor" type="number"
          value=${e.defaultEditorValue} min=${e.min} max=${e.max} step=${e.step} required
          ?disabled=${e.disabled} aria-labelledby="label editor-label"
          aria-describedby=${r} aria-invalid=${e.editorError&&e.showEditorError?`true`:y}
          @input=${t.editorInput} @change=${t.editorChange} @blur=${t.editorBlur}
          @keydown=${t.editorKeyDown} @compositionend=${t.editorCompositionEnd}>`:y}
      ${e.showValue?g`<output part="output" for="control">${e.valueText||e.value}</output>`:y}
    </div>
    ${oa(e.description)}
    ${e.editorError?g`<p id="editor-error" part="error" class="en-error en-range-error"
      data-pending=${e.showEditorError?y:``} aria-hidden=${e.showEditorError?y:`true`}>${e.editorError}</p>`:y}
  </div>`}var Ca={tagName:`en-slider`,elementClass:class extends ga{static properties={...ga.properties,min:{type:Number},max:{type:Number},step:{type:Number},orientation:{type:String,reflect:!0},showValue:{type:Boolean,attribute:`show-value`},valueText:{attribute:`value-text`},editable:{type:Boolean},editorLabel:{attribute:`editor-label`},validationText:{attribute:`validation-text`}};editorDraft=ma(`0`);editing=new ha(this,{model:this.editorDraft,control:()=>this.editorControl,onInput:()=>{++this.editGeneration,this.lastCompletion=void 0,this.syncEditorValidation()}});initialEditorValue;showEditorError=!1;editorError=``;editGeneration=0;pendingBlur=!1;lastCompletion;constructor(){super(),this.min=0,this.max=100,this.step=1,this.orientation=`horizontal`,this.showValue=!1,this.valueText=``,this.editable=!1,this.editorLabel=`Exact value`,this.validationText=``,this.addEventListener(`invalid`,()=>{this.showEditorError=!0,this.syncEditorValidation(),this.requestUpdate()})}get bounds(){return _a(this.min,this.max,this.step)}get editorControl(){return this.editable?this.renderRoot?.querySelector(`#editor`)??null:null}get validationControl(){return this.editorControl??this.renderRoot?.querySelector(`#control`)??null}normalizeValue(e){return ya(e,this.bounds)}onValueWrite(){this.reconcileEditor()}reconcileEditor(){this.editorDraft?.setValue(String(this.value));let e=this.showEditorError;this.showEditorError=!1,e&&this.requestUpdate(),this.pendingBlur=!1,this.lastCompletion=void 0,this.editing?.sync(),this.syncEditorValidation()}willUpdate(e){if(e.has(`min`)||e.has(`max`)||e.has(`step`)){let e=this.normalizeValue(this.value);e!==this.value&&this.valueDefaults.apply(e)}e.has(`editable`)&&!this.editable&&this.reconcileEditor(),this.initialEditorValue??=String(this.value)}syncControl(){let e=this.renderRoot?.querySelector(`#control`);e&&e.value!==String(this.value)&&(e.value=String(this.value)),e&&xa(e),this.editing?.sync()}validateForm(){let e=this.editorControl;if(!e)return{flags:{}};let t=this.bounds,n=e.min===String(t.min)&&e.max===String(t.max)&&e.step===String(t.step)&&e.required?e:e.cloneNode(!1);n!==e&&(n.min=String(t.min),n.max=String(t.max),n.step=String(t.step),n.required=!0,n.disabled=!1,n.value=e.value);let r=n.validity,i=e.validity.badInput,a={badInput:i,valueMissing:r.valueMissing,rangeUnderflow:r.rangeUnderflow,rangeOverflow:r.rangeOverflow,stepMismatch:r.stepMismatch};return{flags:a,message:Object.values(a).some(Boolean)?this.validationText||(i?e.validationMessage:n.validationMessage):``,anchor:e}}syncEditorValidation(){if(this.formController?.sync(),!this.hasUpdated)return;let e=!this.effectiveDisabled&&this.editable?this.validationMessage:``;e!==this.editorError&&(this.editorError=e,this.requestUpdate())}checkValidity(){return this.syncEditorValidation(),super.checkValidity()}reportValidity(){return this.syncEditorValidation(),super.reportValidity()}formResetCallback(){super.formResetCallback(),this.reconcileEditor(),this.syncControl()}formStateRestoreCallback(e,t=`restore`){super.formStateRestoreCallback(e,t),this.syncEditorValidation()}disconnectedCallback(){this.pendingBlur=!1,this.lastCompletion=void 0,super.disconnectedCallback()}focus(e){this.renderRoot?.querySelector(`#control`)?.focus(e)}finishEditor(e){let t=this.editorControl;if(!t||this.effectiveDisabled||this.editorDraft.isComposing.get())return;let n=this.lastCompletion;if(e!==`enter`&&n?.control===t&&n.generation===this.editGeneration&&n.authorRevision===this.authorRevision&&n.value===t.value&&n.badInput===t.validity.badInput)return;this.editorDraft.setDraft(t.value),this.showEditorError=!0,this.requestUpdate();let r=this.validateForm();!Object.values(r.flags).some(Boolean)&&Number.isFinite(t.valueAsNumber)&&(t.valueAsNumber===this.value?this.reconcileEditor():this.propose(t.valueAsNumber,`change`)),this.syncEditorValidation(),this.lastCompletion={control:t,generation:this.editGeneration,authorRevision:this.authorRevision,value:t.value,badInput:t.validity.badInput}}handleRangeInput=e=>{this.propose(Number(e.target.value),`input`),this.syncEditorValidation()};handleEditorInput=e=>{e.isComposing&&!this.editorDraft.isComposing.get()&&this.editorDraft.startComposition(),this.editorDraft.setDraft(e.currentTarget.value),this.syncEditorValidation()};handleEditorChange=()=>{this.finishEditor(`change`)};handleEditorBlur=()=>{this.editorDraft.isComposing.get()?this.pendingBlur=!0:this.finishEditor(`blur`)};handleEditorKeyDown=e=>{e.defaultPrevented||e.isComposing||this.editorDraft.isComposing.get()||e.altKey||e.ctrlKey||e.metaKey||this.effectiveDisabled||(e.key===`Enter`?(e.preventDefault(),this.finishEditor(`enter`)):e.key===`Escape`&&(e.preventDefault(),this.reconcileEditor()))};handleEditorCompositionEnd=e=>{let t=e.currentTarget;queueMicrotask(()=>{this.pendingBlur&&(this.pendingBlur=!1,this.isConnected&&this.editable&&!this.effectiveDisabled&&this.editorControl===t&&this.finishEditor(`blur`))})};updated(e){super.updated(e),this.syncEditorValidation()}renderExactEditor(){}render(){let e=this.editable?this.renderExactEditor():void 0;return Sa({value:this.value,...this.bounds,disabled:this.effectiveDisabled,orientation:this.orientation===`vertical`?`vertical`:`horizontal`,label:this.label,description:this.description,showValue:this.showValue,valueText:this.valueText,editable:this.editable,editorLabel:this.editorLabel,defaultEditorValue:this.initialEditorValue??String(this.value),applicationError:this.error,editorError:this.error||(e?``:this.editorError),showEditorError:!!this.error||this.showEditorError},{rangeInput:this.handleRangeInput,editorInput:this.handleEditorInput,editorChange:this.handleEditorChange,editorBlur:this.handleEditorBlur,editorKeyDown:this.handleEditorKeyDown,editorCompositionEnd:this.handleEditorCompositionEnd},e)}}};T(customElements,Ca);var wa=new WeakMap;function Ta(e,t){let n=(e?.nodeType===9?e:e?.ownerDocument)?.defaultView?.MutationObserver;if(!e||!n)return()=>{};let r=wa.get(e);if(!r){let t=new Set,i=new n(e=>{if(e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e.nodeType===1)))for(let e of[...t])t.has(e)&&e()});i.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`id`,`for`]}),r={listeners:t,observer:i},wa.set(e,r)}return r.listeners.add(t),()=>{r.listeners.delete(t),r.listeners.size||(r.observer.disconnect(),wa.get(e)===r&&wa.delete(e))}}var Ea=class{host;control;options;connected=!1;stop;binding;listeners=new Map;timers=new Map;constructor(e,t,n={}){this.host=e,this.control=t,this.options=n,e.addController(this)}hostConnected(){this.connected=!0,this.stop?.(),this.stop=Ta(Dr(this.host),()=>this.sync()),this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.connected=!1,this.stop?.(),this.stop=void 0;for(let[e,t]of this.listeners)e.removeEventListener(`click`,t);this.listeners.clear();for(let[e,t]of this.timers)t.clearTimeout(e);this.timers.clear(),this.release()}owns(){if(!this.binding)return!1;let{input:e,labels:t}=this.binding,n=new Set;for(let t=e.getRootNode();t;t=`host`in t?t.host.getRootNode():void 0)n.add(t);let r=t.filter(e=>n.has(e.getRootNode())),i=e.ariaLabelledByElements??[];return e.getAttribute(`aria-labelledby`)===``&&i.length===r.length&&i.every((e,t)=>e===r[t])}release(){this.owns()&&(this.binding.input.ariaLabelledByElements=null,this.options.labelledBy?this.binding.input.setAttribute(`aria-labelledby`,this.options.labelledBy):this.binding.input.removeAttribute(`aria-labelledby`)),this.binding=void 0}sync(){if(!this.connected||!this.host.isConnected)return;let e=this.control(),t=Array.from(this.host.labels??[]).filter(e=>e.nodeType===1&&e.control===this.host),n=Array.from(e?.labels??[]),r=[...new Set([...t,...n.filter(t=>t.getRootNode()!==e?.getRootNode())])],i=this.host.shadowRoot?.referenceTarget===e?.id&&r.every(e=>n.includes(e))?[]:r;for(let[e,t]of this.listeners)i.includes(e)||(e.removeEventListener(`click`,t),this.listeners.delete(e));for(let e of i)if(!this.listeners.has(e)){let t=t=>{let n=t.composedPath();if(n.includes(this.host)||n.slice(0,n.indexOf(e)).some(e=>e instanceof this.host.ownerDocument.defaultView.Element&&e.matches(`a[href],button,input,select,textarea,summary,[contenteditable]:not([contenteditable="false"])`)))return;let r=this.host.ownerDocument.defaultView,i=this.control();if(!r)return;let a=r.setTimeout(()=>{this.timers.delete(a),!t.defaultPrevented&&this.connected&&this.host.isConnected&&e.control===this.host&&i===this.control()&&i&&!i.disabled&&(i.focus(),this.options.activation===`click`&&i.click())});this.timers.set(a,r)};this.listeners.set(e,t),e.addEventListener(`click`,t)}this.binding&&(this.binding.input!==e||!this.owns())&&this.release();let a=this.options.labelledBy?r:i;if(!e||!a.length||e.hasAttribute(`aria-label`)){this.release();return}if(!this.binding&&e.hasAttribute(`aria-labelledby`)&&e.getAttribute(`aria-labelledby`)!==this.options.labelledBy||!(`ariaLabelledByElements`in e))return;let o=this.options.labelledBy?this.options.labelledBy.split(/\s+/).map(t=>e.getRootNode().getElementById(t)).filter(e=>e!==null):Array.from(e.labels??[]),s=[...new Set([...a,...o])],c=e.ariaLabelledByElements??[];(s.length!==c.length||s.some((e,t)=>e!==c[t]))&&(e.ariaLabelledByElements=s),this.binding={input:e,labels:s}}},Da=class extends j{static formAssociated=!0;static shadowRootOptions={...j.shadowRootOptions,referenceTarget:`control`};fieldLabels=new Ea(this,()=>this.controlNode);valueDefaults=new Wi(this,`value`,e=>e??``,e=>String(e),e=>{this.value=e});get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=String(e??``)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}static styles=[G,Ti,Si,D`:host { display: block; }`];static properties={label:{type:String},description:{type:String},validationText:{attribute:`validation-text`},error:{type:String,noAccessor:!0},value:{type:String,noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},name:{type:String,reflect:!0},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},placeholder:{type:String}};applicationError=``;get error(){return this.applicationError}set error(e){let t=this.applicationError;this.applicationError=String(e??``),this.syncForm(),this.requestUpdate(`error`,t)}model=ma();signal=new En(this,()=>this.model.view.get());internals;formAdapter;authorRevision=0;showNativeError=!1;nativeErrorMessage=``;constructor(){super(),this.label=``,this.description=``,this.error=``,this.validationText=``,this.name=``,this.disabled=!1,this.required=!1,this.placeholder=``,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0,this.internals&&(this.formAdapter=new ia(this,{internals:this.internals,control:()=>this.controlNode,value:()=>this.submissionValue,state:()=>this.submissionState,disabled:()=>this.disabled,validate:()=>this.validateAcceptedValue(),onReset:()=>{this.showNativeError=!1,this.valueDefaults.reset()},onRestore:e=>{typeof e==`string`&&(this.value=e)}})),this.addEventListener(`en-input`,()=>this.valueDefaults.markDirty(),{capture:!0}),this.addEventListener(`invalid`,()=>{this.showNativeError=!0,this.requestUpdate()})}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty();let t=this.value;this.authorRevision++,this.model.setValue(String(e??``)),this.reconcile(),this.syncForm(),this.requestUpdate(`value`,t)}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get validity(){return this.internals?.validity??this.controlNode?.validity}get validationMessage(){return this.internals?.validationMessage??``}get willValidate(){return this.internals?.willValidate??!1}focus(e){this.controlNode?.focus(e)}blur(){this.controlNode?.blur()}checkValidity(){return this.syncForm(),this.internals?.checkValidity?.()??this.controlNode?.checkValidity()??!0}reportValidity(){return this.syncForm(),this.internals?.reportValidity?.()??this.controlNode?.reportValidity()??!0}formResetCallback(){this.formAdapter?.formReset()}formDisabledCallback(e){this.formAdapter?.formDisabled(e)}formStateRestoreCallback(e,t){this.formAdapter?.formStateRestore(e,t)}get submissionValue(){return this.value}get submissionState(){return this.value}get isDisabled(){return this.formAdapter?.disabled??this.disabled}get defaultControlValue(){return this.hasUpdated?this.defaultValue:this.value}get controlNode(){return this.shadowRoot?.querySelector(`#control`)??null}get describedBy(){return this.visibleError?`description error`:`description`}get visibleError(){return this.error||(this.showNativeError?this.nativeErrorMessage:``)}get controlAriaInvalid(){return this.visibleError?`true`:y}renderControlFrame(){return g`<div class="en-field-focus-frame" part="focus-frame">${this.renderControl()}</div>`}get valueRevision(){return this.authorRevision}canCommitValue(e){return!0}stageValue(e){let t=this.value;this.model.stageValue(e),this.syncForm(),this.requestUpdate(`value`,t)}requestValue(e,t){if(this.isDisabled)return;this.valueDefaults.markDirty();let n=this.isConnected;R(this,{previous:this.value,proposed:e,reason:t,getRevision:()=>this.authorRevision,canCommit:e=>!this.isDisabled&&(!n||this.isConnected)&&this.canCommitValue(e),stage:e=>this.stageValue(e),rollback:e=>this.stageValue(e),commit:e=>{this.model.setValue(e),this.reconcile(),this.syncForm(),this.requestUpdate()}})}updated(e){super.updated(e);let t=this.controlNode;t&&`defaultValue`in t&&t.defaultValue!==this.defaultValue&&(t.value=t.value,t.defaultValue=this.defaultValue),this.reconcile(),this.syncForm()}syncForm(){let e=this.nativeErrorMessage;this.formAdapter?.sync(),this.nativeErrorMessage=this.validationMessage,this.showNativeError&&e!==this.nativeErrorMessage&&this.requestUpdate()}validateAcceptedValue(){let e=this.controlNode;if(!e)return{flags:this.error?{customError:!0}:{},message:this.error};let t=e.value===this.value?e:e.cloneNode(!0);t!==e&&(t.value=this.value),t.setCustomValidity(this.error);let n=t.validity;return{flags:{badInput:n.badInput,customError:n.customError,patternMismatch:n.patternMismatch,rangeOverflow:n.rangeOverflow,rangeUnderflow:n.rangeUnderflow,stepMismatch:n.stepMismatch,tooLong:n.tooLong,tooShort:n.tooShort,typeMismatch:n.typeMismatch,valueMissing:n.valueMissing},message:n.valid?``:this.error||this.validationText||t.validationMessage,anchor:e}}descriptionPart=`description`;errorPart=`error`;render(){return g`<div class="en-field" part="field" data-invalid=${this.visibleError?``:y}>
      <label class="en-label" part="label" for="control"><slot name="label">${this.label}</slot></label>
      ${this.renderControlFrame()}
      ${oa(this.description,this.descriptionPart)}
      ${this.visibleError?g`<div class="en-error" part=${this.errorPart} id="error">${this.visibleError}</div>`:y}
    </div>`}},Oa=class extends Da{static properties={...Da.properties,readOnly:{type:Boolean,attribute:`readonly`,reflect:!0},autocomplete:{type:String},inputMode:{type:String,attribute:`inputmode`}};editing=new ha(this,{model:this.model,control:()=>this.controlNode,onCommit:(e,t)=>{this.readOnly||this.requestValue(e,t)}});constructor(){super(),this.readOnly=!1,this.autocomplete=``,this.inputMode=``}canCommitValue(e){return!this.readOnly&&super.canCommitValue(e)}reconcile(){this.editing?.sync()}select(){this.controlNode?.select()}},ka={tagName:`en-text-field`,elementClass:class extends Oa{static properties={...Oa.properties,adorned:{type:Boolean,reflect:!0},type:{type:String},minLength:{type:Number,attribute:`minlength`},maxLength:{type:Number,attribute:`maxlength`},pattern:{type:String}};static styles=[...Oa.styles,Ei];constructor(){super(),this.type=`text`,this.adorned=!1,this.minLength=void 0,this.maxLength=void 0,this.pattern=``}renderControlFrame(){return this.adorned?g`<div class="en-field-focus-frame en-adorned" part=${this.visibleError?`focus-frame focus-frame-invalid`:`focus-frame`} ?data-invalid=${!!this.visibleError}><slot name="prefix"></slot>${this.renderControl()}<slot name="suffix"></slot><slot name="help-action"></slot></div>`:super.renderControlFrame()}renderControl(){let e=[`text`,`email`,`password`,`url`,`tel`].includes(this.type)?this.type:`text`;return g`<input id="control" class="en-input en-text-input" part=${this.visibleError?`control control-invalid`:`control`}
      type=${e} name=${this.name} value=${this.defaultControlValue}
      placeholder=${this.placeholder||y} autocomplete=${this.autocomplete||y}
      inputmode=${this.inputMode||y} minlength=${this.minLength??y}
      maxlength=${this.maxLength??y} pattern=${this.pattern||y}
      ?disabled=${this.isDisabled} ?readonly=${this.readOnly} ?required=${this.required}
      aria-describedby=${this.describedBy} aria-invalid=${this.controlAriaInvalid}>`}}};T(customElements,ka);var Aa={tagName:`en-textarea`,elementClass:class extends Oa{static properties={...Oa.properties,rows:{type:Number},minLength:{type:Number,attribute:`minlength`},maxLength:{type:Number,attribute:`maxlength`}};constructor(){super(),this.rows=3,this.minLength=void 0,this.maxLength=void 0}renderControl(){return g`<textarea id="control" class="en-textarea" part=${this.visibleError?`control control-invalid`:`control`} name=${this.name}
      rows=${this.rows} placeholder=${this.placeholder||y} autocomplete=${this.autocomplete||y}
      inputmode=${this.inputMode||y} minlength=${this.minLength??y} maxlength=${this.maxLength??y}
      ?disabled=${this.isDisabled} ?readonly=${this.readOnly} ?required=${this.required}
      aria-describedby=${this.describedBy} aria-invalid=${this.controlAriaInvalid}></textarea>`}}};T(customElements,Aa);var ja=class extends A{constructor(...e){super(...e),this.title=``,this.date=``,this.venue=``,this.src=``,this.playing=!1,this.errorText=``}static{this.properties={title:{type:String},date:{type:String},venue:{type:String},src:{type:String},playing:{type:Boolean,state:!0},errorText:{type:String,state:!0}}}static{this.styles=D`
    :host {
      display: block;
    }

    .clip {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--en-space-3, 0.75rem);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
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
      font-weight: 600;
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

    .error {
      margin: 0.25rem 0 0;
      font-size: 0.75rem;
      color: var(--en-color-danger-text);
    }

    audio {
      display: none;
    }
  `}get audioEl(){return this.renderRoot.querySelector(`audio`)}async handleToggle(){let e=this.audioEl;if(e){if(this.errorText=``,this.playing)e.pause(),this.playing=!1;else try{await e.play(),this.playing=!0}catch{this.playing=!1,this.errorText=`Playback blocked or unavailable — use the direct link.`}}}handleEnded(){this.playing=!1}render(){return g`
      <div class="clip">
        <en-button
          size="small"
          variant=${this.playing?`primary`:`secondary`}
          @click=${this.handleToggle}
        >
          ${this.playing?`Pause`:`Play`}
        </en-button>
        <div class="meta">
          <p class="title">${this.title}</p>
          <p class="sub">${this.date} · ${this.venue}</p>
          ${this.errorText?g`<p class="error">${this.errorText}</p>`:``}
        </div>
        <div class="ext">
          <en-link href=${this.src} target="_blank" rel="noopener noreferrer" size="small">
            MP3 ↗
          </en-link>
        </div>
        <audio preload="none" src=${this.src} @ended=${this.handleEnded}></audio>
      </div>
    `}};customElements.get(`wj-audio-clip`)||customElements.define(`wj-audio-clip`,ja);var Ma=`Westbrook Johnson deconstructs the sound of the trombone using an array of traditional and improvised mutes or guitar effects pedals. He takes the sound apart, tone by tone, revealing its rawest elements before piecing it back together, whether through his own compositions, which sit at the intersection of written and improvised music, or as a member of improvising ensembles led by artists such as Patrick Brennan and the late Karl Berger. Originally from Texas, Westbrook made his way to Brooklyn in 2006, by way of Vermont and Bennington College. Since then, he has continued to explore the boundaries of sonic creation through the trombone and the role of technology in shaping unique, unrepeatable musical experiences.`,Na=[{label:`Route`,value:`San Antonio, TX → Bennington College, VT (’06) → Brooklyn, NY (2006–present)`},{label:`Rig`,value:`Trombone · Traditional & Improvised Mutes · Melodica · Guitar Effects Pedals`},{label:`Lineage & Studies`,value:`Trombone with Brian Drye & Josh Roseman · Composition with Kitty Brazelton & Allen Shawn · Performance theory with Milford Graves & Bruce Williamson`},{label:`Ensembles`,value:`The Karl Walters Jr Trio · Patrick Brennan’s transparency kestra & SOUNDWRDS · Karl Berger’s CMS Improvisers Orchestra · The Big Fatt`}],$=[{id:`open-bell`,label:`Open Bell`,shortLabel:`Open Bell`,badge:`RAW BRASS`,tagline:`Unfiltered brass overtones — warm, direct, straight from the slide.`,lore:`No mute, no pedal: just air column, lip buzz, and seven slide positions.`,eqHint:`Full-range harmonic spectrum · 82 Hz – 6 kHz`,overdrive:!1},{id:`harmon`,label:`Harmon Mute`,shortLabel:`Harmon`,badge:`METALLIC BANDPASS`,tagline:`Narrowed to a metallic whisper — every breath and articulation exposed.`,lore:`Stem out, mic close: taking the brass tone apart to inspect its upper partials.`,eqHint:`Resonant nasal peak · 1.45 kHz + 2.8 kHz shimmer`,overdrive:!1},{id:`plunger`,label:`Plunger`,shortLabel:`Plunger`,badge:`VOCAL WAH`,tagline:`Talking brass & firmament separation — speech-like inflection in motion.`,lore:`As KWJ Trio liner notes put it: “trombone / firmament separation.”`,eqHint:`Sweeping formant filter · 380 Hz ↔ 1.6 kHz`,overdrive:!1},{id:`fuzz-delay`,label:`Fuzz + Delay`,shortLabel:`Fuzz + Delay`,badge:`STOMPBOX OVERDRIVE`,tagline:`Guitar pedals meet brass — saturated harmonics folded back in time.`,lore:`Unrepeatable signal chains: trombone routed through clipping diodes and 260ms slapback echoes.`,eqHint:`Asymmetric overdrive · 260 ms feedback delay`,overdrive:!0}],Pa=[{id:`kwj-can-we-go-back`,title:`Can We Go Back Where We Began?`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone, Melodica, Electronics`,year:`2009`,categories:[`albums`,`ensembles`],formatLabel:`Studio Album`,summary:`Debut studio album of original compositions balancing indie-jazz honesty with wide-open improvisation. Featured on NPR affiliate WGLT’s Jazz Next Podcast and The Independent Music Awards Spotlight.`,linerNotes:`Recorded at The Buddy Project Studio with engineer Zach McNees and mastered by Ricardo Gutierrez. WGLT’s Jon Norton called the trio an artist “you need to know about” who have “crafted a sound all [their] own.”`,personnel:`Westbrook Johnson (trombone, melodica, electronics) · Keegan Schelling (bass) · Matthew Ferry (drums, percussion, laptop)`,tracks:[`Fluxura`,`Believe`,`Cait’s Park - Urisaglo`,`Precipice of a Moment`,`Eternal Wait for What’s Next`,`Forget About`,`Wait Till You See`,`Thoughts On the End of Winter`,`Someday I’ll Travel`],links:[{label:`Stream / Download (music.kwjtrio.com)`,href:`https://music.kwjtrio.com`},{label:`KWJ Trio Archive (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`big-fatt-belly-full-of-brains`,title:`Belly Full of Brains`,ensemble:`The Big Fatt`,role:`Trombone`,year:`Bandcamp`,categories:[`albums`,`ensembles`],formatLabel:`Album`,summary:`Horn-driven collaborative release with Jesse Alejandro and The Big Fatt — raw groove, brass grit, and Brooklyn ensemble interplay.`,linerNotes:`Westbrook’s trombone work alongside Jesse Alejandro and The Big Fatt, bringing muted textures and bold brass voicings to the band’s eclectic Brooklyn sound.`,links:[{label:`Listen on Bandcamp`,href:`https://thebigfatt.bandcamp.com/album/belly-full-of-brains`}]},{id:`solo-trombone-2009`,title:`Solo Trombone — July 21, 2009`,ensemble:`Westbrook Johnson (Solo)`,role:`Solo Trombone · Melodica · Composer`,year:`2009`,categories:[`solo`,`live`],formatLabel:`Solo Live Recording`,summary:`Debut solo trombone performance at Freddy’s Backroom in Brooklyn, featuring free improvisation, Trio standards, and the premiere preview of “Three Roads Diverged.”`,linerNotes:`Recorded live at Freddy’s Backroom, Brooklyn, NY. Highlights the premiere of “Three Roads Diverged,” conceptualized using Westbrook’s custom notation system that places equal weight on composition and improvisation in every note.`,tracks:[`They Were a Strange People`,`Three Roads`,`Melodica in Cm`,`No Tuplets into Free`,`Tantrumplets`,`Urisaglo`,`Them Notes`,`In Search of Something New`],links:[{label:`Archive & Notes (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`transparency-kestra`,title:`transparency kestra`,ensemble:`Patrick Brennan’s transparency kestra`,role:`Trombone`,year:`2017–2026`,categories:[`ensembles`,`live`],formatLabel:`Live Excerpts & Ensemble`,summary:`Modular, decentralized community improvisers orchestra exploring “consensual self-organization” through overlaid rhythmelodic patterns, improvisation, and conducted signals across NYC.`,linerNotes:`Performed regularly with Patrick Brennan’s transparency kestra at Downtown Music Gallery, Nublu, El Taller Latino Americano, Soup & Sound, Loove Annex, Intercomm, Continuum Culture & Arts, and Ibeam Brooklyn.`,personnel:`Conducted & composed by Patrick Brennan with rotating NYC improvisers including Eli Asher, Claire de Brunner, On Ka’a Davis, Andrew Drury, Haruna Fukazawa, Hilliard Greene, Thomas Heberer, Jason Kao Hwang, Josh Sinton, Michael T.A. Thompson, and poet Bob Holman.`,links:[{label:`Performances & Audio Archive`,href:`https://www.transparencykestra.org/performances/`},{label:`transparency kestra Home`,href:`https://www.transparencykestra.org/`}],audioClips:[{title:`pyramid (live excerpt)`,date:`Mar 2, 2026`,venue:`Downtown Music Gallery, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2026/03/pyramidkestra3-2-26-excerpt.mp3`},{title:`permeations gumvindaboloo (intro, w/ Bob Holman)`,date:`Nov 18, 2025`,venue:`Transparency Series at Intercomm, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2025/12/Kestra11-18-25-no1-short-clip.mp3`},{title:`refracción 1 (Porteño Refractions w/ Ariel Pirotti)`,date:`Apr 28, 2023`,venue:`El Taller Latino Americano, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2023/10/refraction%201.mp3`}]},{id:`soundwrds-2026`,title:`SOUNDWRDS`,ensemble:`Patrick Brennan & Arteidolia Press`,role:`Trombone`,year:`2026`,categories:[`ensembles`,`live`],formatLabel:`Ensemble Performance`,summary:`Ensemble interfacing voice, musical sound, political essay, and poetry — performing “The Thing They Cannot Imagine is Us” and Randee Silv’s wordslab “Disarray.”`,linerNotes:`Presented by Arteidolia Press at DADA in Ridgewood, Queens (June 2 & November 10, 2026), weaving trombone with voice, electronics, bassoon, guitar, and percussion.`,personnel:`Westbrook Johnson (trombone) · Patrick Brennan (composition, conducting, sax, voice) · On Ka’a Davis (guitar) · Claire de Brunner (bassoon, voice) · Susan Hwang (voice) · Dafna Naphtali (voice, electronics) · Michael T.A. Thompson (percussion)`,links:[{label:`SOUNDWRDS at Arteidolia`,href:`https://www.arteidolia.com/soundwrds/`}]},{id:`cms-improvisers-orchestra`,title:`Improvisers Orchestra`,ensemble:`Karl Berger’s Creative Music Studio`,role:`Trombone`,year:`2013–2022`,categories:[`ensembles`,`live`],formatLabel:`Conducted Improvisation`,summary:`Member of the late Karl Berger’s Improvisers Orchestra, performing conducted orchestral improvisations rooted in CMS’s “Music Mind” deep-listening practice.`,linerNotes:`Includes Music Without Borders series performances at El Taller Latino Americano (such as Patrick Brennan’s “rough hue” with the Karl Berger Improvisers Orchestra) and open public rehearsals.`,links:[{label:`Creative Music Studio Improvisers Orchestra`,href:`https://creativemusic.org/programs/improvisers-orchestra/`}]},{id:`kwj-super-happy-fun-land`,title:`Live at Super Happy Fun Land (2-16-07)`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone`,year:`2007`,categories:[`live`,`ensembles`],formatLabel:`Live Archive`,summary:`Early 11-track live set capturing the Trio’s raw energy and evolving original repertoire shortly after Westbrook’s move to Brooklyn.`,linerNotes:`An archival 2007 live recording featuring early versions of Can We Go Back Where We Began? pieces alongside unreleased originals.`,tracks:[`Fluxura`,`Believe`,`Thoughts on the End of Winter`,`Man in the Raindrop`,`Precipice of a Moment`,`Forget About`,`Cait’s Park`,`Physical Science/Off Balance`,`In Search of Something New`,`Someday I’ll Travel`,`Late at Night I Lay Awake`],links:[{label:`Live Archive (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`dance-and-bennington`,title:`Dance Improvisation & Bennington Archives`,ensemble:`Ava Heller & Matthew Ferry · Bennington Ensembles`,role:`Trombone · Compositional Improvisation`,year:`2005–2016`,categories:[`solo`,`ensembles`],formatLabel:`Interdisciplinary & Archival`,summary:`Compositional improvisation for dance and percussion with choreographer Ava Heller and Matthew Ferry, alongside Bennington College archival ensemble recordings including “Cartoon Music.”`,linerNotes:`At Bennington College (class of 2006), Westbrook served as Music SEPC co-organizer and performed trombone on multi-section chamber/jazz works like the 11-section “Cartoon Music” suite before bringing his collaborative practice to Brooklyn’s improvised music and dance communities.`,links:[{label:`KWJ Trio Background`,href:`https://kwjtrio.com/`}]}],Fa=[{label:`music.kwjtrio.com`,href:`https://music.kwjtrio.com`},{label:`kwjtrio.com`,href:`https://kwjtrio.com/`},{label:`The Big Fatt — Belly Full of Brains`,href:`https://thebigfatt.bandcamp.com/album/belly-full-of-brains`},{label:`transparency kestra`,href:`https://www.transparencykestra.org/performances/`},{label:`SOUNDWRDS (Arteidolia)`,href:`https://www.arteidolia.com/soundwrds/`},{label:`Creative Music Studio`,href:`https://creativemusic.org/programs/improvisers-orchestra/`}],Ia=[116.54,110,103.83,98,92.5,87.31,82.41];function La(e){let t=new Float32Array(new ArrayBuffer(2048)),n=Math.PI/180;for(let r=0;r<512;r+=1){let i=r*2/512-1;t[r]=(3+e)*i*20*n/(Math.PI+e*Math.abs(i))}return t}var Ra=class{constructor(){this.ctx=null,this.activeStopTimer=null,this.activeNodes=[]}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}stop(){this.activeStopTimer!==null&&typeof window<`u`&&(window.clearTimeout(this.activeStopTimer),this.activeStopTimer=null);for(let e of this.activeNodes)try{`stop`in e&&typeof e.stop==`function`&&e.stop(),e.disconnect()}catch{}this.activeNodes=[]}playTestTone(e,t,n){let r=this.ensureContext();if(!r)return!1;this.stop();let i=r.currentTime,a=e===`fuzz-delay`?1.35:.95,o=Ia[Math.min(7,Math.max(1,Math.round(t)))-1],s=r.createOscillator();s.type=`sawtooth`,s.frequency.setValueAtTime(o*.96,i),s.frequency.exponentialRampToValueAtTime(o,i+.08),s.frequency.setValueAtTime(o,i+.55),s.frequency.exponentialRampToValueAtTime(o*1.122,i+.78);let c=r.createOscillator();c.type=`triangle`,c.frequency.setValueAtTime(o*2,i),c.frequency.setValueAtTime(o*2,i+.55),c.frequency.exponentialRampToValueAtTime(o*2*1.122,i+.78);let l=r.createGain();l.gain.setValueAtTime(.35,i);let u=r.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(340,i),u.frequency.exponentialRampToValueAtTime(1450,i+.14),u.frequency.exponentialRampToValueAtTime(980,i+a),u.Q.setValueAtTime(2.2,i);let d=r.createGain();d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(.26,i+.06),d.gain.setValueAtTime(.22,i+.65),d.gain.exponentialRampToValueAtTime(1e-4,i+a),s.connect(u),c.connect(l),l.connect(u),u.connect(d);let f=[s,c,l,u,d],p=d;if(e===`harmon`){let e=r.createBiquadFilter();e.type=`bandpass`,e.frequency.setValueAtTime(1450,i),e.Q.setValueAtTime(4.2,i);let t=r.createBiquadFilter();t.type=`peaking`,t.frequency.setValueAtTime(2800,i),t.gain.setValueAtTime(9,i),p.connect(e),e.connect(t),p=t,f.push(e,t)}else if(e===`plunger`){let e=r.createBiquadFilter();e.type=`bandpass`,e.Q.setValueAtTime(3.2,i),e.frequency.setValueAtTime(380,i),e.frequency.exponentialRampToValueAtTime(1550,i+.24),e.frequency.exponentialRampToValueAtTime(420,i+.52),e.frequency.exponentialRampToValueAtTime(1400,i+.78),p.connect(e),p=e,f.push(e)}else if(e===`fuzz-delay`){let e=r.createWaveShaper();e.curve=La(85),e.oversample=`2x`;let t=r.createBiquadFilter();t.type=`lowpass`,t.frequency.setValueAtTime(2400,i);let n=r.createGain();n.gain.setValueAtTime(.5,i);let a=r.createDelay(.6);a.delayTime.setValueAtTime(.26,i);let o=r.createGain();o.gain.setValueAtTime(.36,i);let s=r.createGain();s.gain.setValueAtTime(.7,i),p.connect(e),e.connect(t),t.connect(s),t.connect(a),a.connect(o),o.connect(a),a.connect(n),n.connect(s),p=s,f.push(e,t,n,a,o,s)}let m=r.createGain();return m.gain.setValueAtTime(.85,i),p.connect(m),m.connect(r.destination),f.push(m),s.start(i),c.start(i),s.stop(i+a+.05),c.stop(i+a+.05),this.activeNodes=f,typeof window<`u`&&(this.activeStopTimer=window.setTimeout(()=>{this.stop(),n?.()},(a+.15)*1e3)),!0}dispose(){this.stop(),this.ctx&&=(this.ctx.close(),null)}},za=class extends A{constructor(...e){super(...e),this.mode=`open-bell`,this.slidePosition=1,this.slideNoteLabel=`1st · B♭2 (116.5 Hz)`,this.playing=!1,this.synth=null}static{this.properties={mode:{type:String,reflect:!0},slidePosition:{type:Number,attribute:`slide-position`},slideNoteLabel:{type:String,attribute:`slide-note-label`},playing:{type:Boolean,state:!0}}}static{this.styles=D`
    :host {
      display: block;
    }

    .chassis {
      background: var(--en-color-surface);
      border: var(--en-border-width, 1px) solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-4, 1rem);
      transition:
        background-color 180ms ease,
        border-color 180ms ease;
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
    }

    .label-group {
      display: flex;
      align-items: center;
      gap: var(--en-space-2, 0.5rem);
      flex-wrap: wrap;
    }

    .led {
      width: 0.625rem;
      height: 0.625rem;
      border-radius: 9999px;
      background: var(--en-color-success-text);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--en-color-success-text) 20%, transparent);
      flex: none;
    }

    .chassis[data-overdrive='true'] .led {
      background: var(--en-color-danger-text);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--en-color-danger-text) 25%, transparent);
    }

    .chassis-title {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--en-color-text-muted);
      margin: 0;
    }

    .scope {
      position: relative;
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      overflow: hidden;
    }

    .scope svg {
      display: block;
      width: 100%;
      height: 3.5rem;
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
      opacity: 0.32;
      stroke-dasharray: 4 4;
    }

    .scope[data-playing='true'] .wave-main {
      @media (prefers-reduced-motion: no-preference) {
        animation: brass-pulse 0.75s ease-in-out infinite alternate;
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

    .lore {
      margin: 0;
      font-size: 0.875rem;
      color: var(--en-color-text-muted);
      border-inline-start: 2px solid var(--en-color-action);
      padding-inline-start: var(--en-space-3, 0.75rem);
    }

    .controls-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--en-space-4, 1rem);
      align-items: end;
    }

    @media (max-width: 640px) {
      .controls-row {
        grid-template-columns: 1fr;
        align-items: stretch;
      }
    }

    .slide-meta {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `}disconnectedCallback(){super.disconnectedCallback(),this.synth?.dispose(),this.synth=null}get activeMode(){return $.find(e=>e.id===this.mode)??$[0]}handleModeChange(e){let t=e.detail?.value??e.target.value;t&&t!==this.mode&&(this.mode=t,this.dispatchEvent(new CustomEvent(`wj-signal-change`,{detail:{mode:t},bubbles:!0,composed:!0})))}handleSlideInput(e){let t=e.target,n=Number(e.detail?.value??t.value??this.slidePosition);Number.isNaN(n)||(this.slidePosition=n,this.dispatchEvent(new CustomEvent(`wj-slide-change`,{detail:{position:n},bubbles:!0,composed:!0})))}handleTestTone(){if(this.synth||=new Ra,this.playing){this.synth.stop(),this.playing=!1;return}let e=this.synth.playTestTone(this.mode,this.slidePosition,()=>{this.playing=!1});this.playing=e}renderWavePath(e){switch(e){case`harmon`:return{main:`M 4 28 L 28 24 L 44 33 L 64 14 L 82 40 L 102 18 L 122 36 L 144 12 L 166 42 L 188 20 L 210 35 L 232 15 L 254 39 L 276 22 L 298 32 L 320 19 L 344 34 L 368 24 L 396 28`};case`plunger`:return{main:`M 4 28 C 28 6, 48 6, 72 28 C 96 50, 118 48, 144 28 C 170 8, 196 10, 224 28 C 252 46, 278 46, 308 28 C 336 12, 364 14, 396 28`,echo:`M 4 28 C 34 14, 54 14, 78 28 C 102 42, 124 42, 150 28 C 176 14, 202 16, 230 28 C 258 40, 284 40, 314 28 C 342 18, 368 20, 396 28`};case`fuzz-delay`:return{main:`M 4 28 L 20 10 L 54 10 L 62 46 L 96 46 L 104 10 L 142 10 L 150 46 L 188 46 L 196 10 L 234 10 L 242 46 L 280 46 L 288 10 L 326 10 L 334 46 L 372 46 L 382 28 L 396 28`,echo:`M 18 28 L 34 14 L 68 14 L 76 42 L 110 42 L 118 14 L 156 14 L 164 42 L 202 42 L 210 14 L 248 14 L 256 42 L 294 42 L 302 14 L 340 14 L 348 42 L 386 42 L 396 28`};default:return{main:`M 4 28 Q 36 8, 68 28 T 132 28 T 196 28 T 260 28 T 324 28 T 396 28`}}}render(){let e=this.activeMode,t=this.renderWavePath(e.id);return g`
      <section
        class="chassis"
        aria-label="Interactive trombone mute and pedal signal chain"
        data-en-theme=${e.overdrive?`stompbox-overdrive`:`brass-stompbox`}
        data-overdrive=${e.overdrive?`true`:`false`}
      >
        <div class="top-bar">
          <div class="label-group">
            <span class="led" aria-hidden="true"></span>
            <h2 class="chassis-title">Signal Chain · Mute &amp; Pedal Bench</h2>
          </div>
          <en-badge variant=${e.overdrive?`danger`:`accent`}>
            ${e.badge}
          </en-badge>
        </div>

        <en-segmented-control
          label="Trombone mute or pedal mode"
          .value=${this.mode}
          @en-change=${this.handleModeChange}
        >
          ${$.map(e=>g`
              <en-segmented-item value=${e.id} label=${e.shortLabel}>
                ${e.shortLabel}
              </en-segmented-item>
            `)}
        </en-segmented-control>

        <div class="scope" data-playing=${this.playing?`true`:`false`}>
          <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
            ${t.echo?g`<path class="wave-echo" d=${t.echo}></path>`:``}
            <path class="wave-main" d=${t.main}></path>
          </svg>
          <div class="readout">
            <p class="tagline">${e.tagline}</p>
            <span class="eq-hint">${e.eqHint}</span>
          </div>
        </div>

        <p class="lore">${e.lore}</p>

        <div class="controls-row">
          <div>
            <en-slider
              label="Slide Position"
              min="1"
              max="7"
              step="1"
              .value=${this.slidePosition}
              value-text=${this.slideNoteLabel}
              @en-input=${this.handleSlideInput}
              @en-change=${this.handleSlideInput}
            >
              <span slot="label">Slide Position</span>
              <span slot="description" class="slide-meta">${this.slideNoteLabel}</span>
            </en-slider>
          </div>
          <en-button
            variant=${e.overdrive?`danger`:`primary`}
            @click=${this.handleTestTone}
          >
            ${this.playing?`Stop Tone`:`Play Test Tone`}
          </en-button>
        </div>
      </section>
    `}};customElements.get(`wj-signal-chain`)||customElements.define(`wj-signal-chain`,za);var Ba=class extends A{constructor(...e){super(...e),this.work=null}static{this.properties={work:{attribute:!1}}}static{this.styles=D`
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
      align-items: flex-start;
      gap: var(--en-space-2, 0.5rem);
      flex-wrap: wrap;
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
      font-size: 1.1875rem;
      line-height: 1.3;
      color: var(--en-color-text);
    }

    .ensemble {
      margin: 0.25rem 0 0;
      font-size: 0.875rem;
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
  `}handleOpenNotes(){this.work&&this.dispatchEvent(new CustomEvent(`wj-open-liner-notes`,{detail:{workId:this.work.id},bubbles:!0,composed:!0}))}render(){let e=this.work;if(!e)return g``;let t=e.links[0],n=+!!e.tracks?.length+ +!!e.audioClips?.length;return g`
      <en-card>
        <div slot="header">
          <div class="card-head">
            <en-badge variant="neutral">${e.formatLabel}</en-badge>
            <span class="year">${e.year}</span>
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
          ${t?g`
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
    `}};customElements.get(`wj-work-card`)||customElements.define(`wj-work-card`,Ba);var Va=[`1st · B♭2 (116.5 Hz)`,`2nd · A2 (110.0 Hz)`,`3rd · A♭2 (103.8 Hz)`,`4th · G2 (98.0 Hz)`,`5th · G♭2 (92.5 Hz)`,`6th · F2 (87.3 Hz)`,`7th · E2 (82.4 Hz)`];function Ha(){let e=new L.State(`open-bell`),t=new L.State(1),n=new L.State(`all`),r=new L.State(`full`),i=new L.State(`auto`),a=new L.State(null),o=new L.State(!1),s=new L.Computed(()=>{let t=e.get();return $.find(e=>e.id===t)??$[0]});return{signalMode:e,slidePosition:t,activeCategory:n,bioView:r,appearance:i,selectedWorkId:a,contactOpen:o,currentSignal:s,themeName:new L.Computed(()=>s.get().overdrive?`stompbox-overdrive`:`brass-stompbox`),filteredWorks:new L.Computed(()=>{let e=n.get();return e===`all`?Pa:Pa.filter(t=>t.categories.includes(e))}),selectedWork:new L.Computed(()=>{let e=a.get();return e?Pa.find(t=>t.id===e)??null:null}),slideNoteLabel:new L.Computed(()=>Va[Math.min(7,Math.max(1,Math.round(t.get())))-1])}}var Ua=`color-scheme`,Wa=[{value:`all`,label:`All Works`},{value:`albums`,label:`Albums`},{value:`solo`,label:`Solo & Notation`},{value:`ensembles`,label:`Ensembles`},{value:`live`,label:`Live Audio`}],Ga=class extends A{constructor(...e){super(...e),this.store=Ha(),this.storageListener=null,this.contactSubmitted=!1}static{this.properties={contactSubmitted:{type:Boolean,state:!0}}}static{this.styles=D`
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
      border-radius: var(--en-radius-control, 0.375rem);
      text-decoration: none;
      font-weight: 600;
    }

    .skip-link:focus {
      inset-block-start: 1rem;
    }

    .shell {
      max-width: 70rem;
      margin-inline: auto;
      padding-inline: clamp(1rem, 3vw, 2rem);
    }

    header.site-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--en-color-canvas) 90%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--en-color-line);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      padding-block: var(--en-space-3, 0.75rem);
    }

    .brand {
      display: inline-flex;
      align-items: baseline;
      gap: 0.625rem;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-name {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.0625rem;
      letter-spacing: -0.01em;
    }

    .brand-tag {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-action-text);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--en-space-4, 1rem);
    }

    main {
      display: grid;
      gap: clamp(3rem, 6vw, 5rem);
      padding-block: clamp(2rem, 5vw, 4rem) clamp(3.5rem, 7vw, 5.5rem);
    }

    main > section {
      scroll-margin-top: 5rem;
    }

    .hero {
      display: grid;
      gap: var(--en-space-6, 1.5rem);
    }

    .hero-copy {
      display: grid;
      gap: var(--en-space-3, 0.75rem);
      max-width: 48rem;
    }

    .eyebrow {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-size: clamp(2.5rem, 6vw, 4.25rem);
      line-height: 1.04;
      letter-spacing: -0.03em;
      color: var(--en-color-text);
    }

    .hero-lead {
      margin: 0;
      font-size: clamp(1.125rem, 2.2vw, 1.375rem);
      line-height: 1.5;
      color: var(--en-color-text-muted);
      max-width: 42rem;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-3, 0.75rem);
      margin-top: var(--en-space-1, 0.25rem);
    }

    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      margin-bottom: var(--en-space-5, 1.25rem);
    }

    .section-kicker {
      margin: 0 0 0.25rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-size: clamp(1.625rem, 3.2vw, 2.25rem);
      line-height: 1.18;
      letter-spacing: -0.02em;
      color: var(--en-color-text);
    }

    .bio-prose {
      margin: 0;
      max-width: 64ch;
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
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-4, 1rem);
    }

    .signal-block-label {
      margin: 0 0 0.375rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--en-color-action-text);
    }

    .signal-block-value {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.5;
      color: var(--en-color-text);
    }

    .works-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18.5rem, 1fr));
      gap: var(--en-space-4, 1rem);
    }

    .live-strip {
      margin-top: var(--en-space-6, 1.5rem);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-3, 0.75rem);
    }

    .live-strip-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-2, 0.5rem);
    }

    .live-strip h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.125rem;
    }

    .practice-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: var(--en-space-5, 1.25rem);
      align-items: start;
    }

    @media (max-width: 820px) {
      .practice-grid {
        grid-template-columns: 1fr;
      }
    }

    .notation-card {
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-3, 0.75rem);
    }

    .notation-card h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.25rem;
    }

    .notation-card p {
      margin: 0;
      line-height: 1.6;
      color: var(--en-color-text);
    }

    .notation-diagram {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      padding: var(--en-space-3, 0.75rem);
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px dashed var(--en-color-boundary);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      text-align: center;
      color: var(--en-color-text-muted);
    }

    footer.site-footer {
      border-top: 1px solid var(--en-color-line);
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
  `}connectedCallback(){super.connectedCallback(),typeof window<`u`&&(this.syncInitialAppearance(),this.storageListener=e=>{e.key===Ua&&this.syncInitialAppearance()},window.addEventListener(`storage`,this.storageListener))}disconnectedCallback(){super.disconnectedCallback(),typeof window<`u`&&this.storageListener&&(window.removeEventListener(`storage`,this.storageListener),this.storageListener=null)}syncInitialAppearance(){let e=null;try{e=window.localStorage.getItem(Ua)}catch{e=null}let t=e===`light`||e===`dark`?e:`auto`;this.store.appearance.set(t),this.applyDocumentAppearance(t),this.requestUpdate()}applyDocumentAppearance(e){if(typeof document>`u`)return;document.documentElement.setAttribute(`data-en-appearance`,e);let t=document.querySelector(`meta[name="color-scheme"]`);t&&(t.content=e===`auto`?`light dark`:e)}handleAppearanceChange(e){let t=e.detail?.value??e.target.value;if(t===`auto`||t===`light`||t===`dark`){this.store.appearance.set(t),this.applyDocumentAppearance(t);try{t===`auto`?window.localStorage.removeItem(Ua):window.localStorage.setItem(Ua,t)}catch{}this.requestUpdate()}}handleSignalChange(e){this.store.signalMode.set(e.detail.mode),this.requestUpdate()}handleSlideChange(e){this.store.slidePosition.set(e.detail.position),this.requestUpdate()}handleBioViewChange(e){let t=e.detail?.value??e.target.value;(t===`full`||t===`deconstructed`)&&(this.store.bioView.set(t),this.requestUpdate())}handleCategoryChange(e){let t=e.detail?.value??e.target.value;t&&(this.store.activeCategory.set(t),this.requestUpdate())}handleOpenLinerNotes(e){this.store.selectedWorkId.set(e.detail.workId),this.requestUpdate()}handleLinerDrawerChange(e){let t=e;t.detail&&t.detail.open===!1&&(this.store.selectedWorkId.set(null),this.requestUpdate())}openContactDrawer(){this.contactSubmitted=!1,this.store.contactOpen.set(!0),this.requestUpdate()}handleContactDrawerChange(e){let t=e;t.detail&&t.detail.open===!1&&(this.store.contactOpen.set(!1),this.requestUpdate())}handleContactSubmit(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),r=new URLSearchParams;for(let[e,t]of n.entries())r.append(e,String(t));typeof fetch<`u`&&fetch(`/`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:r.toString()}).catch(()=>{}),this.contactSubmitted=!0,t.reset()}scrollToSection(e){this.renderRoot.querySelector(`#${e}`)?.scrollIntoView({behavior:`smooth`,block:`start`})}render(){let e=this.store.currentSignal.get(),t=this.store.filteredWorks.get(),n=this.store.selectedWork.get(),r=this.store.bioView.get(),i=this.store.appearance.get(),a=Pa.find(e=>e.id===`transparency-kestra`)?.audioClips??[];return g`
      <header class="site-header">
        <a class="skip-link" href="#main-content">Skip to content</a>
        <div class="shell header-inner">
          <a class="brand" href="#top">
            <span class="brand-name">Westbrook Johnson</span>
            <span class="brand-tag">Trombone</span>
          </a>

          <nav class="nav-links" aria-label="Primary">
            <en-link href="#about" size="small">About</en-link>
            <en-link href="#listen" size="small">Listen</en-link>
            <en-link href="#practice" size="small">Scores &amp; Rig</en-link>
            <en-link href="#connect" size="small">Connect</en-link>
          </nav>

          <en-segmented-control
            size="small"
            label="Color appearance"
            .value=${i}
            @en-change=${this.handleAppearanceChange}
          >
            <en-segmented-item value="auto" label="Auto">Auto</en-segmented-item>
            <en-segmented-item value="light" label="Daylight">Daylight</en-segmented-item>
            <en-segmented-item value="dark" label="Club">Club</en-segmented-item>
          </en-segmented-control>
        </div>
      </header>

      <main id="main-content" class="shell">
        <section id="top" class="hero" aria-labelledby="hero-heading">
          <div class="hero-copy">
            <p class="eyebrow">Trombone · Mutes · Pedals · Brooklyn, NY</p>
            <h1 id="hero-heading">Westbrook Johnson</h1>
            <p class="hero-lead">
              Deconstructing the trombone tone by tone — traditional and improvised mutes,
              guitar effects pedals, written scores, and unrepeatable ensemble improvisation.
            </p>
            <div class="hero-actions">
              <en-button variant="primary" @click=${()=>this.scrollToSection(`listen`)}>
                Listen to Recordings
              </en-button>
              <en-button variant="secondary" @click=${this.openContactDrawer}>
                Booking &amp; Inquiries
              </en-button>
            </div>
          </div>

          <wj-signal-chain
            .mode=${e.id}
            .slidePosition=${this.store.slidePosition.get()}
            .slideNoteLabel=${this.store.slideNoteLabel.get()}
            @wj-signal-change=${this.handleSignalChange}
            @wj-slide-change=${this.handleSlideChange}
          ></wj-signal-chain>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Biography</p>
              <h2 id="about-heading">Tone by Tone</h2>
            </div>

            <en-segmented-control
              size="small"
              label="Biography view"
              .value=${r}
              @en-change=${this.handleBioViewChange}
            >
              <en-segmented-item value="full" label="Full Bio">Full Bio</en-segmented-item>
              <en-segmented-item value="deconstructed" label="Deconstructed">
                Deconstructed
              </en-segmented-item>
            </en-segmented-control>
          </div>

          ${r===`full`?g`<p class="bio-prose">${Ma}</p>`:g`
                <div class="signal-blocks">
                  ${Na.map(e=>g`
                      <article class="signal-block">
                        <h3 class="signal-block-label">${e.label}</h3>
                        <p class="signal-block-value">${e.value}</p>
                      </article>
                    `)}
                </div>
              `}
        </section>

        <section id="listen" aria-labelledby="listen-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Discography &amp; Ensembles</p>
              <h2 id="listen-heading">Recorded &amp; Live Works</h2>
            </div>

            <en-segmented-control
              size="small"
              label="Filter musical works"
              .value=${this.store.activeCategory.get()}
              @en-change=${this.handleCategoryChange}
            >
              ${Wa.map(e=>g`
                  <en-segmented-item value=${e.value} label=${e.label}>
                    ${e.label}
                  </en-segmented-item>
                `)}
            </en-segmented-control>
          </div>

          <div
            class="works-grid"
            @wj-open-liner-notes=${this.handleOpenLinerNotes}
          >
            ${t.map(e=>g`<wj-work-card .work=${e}></wj-work-card>`)}
          </div>

          ${a.length>0?g`
                <div class="live-strip" aria-label="Live audio excerpts">
                  <div class="live-strip-head">
                    <h3>Quick Listen · Live NYC Excerpts (transparency kestra)</h3>
                    <en-badge variant="accent">Direct Audio</en-badge>
                  </div>
                  ${a.map(e=>g`
                      <wj-audio-clip
                        title=${e.title}
                        date=${e.date}
                        venue=${e.venue}
                        src=${e.src}
                      ></wj-audio-clip>
                    `)}
                </div>
              `:``}
        </section>

        <section id="practice" aria-labelledby="practice-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Written &amp; Improvised</p>
              <h2 id="practice-heading">Scores &amp; Sonic Practice</h2>
            </div>
          </div>

          <div class="practice-grid">
            <article class="notation-card">
              <en-badge variant="accent">Custom Notation</en-badge>
              <h3>“Three Roads Diverged”</h3>
              <p>
                Premiered during Westbrook’s 2009 solo trombone debut at Freddy’s Backroom in
                Brooklyn, <em>Three Roads Diverged</em> was conceptualized using a custom
                notation system that gives equal weight to written composition and in-the-moment
                improvisation on every single note.
              </p>
              <div class="notation-diagram" aria-hidden="true">
                <span>WRITTEN PITCH<br />&amp; STRUCTURE</span>
                <span>⇄<br />EQUAL WEIGHT</span>
                <span>LIVE TIMBRE<br />&amp; CHOICE</span>
              </div>
            </article>

            <en-accordion multiple>
              <en-accordion-item
                open
                value="deconstructed-trombone"
                label="The Deconstructed Trombone"
                heading-level="3"
              >
                <p>
                  From traditional harmon, cup, and plunger mutes to improvised acoustic
                  attachments and guitar effects pedals, Westbrook strips brass tone down to
                  breath, overtones, and attack — then reassembles it into live, unrepeatable
                  textures.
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
        </section>
      </main>

      <footer id="connect" class="site-footer">
        <div class="shell footer-inner">
          <div class="footer-top">
            <div>
              <p class="section-kicker">Brooklyn, NY</p>
              <h2>Booking, Ensembles &amp; Collaborations</h2>
            </div>
            <en-button variant="primary" @click=${this.openContactDrawer}>
              Send an Inquiry
            </en-button>
          </div>

          <div class="footer-links" aria-label="External music links">
            ${Fa.map(e=>g`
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
            Westbrook Johnson · Trombone, Mutes &amp; Pedals · Brooklyn, NY
          </p>
        </div>
      </footer>

      <en-drawer
        placement="end"
        dismissible
        backdrop-dismiss
        .open=${n!==null}
        label=${n?.title??`Liner Notes`}
        description=${n?`${n.ensemble} · ${n.year}`:``}
        @en-change=${this.handleLinerDrawerChange}
      >
        ${n?g`
              <div class="drawer-stack">
                <p class="drawer-meta">${n.role}</p>
                <p class="drawer-prose">${n.linerNotes}</p>

                ${n.personnel?g`
                      <div>
                        <p class="section-kicker">Personnel</p>
                        <p class="drawer-prose">${n.personnel}</p>
                      </div>
                    `:``}
                ${n.tracks?.length?g`
                      <div>
                        <p class="section-kicker">Tracklist</p>
                        <ol class="track-list">
                          ${n.tracks.map(e=>g`<li>${e}</li>`)}
                        </ol>
                      </div>
                    `:``}
                ${n.audioClips?.length?g`
                      <div class="drawer-stack">
                        <p class="section-kicker">Live Audio Excerpts</p>
                        ${n.audioClips.map(e=>g`
                            <wj-audio-clip
                              title=${e.title}
                              date=${e.date}
                              venue=${e.venue}
                              src=${e.src}
                            ></wj-audio-clip>
                          `)}
                      </div>
                    `:``}

                <div class="drawer-links">
                  ${n.links.map(e=>g`
                      <en-link href=${e.href} target="_blank" rel="noopener noreferrer">
                        ${e.label} ↗
                      </en-link>
                    `)}
                </div>
              </div>
            `:``}
      </en-drawer>

      <en-drawer
        placement="end"
        dismissible
        backdrop-dismiss
        .open=${this.store.contactOpen.get()}
        label="Booking &amp; Inquiries"
        description="Gigs, ensemble sessions, commissions, or saying hi in Brooklyn."
        @en-change=${this.handleContactDrawerChange}
      >
        ${this.contactSubmitted?g`
              <div class="drawer-stack">
                <en-badge variant="success">Message Sent</en-badge>
                <p class="drawer-prose">
                  Thanks for reaching out — Westbrook will get back to you soon.
                </p>
                <en-button
                  variant="secondary"
                  @click=${()=>{this.store.contactOpen.set(!1),this.requestUpdate()}}
                >
                  Close
                </en-button>
              </div>
            `:g`
              <form
                class="contact-form"
                name="booking"
                method="POST"
                data-netlify="true"
                @submit=${this.handleContactSubmit}
              >
                <input type="hidden" name="form-name" value="booking" />
                <en-text-field
                  label="Your name"
                  name="name"
                  required
                  placeholder="Alex Rivera"
                ></en-text-field>
                <en-text-field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                ></en-text-field>
                <en-textarea
                  label="Message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about the gig, recording session, or project..."
                ></en-textarea>
                <en-button variant="primary" type="submit">Send Inquiry</en-button>
              </form>
            `}
      </en-drawer>
    `}};customElements.get(`wj-portfolio-app`)||customElements.define(`wj-portfolio-app`,Ga);