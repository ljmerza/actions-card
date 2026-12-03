function t(t,e,i,s){var o,r=arguments.length,n=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(n=(r<3?o(n):r>3?o(e,i,n):o(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(i,t,s)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,v=globalThis,_=v.trustedTypes,m=_?_.emptyScript:"",f=v.reactiveElementPolyfillSupport,g=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!c(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),v.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const r=o.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const r=this.constructor;if(!1===s&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??b)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[g("elementProperties")]=new Map,x[g("finalized")]=new Map,f?.({ReactiveElement:x}),(v.reactiveElementVersions??=[]).push("2.1.2");const S=globalThis,w=t=>t,A=S.trustedTypes,E=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+O,T=`<${k}>`,N=document,F=()=>N.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,D="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,H=/>/g,I=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,M=/"/g,J=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),W=new WeakMap,V=N.createTreeWalker(N,129);function Y(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=P;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(n.lastIndex=d,c=n.exec(i),null!==c);)d=n.lastIndex,n===P?"!--"===c[1]?n=j:void 0!==c[1]?n=H:void 0!==c[2]?(J.test(c[2])&&(o=RegExp("</"+c[2],"g")),n=I):void 0!==c[3]&&(n=I):n===I?">"===c[0]?(n=o??P,l=-1):void 0===c[1]?l=-2:(l=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?I:'"'===c[3]?M:z):n===M||n===z?n=I:n===j||n===H?n=P:(n=I,o=void 0);const h=n===I&&t[e+1].startsWith("/>")?" ":"";r+=n===P?i+T:l>=0?(s.push(a),i.slice(0,l)+C+i.slice(l)+O+h):i+O+(-2===l?e:h)}return[Y(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Z{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[c,l]=K(t,e);if(this.el=Z.createElement(c,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=V.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(C)){const e=l[r++],i=s.getAttribute(t).split(O),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?et:"?"===n[1]?it:"@"===n[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(O)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(J.test(s.tagName)){const t=s.textContent.split(O),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],F()),V.nextNode(),a.push({type:2,index:++o});s.append(t[e],F())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(O,t+1));)a.push({type:7,index:o}),t+=O.length-1}o++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===q)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=U(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=G(t,o._$AS(t,e.values),o,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??N).importNode(e,!0);V.currentNode=s;let o=V.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new X(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new ot(o,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(o=V.nextNode(),r++)}return V.currentNode=N,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),U(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new Z(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new X(this.O(F()),this.O(F()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(t,e=this,i,s){const o=this.strings;let r=!1;if(void 0===o)t=G(this,t,e,0),r=!U(t)||t!==this._$AH&&t!==q,r&&(this._$AH=t);else{const s=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=G(this,s[i+n],e,n),a===q&&(a=this._$AH[n]),r||=!U(a)||a!==this._$AH[n],a===B?t=B:t!==B&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class st extends tt{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??B)===q)return;const i=this._$AH,s=t===B&&i!==B||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==B&&(i===B||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const rt=S.litHtmlPolyfillSupport;rt?.(Z,X),(S.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class at extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new X(e.insertBefore(F(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}at._$litElement$=!0,at.finalized=!0,nt.litElementHydrateSupport?.({LitElement:at});const ct=nt.litElementPolyfillSupport;ct?.({LitElement:at}),(nt.litElementVersions??=[]).push("4.2.2");const lt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:b},dt=(t=lt,e,i)=>{const{kind:s,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,o,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];e.call(this,i),this.requestUpdate(s,o,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ht(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return ht({...t,state:!0,attribute:!1})}const ut={services:[],auto_select_single:!0,cache_schemas:!0,history:{enabled:!0,max_items:20,show_timestamp:!0},layout:{mode:"dropdown",compact:!1,show_service_description:!0,columns:2},undo:{enabled:!0,timeout:1e4},favorites:{enabled:!0,show_in_toolbar:!0,actions:[]}};function vt(t){return"string"==typeof t?{service:t}:t}function _t(t){return"string"==typeof t?t:t.service}function mt(t){return t.map(vt)}function ft(t){const e=t.split(".");return 2!==e.length?null:{domain:e[0],service:e[1],fullName:t}}const gt=n`
  :host {
    --actions-card-padding: 16px;
  }

  ha-card {
    overflow: hidden;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--actions-card-padding);
    padding-bottom: 0;
  }

  .card-header h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .card-content {
    padding: var(--actions-card-padding);
  }

  .service-section {
    margin-bottom: 16px;
  }

  .service-description {
    color: var(--secondary-text-color);
    font-size: 0.875rem;
    margin-top: 8px;
    margin-bottom: 16px;
  }

  .form-section {
    margin-bottom: 16px;
  }

  .form-field {
    margin-bottom: 16px;
  }

  .form-field:last-child {
    margin-bottom: 0;
  }

  .field-label {
    display: block;
    font-weight: 500;
    margin-bottom: 4px;
    color: var(--primary-text-color);
  }

  .field-description {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  .required-indicator {
    color: var(--error-color, #db4437);
    margin-left: 2px;
  }

  .advanced-section {
    margin-top: 16px;
  }

  .advanced-toggle {
    display: flex;
    align-items: center;
    cursor: pointer;
    color: var(--primary-color);
    font-size: 0.875rem;
    margin-bottom: 8px;
  }

  .advanced-toggle ha-icon {
    margin-right: 4px;
    --mdc-icon-size: 18px;
  }

  .advanced-fields {
    padding-left: 8px;
    border-left: 2px solid var(--divider-color);
  }

  .actions-section {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: var(--actions-card-padding);
    padding-top: 0;
  }

  .actions-buttons-wrapper {
    display: flex;
    gap: 8px;
    align-items: center;
    width: 100%;
  }

  .history-section {
    border-top: 1px solid var(--divider-color);
    padding: var(--actions-card-padding);
  }

  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .history-header h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    background: var(--secondary-background-color);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    border: 1px solid var(--divider-color);
  }

  .history-item:hover {
    background: var(--primary-color);
    color: var(--text-primary-color);
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
    border-color: transparent;
  }

  .history-item:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .history-item-service {
    font-weight: 500;
    font-size: 0.875rem;
  }

  .history-item-time {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
  }

  .history-item:hover .history-item-time {
    color: var(--text-primary-color);
    opacity: 0.8;
  }

  .empty-state {
    text-align: center;
    padding: 32px 16px;
    color: var(--secondary-text-color);
  }

  .empty-state ha-icon {
    --mdc-icon-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  .loading {
    display: flex;
    justify-content: center;
    padding: 32px;
  }

  .spinner {
    width: 40px;
    height: 40px;
    box-sizing: border-box;
    border: 4px solid var(--divider-color);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: actions-card-spin 1s linear infinite;
  }

  @keyframes actions-card-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Native replacements for HA's removed mwc-* elements */
  .icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: none;
    color: inherit;
    cursor: pointer;
    --mdc-icon-size: 24px;
  }

  .icon-button:hover {
    background: rgba(127, 127, 127, 0.15);
  }

  .icon-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .service-select {
    width: 100%;
    min-height: 48px;
    padding: 0 12px;
    box-sizing: border-box;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--card-background-color, var(--primary-background-color));
    color: var(--primary-text-color);
    font: inherit;
    font-size: 1rem;
    cursor: pointer;
  }

  .service-select:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .error-message {
    color: var(--error-color, #db4437);
    padding: 16px;
    text-align: center;
  }

  /* Button Mode Styles */
  .service-buttons {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(var(--button-columns, 2), 1fr);
  }

  .service-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 16px;
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    font-size: 0.875rem;
    font-weight: 500;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.08);
    position: relative;
    overflow: hidden;
  }

  .service-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0));
    pointer-events: none;
  }

  .service-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1);
  }

  .service-button:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .service-button.selected {
    box-shadow: 0 0 0 3px var(--primary-color), 0 0 0 5px rgba(var(--rgb-primary-color), 0.3);
  }

  .service-button ha-icon {
    --mdc-icon-size: 20px;
  }

  .compact-mode .service-buttons {
    grid-template-columns: repeat(var(--button-columns, 3), 1fr);
  }

  .compact-mode .service-button {
    padding: 8px 12px;
    font-size: 0.8rem;
  }

  /* Validation Styles */
  .field-invalid {
    border-color: var(--error-color, #db4437);
  }

  .validation-message {
    color: var(--error-color, #db4437);
    font-size: 0.75rem;
    margin-top: 4px;
  }

  .required-fields-hint {
    color: var(--secondary-text-color);
    font-size: 0.75rem;
    font-style: italic;
    margin-top: 8px;
  }

  /* Response Display */
  .response-section {
    margin-top: 16px;
    padding: 16px;
    background: var(--secondary-background-color);
    border-radius: 8px;
    border-left: 4px solid var(--success-color, #4caf50);
  }

  .response-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .response-header h4 {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .response-content {
    font-family: monospace;
    font-size: 0.8rem;
    white-space: pre-wrap;
    word-break: break-all;
    max-height: 200px;
    overflow-y: auto;
  }

  .response-error {
    border-left-color: var(--error-color, #db4437);
  }

  /* Undo Button */
  .undo-section {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px var(--actions-card-padding);
    background: var(--warning-color, #ff9800);
    color: var(--text-primary-color);
    border-top: 1px solid var(--divider-color);
  }

  .undo-message {
    flex: 1;
    font-size: 0.875rem;
  }

  .undo-timer {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  /* Keyboard Shortcut Hints */
  .keyboard-hint {
    font-size: 0.7rem;
    color: var(--secondary-text-color);
    margin-left: 4px;
    opacity: 0.7;
  }

  /* Favorites Section */
  .favorites-section {
    border-bottom: 1px solid var(--divider-color);
    padding: var(--actions-card-padding);
  }

  .favorites-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .favorites-header h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .favorites-toolbar {
    display: flex;
    gap: 4px;
  }

  .favorites-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }

  .favorite-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 12px 8px;
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    min-height: 80px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .favorite-item::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0));
    pointer-events: none;
  }

  .favorite-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1);
  }

  .favorite-item:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .favorite-item ha-icon {
    --mdc-icon-size: 24px;
  }

  .favorite-name {
    font-size: 0.75rem;
    font-weight: 500;
    text-align: center;
    word-break: break-word;
  }

  .favorite-delete {
    position: absolute;
    top: 4px;
    right: 4px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .favorite-item:hover .favorite-delete {
    opacity: 1;
  }

  .favorite-add-button {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .star-button {
    --mdc-icon-size: 20px;
    color: var(--warning-color, #ff9800);
  }

  .star-button.active {
    color: var(--warning-color, #ff9800);
  }

  .star-button:not(.active) {
    color: var(--disabled-text-color);
  }
`;async function yt(t){return t.callWS({type:"get_services"})}function bt(t,e,i){return t[e]?.[i]||null}const $t="actions-card-history";function xt(){try{const t=localStorage.getItem($t);return t?JSON.parse(t):[]}catch{return console.warn("Failed to load history from localStorage"),[]}}const St="actions-card-favorites";function wt(){try{const t=localStorage.getItem(St);return t?JSON.parse(t):[]}catch{return console.warn("Failed to load favorites from localStorage"),[]}}function At(t){const e=wt().filter(e=>e.id!==t);try{localStorage.setItem(St,JSON.stringify(e))}catch{console.warn("Failed to delete favorite from localStorage")}}const Et="actions-card-services-cache";function Ct(t){try{const e={data:t,timestamp:Date.now()};localStorage.setItem(Et,JSON.stringify(e))}catch(t){console.warn("Failed to cache services:",t)}}async function Ot(t,e){try{return await t.callWS({type:"render_template",template:e})}catch(t){return console.warn("Failed to render template:",e,t),e}}async function kt(t,e){const i={};for(const[s,o]of Object.entries(e))"string"==typeof o&&Tt(o)?i[s]=await Ot(t,o):"object"!=typeof o||null===o||Array.isArray(o)?i[s]=o:i[s]=await kt(t,o);return i}function Tt(t){return t.includes("{{")||t.includes("{%")}function Nt(t){for(const e of Object.values(t)){if("string"==typeof e&&Tt(e))return!0;if("object"==typeof e&&null!==e&&!Array.isArray(e)&&Nt(e))return!0}return!1}function Ft(t){return null!=t&&(("string"!=typeof t||""!==t.trim())&&(!Array.isArray(t)||0!==t.length))}const Ut="actions-card-undo";const Rt=new class{constructor(){this.lastAction=null,this.undoTimeout=null}recordAction(t,e,i,s,o){const r=this.captureStates(t,o);this.lastAction={domain:e,service:i,data:s,target:o,timestamp:Date.now(),previousStates:r};try{localStorage.setItem(Ut,JSON.stringify(this.lastAction))}catch{console.warn("Failed to persist undo state")}}canUndo(){return null!==this.lastAction}async undo(t){if(!this.lastAction)return;const{domain:e,service:i,target:s,previousStates:o}=this.lastAction;try{if(this.isReversible(e,i)){const r=this.getReverseService(e,i,o),n=this.getReverseData(o);r&&s&&await t.callService(e,r,n,s)}else await this.restoreStates(t,o);this.clearUndo()}catch(t){throw console.error("Failed to undo action:",t),t}}clearUndo(){this.lastAction=null;try{localStorage.removeItem(Ut)}catch{console.warn("Failed to clear undo state")}}getLastAction(){return this.lastAction}loadFromStorage(){try{const t=localStorage.getItem(Ut);t&&(this.lastAction=JSON.parse(t))}catch{console.warn("Failed to load undo state from storage")}}captureStates(t,e){const i={};if(!e)return i;const s=this.getEntityIds(e);for(const e of s){const s=t.states[e];s&&(i[e]={...s})}return i}getEntityIds(t){const e=[];return t.entity_id&&(Array.isArray(t.entity_id)?e.push(...t.entity_id):e.push(t.entity_id)),e}isReversible(t,e){return["toggle","turn_on","turn_off","open","close"].includes(e)}getReverseService(t,e,i){if("turn_on"===e)return"turn_off";if("turn_off"===e)return"turn_on";if("open"===e)return"close";if("close"===e)return"open";if("toggle"===e){const t=Object.values(i);if(t.length>0)return"on"===t[0].state?"turn_off":"turn_on"}return null}getReverseData(t){const e={},i=Object.values(t);if(i.length>0){const t=i[0];t.attributes.brightness&&(e.brightness=t.attributes.brightness),t.attributes.rgb_color&&(e.rgb_color=t.attributes.rgb_color),t.attributes.color_temp&&(e.color_temp=t.attributes.color_temp)}return e}async restoreStates(t,e){for(const[i,s]of Object.entries(e)){const e=i.split(".")[0];try{"on"===s.state?await t.callService(e,"turn_on",{},{entity_id:i}):"off"===s.state&&await t.callService(e,"turn_off",{},{entity_id:i})}catch(t){console.warn(`Failed to restore state for ${i}:`,t)}}}};class Dt extends at{constructor(){super(...arguments),this._services={},this._selectedService=null,this._serviceSchema=null,this._formData={},this._target={},this._executing=!1,this._loading=!0,this._error=null,this._history=[],this._showAdvanced=!1,this._validation={valid:!0,missingFields:[]},this._lastResponse=null,this._responseError=null,this._canUndo=!1,this._undoTimeRemaining=0,this._favorites=[],this._isFavorited=!1,this._undoTimerInterval=null,this._handleKeyDown=t=>{const e=t.composedPath(),i=e[0];if(i&&(["INPUT","TEXTAREA","SELECT"].includes(i.tagName)||i.isContentEditable))return;const s=e.indexOf(this),o=e.slice(0,-1===s?e.length:s);if(o.some(t=>"ha-form"===t.localName||"ha-selector"===t.localName))return;const r=o.some(t=>"button"===t.localName||"ha-button"===t.localName||"a"===t.localName||"button"===t.getAttribute?.("role"));"Enter"!==t.key||r||!this._selectedService||this._executing?"Escape"===t.key&&(t.preventDefault(),this._clearForm()):(t.preventDefault(),this._handleExecute())}}static{this.styles=gt}setConfig(t){if(!t.services||!Array.isArray(t.services))throw new Error("You must define at least one service");this._config={...ut,...t,history:{...ut.history,...t.history},layout:{...ut.layout,...t.layout}}}static getConfigElement(){return document.createElement("actions-card-editor")}static getStubConfig(){return{services:["light.turn_on","light.turn_off"]}}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}async firstUpdated(){await this._loadServices(),this._loadHistory(),this._loadFavorites(),Rt.loadFromStorage(),this._canUndo=Rt.canUndo(),this.addEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown),this._undoTimerInterval&&clearInterval(this._undoTimerInterval)}updated(t){if(t.has("hass")&&this.hass){const e=t.get("hass");e&&e.connection===this.hass.connection||this._loadServices()}}async _loadServices(){if(this.hass){this._loading=!0,this._error=null;try{if(!1!==this._config?.cache_schemas){const t=function(){try{const t=localStorage.getItem(Et);if(!t)return null;const e=JSON.parse(t);return Date.now()-e.timestamp>3e5?(localStorage.removeItem(Et),null):e.data}catch{return null}}();if(t)return this._services=t,this._loading=!1,this._autoSelectSingle(),void yt(this.hass).then(t=>{this._services=t,Ct(t)})}this._services=await yt(this.hass),!1!==this._config?.cache_schemas&&Ct(this._services),this._autoSelectSingle()}catch(t){this._error=`Failed to load services: ${t instanceof Error?t.message:"Unknown error"}`,console.error("Failed to load services:",t)}finally{this._loading=!1}}}_autoSelectSingle(){if(!1!==this._config?.auto_select_single&&1===this._config?.services?.length){const t=mt(this._config.services)[0].service,e=ft(t);e&&this._services[e.domain]?.[e.service]&&(this._selectedService=t,this._serviceSchema=bt(this._services,e.domain,e.service),this._config.defaults?.[t]&&(this._formData={...this._config.defaults[t]}),this._validateForm())}}_loadHistory(){!1!==this._config?.history?.enabled&&(this._history=xt())}_loadFavorites(){if(!1!==this._config?.favorites?.enabled){const t=wt(),e=this._config?.favorites?.actions||[];this._favorites=[...e,...t]}}_checkFavoriteStatus(){var t,e,i;this._selectedService?this._isFavorited=(t=this._selectedService,e=this._formData,i=this._target,wt().some(s=>s.service===t&&JSON.stringify(s.data)===JSON.stringify(e)&&JSON.stringify(s.target)===JSON.stringify(i))):this._isFavorited=!1}_clearForm(){this._selectedService=null,this._serviceSchema=null,this._formData={},this._target={},this._showAdvanced=!1,this._validation={valid:!0,missingFields:[]},this._lastResponse=null,this._responseError=null}_validateForm(){this._serviceSchema?this._validation=function(t,e,i){const s=[];t.target&&!function(t){return!!(t.entity_id&&t.entity_id.length>0||t.device_id&&t.device_id.length>0||t.area_id&&t.area_id.length>0||t.floor_id&&t.floor_id.length>0||t.label_id&&t.label_id.length>0)}(i)&&s.push("target");const o=t.fields||{};for(const[t,i]of Object.entries(o))i.required&&!Ft(e[t])&&s.push(i.name||t);return{valid:0===s.length,missingFields:s}}(this._serviceSchema,this._formData,this._target):this._validation={valid:!0,missingFields:[]}}render(){return this._config?L`
      <ha-card>
        ${this._config.title?L`
              <div class="card-header">
                <h1>${this._config.title}</h1>
              </div>
            `:B}
        ${this._renderFavorites()}
        <div class="card-content">
          ${this._loading?this._renderLoading():this._error?this._renderError():this._renderContent()}
        </div>
        ${this._selectedService?L`
              <div class="actions-section">
                ${this._validation.valid?B:L`
                      <div class="required-fields-hint">
                        Required: ${this._validation.missingFields.join(", ")}
                      </div>
                    `}
                <div style="display: flex; gap: 8px; align-items: center;">
                  ${!1!==this._config?.favorites?.enabled?L`
                        <button
                          type="button"
                          class="icon-button star-button ${this._isFavorited?"active":""}"
                          @click=${this._handleToggleFavorite}
                          title="${this._isFavorited?"Remove from favorites":"Add to favorites"}"
                          aria-label="${this._isFavorited?"Remove from favorites":"Add to favorites"}"
                        >
                          <ha-icon .icon=${this._isFavorited?"mdi:star":"mdi:star-outline"}></ha-icon>
                        </button>
                      `:B}
                  <ha-button
                    class="execute-button"
                    @click=${this._handleExecute}
                    .disabled=${this._executing||!this._validation.valid}
                  >
                    ${this._executing?"Executing...":"Execute"}
                    <span class="keyboard-hint">(Enter)</span>
                  </ha-button>
                </div>
              </div>
            `:B}
        ${this._renderResponse()}
        ${this._canUndo?this._renderUndo():B}
        ${this._renderHistory()}
      </ha-card>
    `:L`<ha-card>No configuration</ha-card>`}_renderLoading(){return L`
      <div class="loading">
        <div class="spinner" role="progressbar" aria-label="Loading"></div>
      </div>
    `}_renderError(){return L` <div class="error-message">${this._error}</div> `}_renderContent(){const t=!(!1!==this._config?.auto_select_single&&1===this._config?.services?.length),e=this._config?.layout?.mode||"dropdown",i=this._config?.layout?.compact||"compact"===e;return L`
      <div class="${i?"compact-mode":""}">
        ${t?L`
              <div class="service-section">
                ${"dropdown"===e?this._renderServiceDropdown():this._renderServiceButtons()}
              </div>
            `:B}
        ${this._selectedService&&this._serviceSchema?L`
              ${this._config.layout?.show_service_description&&this._serviceSchema.description?L`
                    <div class="service-description">
                      ${this._serviceSchema.description}
                    </div>
                  `:B}
              <div class="form-section">${this._renderForm()}</div>
            `:B}
      </div>
    `}_renderServiceDropdown(){const t=mt(this._config.services).filter(t=>{const e=ft(t.service);return e&&void 0!==this._services[e.domain]?.[e.service]});return L`
      <select
        class="service-select"
        aria-label="Select Action"
        @change=${this._handleServiceSelected}
      >
        <option value="" disabled .selected=${!this._selectedService}>
          Select Action
        </option>
        ${t.map(t=>L`
            <option
              .value=${t.service}
              .selected=${this._selectedService===t.service}
            >
              ${t.label||this._getServiceDisplayName(t.service)}
            </option>
          `)}
      </select>
    `}_renderServiceButtons(){const t=mt(this._config.services).filter(t=>{const e=ft(t.service);return e&&void 0!==this._services[e.domain]?.[e.service]}),e=this._config?.layout?.columns||2;return L`
      <div
        class="service-buttons"
        style="--button-columns: ${e}"
      >
        ${t.map(t=>L`
            <button
              class="service-button ${this._selectedService===t.service?"selected":""}"
              style="${t.color?`background: ${t.color}`:""}"
              @click=${()=>this._selectService(t.service)}
            >
              ${t.icon?L`<ha-icon .icon=${t.icon}></ha-icon>`:B}
              <span>${t.label||this._getServiceDisplayName(t.service)}</span>
            </button>
          `)}
      </div>
    `}_getServiceDisplayName(t){const e=ft(t);if(!e)return t;const i=this._services[e.domain]?.[e.service];return i?.name?`${e.domain}: ${i.name}`:t}_renderForm(){if(!this._serviceSchema)return L``;const t=this._serviceSchema.fields||{},e=Object.entries(t).filter(([,t])=>!t.advanced),i=Object.entries(t).filter(([,t])=>t.advanced);return L`
      ${this._serviceSchema.target?L`
            <div class="form-field">
              <ha-selector
                .hass=${this.hass}
                .selector=${{target:this._serviceSchema.target}}
                .value=${this._target}
                .label=${"Target"}
                @value-changed=${this._handleTargetChanged}
              ></ha-selector>
            </div>
          `:B}
      ${e.map(([t,e])=>this._renderField(t,e))}
      ${i.length>0?L`
            <div class="advanced-section">
              <div
                class="advanced-toggle"
                @click=${()=>this._showAdvanced=!this._showAdvanced}
              >
                <ha-icon
                  .icon=${this._showAdvanced?"mdi:chevron-down":"mdi:chevron-right"}
                ></ha-icon>
                Show advanced options
              </div>
              ${this._showAdvanced?L`
                    <div class="advanced-fields">
                      ${i.map(([t,e])=>this._renderField(t,e))}
                    </div>
                  `:B}
            </div>
          `:B}
    `}_renderField(t,e){const i=e.selector||{text:{}},s=this._formData[t]??e.default;return L`
      <div class="form-field">
        <ha-selector
          .hass=${this.hass}
          .selector=${i}
          .value=${s}
          .label=${e.name||t}
          .required=${e.required||!1}
          @value-changed=${e=>this._handleFieldChanged(t,e)}
        ></ha-selector>
        ${e.description?L`<div class="field-description">${e.description}</div>`:B}
      </div>
    `}_renderResponse(){return this._lastResponse||this._responseError?L`
      <div class="response-section ${this._responseError?"response-error":""}">
        <div class="response-header">
          <h4>${this._responseError?"Error":"Response"}</h4>
          <button
            type="button"
            class="icon-button"
            aria-label="Close"
            @click=${()=>{this._lastResponse=null,this._responseError=null}}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="response-content">
          ${this._responseError||JSON.stringify(this._lastResponse,null,2)}
        </div>
      </div>
    `:B}_renderUndo(){return L`
      <div class="undo-section">
        <div class="undo-message">
          Action executed
          ${this._undoTimeRemaining>0?L`<span class="undo-timer">(${Math.ceil(this._undoTimeRemaining/1e3)}s)</span>`:B}
        </div>
        <ha-button
          class="undo-button"
          appearance="plain"
          size="s"
          @click=${this._handleUndo}
        >
          Undo
        </ha-button>
      </div>
    `}_renderFavorites(){return!1===this._config?.favorites?.enabled||0===this._favorites.length?B:L`
      <div class="favorites-section">
        <div class="favorites-header">
          <h3>Quick Actions</h3>
        </div>
        <div class="favorites-list">
          ${this._favorites.map(t=>L`
              <div
                class="favorite-item"
                style="${t.color?`background: ${t.color}`:""}"
                @click=${()=>this._handleFavoriteClick(t)}
              >
                ${t.icon?L`<ha-icon .icon=${t.icon}></ha-icon>`:L`<ha-icon icon="mdi:star"></ha-icon>`}
                <div class="favorite-name">${t.name}</div>
                ${t.id?L`
                      <button
                        type="button"
                        class="icon-button favorite-delete"
                        aria-label="Delete quick action"
                        @click=${e=>{e.stopPropagation(),this._handleDeleteFavorite(t.id)}}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `:B}
              </div>
            `)}
        </div>
      </div>
    `}_renderHistory(){if(!1===this._config?.history?.enabled||0===this._history.length)return B;const t=this._config.history?.max_items||20,e=this._history.slice(0,t);return L`
      <div class="history-section">
        <div class="history-header">
          <h3>Recent Actions</h3>
          <button
            type="button"
            class="icon-button"
            aria-label="Clear history"
            @click=${this._handleClearHistory}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        <div class="history-list">
          ${e.map(t=>L`
              <div
                class="history-item"
                @click=${()=>this._handleHistorySelect(t)}
              >
                <span class="history-item-service">${t.service}</span>
                ${this._config.history?.show_timestamp?L`
                      <span class="history-item-time">
                        ${this._formatTimestamp(t.timestamp)}
                      </span>
                    `:B}
              </div>
            `)}
        </div>
      </div>
    `}_formatTimestamp(t){const e=new Date(t),i=(new Date).getTime()-e.getTime();if(i<6e4)return"Just now";if(i<36e5){return`${Math.floor(i/6e4)}m ago`}if(i<864e5){return`${Math.floor(i/36e5)}h ago`}return e.toLocaleDateString()}_selectService(t){this._selectedService=t,this._formData={},this._target={},this._showAdvanced=!1,this._lastResponse=null,this._responseError=null;const e=ft(t);e&&(this._serviceSchema=bt(this._services,e.domain,e.service),this._config.defaults?.[t]&&(this._formData={...this._config.defaults[t]}),this._validateForm(),this._checkFavoriteStatus())}_handleServiceSelected(t){const e=t.target.value;e&&this._selectService(e)}_handleTargetChanged(t){this._target=t.detail.value||{},this._validateForm(),this._checkFavoriteStatus()}_handleFieldChanged(t,e){this._formData={...this._formData,[t]:e.detail.value},this._validateForm(),this._checkFavoriteStatus()}async _handleExecute(){if(!this._selectedService||this._executing)return;const t=ft(this._selectedService);if(!t)return;const e=this._config?.confirmations?.[this._selectedService];if(e){if(!confirm("string"==typeof e?e:"Are you sure you want to execute this action?"))return}this._executing=!0,this._lastResponse=null,this._responseError=null;try{let e={...this._formData};Nt(e)&&(e=await kt(this.hass,e));const i=Object.keys(this._target).length>0?this._target:void 0;!1!==this._config?.undo?.enabled&&Rt.recordAction(this.hass,t.domain,t.service,e,i);try{const s=await this.hass.callWS({type:"call_service",domain:t.domain,service:t.service,service_data:e,target:i,return_response:!0});s&&Object.keys(s).length>0&&(this._lastResponse=s)}catch{await async function(t,e,i,s,o){const r=s?Object.fromEntries(Object.entries(s).filter(([,t])=>null!=t&&""!==t)):void 0;await t.callService(e,i,r,o)}(this.hass,t.domain,t.service,e,i)}if(!1!==this._config.history?.enabled){const t=function(t){const e=xt(),i={id:`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,service:t.service,data:t.data,target:t.target,timestamp:Date.now()},s=e.filter(e=>!(e.service===t.service&&JSON.stringify(e.data)===JSON.stringify(t.data)&&JSON.stringify(e.target)===JSON.stringify(t.target))),o=[i,...s].slice(0,50);try{localStorage.setItem($t,JSON.stringify(o))}catch{console.warn("Failed to save history to localStorage")}return i}({service:this._selectedService,data:this._formData,target:this._target});this._history=[t,...this._history.filter(e=>e.id!==t.id)]}!1!==this._config?.undo?.enabled&&(this._canUndo=!0,this._undoTimeRemaining=this._config.undo?.timeout||1e4,this._undoTimerInterval&&clearInterval(this._undoTimerInterval),this._undoTimerInterval=window.setInterval(()=>{this._undoTimeRemaining-=100,this._undoTimeRemaining<=0&&(this._canUndo=!1,this._undoTimerInterval&&(clearInterval(this._undoTimerInterval),this._undoTimerInterval=null))},100)),this._showToast("Action executed successfully")}catch(t){const e=t instanceof Error?t.message:"Unknown error";this._responseError=e,this._showToast(`Execution failed: ${e}`),console.error("Service execution failed:",t)}finally{this._executing=!1}}async _handleUndo(){try{await Rt.undo(this.hass),this._canUndo=!1,this._undoTimerInterval&&(clearInterval(this._undoTimerInterval),this._undoTimerInterval=null),this._showToast("Action undone")}catch(t){const e=t instanceof Error?t.message:"Unknown error";this._showToast(`Undo failed: ${e}`),console.error("Undo failed:",t)}}_handleHistorySelect(t){this._selectedService=t.service,this._formData={...t.data},this._target={...t.target};const e=ft(t.service);e&&(this._serviceSchema=bt(this._services,e.domain,e.service)),this._checkFavoriteStatus()}_handleClearHistory(){!function(){try{localStorage.removeItem($t)}catch{console.warn("Failed to clear history from localStorage")}}(),this._history=[]}async _handleFavoriteClick(t){this._selectedService=t.service,this._formData={...t.data||{}},this._target={...t.target||{}};const e=ft(t.service);e&&(this._serviceSchema=bt(this._services,e.domain,e.service),this._validateForm()),this._checkFavoriteStatus(),this._validation.valid&&this._config?.favorites?.actions?.includes(t)&&await this._handleExecute()}_handleDeleteFavorite(t){At(t),this._loadFavorites(),this._checkFavoriteStatus()}_handleToggleFavorite(){if(this._selectedService){if(this._isFavorited){const t=this._favorites.find(t=>t.service===this._selectedService&&JSON.stringify(t.data)===JSON.stringify(this._formData)&&JSON.stringify(t.target)===JSON.stringify(this._target));t?.id&&At(t.id)}else{const t=prompt("Enter a name for this quick action:",this._selectedService);if(!t)return;const e=mt(this._config.services).find(t=>t.service===this._selectedService);!function(t){const e=wt(),i={id:`fav-${Date.now()}-${Math.random().toString(36).slice(2,11)}`,...t},s=[...e,i];try{localStorage.setItem(St,JSON.stringify(s))}catch{console.warn("Failed to save favorite to localStorage")}}({name:t,service:this._selectedService,data:this._formData,target:this._target,icon:e?.icon,color:e?.color})}this._loadFavorites(),this._checkFavoriteStatus()}}_showToast(t){const e=new CustomEvent("hass-notification",{bubbles:!0,composed:!0,detail:{message:t}});this.dispatchEvent(e)}}t([ht({attribute:!1})],Dt.prototype,"hass",void 0),t([pt()],Dt.prototype,"_config",void 0),t([pt()],Dt.prototype,"_services",void 0),t([pt()],Dt.prototype,"_selectedService",void 0),t([pt()],Dt.prototype,"_serviceSchema",void 0),t([pt()],Dt.prototype,"_formData",void 0),t([pt()],Dt.prototype,"_target",void 0),t([pt()],Dt.prototype,"_executing",void 0),t([pt()],Dt.prototype,"_loading",void 0),t([pt()],Dt.prototype,"_error",void 0),t([pt()],Dt.prototype,"_history",void 0),t([pt()],Dt.prototype,"_showAdvanced",void 0),t([pt()],Dt.prototype,"_validation",void 0),t([pt()],Dt.prototype,"_lastResponse",void 0),t([pt()],Dt.prototype,"_responseError",void 0),t([pt()],Dt.prototype,"_canUndo",void 0),t([pt()],Dt.prototype,"_undoTimeRemaining",void 0),t([pt()],Dt.prototype,"_favorites",void 0),t([pt()],Dt.prototype,"_isFavorited",void 0),customElements.get("actions-card")||customElements.define("actions-card",Dt);const Pt={title:"Title (optional)",services:"Services (e.g., light.turn_on)",auto_select_single:"Auto-select when only one service",enabled:"Enable history",max_items:"Max history items",show_timestamp:"Show timestamps",compact:"Compact mode",show_service_description:"Show service descriptions"},jt=["enabled","max_items","show_timestamp"],Ht=["compact","show_service_description"];class It extends at{constructor(){super(...arguments),this._services={},this._serviceOptions=[],this._loading=!0,this._loadStarted=!1}async setConfig(t){this._config=t,await this._loadServices()}updated(t){t.has("hass")&&this.hass&&this._config&&!this._loadStarted&&this._loadServices()}async _loadServices(){if(this.hass){this._loadStarted=!0;try{this._services=await yt(this.hass),this._serviceOptions=this._buildServiceOptions(),this._loading=!1}catch(t){console.error("Failed to load services:",t),this._loading=!1}}}_buildServiceOptions(){const t=[];for(const e of Object.keys(this._services).sort())for(const i of Object.keys(this._services[e]).sort()){const s=`${e}.${i}`,o=this._services[e][i],r=o.name?`${s} (${o.name})`:s;t.push({value:s,label:r})}return t}_schema(){return[{name:"title",selector:{text:{}}},{name:"services",selector:{select:{multiple:!0,custom_value:!0,reorder:!0,options:this._serviceOptions}}},{name:"auto_select_single",selector:{boolean:{}}},{name:"history",type:"expandable",title:"History Settings",schema:[{name:"enabled",selector:{boolean:{}}},{name:"max_items",selector:{number:{mode:"box"}}},{name:"show_timestamp",selector:{boolean:{}}}]},{name:"layout",type:"expandable",title:"Layout Settings",schema:[{name:"compact",selector:{boolean:{}}},{name:"show_service_description",selector:{boolean:{}}}]}]}_data(){const t=this._config;return{title:t.title||"",services:(t.services||[]).map(_t),auto_select_single:!1!==t.auto_select_single,history:{enabled:!1!==t.history?.enabled,max_items:t.history?.max_items||20,show_timestamp:!1!==t.history?.show_timestamp},layout:{compact:!0===t.layout?.compact,show_service_description:!1!==t.layout?.show_service_description}}}render(){return!this._config||this._loading?L`<div>Loading...</div>`:L`
      <ha-form
        .hass=${this.hass}
        .data=${this._data()}
        .schema=${this._schema()}
        .computeLabel=${t=>Pt[t.name]??t.name}
        @value-changed=${this._formChanged}
      ></ha-form>
    `}_formChanged(t){t.stopPropagation();const e=t.detail.value,i=this._data();let s={...this._config};e.title!==i.title&&(s.title=e.title||void 0),JSON.stringify(e.services??[])!==JSON.stringify(i.services)&&(s.services=this._mergeServices(e.services??[])),e.auto_select_single!==i.auto_select_single&&(s.auto_select_single=e.auto_select_single);for(const t of jt)e.history?.[t]!==i.history[t]&&(s={...s,history:{...s.history,[t]:e.history?.[t]}});for(const t of Ht)e.layout?.[t]!==i.layout[t]&&(s={...s,layout:{...s.layout,[t]:e.layout?.[t]}});this._updateConfig(s)}_mergeServices(t){const e=[...this._config.services||[]];return t.map(t=>{const i=e.findIndex(e=>_t(e)===t);return-1===i?t:e.splice(i,1)[0]})}_updateConfig(t){this._config=t;const e=new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0});this.dispatchEvent(e)}static{this.styles=n`
    ha-form {
      display: block;
    }
  `}}t([ht({attribute:!1})],It.prototype,"hass",void 0),t([pt()],It.prototype,"_config",void 0),t([pt()],It.prototype,"_services",void 0),t([pt()],It.prototype,"_serviceOptions",void 0),t([pt()],It.prototype,"_loading",void 0),customElements.get("actions-card-editor")||customElements.define("actions-card-editor",It),console.info("%c ACTIONS-CARD %c 1.0.0 ","color: white; background: #039be5; font-weight: 700;","color: #039be5; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.some(t=>"actions-card"===t.type)||window.customCards.push({type:"actions-card",name:"Actions Card",description:"A card for executing Home Assistant services with dynamic forms",preview:!1});
