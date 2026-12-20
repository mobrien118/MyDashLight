var $l=Object.defineProperty;var Es=(s,n)=>()=>(s&&(n=s(s=0)),n);var Tl=(s,n)=>{for(var e in n)$l(s,e,{get:n[e],enumerable:!0})};function fs(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function Ei(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function ac(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function oa(s){return ac(s,n=>n.unicode)}function lc(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}n(Wt),n(Pt,tc,{[aa]:[ec,!0],[da]:[[nc,sc]],[ca]:[ic,!0]}),n(Ai,void 0,{[la]:[""]})}function ha(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function dc(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,Zd);Pi[s]=o,o.onupgradeneeded=i=>{i.oldVersion<Qd&&lc(o.result)},ha(e,t,o)});return n.onclose=()=>Di(s),n}function cc(s){return ms[s]||(ms[s]=dc(s)),ms[s]}function tt(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),a=typeof n=="string"?r.objectStore(n):n.map(d=>r.objectStore(d)),l;t(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function Di(s){let n=Pi[s],e=n&&n.result;if(e){e.close();let t=vs[s];if(t)for(let o of t)o()}delete Pi[s],delete ms[s],delete vs[s]}function hc(s){return new Promise((n,e)=>{Di(s);let t=indexedDB.deleteDatabase(s);ha(n,e,t)})}function uc(s,n){let e=vs[s];e||(e=vs[s]=[]),e.push(n)}function Ut(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||pc.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function ua(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=fc)}function gc(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:h})=>{let c=[...new Set(ua([...(r||[]).map(Ut).flat(),...(l||[]).map(Ut).flat(),...Ut(e),t]))].sort(),f={annotation:e,group:o,order:i,tags:l,tokens:c,unicode:d,version:h};if(t&&(f.emoticon=t),r&&(f.shortcodes=r),a){f.skinTones=[],f.skinUnicodes=[],f.skinVersions=[];for(let{tone:u,emoji:g,version:v}of a)f.skinTones.push(u),f.skinUnicodes.push(g),f.skinVersions.push(v)}return f})}function pa(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function Ct(s,n,e){pa(s,"get",n,e)}function fa(s,n,e){pa(s,"getAll",n,e)}function Li(s){s.commit&&s.commit()}function mc(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function ga(s,n){let e=mc(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function bc(s){return!await Ri(s,Wt,bs)}async function vc(s,n,e){let[t,o]=await Promise.all([Ci,bs].map(i=>Ri(s,Wt,i)));return t===e&&o===n}async function yc(s,n){return tt(s,Pt,Gt,(t,o,i)=>{let r,a=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let h of d)if(r=h.unicode,n(h))return i(h);if(d.length<50)return i();a()}};a()})}async function ma(s,n,e,t){try{let o=gc(n);await tt(s,[Pt,Wt],Si,([i,r],a)=>{let l,d,h=0;function c(){++h===2&&f()}function f(){if(!(l===t&&d===e)){i.clear();for(let u of o)i.put(u);r.put(t,Ci),r.put(e,bs),Li(a)}}Ct(r,Ci,u=>{l=u,c()}),Ct(r,bs,u=>{d=u,c()})})}finally{}}async function xc(s,n){return tt(s,Pt,Gt,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);fa(e.index(da),i,o)})}async function ba(s,n){let e=ua(Ut(n));return e.length?tt(s,Pt,Gt,(t,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=ga(r,h=>h.unicode);i(d.sort((h,c)=>h.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let h=e[d],c=d===e.length-1?IDBKeyRange.bound(h,h+"￿",!1,!0):IDBKeyRange.only(h);fa(t.index(aa),c,f=>{r.push(f),a()})}}):[]}async function wc(s,n){let e=await ba(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await yc(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function kc(s,n){return tt(s,Pt,Gt,(e,t,o)=>Ct(e,n,i=>{if(i)return o(i);Ct(e.index(ca),n,r=>o(r||null))}))}function Ri(s,n,e){return tt(s,n,Gt,(t,o,i)=>Ct(t,e,i))}function $c(s,n,e,t){return tt(s,n,Si,(o,i)=>{o.put(t,e),Li(i)})}function Tc(s,n){return tt(s,Ai,Si,(e,t)=>Ct(e,n,o=>{e.put((o||0)+1,n),Li(t)}))}function _c(s,n,e){return e===0?[]:tt(s,[Ai,Pt],Gt,([t,o],i,r)=>{let a=[];t.index(la).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function h(u){if(a.push(u),a.length===e)return r(a);d.continue()}let c=d.primaryKey,f=n.byName(c);if(f)return h(f);Ct(o,c,u=>{if(u)return h(u);d.continue()})}})}function Ec(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let h=r.charAt(d),c=a.get(h);c||(c=new Map,a.set(h,c)),a=c}let l=a.get(gs);l||(l=[],a.set(gs,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let h=o.charAt(d),c=r.get(h);if(c)r=c;else return[]}if(i)return r.get(gs)||[];let a=[],l=[r];for(;l.length;){let h=[...l.shift().entries()].sort((c,f)=>c[0]<f[0]?-1:1);for(let[c,f]of h)c===gs?a.push(...f):l.push(f)}return a}}function Pc(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||Cc.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function ra(s){Pc(s);let n=(f,u)=>f.name.toLowerCase()<u.name.toLowerCase()?-1:1,e=s.sort(n),o=Ec(s,f=>{let u=new Set;if(f.shortcodes)for(let g of f.shortcodes)for(let v of Ut(g))u.add(v);return u}),i=f=>o(f,!0),r=f=>o(f,!1),a=f=>{let u=Ut(f),g=u.map((v,k)=>(k<u.length-1?i:r)(v));return ga(g,v=>v.name).sort(n)},l=new Map,d=new Map;for(let f of s){d.set(f.name.toLowerCase(),f);for(let u of f.shortcodes||[])l.set(u.toLowerCase(),f)}return{all:e,search:a,byShortcode:f=>l.get(f.toLowerCase()),byName:f=>d.get(f.toLowerCase())}}function vn(s){if(!s)return s;if(Mc&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function va(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Sc(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Ac.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function ya(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function Dc(s){let n=await fetch(s,{method:"HEAD"});ya(n,s);let e=n.headers.get("etag");return va(e),e}async function Mi(s){let n=await fetch(s);ya(n,s);let e=n.headers.get("etag");va(e);let t=await n.json();return Sc(t),[e,t]}function Lc(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function Rc(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function xa(s){let n=JSON.stringify(s),e=Rc(n),t=await crypto.subtle.digest("SHA-1",e),o=Lc(t);return btoa(o)}async function Oc(s,n){let e,t=await Dc(n);if(!t){let o=await Mi(n);t=o[0],e=o[1],t||(t=await xa(e))}await vc(s,n,t)||(e||(e=(await Mi(n))[1]),await ma(s,e,n,t))}async function Ic(s,n){let[e,t]=await Mi(n);e||(e=await xa(t)),await ma(s,t,n,e)}async function Nc(s,n){try{await Oc(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var Zd,Qd,Pt,Wt,Ai,ec,aa,tc,la,nc,sc,da,Ci,bs,ia,Gt,Si,ca,ic,oc,rc,Pi,ms,vs,pc,fc,gs,Cc,Mc,Ac,Kt,Oi=Es(()=>{Zd=1,Qd=1,Pt="emoji",Wt="keyvalue",Ai="favorites",ec="tokens",aa="tokens",tc="unicode",la="count",nc="group",sc="order",da="group-order",Ci="eTag",bs="url",ia="skinTone",Gt="readonly",Si="readwrite",ca="skinUnicodes",ic="skinUnicodes",oc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",rc="en";Pi={},ms={},vs={};pc=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);fc=2;gs="";Cc=["name","url"];Mc=typeof wrappedJSObject<"u";Ac=["annotation","emoji","group","order","version"];Kt=class{constructor({dataSource:n=oc,locale:e=rc,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=ra(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await cc(this._dbName);uc(this._dbName,this._clear);let e=this.dataSource;await bc(n)?await Ic(n,e):this._lazyUpdate=Nc(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return Ei(n),await this.ready(),oa(await xc(this._db,n)).map(vn)}async getEmojiBySearchQuery(n){fs(n),await this.ready();let e=this._custom.search(n),t=oa(await ba(this._db,n)).map(vn);return[...e,...t]}async getEmojiByShortcode(n){fs(n),await this.ready();let e=this._custom.byShortcode(n);return e||vn(await wc(this._db,n))}async getEmojiByUnicodeOrName(n){fs(n),await this.ready();let e=this._custom.byName(n);return e||vn(await kc(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await Ri(this._db,Wt,ia)||0}async setPreferredSkinTone(n){return Ei(n),await this.ready(),$c(this._db,Wt,ia,n)}async incrementFavoriteEmojiCount(n){return fs(n),await this.ready(),Tc(this._db,n)}async getTopFavoriteEmoji(n){return Ei(n),await this.ready(),(await _c(this._db,this._custom,n)).map(vn)}set customEmoji(n){this._custom=ra(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await Di(this._dbName)}async delete(){await this._shutdown(),await hc(this._dbName)}}});function ka(s){return s.unicode.includes("‍")}function Gc(s){let n=$a(s,"#000"),e=$a(s,"#fff");return n&&e&&Kc(n,e)}function Vc(){let s=Object.entries(zc);try{for(let[n,e]of s)if(Gc(n))return e}catch{}finally{}return s[0][1]}function Qc(s,n){if(n===0)return s;let e=s.indexOf(Xc);return e!==-1?s.substring(0,e)+String.fromCodePoint(Jc+n-1)+s.substring(e):(s.endsWith(qc)&&(s=s.substring(0,s.length-1)),s+Yc+String.fromCodePoint(Zc+n-1))}function qe(s){s.preventDefault(),s.stopPropagation()}function zi(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function Da(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function eh(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:t,name:a,shortcodes:i,url:r,category:l,annotation:d,id:t||a,skins:o&&e(o)}))}function nh(s,n,e){let t;th?(t=new ResizeObserver(e),t.observe(s)):xs(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function Ta(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function _a(s,n,e){let t=Ta(n);if(!t){if(!Mt){Mt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])Mt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(Mt),Mt.firstChild.nodeValue=s,Ta(Mt)}finally{Mt.remove()}}return t}function ih(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof ji>"u"&&(ji=_a(sh,n,n));let a=_a(o.unicode,i,n)/1.8<ji;Wi.set(o.unicode,a),a||(t=!1)}return t}function oh(s){return Da(s,n=>n)}function rh(s){s&&(s.scrollTop=0)}function yn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function Ea(s){return""+s}function ah(s){let n=document.createElement("template");return n.innerHTML=s,n}function uh(s,n){hh?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function ph(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function fh(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=ph(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&uh(t,s)}function gh(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)t.removeAttribute(r);else{let h=a+Ea(d)+l;t.setAttribute(r,h)}else{let h;Array.isArray(d)?fh(d,e):d instanceof Element?(h=d,t.replaceWith(h)):t.nodeValue=Ea(d),h&&(e.targetNode=h)}}}function mh(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,h=s.length;d<h;d++){let c=s[d];if(n+=c.slice(a),d===h-1)break;for(let m=0;m<c.length;m++)switch(c.charAt(m)){case"<":{c.charAt(m+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let f=r[r.length-1],u=yn(i,f,()=>[]),g,v,k;if(t){let m=/(\S+)="?([^"=]*)$/.exec(c);g=m[1],v=m[2];let y=/^([^">]*)("?)/.exec(s[d+1]);k=y[1],n=n.slice(0,-1*m[0].length),a=y[0].length}else a=0;let _={attributeName:g,attributeValuePre:v,attributeValuePost:k,expressionIndex:d};u.push(_),!e&&!t&&(n+=" ")}return{template:ah(n),elementsToBindings:i}}function Ca(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function bh(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))Ca(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=n.get(++r);a&&Ca(a,i,e)}while(i=o.nextNode())}return e}function vh(s){let{template:n,elementsToBindings:e}=yn(lh,s,()=>mh(s)),t=n.cloneNode(!0).content.firstElementChild,o=bh(t,e);return function(r){return gh(r,o),t}}function yh(s){let n=yn(dh,s,()=>new Map),e=ch;function t(i,...r){let a=yn(n,i,()=>new Map);return yn(a,e,()=>vh(i))(r)}function o(i,r,a){return i.map((l,d)=>{let h=e;e=a(l);try{return r(l,d)}finally{e=h}})}return{map:o,html:t}}function xh(s,n,e,t,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:h,unicodeWithSkin:c}=e,{html:f,map:u}=yh(n);function g(m,y,P){return u(m,(H,X)=>f`<button role="${y?"option":"menuitem"}" aria-selected="${y?X===n.activeSearchItem:null}" aria-label="${d(H,n.currentSkinTone)}" title="${h(H)}" class="${"emoji"+(y&&X===n.activeSearchItem?" active":"")+(H.unicode?"":" custom-emoji")}" id="${`${P}-${H.id}`}" style="${H.unicode?null:`--custom-emoji-background: url(${JSON.stringify(H.url)})`}">${H.unicode?c(H,n.currentSkinTone):""}</button>`,H=>`${P}-${H.id}`)}let k=f`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${u(n.skinTones,(m,y)=>f`<div id="skintone-${y}" class="emoji ${y===n.activeSkinTone?"active":""}" aria-selected="${y===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[y]}" aria-label="${n.i18n.skinTones[y]}">${m}</div>`,m=>m)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${u(n.groups,m=>f`<button role="tab" class="nav-button" aria-controls="tab-${m.id}" aria-label="${n.i18n.categories[m.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===m.id}" title="${n.i18n.categories[m.name]}" data-group-id="${m.id}"><div class="nav-emoji emoji">${m.emoji}</div></button>`,m=>m.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${u(n.currentEmojisWithCategories,(m,y)=>f`<div><div id="menu-label-${y}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:m.category?m.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(m.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${n.searchMode?"search-results":null}">${g(m.emojis,n.searchMode,"emo")}</div></div>`,m=>m.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,_=(m,y)=>{for(let P of s.querySelectorAll(`[${m}]`))y(P,P.getAttribute(m))};if(l){s.appendChild(k);for(let m of["click","focusout","input","keydown","keyup"])_(`data-on-${m}`,(y,P)=>{y.addEventListener(m,t[P])});_("data-ref",(m,y)=>{i[y]=m}),r.addEventListener("abort",()=>{s.removeChild(k)})}_("data-action",(m,y)=>{let P=a.get(y);P||a.set(y,P=new WeakSet),P.has(m)||(P.add(m),o[y](m))})}function wh(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let d=[...o];o.clear();try{for(let h of d)h()}finally{i=!1,o.size&&(i=!0,ws(r))}},a=new Proxy({},{get(d,h){if(e){let c=t.get(h);c||(c=new Set,t.set(h,c)),c.add(e)}return d[h]},set(d,h,c){if(d[h]!==c){d[h]=c;let f=t.get(h);if(f){for(let u of f)o.add(u);i||(i=!0,ws(r))}}return!0}}),l=d=>{let h=()=>{let c=e;e=h;try{return d()}finally{e=c}};return h()};return s.addEventListener("abort",()=>{n=!0}),{state:a,createEffect:l}}function Hi(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function kh(s,n,e){{let t=s.closest(".tabpanel"),o=Pa.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),Pa.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function $h(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=wh(o),a=new Map;ys(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ys(i,n),ys(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Fc,isRtl:!1,currentGroupIndex:0,groups:Ii,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=E=>{s.getElementById(E).focus()},d=E=>s.getElementById(`emo-${E.id}`),h=(E,N)=>{e.rootElement.dispatchEvent(new CustomEvent(E,{detail:N,bubbles:!0,composed:!0}))},c=(E,N)=>E.id===N.id,f=(E,N)=>{let{category:U,emojis:V}=E,{category:ie,emojis:he}=N;return U!==ie?!1:Hi(V,he,c)},u=E=>{Hi(i.currentEmojis,E,c)||(i.currentEmojis=E)},g=E=>{i.searchMode!==E&&(i.searchMode=E)},v=E=>{Hi(i.currentEmojisWithCategories,E,f)||(i.currentEmojisWithCategories=E)},k=(E,N)=>N&&E.skins&&E.skins[N]||E.unicode,y={labelWithSkin:(E,N)=>oh([E.name||k(E,N),E.annotation,...E.shortcodes||Fi].filter(Boolean)).join(", "),titleForEmoji:E=>E.annotation||(E.shortcodes||Fi).join(", "),unicodeWithSkin:k},P={onClickSkinToneButton:nt,onEmojiClick:Ye,onNavClick:te,onNavKeydown:me,onSearchKeydown:K,onSkinToneOptionsClick:Re,onSkinToneOptionsFocusOut:De,onSkinToneOptionsKeydown:Pe,onSkinToneOptionsKeyup:xe,onSearchInput:Xe},H={calculateEmojiGridStyle:M,updateOnIntersection:x},X=!0;r(()=>{xh(s,i,y,P,H,e,o,a,X),X=!1}),i.emojiVersion||Bi().then(E=>{E||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function E(){let N=!1,U=setTimeout(()=>{N=!0,i.message=i.i18n.loadingMessage},jc);try{await i.database.ready(),i.databaseLoaded=!0}catch(V){console.error(V),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(U),N&&(N=!1,i.message="")}}i.database&&E()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${wa};`}),r(()=>{i.customEmoji&&i.database&&T()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Ui&&(i.groups=Ui):i.groups!==Ii&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=Ii)}),r(()=>{async function E(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}E()}),r(()=>{i.skinTones=Array(wa).fill().map((E,N)=>Qc(i.skinToneEmoji,N))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function E(){let{database:N}=i,U=(await Promise.all(Uc.map(V=>N.getEmojiByUnicodeOrName(V)))).filter(Boolean);i.defaultFavoriteEmojis=U}i.databaseLoaded&&E()});function T(){let{customEmoji:E,database:N}=i,U=E||Fi;N.customEmoji!==U&&(N.customEmoji=U)}r(()=>{async function E(){T();let{database:N,defaultFavoriteEmojis:U,numColumns:V}=i,ie=await N.getTopFavoriteEmoji(V),he=await Y(Da([...ie,...U],Me=>Me.unicode||Me.name).slice(0,V));i.currentFavorites=he}i.databaseLoaded&&i.defaultFavoriteEmojis&&E()});function M(E){nh(E,o,()=>{{let N=getComputedStyle(e.rootElement),U=parseInt(N.getPropertyValue("--num-columns"),10),V=N.getPropertyValue("direction")==="rtl";i.numColumns=U,i.isRtl=V}})}function x(E){kh(E,o,N=>{for(let{target:U,isIntersecting:V}of N)U.classList.toggle("onscreen",V)})}r(()=>{async function E(){let{searchText:N,currentGroup:U,databaseLoaded:V,customEmoji:ie}=i;if(!V)i.currentEmojis=[],i.searchMode=!1;else if(N.length>=Bc){let he=await Z(N);i.searchText===N&&(u(he),g(!0))}else{let{id:he}=U;if(he!==-1||ie&&ie.length){let Me=await ne(he);i.currentGroup.id===he&&(u(Me),g(!1))}}}E()});let S=()=>{xs(()=>rh(e.tabpanelElement))};r(()=>{let{currentEmojis:E,emojiVersion:N}=i,U=E.filter(V=>V.unicode).filter(V=>ka(V)&&!Wi.has(V.unicode));if(!N&&U.length)u(E),xs(()=>A(U));else{let V=N?E:E.filter(I);u(V),S()}});function A(E){ih(E,e.baselineEmoji,d)?S():i.currentEmojis=[...i.currentEmojis]}function I(E){return!E.unicode||!ka(E)||Wi.get(E.unicode)}async function F(E){let N=i.emojiVersion||await Bi();return E.filter(({version:U})=>!U||U<=N)}async function Y(E){return eh(E,i.emojiVersion||await Bi())}async function ne(E){let N=E===-1?i.customEmoji:await i.database.getEmojiByGroup(E);return Y(await F(N))}async function Z(E){return Y(await F(await i.database.getEmojiBySearchQuery(E)))}r(()=>{}),r(()=>{function E(){let{searchMode:U,currentEmojis:V}=i;if(U)return[{category:"",emojis:V}];let ie=new Map;for(let he of V){let Me=he.category||"",ze=ie.get(Me);ze||(ze=[],ie.set(Me,ze)),ze.push(he)}return[...ie.entries()].map(([he,Me])=>({category:he,emojis:Me})).sort((he,Me)=>i.customCategorySorting(he.category,Me.category))}let N=E();v(N)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:E}=i;Aa(()=>{i.searchText=(E||"").trim(),i.activeSearchItem=-1})});function K(E){if(!i.searchMode||!i.currentEmojis.length)return;let N=U=>{qe(E),i.activeSearchItem=zi(U,i.activeSearchItem,i.currentEmojis)};switch(E.key){case"ArrowDown":return N(!1);case"ArrowUp":return N(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return qe(E),We(i.currentEmojis[i.activeSearchItem].id)}}function te(E){let{target:N}=E,U=N.closest(".nav-button");if(!U)return;let V=parseInt(U.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(ie=>ie.id===V)}function me(E){let{target:N,key:U}=E,V=ie=>{ie&&(qe(E),ie.focus())};switch(U){case"ArrowLeft":return V(N.previousElementSibling);case"ArrowRight":return V(N.nextElementSibling);case"Home":return V(N.parentElement.firstElementChild);case"End":return V(N.parentElement.lastElementChild)}}async function Le(E){let N=await i.database.getEmojiByUnicodeOrName(E),U=[...i.currentEmojis,...i.currentFavorites].find(ie=>ie.id===E),V=U.unicode&&k(U,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(E),{emoji:N,skinTone:i.currentSkinTone,...V&&{unicode:V},...U.name&&{name:U.name}}}async function We(E){let N=Le(E);h("emoji-click-sync",N),h("emoji-click",await N)}function Ye(E){let{target:N}=E;if(!N.classList.contains("emoji"))return;qe(E);let U=N.id.substring(4);We(U)}function _e(E){i.currentSkinTone=E,i.skinTonePickerExpanded=!1,l("skintone-button"),h("skin-tone-change",{skinTone:E}),i.database.setPreferredSkinTone(E)}function Re(E){let{target:{id:N}}=E,U=N&&N.match(/^skintone-(\d)/);if(!U)return;qe(E);let V=parseInt(U[1],10);_e(V)}function nt(E){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(qe(E),xs(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function Pe(E){if(!i.skinTonePickerExpanded)return;let N=async U=>{qe(E),i.activeSkinTone=U};switch(E.key){case"ArrowUp":return N(zi(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return N(zi(!1,i.activeSkinTone,i.skinTones));case"Home":return N(0);case"End":return N(i.skinTones.length-1);case"Enter":return qe(E),_e(i.activeSkinTone);case"Escape":return qe(E),i.skinTonePickerExpanded=!1,l("skintone-button")}}function xe(E){if(i.skinTonePickerExpanded)switch(E.key){case" ":return qe(E),_e(i.activeSkinTone)}}async function De(E){let{relatedTarget:N}=E;(!N||N.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Xe(E){i.rawSearchText=E.target.value}return{$set(E){ys(i,E)},$destroy(){t.abort()}}}function Ma(s){s instanceof At||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Ui,Ii,Bc,wa,Aa,zc,jc,Hc,Fc,Uc,Sa,Wc,$a,Kc,Ni,Bi,Wi,qc,Yc,Xc,Jc,Zc,xs,th,sh,ji,Mt,lh,dh,ch,hh,ws,Pa,Fi,ys,Th,_h,Eh,Ch,La,Ph,At,Ra,Oa=Es(()=>{Oi();Ui=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),Ii=Ui.slice(1),Bc=2,wa=6,Aa=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;zc={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},jc=1e3,Hc="🖐️",Fc=8,Uc=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Sa='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Wc=(s,n)=>s<n?-1:s>n?1:0,$a=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${Sa}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},Kc=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};Bi=()=>(Ni||(Ni=new Promise(s=>Aa(()=>s(Vc())))),Ni),Wi=new Map,qc="️",Yc="\uD83C",Xc="‍",Jc=127995,Zc=57339;xs=requestAnimationFrame,th=typeof ResizeObserver=="function";sh="😀";lh=new WeakMap,dh=new WeakMap,ch=Symbol("un-keyed"),hh="replaceChildren"in Element.prototype;ws=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Pa=new WeakMap;Fi=[],{assign:ys}=Object;Th="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",_h="en",Eh={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Ch=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',La=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Ph=`:host{--emoji-font-family:${Sa}}`,At=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Ch+Ph,this.shadowRoot.appendChild(e),this._ctx={locale:_h,dataSource:Th,skinToneEmoji:Hc,customCategorySorting:Wc,customEmoji:null,i18n:Eh,emojiVersion:null,...n};for(let t of La)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){Ma(this),this._cmp||(this._cmp=$h(this.shadowRoot,this._ctx))}disconnectedCallback(){Ma(this),ws(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Kt({locale:n,dataSource:e}))}_dbFlush(){ws(()=>this._dbCreate())}},Ra={};for(let s of La)Ra[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(At.prototype,Ra);customElements.get("emoji-picker")||customElements.define("emoji-picker",At)});var Ia={};Tl(Ia,{Database:()=>Kt,Picker:()=>At});var Na=Es(()=>{Oa();Oi()});function io(s){return{type:"auth",access_token:s}}function oo(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function ro(s){let n={type:"subscribe_events"};return s&&(n.event_type=s),n}function Cs(s){return{type:"unsubscribe_events",subscription:s}}function ao(){return{type:"ping"}}function lo(s,n){return{type:"result",success:!1,error:{code:s,message:n}}}function ho(s){let n={},e=s.split("&");for(let t=0;t<e.length;t++){let o=e[t].split("="),i=decodeURIComponent(o[0]),r=o.length>1?decodeURIComponent(o[1]):void 0;n[i]=r}return n}var uo=(s,n,e,t)=>{let[o,i,r]=s.split(".",3);return Number(o)>n||Number(o)===n&&(t===void 0?Number(i)>=e:Number(i)>e)||t!==void 0&&Number(o)===n&&Number(i)===e&&Number(r)>=t};var Dn=!1,El="auth_required",Cl="auth_invalid",Pl="auth_ok";function fo(s){if(!s.auth)throw 4;let n=s.auth,e=n.expired?n.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,t=n.wsUrl;Dn&&console.log("[Auth phase] Initializing",t);function o(i,r,a){Dn&&console.log("[Auth Phase] New connection",t);let l=new WebSocket(t),d=!1,h=()=>{if(l.removeEventListener("close",h),d){a(2);return}if(i===0){a(1);return}let u=i===-1?-1:i-1;setTimeout(()=>o(u,r,a),1e3)},c=async u=>{try{n.expired&&await(e||n.refreshAccessToken()),l.send(JSON.stringify(io(n.accessToken)))}catch(g){d=g===2,l.close()}},f=async u=>{let g=JSON.parse(u.data);switch(Dn&&console.log("[Auth phase] Received",g),g.type){case Cl:d=!0,l.close();break;case Pl:l.removeEventListener("open",c),l.removeEventListener("message",f),l.removeEventListener("close",h),l.removeEventListener("error",h),l.haVersion=g.ha_version,uo(l.haVersion,2022,9)&&l.send(JSON.stringify(oo())),r(l);break;default:Dn&&g.type!==El&&console.warn("[Auth phase] Unhandled message",g)}};l.addEventListener("open",c),l.addEventListener("message",f),l.addEventListener("close",h),l.addEventListener("error",h)}return new Promise((i,r)=>o(s.setupRetry,i,r))}var Xt=!1,Ln=class{constructor(n,e){this._handleMessage=t=>{let o=JSON.parse(t.data);Array.isArray(o)||(o=[o]),o.forEach(i=>{Xt&&console.log("Received",i);let r=this.commands.get(i.id);switch(i.type){case"event":r?r.callback(i.event):(console.warn(`Received event for unknown subscription ${i.id}. Unsubscribing.`),this.sendMessagePromise(Cs(i.id)).catch(a=>{Xt&&console.warn(` Error unsubsribing from unknown subscription ${i.id}`,a)}));break;case"result":r&&(i.success?(r.resolve(i.result),"subscribe"in r||this.commands.delete(i.id)):(r.reject(i.error),this.commands.delete(i.id)));break;case"pong":r?(r.resolve(),this.commands.delete(i.id)):console.warn(`Received unknown pong response ${i.id}`);break;default:Xt&&console.warn("Unhandled message",i)}})},this._handleClose=async()=>{let t=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,t.forEach(r=>{"subscribe"in r||r.reject(lo(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let o=Object.assign(Object.assign({},this.options),{setupRetry:0}),i=r=>{setTimeout(async()=>{if(!this.closeRequested){Xt&&console.log("Trying to reconnect");try{let a=await o.createSocket(o);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):i(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),i(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(n)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(n){this.socket=n,this.haVersion=n.haVersion,n.addEventListener("message",this._handleMessage),n.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(o=>{"subscribe"in o&&o.subscribe&&o.subscribe().then(i=>{o.unsubscribe=i,o.resolve()})}));let t=this._queuedMessages;if(t){this._queuedMessages=void 0;for(let o of t)o.resolve()}this.fireEvent("ready")}addEventListener(n,e){let t=this.eventListeners.get(n);t||(t=[],this.eventListeners.set(n,t)),t.push(e)}removeEventListener(n,e){let t=this.eventListeners.get(n);if(!t)return;let o=t.indexOf(e);o!==-1&&t.splice(o,1)}fireEvent(n,e){(this.eventListeners.get(n)||[]).forEach(t=>t(this,e))}suspendReconnectUntil(n){this.suspendReconnectPromise=n}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(n=!1){if(this.socket){if(!n){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(n,e){return this.subscribeMessage(n,ro(e))}ping(){return this.sendMessagePromise(ao())}sendMessage(n,e){if(!this.connected)throw 3;if(Xt&&console.log("Sending",n),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(n)});return}e||(e=this._genCmdId()),n.id=e,this.socket.send(JSON.stringify(n))}sendMessagePromise(n){return new Promise((e,t)=>{if(this._queuedMessages){this._queuedMessages.push({reject:t,resolve:async()=>{try{e(await this.sendMessagePromise(n))}catch(i){t(i)}}});return}let o=this._genCmdId();this.commands.set(o,{resolve:e,reject:t}),this.sendMessage(n,o)})}async subscribeMessage(n,e,t){if(this._queuedMessages&&await new Promise((i,r)=>{this._queuedMessages.push({resolve:i,reject:r})}),t?.preCheck&&!await t.preCheck())throw new Error("Pre-check failed");let o;return await new Promise((i,r)=>{let a=this._genCmdId();o={resolve:i,reject:r,callback:n,subscribe:t?.resubscribe!==!1?()=>this.subscribeMessage(n,e,t):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(Cs(a)),this.commands.delete(a)}},this.commands.set(a,o);try{this.sendMessage(e,a)}catch{}}),()=>o.unsubscribe()}_genCmdId(){return++this.commandId}};var Ml=()=>`${location.protocol}//${location.host}/`,Al=s=>s*1e3+Date.now();function Sl(){let{protocol:s,host:n,pathname:e,search:t}=location;return`${s}//${n}${e}${t}`}function Dl(s,n,e,t){let o=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return n!==null&&(o+=`&client_id=${encodeURIComponent(n)}`),t&&(o+=`&state=${encodeURIComponent(t)}`),o}function Ll(s,n,e,t){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=Dl(s,n,e,t)}async function bo(s,n,e){let t=typeof location<"u"&&location;if(t&&t.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let o=new FormData;n!==null&&o.append("client_id",n),Object.keys(e).forEach(a=>{o.append(a,e[a])});let i=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:o});if(!i.ok)throw i.status===400||i.status===403?2:new Error("Unable to fetch tokens");let r=await i.json();return r.hassUrl=s,r.clientId=n,r.expires=Al(r.expires_in),r}function mo(s,n,e){return bo(s,n,{code:e,grant_type:"authorization_code"})}function Rl(s){return btoa(JSON.stringify(s))}function Ol(s){return JSON.parse(atob(s))}var Ps=class{constructor(n,e){this.data=n,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let n=await bo(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});n.refresh_token=this.data.refresh_token,this.data=n,this._saveTokens&&this._saveTokens(n)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let n=new FormData;n.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:n}),this._saveTokens&&this._saveTokens(null)}};async function vo(s={}){let n,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let t=s.clientId!==void 0?s.clientId:Ml(),o=s.limitHassInstance===!0;if(s.authCode&&e&&(n=await mo(e,t,s.authCode),s.saveTokens&&s.saveTokens(n)),!n){let i=ho(location.search.substr(1));if("auth_callback"in i){let r=Ol(i.state);if(o&&(r.hassUrl!==e||r.clientId!==t))throw 6;n=await mo(r.hassUrl,r.clientId,i.code),s.saveTokens&&s.saveTokens(n)}}if(!n&&s.loadTokens&&(n=await s.loadTokens()),n&&(e===void 0||n.hassUrl===e))return new Ps(n,s.saveTokens);if(e===void 0)throw 4;return Ll(e,t,s.redirectUrl||Sl(),Rl({hassUrl:e,clientId:t})),new Promise(()=>{})}async function yo(s){let n=Object.assign({setupRetry:0,createSocket:fo},s),e=await n.createSocket(n);return new Ln(e,n)}function W(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function Ie(s){let n=Math.floor(Math.round(s)/60)%24;return`${W(s)} ${n<12?"AM":"PM"}`}function wo(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function ft(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function Rn(s){return s?`${ft(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Zt(s){return s?`${ft(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function On(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var Il=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),Nl=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),Bl=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),zl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Jt(s){return new Date(`${s}T12:00:00Z`)}function je(s){let n=Jt(s);return`${Il.format(n)}, ${Bl.format(n)}`}function gt(s){return zl.format(Jt(s))}function de(s){return Nl.format(Jt(s))}function Ms(s,n){let e=He(n,s);return e>=0&&e<7?de(s):`${de(s)} ${gt(s)}`}function He(s,n){return Math.round((Jt(n).getTime()-Jt(s).getTime())/864e5)}function pt(s,n=new Date){let e=jl(s);if(!e)return pt("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var xo=new Map;function jl(s){let n=xo.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return xo.set(s,n),n}function As(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=pt(e,s),i=pt(e,n).date;return o.date===i?`at ${Ie(o.minutes)}`:`on ${de(o.date)} at ${Ie(o.minutes)}`}var ae=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function To(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function _o(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var ot="mydashlight",Fe=14,Eo=7,Bn=28,Ss=3e4,ko=3e4;function In(s){if(s instanceof ae)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new ae(String(n.code??"error"),n.message)}return typeof s=="number"?new ae("connection_lost","Lost the connection to Home Assistant."):new ae("error",String(s))}function $o(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new ae("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Qt=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.message=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},Nn=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=Fe;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new ae("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},Ss),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let n={type:`${ot}/rides/subscribe`};this.days!==Fe&&(n.days=this.days),this.rides=new Qt(this.conn,n,e=>{e.plan?this.emit(e.plan):this.fail(new ae("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(n){let e=Math.min(Bn,Math.max(Fe,Math.round(n)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await $o(this.conn.sendMessagePromise({type:"call_service",domain:ot,service:"get_plan",service_data:{days:Fe},return_response:!0}),ko);this.emit(n.response)}catch(n){this.fail(In(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e})}catch(t){throw In(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e,return_response:!0})}catch(o){throw In(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i,r,a){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i,...r!=null?{arrive_early:r}:{},...a!=null?{built_in:a}:{}}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setActualStart(n,e,t){return this.call("set_actual_start",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let a=await $o(this.conn.sendMessagePromise({type:"call_service",domain:ot,service:"get_chores",service_data:{},return_response:!0}),ko);if(e)return;t=!0,n(a.response??null)}catch{!e&&!t&&n(null)}},i=new Qt(this.conn,{type:`${ot}/chores/subscribe`},a=>{e||(t=!0,n(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},Ss);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Qt(this.conn,{type:`${ot}/lunch/subscribe`},r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},Ss);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e})}catch(t){throw In(t)}}};var zn=globalThis,jn=zn.ShadowRoot&&(zn.ShadyCSS===void 0||zn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ds=Symbol(),Co=new WeakMap,en=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Ds)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(jn&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Co.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Co.set(e,n))}return n}toString(){return this.cssText}},Po=s=>new en(typeof s=="string"?s:s+"",void 0,Ds),mt=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new en(e,s,Ds)},Mo=(s,n)=>{if(jn)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=zn.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},Ls=jn?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Po(e)})(s):s;var{is:Hl,defineProperty:Fl,getOwnPropertyDescriptor:Ul,getOwnPropertyNames:Wl,getOwnPropertySymbols:Kl,getPrototypeOf:Gl}=Object,Hn=globalThis,Ao=Hn.trustedTypes,Vl=Ao?Ao.emptyScript:"",ql=Hn.reactiveElementPolyfillSupport,tn=(s,n)=>s,Rs={toAttribute(s,n){switch(n){case Boolean:s=s?Vl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Do=(s,n)=>!Hl(s,n),So={attribute:!0,type:String,converter:Rs,reflect:!1,useDefault:!1,hasChanged:Do};Symbol.metadata??=Symbol("metadata"),Hn.litPropertyMetadata??=new WeakMap;var Je=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=So){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&Fl(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=Ul(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??So}static _$Ei(){if(this.hasOwnProperty(tn("elementProperties")))return;let n=Gl(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(tn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(tn("properties"))){let e=this.properties,t=[...Wl(e),...Kl(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(Ls(o))}else n!==void 0&&e.push(Ls(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Mo(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:Rs).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Rs;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??Do)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Je.elementStyles=[],Je.shadowRootOptions={mode:"open"},Je[tn("elementProperties")]=new Map,Je[tn("finalized")]=new Map,ql?.({ReactiveElement:Je}),(Hn.reactiveElementVersions??=[]).push("2.1.2");var Is=globalThis,Lo=s=>s,Fn=Is.trustedTypes,Ro=Fn?Fn.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ns="$lit$",Ze=`lit$${Math.random().toFixed(9).slice(2)}$`,Bs="?"+Ze,Yl=`<${Bs}>`,yt=document,sn=()=>yt.createComment(""),on=s=>s===null||typeof s!="object"&&typeof s!="function",zs=Array.isArray,jo=s=>zs(s)||typeof s?.[Symbol.iterator]=="function",Os=`[ 	
\f\r]`,nn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Oo=/-->/g,Io=/>/g,bt=RegExp(`>|${Os}(?:([^\\s"'>=/]+)(${Os}*=${Os}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),No=/'/g,Bo=/"/g,Ho=/^(?:script|style|textarea|title)$/i,js=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),p=js(1),se=js(2),Zu=js(3),Qe=Symbol.for("lit-noChange"),w=Symbol.for("lit-nothing"),zo=new WeakMap,vt=yt.createTreeWalker(yt,129);function Fo(s,n){if(!zs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ro!==void 0?Ro.createHTML(n):n}var Uo=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=nn;for(let a=0;a<e;a++){let l=s[a],d,h,c=-1,f=0;for(;f<l.length&&(r.lastIndex=f,h=r.exec(l),h!==null);)f=r.lastIndex,r===nn?h[1]==="!--"?r=Oo:h[1]!==void 0?r=Io:h[2]!==void 0?(Ho.test(h[2])&&(o=RegExp("</"+h[2],"g")),r=bt):h[3]!==void 0&&(r=bt):r===bt?h[0]===">"?(r=o??nn,c=-1):h[1]===void 0?c=-2:(c=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?bt:h[3]==='"'?Bo:No):r===Bo||r===No?r=bt:r===Oo||r===Io?r=nn:(r=bt,o=void 0);let u=r===bt&&s[a+1].startsWith("/>")?" ":"";i+=r===nn?l+Yl:c>=0?(t.push(d),l.slice(0,c)+Ns+l.slice(c)+Ze+u):l+Ze+(c===-2?a:u)}return[Fo(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},rn=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,a=n.length-1,l=this.parts,[d,h]=Uo(n,e);if(this.el=s.createElement(d,t),vt.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=vt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(Ns)){let f=h[r++],u=o.getAttribute(c).split(Ze),g=/([.?@])?(.*)/.exec(f);l.push({type:1,index:i,name:g[2],strings:u,ctor:g[1]==="."?Wn:g[1]==="?"?Kn:g[1]==="@"?Gn:wt}),o.removeAttribute(c)}else c.startsWith(Ze)&&(l.push({type:6,index:i}),o.removeAttribute(c));if(Ho.test(o.tagName)){let c=o.textContent.split(Ze),f=c.length-1;if(f>0){o.textContent=Fn?Fn.emptyScript:"";for(let u=0;u<f;u++)o.append(c[u],sn()),vt.nextNode(),l.push({type:2,index:++i});o.append(c[f],sn())}}}else if(o.nodeType===8)if(o.data===Bs)l.push({type:2,index:i});else{let c=-1;for(;(c=o.data.indexOf(Ze,c+1))!==-1;)l.push({type:7,index:i}),c+=Ze.length-1}i++}}static createElement(n,e){let t=yt.createElement("template");return t.innerHTML=n,t}};function xt(s,n,e=s,t){if(n===Qe)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=on(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=xt(s,o._$AS(s,n.values),o,t)),n}var Un=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??yt).importNode(e,!0);vt.currentNode=o;let i=vt.nextNode(),r=0,a=0,l=t[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Rt(i,i.nextSibling,this,n):l.type===1?d=new l.ctor(i,l.name,l.strings,this,n):l.type===6&&(d=new Vn(i,this,n)),this._$AV.push(d),l=t[++a]}r!==l?.index&&(i=vt.nextNode(),r++)}return vt.currentNode=yt,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Rt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=xt(this,n,e),on(n)?n===w||n==null||n===""?(this._$AH!==w&&this._$AR(),this._$AH=w):n!==this._$AH&&n!==Qe&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):jo(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==w&&on(this._$AH)?this._$AA.nextSibling.data=n:this.T(yt.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=rn.createElement(Fo(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Un(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=zo.get(n.strings);return e===void 0&&zo.set(n.strings,e=new rn(n)),e}k(n){zs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(sn()),this.O(sn()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Lo(n).nextSibling;Lo(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},wt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=w,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=w}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=xt(this,n,e,0),r=!on(n)||n!==this._$AH&&n!==Qe,r&&(this._$AH=n);else{let a=n,l,d;for(n=i[0],l=0;l<i.length-1;l++)d=xt(this,a[t+l],e,l),d===Qe&&(d=this._$AH[l]),r||=!on(d)||d!==this._$AH[l],d===w?n=w:n!==w&&(n+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(n)}j(n){n===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Wn=class extends wt{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===w?void 0:n}},Kn=class extends wt{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==w)}},Gn=class extends wt{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=xt(this,n,e,0)??w)===Qe)return;let t=this._$AH,o=n===w&&t!==w||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==w&&(t===w||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Vn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){xt(this,n)}},Wo={M:Ns,P:Ze,A:Bs,C:1,L:Uo,R:Un,D:jo,V:xt,I:Rt,H:wt,N:Kn,U:Gn,B:Wn,F:Vn},Xl=Is.litHtmlPolyfillSupport;Xl?.(rn,Rt),(Is.litHtmlVersions??=[]).push("3.3.3");var qn=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new Rt(n.insertBefore(sn(),i),i,void 0,e??{})}return o._$AI(s),o};var Hs=globalThis,Ne=class extends Je{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=qn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Qe}};Ne._$litElement$=!0,Ne.finalized=!0,Hs.litElementHydrateSupport?.({LitElement:Ne});var Jl=Hs.litElementPolyfillSupport;Jl?.({LitElement:Ne});(Hs.litElementVersions??=[]).push("4.2.2");var Ko={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Yn=s=>(...n)=>({_$litDirective$:s,values:n}),Ot=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Zl}=Wo,Go=s=>s;var Fs=(s,n)=>n===void 0?s?._$litType$!==void 0:s?._$litType$===n,qo=s=>s?._$litType$?.h!=null;var Vo=()=>document.createComment(""),et=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(Vo(),o),r=t.insertBefore(Vo(),o);e=new Zl(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=Go(l).nextSibling;Go(t).insertBefore(l,o),l=d}}}return e},rt=(s,n,e=s)=>(s._$AI(n,e),s),Ql={},an=(s,n=Ql)=>s._$AH=n,ln=s=>s._$AH,Xn=s=>{s._$AR(),s._$AA.remove()},Yo=s=>{s._$AR()};var Xo=s=>qo(s)?s._$litType$.h:s.strings,Jo=Yn(class extends Ot{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[n]){let e=Fs(this.it)?Xo(this.it):null,t=Fs(n)?Xo(n):null;if(e!==null&&(t===null||e!==t)){let o=ln(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=qn(w,r),i.setConnected(!1),this.et.set(e,i)}an(i,[o]),et(i,void 0,o)}if(t!==null){if(e===null||e!==t){let o=this.et.get(t);if(o!==void 0){let i=ln(o).pop();Yo(s),et(s,void 0,i),an(s,[i])}}this.it=n}else this.it=void 0;return this.render(n)}});var Zo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},Ue=Yn(class extends Ot{constructor(s){if(super(s),s.type!==Ko.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let a of s)o[r]=t?t(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=ln(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,h,c=0,f=o.length-1,u=0,g=i.length-1;for(;c<=f&&u<=g;)if(o[c]===null)c++;else if(o[f]===null)f--;else if(a[c]===r[u])l[u]=rt(o[c],i[u]),c++,u++;else if(a[f]===r[g])l[g]=rt(o[f],i[g]),f--,g--;else if(a[c]===r[g])l[g]=rt(o[c],i[g]),et(s,l[g+1],o[c]),c++,g--;else if(a[f]===r[u])l[u]=rt(o[f],i[u]),et(s,o[c],o[f]),f--,u++;else if(d===void 0&&(d=Zo(r,u,g),h=Zo(a,c,f)),d.has(a[c]))if(d.has(a[f])){let v=h.get(r[u]),k=v!==void 0?o[v]:null;if(k===null){let _=et(s,o[c]);rt(_,i[u]),l[u]=_}else l[u]=rt(k,i[u]),et(s,o[c],k),o[v]=null;u++}else Xn(o[f]),f--;else Xn(o[c]),c++;for(;u<=g;){let v=et(s,l[g+1]);rt(v,i[u]),l[u++]=v}for(;c<=f;){let v=o[c++];v!==null&&Xn(v)}return this.ut=r,an(s,l),Qe}});var Jn=[{color:"#12877A",rgb:"18,135,122",ink:"var(--kid-ink-0)"},{color:"#2D5FC4",rgb:"45,95,196",ink:"var(--kid-ink-1)"},{color:"#B83E8A",rgb:"184,62,138",ink:"var(--kid-ink-2)"},{color:"#B35C00",rgb:"179,92,0",ink:"var(--kid-ink-3)"},{color:"#6B4FBB",rgb:"107,79,187",ink:"var(--kid-ink-4)"},{color:"#3F7D20",rgb:"63,125,32",ink:"var(--kid-ink-5)"}];function ce(s){return Jn[(s%Jn.length+Jn.length)%Jn.length]}var Qo="var(--own-dot)",Us="var(--own-rgb)";function It(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function tr(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let a=It(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;t.push(ed(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:t,items:o}}function ed(s,n,e,t){let o={text:t,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:n,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function nr(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function Zn(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function dn(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function er(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${de(t)} `:"";return o==null?de(t):`${i}${W(o)}`}function sr(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${er(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${er(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function ir(s){let n=[s.date!==s.was_date?`${de(s.date)} ${s.start==null?"":W(s.start)}`.trim():s.start==null?"":W(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}function Ws(s,n=0){return s==null||!Number.isFinite(s)?n:s}function Qn(s,n){return s.split("~")[0]===n.split("~")[0]}function td(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.some(o=>Qn(o,n.id))&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function nd(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&Ws(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function sd(s,n){let e=new Set(s.events.filter(i=>td(s,i)<=n).map(i=>i.id)),t=i=>Ws(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:nd(r.segments,n),outings:r.outings.filter(a=>a.start==null||Ws(a.end,a.start)>n),busy:r.busy.filter(a=>a.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function or(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?sd(e,n.minutes):e)}}var Ks=3,pn=36,Gs=12,Vs=8,rr=30,Ge=16,cn=100,Nt=60,id=120,ar=44,lr=20,od=45,rd=30,dr=20,Qs=10,es=30,ei=10,ad=150,ld=150,ns=1;function br(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??pn}function dd(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var cd=26,vr=4;function si(s,n){let e=Math.max(ad,ld/ns);return Math.ceil(Nt+Math.max(0,s-1)*Qs+es+Math.max(0,n-1)*ei+e*(s+ns*n))}function Ee(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function le(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function yr(s,n){let e=s.who?.[n.event_id]?.people??[],t=n.own??n.kid;if(!e.includes(t))return null;let o=e.filter(r=>r!==t),i=Ee(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function Te(s){return new Map(Ee(s).map((n,e)=>[n,ce(e)]))}function $e(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function ge(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function ii(s,n){return n==="none"?"Not needed":le(s).includes(n)?ge(s,n):n}function is(s){let n=Math.min(s.actual_start??s.start,s.end),e=Math.max(n,s.actual_end??s.end),t=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:n,end:e,there:t!==n?t:null,leave:o!==e&&o>n?o:null}}function oi(s){let n=is(s).there;return n!=null?` · arrive ${W(n)}`:""}function hd(s){let n=is(s).leave;return n!=null?` · leave ${W(n)}`:""}function ss(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${W(s.end)}`;if(s.end>=1440)return`From ${W(s.start)}`}let n=is(s);return`${W(n.start)}–${W(n.end)}`}function Bt(s,n){return n.own?ge(s,n.own):$e(s,n.kid)}var Ve={color:"var(--own)",rgb:Us,ink:"var(--own)"};function xr(s,n){return n.own?Ve:Te(s).get(n.kid)??ce(0)}function ud(s,n){let e=Ee(s);return n.along.map(t=>e.includes(t)?$e(s,t):ge(s,t))}function zt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function pd(s,n){let e=Ee(s),t=le(s).filter(a=>n.includes(a)),o=e.filter(a=>n.includes(a)),i=e.length>1&&o.length===e.length;if(i&&t.length===le(s).length)return"Everyone";let r=[...t.map(a=>ge(s,a)),...i?["the kids"]:o.map(a=>$e(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function fd(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function ts(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function qs(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(ts(n,t.from)),e.push(ts(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(ts(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function gd(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let a=t.findIndex(l=>l<=r.s);a<0?(a=t.length,t.push(r.en)):t[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),n}function md(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function bd(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function wr(s,n){return md(s.anchors,n)}function ri(s,n){return bd(s.anchors,n)}function vd(s,n){let e=Ee(s),t=le(s),o=Math.max(n,si(e.length,t.length)),r=(o-Nt-Math.max(0,e.length-1)*Qs-es-Math.max(0,t.length-1)*ei)/(e.length+ns*t.length||1),a=Math.floor(r),l=Math.floor(r*ns),d=di(s.whole_week??s.days),h=new Set(d.map(k=>k.date)),c=new Map;for(let k of d)for(let _ of k.events)for(let m of _.own?_.along:[_.kid]){let y=c.get(m)??[];y.some(P=>P.event_id===_.event_id&&P.calendar_id===_.calendar_id)||y.push(_),c.set(m,y)}let f=Te(s),u=[],g=Nt;e.forEach((k,_)=>{let m=c.get(k)??[],y=s.days.some(P=>h.has(P.date)&&P.events.some(H=>H.kid===k&&(H.sides.includes("drop")&&H.drop===""||H.sides.includes("pick")&&H.pick==="")));u.push({id:k,kind:"kid",x:g,w:a,name:$e(s,k),dot:f.get(k).color,rgb:f.get(k).rgb,sub:y?"Needs a ride":`${m.length} this week`,subWarn:y}),g+=a+(_<e.length-1?Qs:0)});let v=g+es/2;return g+=es,t.forEach((k,_)=>{let m=0,y=0;for(let P of d){let H=P.drivers[k];H&&(m+=H.outings.length,y+=H.drive??0)}u.push({id:k,kind:"driver",x:g,w:l,name:ge(s,k),dot:Qo,rgb:Us,sub:`${m} ${m===1?"trip":"trips"} this week · ${ft(y)} driving`,subWarn:!1}),g+=l+(_<t.length-1?ei:0)}),{columns:u,sepX:v,width:o}}function yd(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function cr(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${W(s.start)}`:e||!n?`${s.title} until ${W(s.end)}`:`${s.title} ${W(s.start)}–${W(s.end)}`}function ai(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function li(s,n){let e=He(n,s);return e===0?"Today":e===1?"Tomorrow":""}function pe(s,n=0){return s==null||!Number.isFinite(s)?n:s}var ti=null;function kr(s){ti=s}var hn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',at={title:`800 14.5px ${hn}`,time:`400 12px ${hn}`,line:`600 12px ${hn}`,stop:`400 12px ${hn}`,lead:`700 13px ${hn}`};function xd(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=t?i+=1+a:(o++,i=a);i>t;)o++,i-=t}return o}function wd(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=t(l,e);if(d==null)return null;if(d<=n){r=l;continue}r&&i++;let h=t(a,e);if(h==null)return null;h>n&&(i+=Math.ceil(h/n)-1),r=a}return i}function $t(s,n,e=7,t){if(t&&ti){let o=wd(s,n-.5,t,ti);if(o!=null)return o}return xd(s,n,e)}var $r=25,kd=15,Tr=3;function hr(s){return Math.max(0,Math.min(Tr,Math.floor((s-$r)/kd)))}var $d=$r+2,Ys=5,Xs=6,Js=14;function ni(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function ur(s){let n=s.home??"Home";if(!ni(s.lines,n))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Zs(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(a=>(a.start??1/0)<=t&&t<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var un="🚗";function pr(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var fr={muted:0,normal:1,pending:2,problem:3};function Td(s){let{drop:n,pick:e}=s,t=n?pr(n.text,"drop"):null,o=e?pr(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((l,d)=>d&&(fr[d.tone]??1)>(fr[l]??1)?d.tone:l,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${un} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let l=`${un} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${l} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${un} ${a.join(" · ")}`,tone:i},pick:null}}function _d(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Ed=5,Cd=13;function Pd(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*Ed;i+=$t(s.title,o-(e.noted?Cd:0),9,at.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+$t(r,o,6.6,s.inline?at.line:at.time)*16,s.drop&&!s.inline&&(i+=1+$t(s.drop.text,o,7,at.line)*16),s.pick&&(i+=2+$t(s.pick.text,o,7,at.line)*16),s.flag&&(i+=2+$t(s.flag.text,o,7,at.line)*16),Math.ceil(i)+1}function gr(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function mr(s,n,e="Home"){let t=o=>o.replace(/ /gu," ");return n?`${t(s)} · ${t(`${e!=="Home"?e:"home"} ${n}`)}`:t(s)}var Md=15;function Ad(s,n,e="",t=0){let o=s.reduce((r,a)=>r+$t(a,n-20,7,at.stop),0);return 12+(e?$t(e,n-20-t*Md,7.5,at.lead):1)*16+s.length+o*16+1}function _r(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:a}=vd(s,e),l=new Map(i.map(m=>[m.id,m])),d=Ee(s),h=le(s),c=[...d,...h],f=Te(s),u=fd(s),g=m=>$e(s,m),v=m=>ge(s,m),k={mode:n,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},_=0;return s.days.forEach((m,y)=>{let P=y*1440,H=tr(s,m,d),X=H.events.length?{...m,events:[...m.events,...H.events],kids:Object.fromEntries([...new Set([...Object.keys(m.kids),...Object.keys(H.items)])].map(b=>[b,{name:m.kids[b]?.name??$e(s,b),items:[...m.kids[b]?.items??[],...H.items[b]??[]]}]))}:m,T=new Map(X.events.map(b=>[b.id,b])),M=b=>b&&T.has(b)?{day:m.date,event:b}:null,x=ai(m),S=m.events.length,A=li(m.date,t.date),I=je(m.date),F=(S?`${S} ${S===1?"activity":"activities"}${m.done?" left":""}`:m.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),Y=Bd(s,m,f,a,a-dd(I,A,F));k.dayHeads.push({date:m.date,y:_,label:I,tag:A,sub:F,warn:x>0,h:pn+(Y&&Y.h?Y.h+vr+2:0),allDay:Y?.chips??[],inline:Y?.inline??0}),k.anchors.push({t:P,y:_});let ne=k.dayHeads[k.dayHeads.length-1],Z=_+ne.h+Gs,K=h.flatMap(b=>m.drivers[b]?.outings??[]);if(!S&&!K.length&&!H.events.length){k.empties.push({key:m.date,y:Z,text:m.done?"Nothing else today":"Nothing planned"}),_=Z+40,k.anchors.push({t:P+1439,y:_});return}let te=(b,$,L=b.kid)=>{let C=!!b.own&&L===b.own,B=!!b.own&&L!==b.own,R=C?v(L):g(L),G=B?{drop:{text:`${$?`${un} `:""}With ${v(b.own)}`,tone:b.attending===!1?"muted":"normal"},pick:null}:$&&!b.own&&!b.outside?Td(b.lines):b.lines,J=C?ud(s,b):[],j=(b.takes!=null?`${b.takes} min, any time ${W(b.start)}–${W(b.end)}`:ss(b)+oi(b)+hd(b))+(J.length?` · with ${zt(J)}`:""),we=dn(s,b);return{who:R,mine:C,title:b.outside?b.title:yd(b.title,R),time:j,drop:G.drop,pick:G.pick,inline:$&&_d(G,b.attending===!1),flag:we?sr(we):null}},me=(b,$,L,C)=>Pd(te(b,!0,L),$,{noted:!!b.notes,clash:C}),Le=(b,$,L,C,B,R,G,J=b.kid)=>{let j=te(b,G,J),we=j.mine?Ve:f.get(J)??ce(0),ye=j.who,D={drop:j.drop,pick:j.pick};return{key:`${m.date}|card|${b.id}`+(b.own?`|${J}`:""),x:$,y:L,w:C,h:B,target:{day:m.date,event:b.id},event:b,color:we,kidName:ye,clash:R,stayed:!b.own&&b.stay&&h.includes(b.drop),skipped:b.attending===!1,title:j.title,time:j.time,drop:D.drop,pick:D.pick,showDrop:!!D.drop&&(G||B>=56),showPick:!!D.pick&&(G||B>=74),wrap:G,inline:j.inline,flag:j.flag??null,outside:!!b.outside,aria:`${ye}, ${b.title} ${b.takes!=null?`any time from ${W(b.start)} to ${W(b.end)}`:ss(b).replace("–"," to ")}. `+(b.attending===!1&&!D.drop?"Not attending. ":"")+[D.drop,D.pick].filter(ee=>!!ee).map(ee=>ee.text).join(". ")}},We=b=>{let $=m.rides[b];return $?(m.drivers[$.driver]?.segments??[]).filter(C=>C.type!=="home"&&C.kids.includes($.kid)&&pe(C.start)>=pe($.start)&&pe(C.end)<=pe($.end)):[]},Ye=b=>{let $=m.rides[b];if(!$)return null;let L=m.events.find(C=>C.kid===$.kid&&$.serves.some(B=>Qn(B,C.id)));return M(L?.id??$.serves[0])},_e=(b,$)=>{if($.event)return $;let L=m.events.find(C=>C.own&&C.own!==b&&C.along.includes(b)&&C.title===$.title);return L?{...$,title:`${$.title} with ${v(L.own)}`}:$},Re=b=>{if(b.takes==null)return[b.start,b.end];let $=b.planned??b.start;return[$,$+b.takes]},nt=new Map;for(let b of m.issues)b.level!=="problem"||!b.event||(b.kind==="late"&&nt.set(b.event,`${Math.round(pe(b.minutes))} min late`),b.kind==="waiting"&&nt.set(`${b.event}|pick`,`Waits ${Math.round(pe(b.minutes))} min`));if(!o){let b=1/0,$=-1/0;for(let D of X.events)D.start<=0&&D.end>=1440||(D.start>0?b=Math.min(b,D.start-20,D.arrive_by!=null?D.arrive_by-10:1/0):b=Math.min(b,D.end-30),D.end<1440?$=Math.max($,D.end+20):$=Math.max($,D.start+30));for(let D of K)D.start!=null&&(b=Math.min(b,D.start)),D.end!=null&&($=Math.max($,D.end));let L=m.from;L!=null&&Number.isFinite(b)&&b<L+60?b=L-15:m.date===t.date&&Number.isFinite(b)&&t.minutes>b-60&&t.minutes<$&&(b=Math.min(b,t.minutes-15));let C=Number.isFinite(b)?Math.floor((b-5)/30)*30:900,B=Math.max(Number.isFinite($)?Math.ceil(($+5)/30)*30:960,C+60),R=D=>L!=null&&pe(D)<=C,G=D=>L!=null&&pe(D)<C,J=Dd(Sd(X,h,Re,m.date===t.date?t.minutes:null),C,B),j=D=>Math.round(Z+Ld(Math.max(C,Math.min(B,D))-C,J,C));k.anchors.push({t:P+C,y:j(C)});for(let D of J)k.anchors.push({t:P+D.from,y:j(D.from)},{t:P+D.to,y:j(D.to)}),k.folds.push({key:`${m.date}|fold|${D.from}`,y:j(D.from),h:j(D.to)-j(D.from),from:D.from,to:D.to,label:Rd(D.to-D.from)});k.anchors.push({t:P+B,y:j(B)});let we=(D,ee)=>J.some(ue=>ee?D>=ue.from&&D<=ue.to:D>ue.from&&D<ue.to);for(let D of d){let ee=l.get(D),ue=f.get(D),st=(X.kids[D]?.items??[]).filter(O=>O.start!=null&&O.end!=null&&!R(O.end)).map(O=>({item:O,s:pe(O.start),en:pe(O.end)})),Ae=[];for(let O of gd(st)){let q=ee.w/O.cols,Q=Math.round(ee.x+O.col*q),oe=Math.round(q-(O.cols>1?4:0)),Oe=j(O.s),re=O.item;if(re.type==="act"){let Ke=T.get(re.event??"");if(!Ke)continue;let Ts=is(Ke),Mn=Ke.takes!=null?O.s:Math.min(Math.max(O.s,Ts.start),O.en),kl=Ke.takes!=null?O.en:Math.max(Mn,Math.min(O.en,Ts.end)),it=j(Mn),An=Math.max(30,j(kl)-it),Dt=Le(Ke,Q,it,oe,An,re.clash,!1,D);Dt.layer=cn,Dt.cut=G(O.s),k.cards.push(Dt);let Sn=Ts.there??Mn;if(Mn-Sn>=5&&!Dt.cut){let _s=j(Sn),so={key:`${m.date}|prep|${Ke.id}`,x:Q,y:_s,w:oe,h:it-_s+Ge,color:ue,label:`Arrive by ${W(Sn)}`,layer:cn-1};k.preps.push(so),Ae.push({s:Sn,en:O.en,top:_s,bottom:it+An,x:Q,w:oe,prep:so,card:Dt})}else Ae.push({s:O.s,en:O.en,top:it,bottom:it+An,x:Q,w:oe,card:Dt});let to=nt.get(Ke.id);to&&k.marks.push({key:`${m.date}|late|${Ke.id}`,x:Q+oe-4,y:it+4,text:to,right:!0});let no=nt.get(`${Ke.id}|pick`);no&&k.marks.push({key:`${m.date}|wait|${Ke.id}`,x:Q+4,y:it+An+2,text:no,right:!1});continue}let fe=m.rides[re.ride??-1];if(!fe)continue;let be=Math.max(22,j(O.en)-Oe),ut=qs(We(fe.index),Zs(u,m,fe.driver,fe.start??void 0)),Yt=v(fe.driver),Qi={key:`${m.date}|ride|${fe.index}`,x:Q,y:Oe,w:oe,h:be,target:Ye(fe.index),l1:`${fe.own?"In":"Along in"} ${Yt}’s car`,l2:ut.join(" → "),show2:hr(be)>0,lines2:hr(be),dashed:!fe.own,clash:re.clash,aria:`${g(D)} ${fe.own?"in":"riding along in"} ${Yt}’s car, ${W(pe(fe.start))} to ${W(pe(fe.end))}: ${ut.join(" to ")}`};k.rides.push(Qi);let eo=l.get(fe.driver),$s=null;eo&&($s={key:`${m.date}|band|${fe.index}`,x:Q+oe,y:Oe,w:Math.max(0,eo.x+8-(Q+oe)),h:be,color:ue},k.bands.push($s)),Ae.push({s:O.s,en:O.en,top:Oe,bottom:Oe+be,x:Q,w:oe,ride:Qi,band:$s})}let Pn=O=>O.ride?.layer??(O.prep?cn-1:cn),qt=(O,q,Q,oe)=>{Q>Ge&&k.links.push({key:`${O.key}|link`,x:O.x,y:q,w:O.w,h:Q,color:ue,layer:oe})},z=(O,q)=>{if(!(q.x<O.x||q.x+q.w>O.x+O.w)&&(O.x=q.x,O.w=q.w,O.ride.x=q.x,O.ride.w=q.w,O.band)){let Q=O.band.x+O.band.w;O.band.x=q.x+q.w,O.band.w=Math.max(0,Q-O.band.x)}},ke=new Set;for(let O of[...Ae].sort((q,Q)=>Q.s-q.s)){let q=O.ride;if(!q)continue;let Q=Ae.filter(re=>re!==O&&re.s>=O.en&&re.s-O.en<=rr&&re.top>=O.bottom).sort((re,fe)=>re.s-fe.s||re.top-fe.top)[0];if(!Q)continue;ke.add(O),z(O,Q);let oe=Pn(Q),Oe=Q.top-O.bottom;qt(q,O.bottom,Oe+Ge,oe-1),q.layer=oe-(Oe>0?2:1),q.h+=Ge,q.tuckBottom=Ge}for(let O of[...Ae].sort((q,Q)=>q.s-Q.s)){let q=O.ride;if(!q||ke.has(O))continue;let Q=Ae.filter(re=>re!==O&&re.en<=O.s&&O.s-re.en<=rr&&re.bottom<=O.top&&(re.card||re.ride?.layer!=null)).sort((re,fe)=>fe.en-re.en||fe.bottom-re.bottom)[0];if(!Q)continue;z(O,Q);let oe=Q.ride?.layer??cn,Oe=O.top-Q.bottom;qt(q,Q.bottom-Ge,Oe+Ge,oe-1),q.layer=oe-(Oe>0?2:1),q.y-=Ge,q.h+=Ge,q.tuckTop=Ge}}for(let D of h){let ee=l.get(D),ue=m.drivers[D];if(!ue)continue;let st=[],Ae=null;for(let z of ue.segments)if(!(z.start==null||z.end==null)){if(z.type==="home"){Ae=null;continue}if(z.type==="stay"){Ae=null,st.push({type:"stay",g:z,s:z.start,en:z.end});continue}Ae&&Ae.en===z.start?(Ae.en=z.end,Ae.legs.push(z)):(Ae={type:"trip",s:z.start,en:z.end,legs:[z]},st.push(Ae))}let Pn=new Set,qt=(z,ke,O,q)=>{Pn.add(z.id);let Q=j(ke),oe=Le(z,ee.x+8,Q,ee.w-16,Math.max(30,j(O)-Q),!1,!1,D);oe.cut=G(ke),q&&oe.drop?.tone==="normal"&&(oe.drop=null,oe.showDrop=!1),k.cards.push(oe)};for(let z of st){if(R(z.en))continue;let ke=j(z.s),O=Math.max(24,j(z.en)-ke);if(z.type==="stay"){let be=T.get(z.g.event??z.g.serves??"");if(be?.own===D){qt(be,z.s,z.en,!0);continue}let ut=be?f.get(be.kid)??ce(0):ce(0),Yt=z.g.kids.map(g);k.stays.push({cut:G(z.s),key:`${m.date}|stay|${D}|${z.s}`,x:ee.x+8,y:ke,w:ee.w-16,h:O,target:M(be?.id),color:ut,l1:be?`At ${be.title} with ${g(be.kid)}`:"Staying",l2:`until ${W(z.en)}`+(Yt.length?` · ${Yt.join(" and ")} too`:"")});continue}let q=z.legs[0],Q=z.legs[z.legs.length-1],oe=[];for(let be of z.legs)for(let ut of be.kids)oe.includes(ut)||oe.push(ut);let Oe=Q.type==="drive"&&Q.to==="home",re=Zs(u,m,D,z.s),fe=qs(z.legs,re);k.trips.push({key:`${m.date}|trip|${D}|${z.s}`,x:ee.x+8,y:ke,w:ee.w-16,h:O,target:M(z.legs.find(be=>be.serves)?.serves),l1:q.type==="drive"&&q.from==="home"?`Leave ${W(z.s)}`:`From ${ts(u,q.from??q.place)} ${W(z.s)}`,l2:fe.join(" → "),show2:O>=36,l3:Oe?`${re.get("home")??"Home"} ${W(z.en)}`:"",show3:Oe&&O>=62,stops:null,kids:oe.map(be=>(f.get(be)??ce(0)).color),bad:z.legs.some(be=>be.overlaps_busy),aria:`${v(D)} drives ${fe.join(" to ")}, ${W(z.s)} to ${W(z.en)}`})}for(let z of ue.segments)if(!(!z.overlaps_busy||z.start==null||z.end==null))for(let ke of ue.busy){let O=Math.max(z.start,ke.start),q=Math.min(z.end,ke.end);q<=O||R(q)||k.overlaps.push({key:`${m.date}|overlap|${D}|${O}`,x:ee.x+6,y:j(O)-2,w:ee.w-12,h:Math.max(8,j(q)-j(O)+4)})}for(let z of m.events)if(z.own===D&&(!Pn.has(z.id)&&!R(Re(z)[1])&&qt(z,...Re(z),!1),z.takes!=null&&z.attending!==!1&&!R(z.end))){let ke=j(z.start);k.windows.push({key:`${m.date}|window|${z.id}`,x:ee.x+4,y:ke,w:ee.w-8,h:Math.max(24,j(z.end)-ke),label:`${z.title} · any time ${W(z.start)}–${W(z.end)}`})}for(let z of ue.busy){if(z.event||z.end<=C||z.start>=B)continue;let ke=_e(D,z),O=j(ke.start),q=j(ke.end);k.busy.push({key:`${m.date}|busy|${D}|${ke.start}`,x:ee.x+1,y:O,w:ee.w-2,h:q-O,labelY:8,label:cr(ke,!1)})}}let ye=-1/0;for(let D=C;D<=B;D+=30)we(D,!0)||k.grid.push({key:`${m.date}|grid|${D}`,y:j(D),strong:D%60===0}),(J.some(ue=>ue.from===D||ue.to===D)||D%60===0&&!we(D,!1))&&j(D)-ye>=22&&(k.hours.push({key:`${m.date}|hour|${D}`,y:j(D)-8,label:D%60===0?wo(D):Ie(D)}),ye=j(D));m.date===t.date&&t.minutes>C&&t.minutes<B&&(k.now={y:j(t.minutes),label:`Now ${W(t.minutes)}`}),_=j(B)+Gs;return}let Pe=(b,$,L)=>{let C=m.rides.find(R=>R.kid===b&&R.serves.some(G=>Qn(G,$))&&pe(R.start)<=L),B=C?m.drivers[C.driver]?.outings.find(R=>R.start!=null&&R.start<=pe(C.start)&&pe(C.start)<=pe(R.end,R.start)):void 0;return Math.min(L,B?.start??L)},xe=[];for(let b of d){let $=l.get(b);for(let L of X.kids[b]?.items??[])if(L.start!=null){if(L.type==="act"){let C=T.get(L.event??"");if(!C)continue;xe.push({col:b,s:Pe(b,C.id,L.start),h:me(C,$.w,b,L.clash),kind:"act",item:L})}else if(!m.rides[L.ride??-1]?.own){let C=m.rides[L.ride??-1],B=C?m.drivers[C.driver]?.outings.find(R=>R.start!=null&&R.start<=pe(C.start)&&pe(C.start)<=pe(R.end,R.start)):void 0;xe.push({col:b,s:B?.start??L.start,h:$d,kind:"along",item:L})}}}for(let b of h){let $=m.drivers[b];if(!$)continue;for(let C of $.busy)C.event||xe.push({col:b,s:C.start,h:32,kind:"busy",busy:_e(b,C)});let L=l.get(b).w;for(let C of m.events)C.own!==b||!C.busy_only&&C.attending!==!1&&(C.takes==null||C.planned!=null)||xe.push({col:b,s:Re(C)[0],h:me(C,L-16,b,!1),kind:"own",event:C});for(let C of $.outings){if(C.start==null)continue;let B=ur(C).map(R=>gr(R,C.home));xe.push({col:b,s:C.start,h:Ad([...B,...C.warn?[C.warn]:[]],L-16,mr(C.lead,ni(C.lines,C.home),C.home),C.kids.length),kind:"out",out:C})}}xe.sort((b,$)=>b.s-$.s||c.indexOf(b.col)-c.indexOf($.col));let De=new Map,Xe=b=>{De.clear();let $=[],L=new Map,C=Z-Ys;for(let B=0;B<xe.length;){let R=B,G=C+Ys,J=-1/0;for(;R<xe.length&&xe[R].s===xe[B].s;R++){let ee=De.get(xe[R].col);ee!=null&&(J=Math.max(J,ee+Vs))}let j=b?.get(xe[B].s);j&&(G=Math.max(G,L.get(j.anchor)+j.at));let we=J>G||!$.length;G=Math.max(G,J);let ye=new Set,D=0;for(let ee=B;ee<R;ee++){let ue=xe[ee],st=ye.has(ue.col)?De.get(ue.col)+Vs:G;ye.add(ue.col),De.set(ue.col,st+ue.h),D=Math.max(D,st+ue.h-G)}$.push({s:xe[B].s,pushed:we,tall:D}),L.set(xe[B].s,G),C=G,B=R}return{rows:$,tops:L,end:Math.max(Z,...De.values())}},{rows:E,end:N}=Xe(null),U=new Map;for(let b=0;b<E.length;){let $=b+1;for(;$<E.length&&!E[$].pushed;)$++;let L=$-b-1,C=B=>{for(let R=1;R<=L;R++)U.set(E[b+R].s,{anchor:E[b].s,at:Math.max(Ys*R,B*E[b].tall*R/(L+1))})};if(C(1),L&&Xe(U).end>N+.01){let B=0,R=1;for(let G=0;G<8;G++){let J=(B+R)/2;C(J),Xe(U).end>N+.01?R=J:B=J}C(B)}b=$}let V=Xe(U).tops,ie=[];for(let[b,$]of[...V].sort((L,C)=>L[1]-C[1])){let L={s:[b],want:$+Xs,y:$+Xs};for(let C=ie.at(-1);C&&C.y+C.s.length*Js>L.y;C=ie.at(-1)){ie.pop();let B=C.s.length,R=(C.want*B+L.want*L.s.length)/(B+L.s.length);L={s:[...C.s,...L.s],want:R,y:0},L.y=Math.max(Z+Xs,R-(L.s.length-1)*Js/2)}ie.push(L)}for(let b of ie)b.s.forEach(($,L)=>k.hours.push({key:`${m.date}|start|${$}`,y:b.y+L*Js,label:Ie($)}));De.clear();let he=[],Me=b=>(b.kind==="busy"?b.busy.end:b.kind==="own"?Re(b.event)[1]:b.kind==="act"?T.get(b.item.event??"")?.end??0:0)>=1439;xe.forEach((b,$)=>{let L=De.get(b.col),C=Math.max(L!=null?L+Vs:Z,V.get(b.s));De.set(b.col,C+b.h),k.anchors.push({t:P+b.s,y:V.get(b.s)});let B=l.get(b.col);if(b.kind==="busy"){let R={key:`${m.date}|busy|${b.col}|${$}`,x:B.x+1,y:C,w:B.w-2,h:b.h,labelY:8,label:cr(b.busy,!0)};k.busy.push(R),Me(b)&&he.push({col:b.col,box:R})}else if(b.kind==="out"){let R=b.out,G=ni(R.lines,R.home),J=ur(R);k.trips.push({key:`${m.date}|trip|${b.col}|${$}`,x:B.x+8,y:C,w:B.w-16,h:b.h,target:M(R.target),l1:mr(R.lead,G,R.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...J.map((j,we)=>{let ye=M(R.line_events?.[we]);return{text:gr(j,R.home),warn:!1,...ye&&ye.event!==R.target?{target:ye}:{}}}),...R.warn?[{text:R.warn,warn:!0}]:[]],kids:R.kids.map(j=>(f.get(j)??ce(0)).color),bad:!!R.warn,aria:`${v(b.col)}: ${R.lead}. ${R.lines.join(". ")}${R.warn?`. ${R.warn}`:""}`})}else if(b.kind==="own"){let R=Le(b.event,B.x+8,C,B.w-16,b.h,!1,!0,b.col);k.cards.push(R),Me(b)&&he.push({col:b.col,box:R})}else if(b.kind==="act"){let R=T.get(b.item.event??""),G=Le(R,B.x,C,B.w,b.h,b.item.clash,!0,b.col);k.cards.push(G),Me(b)&&he.push({col:b.col,box:G})}else{let R=m.rides[b.item.ride??-1],G=qs(We(R.index),Zs(u,m,R.driver,R.start??void 0)),J=v(R.driver);k.rides.push({key:`${m.date}|ride|${R.index}`,x:B.x,y:C,w:B.w,h:b.h,target:Ye(R.index),l1:`${un} with ${J}`,l2:G.join(" → "),show2:!1,lines2:Tr,dashed:!0,clash:b.item.clash,aria:`${g(b.col)} riding along with ${J}, ${W(pe(R.start))} to ${W(pe(R.end))}: ${G.join(" to ")}`})}});let ze=Z;for(let b of De.values())ze=Math.max(ze,b);for(let{col:b,box:$}of he)De.get(b)===$.y+$.h&&($.h=Math.max($.h,ze-$.y));_=ze+Gs+6,k.anchors.push({t:P+1439,y:_})}),k.height=_,k}function Sd(s,n,e,t){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-lr,Math.min(a,r+od)+dr],[Math.max(r,a-rd)-lr,a+dr])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of n){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return t!=null&&o.push([t-30,t+30]),o}function Dd(s,n,e){let t=s.map(([l,d])=>[Math.max(n,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=n,r=(l,d)=>{let h=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-h>=id&&o.push({from:h,to:c})},a=!1;for(let[l,d]of t)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function Ld(s,n,e){let t=s*Ks,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*Ks-ar:o>i.from&&(t-=(o-i.from)*Ks-(o-i.from)/r*ar)}return t}function Rd(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var Od=["","¼","½","¾"];function kt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return ft(t);let o=Math.round(t*4),i=Math.floor(o/4),r=Od[o%4];return`${i||!r?i:""}${r} min`})}function Er(s){let n=e=>e?{...e,text:kt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:{drop:n(t.lines.drop),pick:n(t.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(kt),warn:i.warn==null?i.warn:kt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:kt(t.title),body:kt(t.body),note:t.note==null?t.note:kt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:kt(o.note)}))}:{}}))}))}}var os=7;function di(s){return s.slice(0,os)}var Id=2,Nd=48;function Cr(s,n,e=Nd){let t=[],o=new Set(le(s)),i=Ee(s).map(f=>$e(s,f)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,h=0,c=n.minutes+e*60;for(let f of s.outside?.feeds??[]){if(!f.waiting)continue;a++;let u=f.waiting_first;t.push({key:`outside-waiting|${f.id}`,tone:"unassigned",title:`${f.name} wants to add ${f.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${u?`. The first is ${u.title}, ${de(u.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${f.id}`,label:"Add them",note:`All ${f.waiting} go on your calendar`},{id:`outside|notnow|${f.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let f of s.days){let u=He(n.date,f.date);if(u>=os)break;let g=u===0?"":`${de(f.date)} · `,v=new Map(f.events.map(y=>[y.id,y])),k=y=>y&&v.has(y)?{day:f.date,event:y}:null,_=(y,P)=>u*1440+(y??v.get(P??"")?.start??0)<c;for(let y of f.issues)if(y.level==="problem"){if(!_(y.at,y.event)){d++,y.kind==="unassigned"&&h++;continue}a++,y.kind==="unassigned"&&l++,t.push({key:`${f.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:g+y.title,body:y.body,target:k(y.event),suggestions:(y.suggestions??[]).map(P=>({id:P.id,label:P.label,note:P.note}))})}if(f.clashes.forEach((y,P)=>{if(!_(y.a.start,y.a.event)){d++;return}a++;let H=v.get(y.a.event??""),X=$e(s,y.kid),T=(x,S)=>{let A=k(S);return A?{text:x,target:A}:x},M=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");H&&x&&(M=[T(H.title,H.id),` ${W(H.start)}–${W(H.end)} and `,T(x.title,x.id),` ${W(x.start)}–${W(x.end)} overlap.`])}else{let x=f.rides[y.b.ride??-1];H&&x&&(M=[`${X} is in `,T(`${ge(s,x.driver)}’s car`,x.serves[0]),` ${W(pe(y.b.start))}–${W(pe(y.b.end))}, during `,T(H.title,H.id),"."])}t.push({key:`${f.date}|clash|${P}`,tone:"problem",title:`${g}${X} is double-booked`,body:M.map(x=>typeof x=="string"?x:x.text).join(""),parts:M,target:null,suggestions:[]})}),u>=0&&u<Id)for(let y of f.issues)y.level!=="heads_up"||!_(y.at,y.event)||t.push({key:`${f.date}|${y.key}`,tone:"heads_up",title:g+y.title,body:y.body,target:k(y.event),suggestions:[]});for(let y of f.unplaced??[]){if(!_(y.at)){d++;continue}a++;let P=y.people.map(X=>o.has(X)?ge(s,X):$e(s,X)),H=y.from_notes?"The For line in its notes":"Its title";t.push({key:`${f.date}|unplaced|${y.id}`,tone:"problem",title:`${g}${W(y.at)} ${y.title}: ${Pr(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${H} names “${y.word}”, who isn’t anyone in the family, so ${P.length?`it’s only in ${zt(P)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:f.date,id:y.id}})}let m=new Set;for(let y of f.events){let P=dn(s,y);if(!P||!P.gone&&!P.offer||m.has(y.event_id)||!_(y.start))continue;m.add(y.event_id),a++;let H=`${Bt(s,y)}’s ${y.title}`,X=T=>`outside|${T}|${y.event_id}`;if(P.gone)t.push({key:`${f.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${g}${P.feed_name} dropped ${H}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:k(y.id),suggestions:[{id:X("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:X("keep"),label:"Keep it",note:"Stops asking"}]});else if(P.offer){let T=ir(P.offer);t.push({key:`${f.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${g}${P.feed_name} changed ${H}`,body:`They have it ${T||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:k(y.id),suggestions:[{id:X("theirs"),label:"Use theirs",note:T?`Moves it to ${T}`:"Takes their change"},{id:X("ours"),label:"Keep ours",note:`Stays at ${W(y.start)}`}]})}}for(let y of f.events)!y.problems.length||!_(y.start)||t.push({key:`${f.date}|notes|${y.id}`,tone:"heads_up",title:`${g}Check the notes on ${Bt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:k(y.id),suggestions:[]})}return{items:t,problems:a,unassigned:l,later:d,laterUnassigned:h}}function Pr(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function Bd(s,n,e,t,o=0){let i=new Set(le(s)),r=g=>{let v=g[0];return v==null?null:i.has(v)?Ve:e.get(v)??null},a=[...(n.all_day??[]).map(g=>{let v=g.days>1?`Day ${g.day_number} of ${g.days}`:"";return{key:`${n.date}|allday|${g.id}`,title:g.stay?`🏨 ${g.title}`:g.title,note:g.stay?[pd(s,g.people),v].filter(Boolean).join(" · "):v,color:r(g.people),cancelled:g.cancelled,warn:!1,pick:null,stay:g.stay&&!g.cancelled?g.id:null,canStay:!g.stay&&g.can_stay?g.id:null,notes:g.notes??""}}),...(n.unplaced??[]).map(g=>({key:`${n.date}|unplaced|${g.id}`,title:`${W(g.at)} ${g.title}`,note:Pr(g),color:null,cancelled:!1,warn:!0,pick:g.id,stay:null,canStay:null,notes:g.notes??""})),...nr(s,n,Ee(s)).map(g=>({key:`${n.date}|outside|${g.feed}|${g.key}`,title:g.all_day?g.title:`${W(g.start)} ${g.title}`,note:It(s,g.feed),color:r(g.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:g.feed,key:g.key}}))];if(!a.length)return null;let l=Math.max(120,t-Nt),d=(g,v=7)=>30+v*g.title.length+(g.note?Math.min(v,5.6)*(g.note.length+2):0)+(g.notes?16:0)+(g.stay?12:0),h=0,c=0;for(;h<a.length&&c+d(a[h],6.4)<=o;)c+=d(a[h++],6.4);let f=0;c=0;for(let g of a.slice(h)){let v=Math.min(l,d(g));(!f||c+v>l)&&(f++,c=0),c+=v}let u=f?f*cd+(f-1)*vr:0;return{key:`${n.date}|allday`,h:u,chips:a,inline:h}}function Mr(s,n){let e=Te(s),t=null,o=i=>i.late?-1:i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=He(n.date,i.date);if(!(r<0))for(let a of le(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+pe(l.end,l.start)<=n.minutes)continue;let c=d-n.minutes,f={driver:a,name:ge(s,a),date:i.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(u=>e.get(u)??ce(0)),warn:l.warn,late:!!s.not_left?.some(u=>u.driver===a&&u.date===i.date&&u.start===l.start),target:l.target&&i.events.some(u=>u.id===l.target)?{day:i.date,event:l.target}:null};(!t||o(f)<o(t)||o(f)===o(t)&&f.inMinutes<t.inMinutes)&&(t=f)}}return t}function ui(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function Sr(s,n){let e=[s.done_at?Nr(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function lt(s){return s.state==="done"||s.state==="late"||jt(s.state)}function jt(s){return s==="skipped"||s==="excused"}var Dr=780;function pi(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function zd(s,n,e){return s.state==="open"&&pi(s,n)&&e<Dr}function Lr(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function Rr(s,n){return s.chores.map(e=>zd(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=Dr&&Lr(e,s.today)?{...e,state:"overdue"}:e)}function jd(s,n){return s.state==="overdue"&&s.for_day===n}function Or(s){return s.state==="open"||s.state==="overdue"}function Ir(s,n){if(lt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function rs(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(lt(s)){let t=s.done_at?Nr(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${ci(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${ci(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=He(n,s.due);return`By ${o===1?"tomorrow":o<7?de(s.due):hi(s.due)}`}if(pi(s,n))return`Tonight · for ${ci(s.for_day,n)}`;if(Lr(s,n))return"For school today";if(s.due&&s.due>n){let t=He(n,s.due);return t===1?"By tomorrow":`By ${t<7?de(s.due):hi(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function ci(s,n){let e=He(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?de(s):hi(s)}function hi(s){return gt(s)}function Nr(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=Hd(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${de(i)} ${r}`}var Ar=new Map;function Hd(s){let n=Ar.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Ar.set(s,n),n}function Br(s,n,e=1440){let t=Rr(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(h=>h.kid===o.id),a=new Map;for(let h of r){if(h.state!=="upcoming")continue;let c=h.shows_from??h.due??s.today;a.set(c,[...a.get(c)??[],h])}let l=r.filter(h=>h.state==="overdue"),d=r.filter(h=>h.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??ce(i),overdue:l,now:d,done:r.filter(lt),later:[...a.entries()].sort(([h],[c])=>h.localeCompare(c)).map(([h,c])=>({date:h,chores:c})),left:l.length+d.length}})}function zr(s,n=1440){return Rr(s,n).filter(e=>e.state==="overdue"&&!jd(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||pi(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function fi(s){return!s.chores.length&&!s.templates.length}var Tt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function fn(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>Tt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function gi(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${Tt[t[0]]}-${Tt[t.at(-1)]}`]:t.map(o=>Tt[o])).join(", ")}var _t="none";function gn(s){return s==="daily"||s==="school"?"":"Any"}function jr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function Hr(s){let n=s.days??gn(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function mi(s){return s.title.trim()?s.who.length?s.days===_t?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function Fr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function bi(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function vi(s,n,e=1,t=!1,o=!1){if(s==="school"){let h=n.trim().replace(/-/g,"–"),c=o?h?`${h} Bring lunch days`:"Bring lunch days":h?`${h} school days`:"Every school day";return t?`${c}, the night before`:c}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(h=>{let c=h.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${bi(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function yi(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function xi(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function ve(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function Ur(s,n){if(lt(s)||s.worth==null)return null;let e=s.state==="overdue"?Math.max(0,Math.min(100,n.points?.late_share??50)):100,t=Math.round(s.worth*e/10)/10;return t>0?t:null}function wi(s,n){return!!s?.points?.leaders.includes(n)}function Wr(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function Fd(s){let n=Math.max(1,s.every??1),e=(s.days??gn(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?fn(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(fn(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function Kr(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*Fd(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function as(s,n){return`${s}|${n}`}function Ht(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function ls(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function Gr(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function Vr(s,n){return ls(n)<5&&!Gr(s,n)}function mn(s,n,e=new Map){if(!Vr(s,n))return null;let t=as(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Ft(s,n){return Vr(s,n)?s.menus?.[n]??null:null}var Ud="From the school's menu feed.";function Wd(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Ud);return n.length?n.join(`
`):null}function Be(s){return s.slice(0,7)}var Kd=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function ds(s){let[n,e]=s.split("-").map(Number);return Kd.format(new Date(Date.UTC(n,e-1,1)))}function ki(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function qr(s){let n=[];for(let e=Be(s.first);e<=Be(s.last);e=ki(e))n.push(e);return n}function Yr(s,n,e,t=new Map){let o=`${e}-01`,i=Ht(o,-ls(o)),r=[];for(;Be(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=Ht(i,l),h=Be(d)!==e,c=h?null:Gr(n,d),f=h?null:mn(n,d,t);a.push({date:d,day:Number(d.slice(8)),outside:h,off:c?c.title:null,lunch:f?.lunch??null,picked:f?.picked??!1,menu:h?null:Ft(n,d)?.dish??null,sides:h?null:Wd(Ft(n,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Ht(i,7)}return r}function Xr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function Jr(s,n=!1){let e=0,t=0;for(let o of s.flat())o.outside||o.past&&!n||!o.lunch||(o.lunch==="bring"?e++:t++);return{bring:e,buy:t}}function Zr(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Ht(n,i),a=mn(s,r,t);if(!a)continue;let l=He(n,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":de(r),date:r,menu:Ft(s,r)?.dish??null}}return null}var Gd={timeline:"timeline",full:"timeline",compact:"compact"};function Et(s){let n=new URLSearchParams(s),e={},t=Gd[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var Vd=["auth_callback","code","state"];function $i(s){let n=new URLSearchParams(s);for(let t of Vd)n.delete(t);let e=n.toString();return e?`?${e}`:""}var Qr=mt`
  :host {
    --bg: #f4f3ef;
    --day-bar: #ccc8be;
    --surface: #ffffff;
    --surface-2: #f9f8f5;
    --ink: #1c1e22;
    --ink-2: #3d434b;
    --muted: #5a6069;
    --faint: #6b717a;
    --line: #e3e1db;
    --line-2: #efede8;
    --control: #e5e3dd;
    --border: #cfccc4;
    --dark: #23272e;
    --bad: #c42b2b;
    --bad-ink: #b42318;
    --warn-ink: #8a5a00;
    --ok: #1f6b3a;
    --now: #e5484d;
    --night: #1b1f26;
    --night-2: #2c323c;
    --shadow:
      0 1px 2px rgba(28, 30, 34, 0.06), 0 2px 8px rgba(28, 30, 34, 0.06);
    /* Everything below is a color the board uses, so the dark set further down can swap it. */
    --surface-rgb: 255, 255, 255;
    --shade-rgb: 28, 30, 34;
    --hover: rgba(28, 30, 34, 0.05);
    --press: rgba(28, 30, 34, 0.1);
    --focus: #2d5fc4;
    --seg-on: var(--surface);
    --glass: rgba(255, 255, 255, 0.72);
    --rail-bg: rgba(255, 255, 255, 0.96);
    --bar-line: rgba(28, 30, 34, 0.14);
    --sep: #d6d3cb;
    --ink-3: #4a5059;
    --tag-bg: var(--night);
    --tag-ink: #fff;
    --on-ink: #fff;
    --on-ink-line: rgba(255, 255, 255, 0.5);
    --busy-rgb: 90, 96, 105;
    --window-rgb: 35, 39, 46;
    --warn-bg: #fff8e8;
    --warn-line: #ebcb7e;
    --warn-text: #5c3d00;
    --warn-dash: #c9a24d;
    --warn-chip: #fff6e0;
    --warn-chip-hover: #ffeec2;
    --bad-bg: #fdf1f0;
    --bad-line: #f0c2be;
    --ok-bg: #ecf6ef;
    --ok-line: #b9dcc4;
    --info-bg: #f6f7f9;
    --info-line: #e1e4e8;
    --pick-bg: #e8eefb;
    --streak: #b54708;
    --today-ink: #c26a00;
    --gold-ink: #7a4b00;
    --hero-top: #fffaf0;
    --bonus-bg: #fffdf5;
    /* A parent's own events, and each kid's text color (colors.ts). */
    --own: #23272e;
    --own-dot: #23272e;
    --own-rgb: 35, 39, 46;
    --kid-ink-0: #0b5e55;
    --kid-ink-1: #1e4594;
    --kid-ink-2: #8a2a66;
    --kid-ink-3: #7f4100;
    --kid-ink-4: #4c3590;
    --kid-ink-5: #2c5916;
    color-scheme: light;
    display: block;
    height: 100%;
    background: var(--bg);
    color: var(--ink);
    font-family:
      Inter,
      "Segoe UI",
      Roboto,
      system-ui,
      -apple-system,
      sans-serif;
    font-variant-numeric: tabular-nums;
    -webkit-tap-highlight-color: transparent;
    box-sizing: border-box;
  }
  /* Dark: the same names, darker page, lighter text. The date bars turn lighter than the page. */
  :host([dark]) {
    --bg: #121418;
    --surface: #1c1f25;
    --surface-2: #22262d;
    --surface-rgb: 28, 31, 37;
    --ink: #eceae5;
    --ink-2: #c9ccd1;
    --ink-3: #b4bac3;
    --muted: #a3a9b2;
    --faint: #8d939c;
    --line: #2c3038;
    --line-2: #252930;
    --control: #262a31;
    --border: #3d424b;
    --dark: #3a414c;
    --bad: #e5484d;
    --bad-ink: #ff8a80;
    --warn-ink: #f0b545;
    --ok: #5fcf8a;
    --now: #ff5a5f;
    --night: #2b313b;
    --night-2: #3d4450;
    --day-bar: #2f343c;
    --shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.3);
    --shade-rgb: 236, 234, 229;
    --hover: rgba(255, 255, 255, 0.06);
    --press: rgba(255, 255, 255, 0.12);
    --focus: #7aa2ff;
    --seg-on: #3d4450;
    --glass: rgba(28, 31, 37, 0.72);
    --rail-bg: rgba(28, 31, 37, 0.96);
    --bar-line: rgba(255, 255, 255, 0.08);
    --sep: #3d424b;
    --tag-bg: #e8e6e0;
    --tag-ink: #15181d;
    --on-ink: #15181d;
    --on-ink-line: rgba(21, 24, 29, 0.4);
    --busy-rgb: 200, 205, 212;
    --window-rgb: 255, 255, 255;
    --warn-bg: #2e2714;
    --warn-line: #6b5622;
    --warn-text: #f3d58a;
    --warn-dash: #8a7032;
    --warn-chip: #3a3018;
    --warn-chip-hover: #4a3c1c;
    --bad-bg: #2e1c1c;
    --bad-line: #6e3632;
    --ok-bg: #16301f;
    --ok-line: #2f5e3d;
    --info-bg: #22262d;
    --info-line: #353b45;
    --pick-bg: #22304d;
    --streak: #ff9a5c;
    --today-ink: #ffb35c;
    --gold-ink: #f3c969;
    --hero-top: #2a2618;
    --bonus-bg: #23221c;
    --own: #aab0b9;
    --own-dot: #4a525f;
    --own-rgb: 170, 176, 185;
    --kid-ink-0: #5fd4c4;
    --kid-ink-1: #8fb0ff;
    --kid-ink-2: #f08fcf;
    --kid-ink-3: #ffb066;
    --kid-ink-4: #b9a3ff;
    --kid-ink-5: #93d46b;
    color-scheme: dark;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    margin: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: default;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  .app {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 14px 28px 16px;
    gap: 12px;
    min-height: 0;
  }
  .app.narrow {
    padding: 12px 12px 12px;
  }
  .app.wide {
    flex-direction: row;
    gap: 24px;
  }
  .col {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .narrow .col {
    gap: 10px;
  }

  header {
    flex: none;
    display: flex;
    align-items: center;
    gap: 20px;
    min-height: 60px;
  }
  .narrow header {
    flex-wrap: wrap;
    row-gap: 10px;
    column-gap: 12px;
  }
  .titles {
    flex: none;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .phone .titles {
    flex: 1 1 auto;
  }
  .narrow .controls {
    flex: none;
  }
  .clock {
    margin: 0;
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 46px;
    line-height: 46px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  .clock .ampm {
    font-size: 20px;
    line-height: 20px;
    font-weight: 700;
    letter-spacing: 0;
    color: var(--muted);
  }
  .narrow .clock {
    font-size: 34px;
    line-height: 36px;
  }
  .narrow .clock .ampm {
    font-size: 15px;
  }
  .today-line {
    margin: 0;
    white-space: nowrap;
    font-size: 17px;
    line-height: 22px;
    font-weight: 600;
    color: var(--ink-2);
  }
  .narrow .today-line {
    font-size: 14px;
    line-height: 18px;
  }
  .status {
    margin: 0;
    font-weight: 500;
    font-size: 13px;
    line-height: 18px;
    color: var(--muted);
  }
  /* What's wrong, on one line across the bottom of the header. */
  .problem-row {
    flex: none;
    margin: -6px 0 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    color: var(--bad-ink);
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  button.problem-row {
    cursor: pointer;
  }
  .problem-row.open {
    white-space: normal;
  }
  .problem-age,
  .problem-more {
    font-weight: 500;
  }
  .problem-link {
    text-decoration: underline;
  }
  .problem-detail {
    display: block;
    font-weight: 500;
    color: var(--ink-2);
  }

  .next {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 760px;
    margin-right: auto;
    padding: 9px 18px 10px;
    border-radius: 18px;
    border: 0;
    background: linear-gradient(160deg, var(--night-2), var(--night));
    color: #fff;
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 3px;
    box-shadow: 0 6px 20px rgba(27, 31, 38, 0.22);
    position: relative;
    overflow: hidden;
  }
  .narrow .next {
    padding: 9px 14px 10px;
    border-radius: 14px;
    gap: 2px;
  }
  .phone .next {
    flex: 1 1 100%;
    max-width: none;
    order: 5;
  }
  .next::before {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 6px;
    background: #8b93a1;
  }
  .next.soon::before {
    background: #f5a524;
  }
  /* Inside half an hour the whole banner warms up a little, not just its edge. */
  .next.soon {
    background:
      linear-gradient(160deg, rgba(245, 165, 36, 0.24), rgba(245, 165, 36, 0.1)),
      linear-gradient(160deg, var(--night-2), var(--night));
  }
  /* The driver's phone says they haven't left, past time to go. */
  .next.late::before {
    background: #e5484d;
  }
  .next.late {
    background:
      linear-gradient(160deg, rgba(229, 72, 77, 0.34), rgba(229, 72, 77, 0.16)),
      linear-gradient(160deg, var(--night-2), var(--night));
  }
  .next.late .next-eyebrow {
    color: #ff9c94;
  }
  .next.ongoing::before {
    background: #3ecf8e;
  }
  .next.idle {
    background: var(--surface);
    color: var(--ink);
    box-shadow: var(--shadow);
    border: 1px solid var(--line);
  }
  .next.idle::before {
    background: var(--ok);
  }
  .next.needs::before {
    background: #e09a1a;
  }
  .next.idle.needs .next-eyebrow {
    color: var(--warn-ink);
  }
  .next-eyebrow {
    font-size: 12.5px;
    line-height: 16px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #b7bdc7;
  }
  .next.soon .next-eyebrow {
    color: #ffc768;
  }
  .next.ongoing .next-eyebrow {
    color: #7ee2b4;
  }
  .next.idle .next-eyebrow {
    color: var(--ok);
  }
  /* The trip and where it goes share a line, so the card is two lines tall. */
  .next-main {
    display: flex;
    align-items: baseline;
    gap: 10px;
    min-width: 0;
  }
  .next-main > .avatar,
  .next-main > .next-kids {
    align-self: center;
  }
  .next-main > .next-stop {
    flex: 1 1 0;
    min-width: 0;
    margin-left: 4px;
  }
  .narrow .next-main {
    flex-wrap: wrap;
    row-gap: 0;
  }
  .narrow .next-main > .next-stop {
    flex-basis: 100%;
    margin-left: 0;
  }
  .next-lead {
    font-size: 24px;
    line-height: 30px;
    font-weight: 800;
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
    flex: 0 1 auto;
  }
  .narrow .next-lead {
    font-size: 19px;
    line-height: 24px;
  }
  .narrow .next-stop {
    font-size: 13.5px;
    line-height: 18px;
  }
  .narrow .next-eyebrow {
    font-size: 11.5px;
  }
  .next-kids {
    display: inline-flex;
    gap: 5px;
    flex: none;
  }
  .next-kids .kid-dot {
    width: 13px;
    height: 13px;
    border-radius: 7px;
  }
  .next-stop {
    font-size: 15px;
    line-height: 20px;
    color: #d5d8dd;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .next.idle .next-stop {
    color: var(--muted);
  }
  .next-stop.warn {
    color: #ff9c94;
    font-weight: 600;
  }
  .next .avatar.driver {
    background: #fff;
    color: var(--night);
    width: 30px;
    height: 30px;
    font-size: 15px;
  }

  .avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--c, var(--dark));
    color: #fff;
    font-size: 17px;
    font-weight: 800;
    box-shadow: 0 0 0 3px rgba(var(--rgb, 35, 39, 46), 0.16);
  }
  .avatar.driver {
    background: var(--dark);
    box-shadow: none;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 16px;
    flex: none;
    /* Right-aligned, on its own line too, so the page switch keeps its place. */
    margin-left: auto;
  }
  .narrow .controls {
    gap: 8px;
  }
  .seg {
    display: inline-flex;
    padding: 4px;
    gap: 4px;
    border-radius: 14px;
    background: var(--control);
  }
  .seg-btn {
    min-height: 44px;
    padding: 0 18px 0 14px;
    border-radius: 10px;
    border: 0;
    background: transparent;
    font-size: 15px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 9px;
  }
  .narrow .seg-btn {
    padding: 0 12px;
    font-size: 14px;
  }
  .narrow .seg-btn svg {
    display: none;
  }
  .phone .seg-btn {
    padding: 0 12px;
  }
  .phone .seg-btn svg {
    display: block;
  }
  .phone .seg-btn .seg-label,
  .phone .attn-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .phone .attn-btn {
    padding: 0 8px;
  }
  .phone .clock {
    font-size: 30px;
    line-height: 32px;
  }
  .phone .today-line {
    font-size: 13px;
    line-height: 17px;
  }
  .phone .status {
    font-size: 12px;
    line-height: 16px;
  }
  /* Light, dark, or whatever this device is set to: one button that shows which. */
  .seg.theme .seg-btn {
    min-width: 44px;
    padding: 0 11px;
    justify-content: center;
  }
  .seg-btn[aria-pressed="true"] {
    background: var(--seg-on);
    color: var(--ink);
    box-shadow: 0 1px 3px rgba(28, 30, 34, 0.16);
  }
  .icon-btn {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    border: 0;
    background: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .attn-btn {
    min-height: 44px;
    padding: 0 8px 0 14px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 14px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .attn-btn .count,
  .count-pill {
    min-width: 28px;
    height: 28px;
    padding: 0 8px;
    border-radius: 14px;
    background: var(--ok);
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .attn-btn.has .count,
  .count-pill.bad {
    background: var(--bad);
  }

  .notice-bar {
    flex: none;
    padding: 10px 14px;
    border-radius: 10px;
    background: var(--warn-bg);
    border: 1px solid var(--warn-line);
    color: var(--warn-text);
    font-size: 14px;
  }

  main {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    gap: 24px;
    position: relative;
  }
  .board-area {
    flex: 1 1 auto;
    min-width: 0;
    position: relative;
    display: flex;
  }

  .scroller {
    flex: 1 1 auto;
    min-width: 0;
    overflow: auto;
    overscroll-behavior: contain;
    touch-action: pan-x pan-y;
    cursor: grab;
    scrollbar-width: thin;
    border-radius: 12px;
    position: relative;
  }
  .scroller.dragging {
    cursor: grabbing;
    user-select: none;
  }
  .heads {
    position: sticky;
    top: 0;
    z-index: 6;
    height: 56px;
    background: var(--bg);
  }
  /* The view switch, in the corner above the times. */
  .corner {
    position: absolute;
    left: 0;
    top: 0;
    width: 60px;
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .narrow .corner {
    height: 66px;
  }
  .view-toggle {
    width: 54px;
    height: 50px;
    padding: 0;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--ink);
    box-shadow: 0 1px 3px rgba(28, 30, 34, 0.12);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    cursor: pointer;
  }
  .view-toggle:active {
    background: var(--control);
    box-shadow: none;
  }
  .vt-label {
    font-size: 10.5px;
    line-height: 12px;
    font-weight: 700;
  }
  .col-head {
    position: absolute;
    top: 0;
    height: 52px;
    padding: 2px 8px 6px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .col-head.kid::after {
    content: "";
    position: absolute;
    left: 6px;
    right: 6px;
    bottom: 0;
    height: 3px;
    border-radius: 2px;
    background: var(--c);
  }
  .col-head.driver::after {
    content: "";
    position: absolute;
    left: 6px;
    right: 6px;
    bottom: 0;
    height: 3px;
    border-radius: 2px;
    background: repeating-linear-gradient(
      90deg,
      var(--dark) 0 10px,
      transparent 10px 16px
    );
    opacity: 0.55;
  }
  .ch-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .col-head .avatar {
    width: 32px;
    height: 32px;
    font-size: 15px;
  }
  .col-head .name {
    font-size: 18px;
    line-height: 22px;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .narrow .col-head .avatar {
    width: 30px;
    height: 30px;
    font-size: 14px;
  }
  .dot {
    width: 12px;
    height: 12px;
    border-radius: 6px;
    flex: none;
    display: inline-block;
  }
  .col-head .sub {
    font-size: 12px;
    line-height: 16px;
    color: var(--muted);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
  /* Narrow columns get a second line, and the heading the room for it. */
  .narrow .heads {
    height: 70px;
  }
  .narrow .col-head {
    height: 66px;
  }
  .narrow .col-head .sub {
    -webkit-line-clamp: 2;
  }
  .narrow .pinned {
    top: 70px;
  }
  .col-head .sub.warn {
    color: var(--warn-ink);
  }
  .col-head .ch-text {
    flex: 1;
  }
  /* The second line: this week's count, and a kid's lunch tucked at the right. */
  .sub-row {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .sub-row .sub {
    min-width: 0;
  }
  /* Bring or Buy never shrinks: the count beside it gives way instead. */
  .sub-row .lunch-chip.small {
    flex: none;
    max-width: none;
    margin-left: auto;
    height: 18px;
    font-size: 11.5px;
  }
  /* Day headings sit on a slightly darker bar than the page, so each day starts clearly. */
  .pinned,
  .day-head {
    box-sizing: border-box;
    padding: 0 4px;
    background: var(--day-bar);
    border-bottom: 1px solid var(--bar-line);
  }
  .dh-line {
    height: 35px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .pinned {
    position: sticky;
    top: 56px;
    z-index: 5;
    transform: translateY(var(--pin-push, 0px));
    margin-bottom: -36px;
    overflow: hidden;
  }
  .day-head {
    position: absolute;
    left: 0;
    z-index: 1;
  }
  /* The date is the way to a day now: tap it to go there and bring out the week. */
  .dh-jump {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    height: 32px;
    margin-left: -6px;
    padding: 0 8px 0 6px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
  }
  .dh-jump:hover {
    background: var(--hover);
  }
  .dh-jump:active {
    background: var(--press);
  }
  .pinned .label,
  .day-head .label {
    font-size: 17px;
    line-height: 20px;
    font-weight: 800;
    white-space: nowrap;
  }
  .tag {
    padding: 2px 9px;
    border-radius: 10px;
    background: var(--tag-bg);
    color: var(--tag-ink);
    font-size: 12px;
    line-height: 16px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .tag[hidden] {
    display: none;
  }
  .pinned .sub,
  .day-head .sub {
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .pinned .sub.warn,
  .day-head .sub.warn {
    color: var(--bad-ink);
  }
  .canvas {
    position: relative;
  }
  .canvas > * {
    position: absolute;
  }
  .col-bg {
    top: 0;
    background:
      linear-gradient(rgba(var(--rgb), 0.04), rgba(var(--rgb), 0.04)),
      var(--surface);
    border: 1px solid var(--line);
    border-radius: 12px;
  }
  .col-bg.driver {
    background: var(--surface-2);
  }
  .sep {
    top: 0;
    width: 1px;
    background: var(--sep);
  }
  /* All-day events up on the date line, while the layout found room for them. */
  .dh-chips {
    display: flex;
    gap: 4px;
    min-width: 0;
    overflow: hidden;
  }
  .dh-chips .strip-chip {
    flex: 0 1 auto;
    min-width: 0;
  }
  .dh-chips .strip-title {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* All-day events that didn't fit on the date line, glued under it and floating with it. */
  .day-strip {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 4px;
    padding-bottom: 4px;
  }
  .strip-chip {
    flex: none;
    box-sizing: border-box;
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    max-width: 100%;
    height: 26px;
    padding: 0 10px;
    overflow: hidden;
    border-radius: 6px;
    border: 1px solid rgba(var(--rgb), 0.45);
    border-left: 4px solid var(--c);
    background: rgba(var(--rgb), 0.1);
    color: var(--ink);
    font-size: 12px;
    line-height: 24px;
    white-space: nowrap;
  }
  .strip-chip.plain {
    border-color: var(--border);
    border-left-color: var(--faint);
    background: var(--surface);
  }
  .strip-chip.warn {
    border: 1px dashed var(--warn-ink);
    border-left: 4px solid var(--warn-ink);
    background: var(--warn-chip);
  }
  .strip-chip.warn .strip-note {
    color: var(--warn-ink);
    font-weight: 700;
  }
  /* An event for nobody: tap it to pick who it's for. */
  button.strip-chip {
    font: inherit;
    font-size: 12px;
    line-height: 24px;
    text-align: left;
    cursor: pointer;
  }
  button.strip-chip.pick:hover,
  button.strip-chip.pick:focus-visible {
    background: var(--warn-chip-hover);
  }
  button.strip-chip.pick::after {
    content: "›";
    align-self: center;
    margin-left: -2px;
    color: var(--warn-ink);
    font-size: 16px;
    font-weight: 800;
    line-height: 1;
  }
  /* A hotel stay: tap it to pick who's staying. */
  button.strip-chip.hotel:hover,
  button.strip-chip.hotel:focus-visible {
    background: rgba(var(--rgb), 0.2);
  }
  /* Over days at an address: tap it to say who's staying there. */
  button.strip-chip.maybe:hover,
  button.strip-chip.maybe:focus-visible {
    background: var(--hover);
  }
  button.strip-chip.maybe::after {
    content: "›";
    align-self: center;
    margin-left: -2px;
    opacity: 0.45;
    font-size: 16px;
    font-weight: 800;
    line-height: 1;
  }
  /* An outside calendar's event, all day or for nobody's column: tap it to add it. */
  .strip-chip.outside {
    border: 1px dashed rgba(var(--rgb), 0.6);
    border-left: 1px dashed rgba(var(--rgb), 0.6);
    background: var(--glass);
    color: var(--muted);
  }
  .strip-chip.outside.plain {
    border-color: var(--faint);
  }
  .strip-chip.outside .strip-note {
    color: var(--faint);
  }
  button.strip-chip.outside:hover,
  button.strip-chip.outside:focus-visible {
    background: var(--hover);
  }
  button.strip-chip.hotel::after {
    content: "›";
    align-self: center;
    margin-left: -2px;
    color: var(--ink);
    font-size: 16px;
    font-weight: 800;
    line-height: 1;
  }
  .strip-chip.skipped .strip-title {
    color: var(--muted);
    text-decoration: line-through;
    text-decoration-thickness: 2px;
  }
  .strip-title {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 600;
  }
  .strip-note {
    flex: none;
    color: var(--muted);
    font-size: 11px;
  }
  /* Notes people wrote in an event: a small mark on what has them. Hovering shows them, and so
     does holding a finger on it, so the browser's own long-press menu and text selection stay away. */
  .note-mark {
    flex: none;
    color: var(--ink-2);
    opacity: 0.55;
  }
  .strip-chip .note-mark {
    align-self: center;
  }
  .card .note-mark {
    position: absolute;
    top: 8px;
    right: 7px;
  }
  .card.noted .title {
    padding-right: 13px;
  }
  [data-note] {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .card.noting {
    box-shadow:
      inset 5px 0 0 var(--c),
      0 0 0 2px rgba(var(--rgb), 0.6),
      var(--shadow);
  }
  .strip-chip.noting {
    box-shadow: 0 0 0 2px rgba(var(--rgb, 90, 96, 105), 0.45);
  }
  .empty {
    left: 72px;
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    color: var(--faint);
  }
  /* Under the last day: where the board ends, and a quiet button for the week after. */
  .board-end {
    left: 72px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .board-end .empty {
    position: static;
  }
  /* A phone's board scrolls sideways: keep both in view, one under the other. */
  .phone .board-end {
    left: 16px;
    max-width: 300px;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .more-days {
    min-height: 44px;
    padding: 0 18px;
    border: 1px solid var(--border);
    border-radius: 22px;
    background: transparent;
    color: var(--muted);
    font-size: 14px;
    font-weight: 600;
  }
  .more-days:active {
    background: var(--line-2);
  }
  .more-days:disabled {
    border-style: dashed;
    color: var(--faint);
  }
  .grid {
    left: 60px;
    height: 1px;
    background: var(--line-2);
  }
  .grid.strong {
    background: var(--line);
  }
  /* A folded stretch of Timeline: a torn strip over the quiet time, saying how long it hides. */
  .fold {
    left: 60px;
    z-index: 2;
    pointer-events: none;
  }
  .fold svg {
    display: block;
    overflow: visible;
  }
  .fold-fill {
    fill: var(--bg);
  }
  .fold-edge {
    fill: none;
    stroke: var(--border);
    stroke-width: 1.5;
    stroke-linejoin: round;
  }
  .fold-label {
    left: 0;
    padding: 1px 6px;
    border-radius: 9px;
    background: var(--surface);
    border: 1px solid var(--line);
    white-space: nowrap;
    font-size: 11.5px;
    line-height: 15px;
    font-weight: 700;
    color: var(--muted);
    z-index: 2;
  }
  .hour {
    left: 0;
    width: 52px;
    white-space: nowrap;
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    color: var(--muted);
  }
  .band {
    border-top: 1px solid;
    border-bottom: 1px solid;
    pointer-events: none;
  }
  .busy {
    border-radius: 10px;
    background: repeating-linear-gradient(
      135deg,
      rgba(var(--busy-rgb), 0.16) 0px,
      rgba(var(--busy-rgb), 0.16) 6px,
      rgba(var(--busy-rgb), 0.05) 6px,
      rgba(var(--busy-rgb), 0.05) 12px
    );
  }
  .busy span {
    position: absolute;
    left: 10px;
    right: 6px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    color: var(--ink-3);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .window {
    border: 1.5px dashed rgba(var(--window-rgb), 0.22);
    border-radius: 10px;
    background: rgba(var(--window-rgb), 0.035);
  }
  .window span {
    position: absolute;
    left: 10px;
    right: 6px;
    top: 6px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    color: var(--faint);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .prep {
    border: 1.5px dashed;
    border-bottom: 0;
    border-radius: 10px 10px 0 0;
    padding: 2px 9px;
    overflow: hidden;
    font-size: 11.5px;
    line-height: 15px;
    font-weight: 700;
    white-space: nowrap;
  }
  /* The time between a car box and its activity: the arrive-by strip's look, no label. Like
     every add-on it sits behind the piece it's built onto, rounded corners showing. */
  .link {
    border: 1.5px dashed;
    border-radius: 10px;
  }
  .card {
    padding: 6px 9px 6px 13px;
    border-radius: 10px;
    border: 1px solid;
    text-align: left;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
    box-shadow:
      inset 5px 0 0 var(--c),
      var(--shadow);
  }
  .card.clash {
    border-width: 2px;
  }
  .card.sel {
    box-shadow:
      inset 5px 0 0 var(--c),
      0 0 0 3px var(--ring);
    z-index: 2;
  }
  .card .top {
    display: flex;
    flex-direction: column;
    gap: 1px;
    max-width: 100%;
  }
  .card .title {
    font-size: 14.5px;
    line-height: 18px;
    font-weight: 800;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Under way at the top of today: it runs in from the time that's over, so its top edge is open. */
  .card.cut,
  .stay.cut {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-top-style: dashed;
  }
  .card.skipped {
    box-shadow: inset 5px 0 0 rgba(var(--rgb), 0.35);
    border-style: dashed;
  }
  .card.skipped .title,
  .card.skipped .time {
    color: var(--muted);
    text-decoration: line-through;
    text-decoration-thickness: 2px;
  }
  .card .time {
    font-size: 12px;
    line-height: 16px;
    color: var(--ink-2);
  }
  .card .line {
    font-size: 11.5px;
    line-height: 15px;
    font-weight: 600;
    color: var(--ink-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  /* Compact: everything shows in full, wrapped, and the lines follow one another with no gap
     opening up when the card is taller. The layout measures these same fonts and sizes. */
  .card.wrap {
    justify-content: flex-start;
    padding-top: 5px;
    padding-bottom: 5px;
  }
  .card.wrap .title {
    white-space: normal;
    text-overflow: clip;
    overflow-wrap: anywhere;
  }
  .card.wrap .time {
    overflow-wrap: anywhere;
  }
  .card.wrap .line {
    white-space: normal;
    font-size: 12px;
    line-height: 16px;
    overflow-wrap: anywhere;
  }
  /* "No ride needed" on the end of the time line. */
  .card.wrap .line.inline {
    display: inline;
    overflow: visible;
  }
  .card .tone-pending {
    color: var(--warn-ink);
  }
  /* An outside calendar's event not on the family calendar: dashed and grey, with no rides, until
     someone adds it. */
  .card.outside {
    background: var(--glass);
    border: 1.5px dashed;
    box-shadow: none;
  }
  .card.outside .title,
  .card.outside .time {
    color: var(--muted);
  }
  .card.outside .title {
    font-weight: 700;
  }
  .card.outside:hover,
  .card.outside:focus-visible {
    background: rgba(var(--rgb), 0.08);
  }
  /* An added event its outside calendar moved: "Moved by Westside Rec · was 4:30". */
  .card .line.flag {
    font-weight: 700;
  }
  .card .tone-problem {
    color: var(--bad-ink);
  }
  .card .tone-muted {
    color: var(--faint);
  }
  .ride {
    padding: 3px 8px;
    border-radius: 8px;
    background: var(--surface);
    border: 1.5px solid var(--dark);
    box-shadow: var(--shadow);
    text-align: left;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1px;
  }
  .ride.tall {
    justify-content: flex-start;
    padding-top: 6px;
  }
  .ride.dashed {
    border-style: dashed;
  }
  .ride.clash {
    box-shadow: 0 0 0 2px var(--bad);
  }
  .ride .l1 {
    font-size: 12px;
    line-height: 15px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .ride .l2 {
    font-size: 11.5px;
    line-height: 15px;
    color: var(--ink-3);
    overflow: hidden;
    flex: none;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
  .stay {
    border-radius: 9px;
    border: 1.5px solid;
    padding: 6px 9px;
    text-align: left;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
  .stay .l1,
  .stay .l2 {
    background: var(--surface);
    padding: 0 3px;
    border-radius: 3px;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stay .l1 {
    font-size: 12.5px;
    line-height: 16px;
    font-weight: 700;
  }
  .stay .l2 {
    font-size: 11.5px;
    line-height: 15px;
    color: var(--ink-2);
  }
  .trip {
    border-radius: 10px;
    border: 0;
    background: linear-gradient(160deg, var(--night-2), var(--night));
    color: #fff;
    box-shadow: 0 3px 10px rgba(27, 31, 38, 0.22);
    padding: 4px 10px;
    overflow: hidden;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1px;
  }
  /* A long drive, such as to a hotel hours away: its words at the top, not lost in a fold. */
  .trip.tall {
    justify-content: flex-start;
    padding-top: 8px;
  }
  .trip.list {
    padding: 6px 10px;
    justify-content: flex-start;
  }
  .trip.bad {
    box-shadow: 0 0 0 2px var(--bad);
  }
  .trip .l1 {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    line-height: 16px;
    font-weight: 700;
    white-space: nowrap;
  }
  /* Compact: a narrow column wraps the top line between the leave and home times. */
  .trip.list .l1 {
    white-space: normal;
  }
  .kid-dot {
    width: 10px;
    height: 10px;
    border-radius: 5px;
    box-shadow: 0 0 0 1.5px #fff;
    flex: none;
  }
  .trip .l2 {
    font-size: 11.5px;
    line-height: 15px;
    color: #d5d8dd;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .trip .stop {
    font-size: 12px;
    line-height: 16px;
    color: #d5d8dd;
    overflow-wrap: anywhere;
    max-width: 100%;
  }
  .trip .stop.warn {
    color: #ff9c94;
  }
  /* A stop that opens its own event: shows as pressed, and while its details are open. */
  .trip .stop.link:active,
  .trip .stop.sel {
    color: #fff;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .trip .l3 {
    font-size: 11.5px;
    line-height: 15px;
    color: #d5d8dd;
    white-space: nowrap;
  }
  .overlap {
    border: 2px solid var(--bad);
    border-radius: 6px;
    background: repeating-linear-gradient(
      135deg,
      rgba(196, 43, 43, 0.55) 0px,
      rgba(196, 43, 43, 0.55) 4px,
      rgba(196, 43, 43, 0.15) 4px,
      rgba(196, 43, 43, 0.15) 8px
    );
    pointer-events: none;
    z-index: 3;
  }
  .mark {
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--bad);
    color: #fff;
    font-size: 11.5px;
    line-height: 16px;
    font-weight: 700;
    white-space: nowrap;
    pointer-events: none;
    z-index: 3;
  }
  .now-line {
    left: 56px;
    height: 3px;
    border-radius: 2px;
    background: var(--now);
    box-shadow: 0 0 8px rgba(229, 72, 77, 0.45);
    pointer-events: none;
    z-index: 4;
  }
  .now-line::before {
    content: "";
    position: absolute;
    left: 0;
    top: -4.5px;
    width: 12px;
    height: 12px;
    border-radius: 6px;
    background: var(--now);
    box-shadow: 0 0 0 3px rgba(229, 72, 77, 0.25);
  }
  .now-label {
    left: 0;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--now);
    color: #fff;
    font-size: 11.5px;
    line-height: 16px;
    font-weight: 700;
    pointer-events: none;
    z-index: 4;
  }

  .empty-state {
    margin: auto;
    max-width: 460px;
    text-align: center;
    color: var(--muted);
    font-size: 15px;
    line-height: 22px;
  }
  .quiet-week {
    flex: 1 1 auto;
    overflow-y: auto;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    padding: 40px 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }
  .narrow .quiet-week {
    padding: 24px 16px;
    gap: 24px;
  }
  .qw-hero {
    max-width: 560px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
  .qw-art {
    width: 136px;
    height: 102px;
  }
  .qw-hero h2 {
    margin: 4px 0 0;
    font-size: 30px;
    line-height: 36px;
    font-weight: 800;
    letter-spacing: -0.01em;
  }
  .narrow .qw-hero h2 {
    font-size: 22px;
    line-height: 28px;
  }
  .qw-hero p {
    margin: 0;
    font-size: 17px;
    line-height: 26px;
    color: var(--ink-2);
  }
  .narrow .qw-hero p {
    font-size: 15px;
    line-height: 22px;
  }
  .qw-people {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
  }
  .qw-person {
    width: 132px;
    padding: 16px 10px 14px;
    border-radius: 16px;
    background:
      linear-gradient(rgba(var(--rgb), 0.08), rgba(var(--rgb), 0.08)),
      var(--surface);
    border: 1px solid rgba(var(--rgb), 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .qw-person.driver {
    --rgb: 35, 39, 46;
    background: var(--surface-2);
    border-color: var(--line);
  }
  .qw-person .avatar {
    width: 48px;
    height: 48px;
    font-size: 22px;
    margin-bottom: 4px;
  }
  .narrow .qw-person {
    width: 104px;
    padding: 12px 6px;
  }
  .qw-name {
    font-size: 16px;
    font-weight: 800;
  }
  .qw-sub {
    font-size: 13px;
    color: var(--muted);
  }
  .qw-steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    max-width: 900px;
    width: 100%;
  }
  .phone .qw-steps {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .qw-steps li {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 16px;
    border-radius: 14px;
    background: var(--bg);
    font-size: 14px;
    line-height: 20px;
    color: var(--ink-2);
  }
  .qw-steps strong {
    display: block;
    font-size: 15px;
    color: var(--ink);
    margin-bottom: 2px;
  }
  .qw-num {
    width: 28px;
    height: 28px;
    border-radius: 14px;
    flex: none;
    background: var(--night);
    color: #fff;
    font-weight: 800;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .big {
    font-size: 18px;
    font-weight: 700;
    color: var(--ink);
    margin: 0 0 6px;
  }
  .empty-state p {
    margin: 0 0 12px;
  }

  .panel {
    width: 360px;
    flex: none;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    border-radius: 18px;
    padding: 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
    overscroll-behavior: contain;
  }
  .narrow .panel {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(400px, 100%);
    border-radius: 16px 0 0 16px;
    z-index: 21;
    padding: 20px 18px calc(20px + env(safe-area-inset-bottom));
    box-shadow: -8px 0 30px rgba(0, 0, 0, 0.18);
  }
  .phone .panel {
    top: auto;
    left: 0;
    width: auto;
    max-height: 85%;
    border-radius: 18px 18px 0 0;
    padding: 18px 16px calc(18px + env(safe-area-inset-bottom));
    box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.18);
  }
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(28, 30, 34, 0.35);
    z-index: 20;
  }
  .panel-head {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .panel-head h2 {
    margin: 0;
    font-size: 20px;
    line-height: 26px;
    font-weight: 700;
    flex: 1 1 auto;
  }
  .panel-sub {
    display: block;
    font-size: 13px;
    line-height: 18px;
    font-weight: 500;
    color: var(--muted);
  }
  .all-clear {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 14px;
    border-radius: 14px;
    background: var(--ok-bg);
    border: 1px solid var(--ok-line);
    font-size: 14px;
    line-height: 20px;
    color: var(--ink-2);
  }
  .all-clear strong {
    display: block;
    font-size: 16px;
    color: var(--ok);
  }
  .check {
    width: 32px;
    height: 32px;
    border-radius: 16px;
    flex: none;
    background: var(--ok);
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .issue {
    border: 1px solid var(--bad-line);
    background: var(--bad-bg);
    border-radius: 12px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .issue.unassigned {
    border-color: var(--warn-line);
    background: var(--warn-bg);
  }
  .issue.heads_up {
    border-color: var(--info-line);
    background: var(--info-bg);
  }
  .issue-main {
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }
  .glyph {
    width: 22px;
    height: 22px;
    border-radius: 11px;
    background: var(--bad);
    color: #fff;
    font-weight: 700;
    font-size: 13px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    margin-top: 1px;
  }
  .unassigned .glyph {
    background: #9a6700;
  }
  .heads_up .glyph {
    background: #4a5568;
  }
  .issue-text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .issue-title {
    font-size: 15px;
    line-height: 20px;
    font-weight: 700;
    text-align: left;
    padding: 0;
    border: 0;
    background: none;
  }
  button.issue-title {
    text-decoration: underline;
    text-decoration-color: rgba(var(--shade-rgb), 0.25);
    text-underline-offset: 3px;
  }
  .issue-body {
    font-size: 13px;
    line-height: 18px;
    color: var(--ink-2);
  }
  .issue-link {
    display: inline;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    font-weight: 700;
    color: var(--ink);
    text-decoration: underline;
    text-decoration-color: rgba(var(--shade-rgb), 0.35);
    text-underline-offset: 2px;
    cursor: pointer;
  }
  .fixes {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-left: 32px;
  }
  .fix {
    text-align: left;
    min-height: 44px;
    padding: 7px 12px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .fix:disabled {
    opacity: 0.6;
  }
  .fix-label {
    font-size: 14px;
    line-height: 18px;
    font-weight: 600;
  }
  .fix-note {
    font-size: 12px;
    line-height: 16px;
    color: var(--muted);
  }
  .legend {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-top: 14px;
    border-top: 1px solid var(--line);
  }
  .legend > span {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: var(--ink-2);
  }
  .sw {
    width: 26px;
    height: 14px;
    border-radius: 4px;
    flex: none;
  }
  .trip-sw {
    background: var(--dark);
  }
  .ride-sw {
    border: 1.5px solid var(--dark);
    background: var(--surface);
  }
  .band-sw {
    border-radius: 0;
    border-top: 1px solid rgba(45, 95, 196, 0.45);
    border-bottom: 1px solid rgba(45, 95, 196, 0.45);
    background: rgba(45, 95, 196, 0.1);
  }
  .stay-sw {
    border: 1.5px solid #12877a;
    background: repeating-linear-gradient(
      135deg,
      rgba(18, 135, 122, 0.35) 0px,
      rgba(18, 135, 122, 0.35) 4px,
      var(--surface) 4px,
      var(--surface) 8px
    );
  }
  .busy-sw {
    background: repeating-linear-gradient(
      135deg,
      rgba(90, 96, 105, 0.25) 0px,
      rgba(90, 96, 105, 0.25) 4px,
      rgba(90, 96, 105, 0.06) 4px,
      rgba(90, 96, 105, 0.06) 8px
    );
  }
  .overlap-sw {
    border: 2px solid var(--bad);
    background: rgba(196, 43, 43, 0.35);
  }

  .ed-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  .ed-titles {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .ed-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 20px;
    line-height: 26px;
    font-weight: 700;
  }
  .ed-meta {
    font-size: 14px;
    color: var(--muted);
  }
  .btn {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 14px;
    font-weight: 600;
    flex: none;
  }
  .btn.dark {
    border-color: var(--ink);
    background: var(--ink);
    color: var(--on-ink);
  }
  .saving {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  /* The drop-off and the pick-up each sit in their own box, so they read as two separate rides. */
  .ride-box {
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--bg);
  }
  .field-sub {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
  }
  .field-label {
    font-size: 14px;
    font-weight: 700;
  }
  .nobody {
    font-weight: 500;
    color: var(--warn-ink);
  }
  .field-hint {
    margin: 0;
    font-size: 12px;
    line-height: 17px;
    font-weight: 400;
    color: var(--muted);
  }
  .field-label .field-hint {
    margin-left: 6px;
  }
  .field-hint.bad {
    color: var(--bad-ink);
  }
  .choices {
    display: grid;
    gap: 8px;
  }
  .choice {
    min-height: 44px;
    padding: 0 8px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 14px;
    font-weight: 600;
  }
  .choice.wide {
    width: 100%;
  }
  .choice[aria-pressed="true"],
  .chip[aria-pressed="true"] {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--on-ink);
  }
  .choice:disabled:not([aria-pressed="true"]),
  .chip:disabled:not([aria-pressed="true"]),
  .step:disabled {
    color: var(--faint);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    min-height: 36px;
    padding: 0 12px;
    border-radius: 18px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 13px;
    font-weight: 600;
  }
  .chip.clear {
    align-self: flex-end;
  }
  .chip.clear.armed {
    border-color: var(--bad);
    color: var(--bad-ink);
  }
  .added-from {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 10px;
    border-top: 1px solid var(--border);
  }
  .outside-notes {
    white-space: pre-line;
    max-height: 6.5em;
    overflow: auto;
  }
  .chip.all-kids {
    align-self: flex-start;
  }
  input[type="text"] {
    min-height: 44px;
    padding: 0 12px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font: inherit;
    font-size: 14px;
    color: var(--ink);
  }
  .arrive {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .every-row {
    justify-content: flex-start;
    gap: 12px;
  }
  .every-unit {
    flex: 1;
  }
  .arrive-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .stepper {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .step {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 20px;
    font-weight: 600;
  }
  .step.clear-time {
    width: 36px;
    font-size: 18px;
    color: var(--muted);
  }
  .time-chips .chips {
    gap: 8px;
  }
  .arrive-value {
    min-width: 64px;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
  }
  .notes {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px;
    border-radius: 10px;
    background: var(--bg);
  }
  .notes-label {
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    cursor: pointer;
  }
  /* A long label ("Not needed", a carpool's name) wraps onto a second line in a narrow button. */
  .choice {
    overflow: hidden;
    line-height: 16px;
    overflow-wrap: anywhere;
  }
  .notes-body {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 13px;
    line-height: 20px;
    white-space: pre-line;
  }

  .toast {
    position: fixed;
    left: 50%;
    bottom: 28px;
    transform: translateX(-50%);
    max-width: min(560px, calc(100% - 32px));
    padding: 12px 16px;
    border-radius: 12px;
    background: var(--ink);
    color: var(--on-ink);
    font-size: 14px;
    line-height: 20px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .toast-undo {
    flex: none;
    min-height: 36px;
    padding: 0 12px;
    border: 1px solid var(--on-ink-line);
    border-radius: 18px;
    background: transparent;
    color: var(--on-ink);
    font-weight: 700;
  }
  /* The bubble with an event's notes. It never takes the pointer, so it can't flicker under it. */
  .note-tip {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 40;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 16;
    overflow: hidden;
    width: max-content;
    max-width: min(340px, calc(100vw - 16px));
    padding: 10px 13px;
    border-radius: 10px;
    background: var(--ink);
    color: var(--on-ink);
    font-size: 13.5px;
    line-height: 19px;
    font-weight: 500;
    white-space: pre-line;
    overflow-wrap: anywhere;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transform: translateY(4px);
    transition:
      opacity 120ms ease,
      transform 120ms ease,
      visibility 0s linear 120ms;
  }
  .note-tip.above {
    transform: translateY(-4px);
  }
  .note-tip.on {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition:
      opacity 120ms ease,
      transform 120ms ease;
  }
  @media (prefers-reduced-motion: reduce) {
    .note-tip,
    .note-tip.on {
      transform: none;
      transition: none;
    }
  }
  /* Chores */
  .chores-area {
    flex-direction: column;
  }
  .chores-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-bottom: 8px;
  }
  .chore-cols {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), minmax(220px, 1fr));
    gap: 16px;
    align-items: start;
  }
  .phone .chore-cols {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .chore-col {
    background: var(--surface);
    border: 1px solid var(--line);
    border-top: 5px solid var(--c);
    border-radius: 16px;
    box-shadow: var(--shadow);
    padding: 14px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  .chore-head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 4px 4px;
  }
  .chore-head .name {
    font-size: 20px;
    line-height: 25px;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chore-head .sub {
    font-size: 13px;
    line-height: 18px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chore-head .ch-text {
    flex: 1;
  }
  /* The name gets the whole first line; the lunch chip sits beside the count below it. */
  .chore-head .sub-row .sub {
    flex: none;
    max-width: 100%;
  }
  .chore-head .sub-row .lunch-chip {
    height: 24px;
    padding: 0 9px;
    font-size: 12.5px;
    max-width: 78%;
  }
  .chore-list,
  .points-log {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .chore-cols.flip .chore-col {
    animation: card-flip 0.32s ease-out both;
  }
  @keyframes card-flip {
    from {
      transform: perspective(900px) rotateY(-80deg);
      opacity: 0.4;
    }
    to {
      transform: none;
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .chore-cols.flip .chore-col {
      animation: none;
    }
  }
  .log-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 52px;
    padding: 6px 12px;
    border-radius: 12px;
    background: rgba(var(--rgb), 0.06);
    border: 1px solid rgba(var(--rgb), 0.14);
  }
  .log-row .chore-icon {
    width: 26px;
    text-align: center;
  }
  .log-row .chore-text {
    flex: 1;
  }
  .log-pts {
    flex: none;
    font-size: 18px;
    font-weight: 800;
    color: var(--k, var(--ink));
  }
  .log-row.nothing {
    background: transparent;
  }
  .log-row.nothing .chore-title,
  .log-row.nothing .log-pts {
    color: var(--muted);
    font-weight: 600;
  }
  .out-of {
    opacity: 0.6;
    font-weight: 600;
  }
  .chore-group {
    margin: 8px 4px 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .chore-group.overdue {
    color: var(--bad-ink);
  }
  .chore {
    width: 100%;
    min-height: 60px;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid var(--line);
    background: rgba(var(--rgb), 0.07);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    color: var(--ink);
    transition:
      background-color 0.15s ease,
      opacity 0.15s ease;
  }
  button.chore:active {
    background: rgba(var(--rgb), 0.16);
  }
  .chore.overdue {
    border-color: var(--bad-line);
    background: var(--bad-bg);
  }
  .chore.done {
    background: var(--surface-2);
    border-color: var(--line-2);
  }
  .chore.later {
    background: transparent;
    border-style: dashed;
    border-color: var(--border);
    min-height: 52px;
  }
  .box {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    flex: none;
    border: 2.5px solid var(--c);
    background: var(--surface);
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .chore.done .box {
    background: var(--c);
  }
  .chore.later .box {
    border-color: var(--border);
    border-style: dashed;
  }
  .chore-icon {
    font-size: 24px;
    line-height: 1;
    flex: none;
  }
  .chore.done .chore-icon,
  .chore.later .chore-icon {
    opacity: 0.55;
  }
  .chore-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .chore-title {
    font-size: 17px;
    line-height: 22px;
    font-weight: 650;
    overflow-wrap: anywhere;
  }
  .chore.done .chore-title {
    color: var(--muted);
    text-decoration: line-through;
    text-decoration-color: rgba(var(--shade-rgb), 0.35);
  }
  .chore.later .chore-title {
    color: var(--ink-2);
    font-weight: 600;
  }
  .chore-kid {
    font-weight: 800;
    color: var(--k, var(--ink));
  }
  .chore-note {
    font-size: 13px;
    line-height: 18px;
    color: var(--muted);
  }
  .chore.overdue .chore-note {
    color: var(--bad-ink);
    font-weight: 600;
  }
  /* Up for grabs: anyone who does it now earns points. Muted, so it doesn't shout over "Missed". */
  .chore-note .grabs {
    color: var(--muted);
    font-weight: 600;
  }
  .chore.done .chore-note {
    color: var(--ok);
  }
  .chore.skipped .chore-note {
    color: var(--muted);
    font-weight: 600;
  }
  .pts-flash {
    margin-left: auto;
    flex: none;
    font-size: 17px;
    font-weight: 800;
    color: var(--ok);
    animation: pts-rise 2.6s ease-out forwards;
  }
  @keyframes pts-rise {
    0% {
      opacity: 0;
      transform: translateY(6px) scale(0.9);
    }
    12% {
      opacity: 1;
      transform: none;
    }
    75% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translateY(-6px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pts-flash {
      animation: none;
    }
  }
  .score {
    flex: none;
    font-size: 12.5px;
    line-height: 18px;
    font-weight: 700;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  /* A kid's no-miss streak beside their points. */
  .streak {
    flex: none;
    margin-left: 8px;
    font-size: 13px;
    line-height: 18px;
    font-weight: 700;
    color: var(--streak);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  /* "New" on the Chores tab and the recap button, the first days of a month. */
  .seg-btn,
  .recap-btn {
    position: relative;
  }
  .new-pill {
    position: absolute;
    top: -8px;
    right: -6px;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 10.5px;
    line-height: 15px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #7a4b00;
    background: linear-gradient(135deg, #fff3c4, #f7d774);
    box-shadow:
      0 0 0 1px rgba(183, 121, 31, 0.45),
      0 1px 3px rgba(0, 0, 0, 0.12);
    pointer-events: none;
  }

  /* The monthly chore recap, over the whole screen. */
  .rc-back {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(28, 30, 34, 0.45);
  }
  .recap {
    position: fixed;
    inset: 22px;
    z-index: 41;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 20px;
    background: var(--surface-2);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  }
  .rc-top {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px 30px 18px;
    border-bottom: 1px solid var(--line);
    background: var(--surface);
  }
  .rc-trophy {
    font-size: 34px;
    line-height: 1;
  }
  .rc-titles {
    flex: 1;
    min-width: 0;
  }
  .rc-titles h2 {
    margin: 0;
    font-size: 30px;
    font-weight: 800;
    letter-spacing: -0.01em;
  }
  .rc-sub {
    color: var(--muted);
    font-size: 15px;
  }
  .rc-body {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(380px, 520px) 1fr;
    gap: 22px;
    padding: 22px 30px 26px;
    overflow: auto;
  }
  .rc-card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 16px;
    box-shadow: var(--shadow);
  }
  .rc-label {
    margin: 0;
    font-size: 12.5px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .rc-right h3.rc-label {
    margin: 0 0 10px 2px;
  }
  .rc-who {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .rc-who .avatar {
    width: 30px;
    height: 30px;
    font-size: 14px;
  }
  .rc-who.md .avatar {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
  .rc-name {
    font-weight: 800;
    color: var(--k, var(--ink));
    white-space: nowrap;
  }
  .rc-pts {
    font-weight: 800;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .rc-note {
    font-size: 15px;
    line-height: 1.35;
    color: var(--muted);
  }
  .rc-hero {
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding: 26px 30px;
    background: linear-gradient(180deg, var(--hero-top) 0%, var(--surface) 55%);
  }
  .rc-crown {
    display: flex;
    align-items: center;
    gap: 22px;
    margin-top: 20px;
  }
  .rc-crown-av {
    position: relative;
    display: inline-flex;
    flex: none;
  }
  .rc-crown-av .avatar.big {
    width: 84px;
    height: 84px;
    font-size: 38px;
    box-shadow:
      0 0 0 4px var(--surface),
      0 0 0 7px #f2c94c;
  }
  .rc-crown-av .avatar.big + .avatar.big {
    margin-left: -18px;
  }
  .rc-crown-icon {
    position: absolute;
    top: -26px;
    left: 42px;
    transform: translateX(-50%) rotate(-8deg);
    font-size: 30px;
  }
  .rc-winner {
    font-size: 38px;
    line-height: 1.1;
    font-weight: 800;
    color: var(--gold-ink);
  }
  .rc-winner small {
    display: block;
    margin-top: 6px;
    font-size: 16px;
    font-weight: 600;
    color: var(--muted);
  }
  .rc-rows {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 24px;
  }
  .rc-row {
    display: grid;
    grid-template-columns: 140px 1fr 80px;
    align-items: center;
    gap: 14px;
    font-size: 22px;
  }
  .rc-bar {
    height: 18px;
    border-radius: 999px;
    background: var(--line-2);
    overflow: hidden;
  }
  .rc-bar i {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--c);
  }
  .rc-bests {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-top: auto;
    padding-top: 20px;
    border-top: 1px solid var(--line-2);
  }
  .rc-best {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 6px 18px 6px 6px;
    border-radius: 999px;
    font-size: 17px;
    background: rgba(var(--rgb), 0.07);
    border: 1px solid rgba(var(--rgb), 0.3);
  }
  .rc-right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 22px;
    min-width: 0;
  }
  .rc-weeks {
    display: grid;
    grid-template-columns: repeat(var(--w), minmax(0, 1fr));
    gap: 14px;
  }
  .rc-week {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 18px 20px;
  }
  .rc-week-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    column-gap: 8px;
  }
  .rc-week-head b {
    font-size: 17px;
  }
  .rc-week-head span {
    font-size: 14px;
    color: var(--muted);
  }
  .rc-week-who {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 12px;
    font-size: 20px;
  }
  .rc-week-who .rc-pts {
    margin-left: auto;
    font-size: 22px;
  }
  .rc-rest {
    font-size: 14px;
    color: var(--faint);
  }
  .rc-week.bonus {
    background: var(--bonus-bg);
    border: 1.5px dashed #e0c36a;
    box-shadow: none;
  }
  .rc-week.bonus .rc-week-head b {
    color: var(--warn-ink);
  }
  .rc-awards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
  }
  .rc-award {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 26px 24px 24px;
  }
  .rc-icon {
    font-size: 46px;
    line-height: 1;
  }
  .rc-award-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--ink-2);
  }
  .rc-award-who {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    font-size: 21px;
  }
  .rc-big {
    font-size: 38px;
    line-height: 1;
    font-weight: 800;
  }
  .rc-family {
    display: grid;
    grid-template-columns: minmax(240px, 300px) 1fr;
    gap: 14px;
  }
  .rc-family .rc-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 20px 22px;
  }
  .rc-fam {
    font-size: 15px;
    color: var(--muted);
  }
  .rc-fam b {
    margin-right: 6px;
    font-size: 40px;
    font-weight: 800;
    color: var(--ink);
  }
  .rc-tease {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 19px;
    line-height: 1.4;
    color: var(--ink-2);
  }
  .rc-tease-icon {
    font-size: 40px;
    line-height: 1;
  }
  /* Narrower screens: one column that scrolls. */
  .narrow .recap {
    inset: 12px;
  }
  .narrow .rc-body {
    display: flex;
    flex-direction: column;
    padding: 16px;
  }
  .narrow .rc-weeks {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
  .narrow .rc-awards {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  .narrow .rc-family {
    grid-template-columns: 1fr;
  }
  .phone .recap {
    inset: 0;
    border-radius: 0;
  }
  .phone .rc-top {
    padding: 14px 16px;
  }
  .phone .rc-titles h2 {
    font-size: 22px;
  }
  .phone .rc-winner {
    font-size: 28px;
  }
  .phone .rc-crown-av .avatar.big {
    width: 64px;
    height: 64px;
    font-size: 28px;
  }
  .phone .rc-row {
    grid-template-columns: 110px 1fr 60px;
    font-size: 18px;
  }
  @media (prefers-reduced-motion: no-preference) {
    .recap {
      animation: rc-in 0.25s ease-out;
    }
  }
  @keyframes rc-in {
    from {
      opacity: 0;
      transform: scale(0.98);
    }
  }

  .score.lead {
    padding: 0 6px;
    border-radius: 999px;
    color: #7a4b00;
    background: linear-gradient(135deg, #fff3c4, #f7d774);
    box-shadow: 0 0 0 1px rgba(183, 121, 31, 0.35);
  }
  /* The kid leading on points: a gold name, a gold ring and a little crown. */
  .leader .name {
    background: linear-gradient(100deg, #a8660a 0%, #e0a91c 35%, #fff1a8 50%, #e0a91c 65%, #a8660a 100%);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    background-position: 100% 0;
    /* Its own layer: each frame of the shine redraws just the name, not the board around it. */
    will-change: transform;
  }
  .leader .avatar {
    position: relative;
    overflow: visible;
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 4px #e0a91c,
      0 0 10px rgba(224, 169, 28, 0.55);
  }
  .leader .avatar::after {
    content: "👑";
    position: absolute;
    top: -13px;
    right: -9px;
    font-size: 15px;
    line-height: 1;
    transform: rotate(18deg);
  }
  /* The rides board's heads sit at the very top of the scroller: keep the crown inside. */
  .col-head.leader .avatar::after {
    top: -9px;
    right: -11px;
  }
  /* The shine sweeps across every 6 s (board.ts runs it). Between sweeps nothing moves, so the
     screen isn't redrawn 60 times a second for a name that's standing still. */
  @media (prefers-reduced-motion: reduce) {
    .leader .name {
      background-position: 50% 0;
    }
  }
  .points-input {
    max-width: 120px;
  }
  .chore-none {
    margin: 4px;
    font-size: 14px;
    color: var(--muted);
  }
  .chores-message {
    margin: auto;
    max-width: 560px;
    padding: 28px 28px 24px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 18px;
    box-shadow: var(--shadow);
    font-size: 16px;
    line-height: 24px;
    color: var(--ink-2);
  }
  .chores-message h2 {
    margin: 0 0 10px;
    font-size: 24px;
    line-height: 30px;
    font-weight: 800;
    color: var(--ink);
  }
  .chores-message p {
    margin: 0 0 12px;
  }
  .chores-message p:last-child {
    margin-bottom: 0;
  }
  .chores-message ol {
    margin: 0 0 14px;
    padding-left: 22px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .chores-message code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 14px;
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--control);
    color: var(--ink);
  }
  .phone .chores-message {
    padding: 20px 18px;
  }
  .panel-section {
    margin: 4px 0 0;
    font-size: 16px;
    line-height: 22px;
    font-weight: 800;
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .panel-section .panel-sub {
    display: inline;
  }
  .attn-chores {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .attn-chores .chore {
    min-height: 54px;
  }
  /* What doing it would earn now: a quiet number, no label. */
  .chore-worth {
    margin-left: auto;
    flex: none;
    font-size: 15px;
    font-weight: 700;
    color: var(--muted);
  }
  .attn-chores .chore-title {
    font-size: 15px;
    line-height: 20px;
  }
  .section-clear {
    margin: 0;
    font-size: 14px;
    color: var(--ok);
    font-weight: 600;
  }
  /* Managing chores */
  .chores-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .chores-bar .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .chores-hint {
    flex: 1 1 auto;
    font-size: 14px;
    color: var(--muted);
  }
  .manage-title {
    flex: 1 1 auto;
    margin: 0;
    font-size: 22px;
    line-height: 28px;
    font-weight: 800;
  }
  .setup {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border-radius: 16px;
    background: var(--warn-bg);
    border: 1px solid var(--warn-line);
  }
  .setup-head {
    margin: 0 4px;
    color: var(--warn-text);
  }
  .setup-list,
  .tmpl-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 8px;
  }
  .phone .setup-list,
  .phone .tmpl-list {
    grid-template-columns: minmax(0, 1fr);
  }
  .week-points {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 14px;
    padding: 10px 14px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
  }
  .week-points-label {
    font-size: 13px;
    font-weight: 700;
    color: var(--muted);
    margin-right: 4px;
  }
  .week-kid {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
    font-weight: 650;
  }
  .week-kid .avatar {
    width: 24px;
    height: 24px;
    font-size: 12px;
  }
  .week-kid strong {
    font-variant-numeric: tabular-nums;
    color: var(--c);
  }
  .manage-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .tmpl {
    min-height: 64px;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid var(--line);
    background: var(--surface);
    box-shadow: var(--shadow);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    color: var(--ink);
  }
  .tmpl.needs {
    border: 1px dashed var(--warn-dash);
    box-shadow: none;
  }
  .tmpl.paused {
    background: var(--surface-2);
  }
  .tmpl.paused .chore-title,
  .tmpl.paused .tmpl-icon {
    opacity: 0.6;
  }
  .tmpl.sel {
    outline: 3px solid var(--ink);
    outline-offset: 1px;
  }
  .tmpl-icon {
    width: 32px;
    flex: none;
    text-align: center;
    font-size: 24px;
    line-height: 1;
    color: var(--faint);
  }
  .tmpl .chore-text {
    flex: 1 1 auto;
  }
  .tmpl-note {
    font-size: 13px;
    line-height: 18px;
    color: var(--muted);
  }
  .tmpl-note.bad {
    color: var(--warn-ink);
    font-weight: 600;
  }
  .tmpl-dots {
    display: flex;
    gap: 4px;
    flex: none;
  }
  .tag-paused {
    display: inline-block;
    margin-left: 6px;
    padding: 1px 8px;
    border-radius: 10px;
    background: var(--control);
    color: var(--ink-2);
    font-size: 12px;
    font-weight: 700;
    vertical-align: 2px;
    text-decoration: none;
  }
  .message-aside {
    margin: 16px 0 0;
    font-size: 14px;
    line-height: 20px;
    color: var(--muted);
  }
  .chores-message .big-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 52px;
    padding: 0 22px;
    font-size: 16px;
  }
  .text-input {
    width: 100%;
    min-height: 48px;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    font: inherit;
    font-size: 16px;
    color: var(--ink);
    resize: vertical;
  }
  .text-input:focus {
    outline: 3px solid var(--focus);
    outline-offset: 1px;
  }
  textarea.text-input {
    min-height: 64px;
  }
  .icon-chips {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
    gap: 6px;
  }
  .icon-chips .chip {
    min-height: 44px;
    padding: 0;
    border-radius: 10px;
    font-size: 22px;
  }
  .icon-chips .chip[aria-pressed="true"] {
    background: var(--pick-bg);
    border: 2px solid var(--ink);
    color: var(--ink);
  }
  .icon-chips .chip.more {
    font-size: 13px;
    font-weight: 700;
    grid-column: span 2;
  }
  .emoji-more {
    width: 100%;
    height: 360px;
    margin-top: 8px;
    --border-radius: 12px;
    --border-color: var(--line);
    --emoji-size: 1.5rem;
    --num-columns: 7;
  }
  .day-chips {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .day-chips .chip {
    min-height: 44px;
    padding: 0;
    border-radius: 10px;
    font-size: 14px;
  }
  .who-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .who-chip {
    min-height: 48px;
    padding: 0 16px 0 6px;
    border-radius: 24px;
    border: 1px solid var(--border);
    background: var(--surface);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 700;
  }
  .who-chip .avatar {
    width: 34px;
    height: 34px;
    font-size: 15px;
    background: var(--control);
    color: var(--ink-2);
    box-shadow: none;
  }
  .who-chip[aria-pressed="true"] {
    border-color: var(--c);
    background: rgba(var(--rgb), 0.12);
    box-shadow: inset 0 0 0 1px var(--c);
  }
  .who-chip[aria-pressed="true"] .avatar {
    background: var(--c);
    color: #fff;
  }
  .ed-for {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
    color: var(--muted);
    font-size: 13px;
  }
  .ed-for {
    flex-wrap: wrap;
  }
  /* The driver picks stay quiet (outlined, not a solid black block) so the kids lead the eye. */
  .ride-box > .choices .choice {
    min-height: 40px;
    font-weight: 600;
    color: var(--ink-2);
  }
  .ride-box > .choices .choice[aria-pressed="true"] {
    background: var(--control);
    border-color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--ink);
    color: var(--ink);
    font-weight: 800;
  }
  /* A kid picked to ride along is filled in their own color. */
  .field-sub .who-chip[aria-pressed="true"] {
    background: var(--c);
    color: #fff;
  }
  .field-sub .who-chip[aria-pressed="true"] .avatar {
    background: var(--surface);
    color: var(--c);
  }
  /* Riders: the same colored chips as everywhere else, a size down to fit the driver box. */
  .field-sub .who-chip {
    min-height: 40px;
    padding: 0 12px 0 4px;
    gap: 6px;
    font-size: 14px;
  }
  .field-sub .who-chip .avatar {
    width: 30px;
    height: 30px;
    font-size: 13px;
  }
  /* Who the event is for, in their colors, so the kids stand out as much as the drivers. */
  .for-who {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 12px 3px 3px;
    border-radius: 16px;
    background: rgba(var(--rgb), 0.14);
    box-shadow: inset 0 0 0 1px rgba(var(--rgb), 0.5);
    color: var(--ink);
    font-size: 15px;
    font-weight: 800;
  }
  .for-who .avatar {
    width: 26px;
    height: 26px;
    font-size: 12px;
  }
  .for-guess {
    font-size: 12px;
  }
  .ed-for-change {
    min-height: 28px;
    padding: 0 10px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    color: var(--ink);
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }
  .ed-icon {
    font-size: 24px;
    line-height: 1;
  }
  .ed-foot {
    position: sticky;
    bottom: -20px;
    margin: 4px -20px -20px;
    padding: 12px 20px 20px;
    background: linear-gradient(
      to bottom,
      rgba(var(--surface-rgb), 0),
      var(--surface) 12px
    );
  }
  .narrow .ed-foot {
    margin: 4px -18px calc(-20px - env(safe-area-inset-bottom));
    padding: 12px 18px calc(20px + env(safe-area-inset-bottom));
    bottom: calc(-20px - env(safe-area-inset-bottom));
  }
  .ed-foot .save {
    width: 100%;
    min-height: 52px;
    font-size: 16px;
  }
  .ed-foot .save:disabled {
    background: var(--control);
    border-color: var(--control);
    color: var(--muted);
  }
  .chip.remove {
    align-self: flex-start;
    color: var(--bad-ink);
    border-color: var(--bad-line);
  }
  .done-by {
    min-height: 56px;
    padding: 0 16px 0 8px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 16px;
    font-weight: 700;
    text-align: left;
  }
  .done-by.main {
    min-height: 76px;
    font-size: 20px;
    border: 2px solid var(--c);
    background: rgba(var(--rgb), 0.1);
  }
  .done-by.main .avatar {
    width: 48px;
    height: 48px;
    font-size: 20px;
  }
  .done-by-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .day-chips.five {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  /* Lunch */
  .name-row {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .lunch-chip {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 62%;
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 11px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 700;
    white-space: nowrap;
  }
  .lunch-chip.buy {
    background: var(--c, var(--dark));
    color: #fff;
  }
  .lunch-chip.bring {
    background: rgba(var(--rgb, 35, 39, 46), 0.13);
    color: var(--k, var(--ink));
    box-shadow: inset 0 0 0 1px rgba(var(--rgb, 35, 39, 46), 0.3);
  }
  .lunch-chip.small {
    margin-left: 0;
    height: 22px;
    padding: 0 7px;
    gap: 3px;
    font-size: 12px;
  }
  .lunch-chip.small svg {
    width: 13px;
    height: 13px;
  }
  .col-head .lunch-chip.bring {
    color: var(--ink);
  }
  .month-nav {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .month-nav .icon-btn {
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--ink-2);
  }
  .month-nav .icon-btn:disabled {
    opacity: 0.35;
  }
  .month-title {
    margin: 0;
    min-width: 200px;
    text-align: center;
    font-size: 22px;
    line-height: 28px;
    font-weight: 800;
  }
  .lunch-default {
    flex: none;
    margin-left: auto;
    font-size: 12px;
    font-weight: 700;
    color: var(--muted);
    background: var(--surface-2);
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 4px 9px;
    white-space: nowrap;
  }
  .lunch-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
  }
  .lunch-wd {
    height: 32px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .lunch-wd:not(:disabled):active {
    background: rgba(var(--rgb), 0.12);
  }
  .lunch-wd:disabled {
    opacity: 0.45;
  }
  .lunch-day {
    min-height: 64px;
    min-width: 0;
    border-radius: 10px;
    padding: 6px 7px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    text-align: left;
    border: 1px solid transparent;
    transition:
      background-color 0.15s ease,
      opacity 0.15s ease;
  }
  .lunch-num {
    font-size: 13px;
    line-height: 16px;
    font-weight: 800;
  }
  .lunch-word {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    line-height: 16px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
  }
  .lunch-day.buy {
    background: var(--c);
    border-color: var(--c);
    color: #fff;
  }
  .lunch-day.bring {
    background: rgba(var(--rgb), 0.1);
    border-color: rgba(var(--rgb), 0.35);
    color: var(--k);
  }
  .lunch-day.unpicked.buy {
    background: rgba(var(--rgb), 0.72);
    border-color: transparent;
  }
  .lunch-day.unpicked.bring {
    border-style: dashed;
  }
  .lunch-day.past {
    opacity: 0.4;
  }
  /* A month that's over is there to be read, against the school's lunch bill. */
  .lunch-grid.over .lunch-day.past {
    opacity: 0.85;
  }
  .lunch-day.today {
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 4px var(--ink);
  }
  .lunch-day.off {
    background: repeating-linear-gradient(
      135deg,
      var(--line-2) 0 6px,
      var(--surface-2) 6px 12px
    );
    color: var(--muted);
  }
  .lunch-day.off .lunch-word {
    font-size: 11px;
  }
  .lunch-day.outside {
    background: transparent;
  }
  .lunch-menu {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
    margin-top: 3px;
    font-size: 11.5px;
    line-height: 14px;
    font-weight: 600;
    opacity: 0.92;
  }
  .lunch-menu.add {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    opacity: 0.75;
  }
  .lunch-menu.add svg {
    width: 11px;
    height: 11px;
  }
  .lunch-day.editing:not(.past) {
    cursor: pointer;
  }
  .lunch-day.sel {
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 4px var(--c);
  }
  .lunch-card .chore-head {
    flex-wrap: wrap;
    row-gap: 8px;
  }
  .lunch-card .ch-text {
    flex: 1 1 150px;
    min-width: 0;
  }
  .lunch-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }
  .lunch-actions .lunch-default {
    margin-left: 0;
  }
  .lunch-expand {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 0 12px;
    color: var(--k);
    border-color: rgba(var(--rgb), 0.45);
    white-space: nowrap;
  }
  .lunch-expand:active {
    background: rgba(var(--rgb), 0.1);
  }
  /* One kid's month filling the tab: room for each day's whole menu. */
  .lunch-card[hidden] {
    display: none;
  }
  .lunch-card.wide {
    padding: 16px 16px 14px;
  }
  .lunch-card.wide .lunch-grid {
    gap: 8px;
  }
  .lunch-card.wide .lunch-wd {
    font-size: 14px;
  }
  .lunch-card.wide .lunch-day {
    min-height: 120px;
    padding: 10px 12px;
    justify-content: flex-start;
    gap: 4px;
  }
  .lunch-card.wide .lunch-num,
  .lunch-card.wide .lunch-word {
    font-size: 15px;
    line-height: 19px;
  }
  .lunch-card.wide .lunch-menu {
    display: block;
    margin-top: 4px;
    font-size: 17px;
    line-height: 22px;
    font-weight: 800;
    opacity: 1;
  }
  .lunch-card.wide .lunch-menu.add {
    display: inline-flex;
    font-size: 14px;
    font-weight: 600;
  }
  .lunch-sides {
    white-space: pre-line;
    overflow-wrap: anywhere;
    font-size: 14px;
    line-height: 19px;
    font-weight: 500;
    opacity: 0.9;
  }
  .lunch-chip-text {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lunch-chip-menu {
    font-weight: 600;
  }
  .lunch-offs {
    margin: 2px 4px 0;
    font-size: 13px;
    line-height: 18px;
    color: var(--muted);
  }
  .narrow .month-title {
    min-width: 0;
    font-size: 19px;
  }

  /* The days down the board's edge: out while scrolling, tucked away to a small tab after. */
  .rail-wrap {
    position: absolute;
    top: 50%;
    right: 0;
    width: 0;
    height: 0;
    z-index: 20;
  }
  /* The tab sits in the gap beside the board, so it never covers anything. */
  .rail-tab {
    position: absolute;
    left: 0;
    top: -48px;
    width: 24px;
    height: 96px;
    padding: 0;
    border: 0;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s;
  }
  .narrow .rail-tab {
    width: 12px;
  }
  .rail-tab span {
    width: 6px;
    height: 56px;
    border-radius: 3px;
    background: rgba(var(--shade-rgb), 0.24);
  }
  .rail-tab:hover span,
  .rail-tab:active span {
    background: rgba(var(--shade-rgb), 0.45);
  }
  .rail-wrap.out .rail-tab {
    opacity: 0;
    pointer-events: none;
  }
  .rail {
    position: absolute;
    right: 12px;
    top: 0;
    translate: 0 -50%;
    pointer-events: none;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 6px;
    border-radius: 18px;
    background: var(--rail-bg);
    border: 1px solid var(--line);
    box-shadow:
      0 10px 30px rgba(28, 30, 34, 0.18),
      0 2px 6px rgba(28, 30, 34, 0.08);
    opacity: 0;
    transform: translateX(24px);
    transition:
      opacity 0.18s ease,
      transform 0.18s ease;
  }
  /* More than a week: a column a week, so each row is one weekday and the picker stays short. */
  .rail.weeks {
    display: grid;
    grid-template-rows: repeat(7, auto);
    grid-auto-flow: column;
    column-gap: 8px;
  }
  .rail-wrap.out .rail {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
  .rail-day {
    position: relative;
    width: 64px;
    min-height: 56px;
    padding: 5px 4px 6px;
    border: 0;
    border-radius: 12px;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
  }
  .rail-day:active {
    background: var(--line-2);
  }
  .rail-day.here {
    background: var(--night);
    color: #fff;
  }
  .rd-wd {
    font-size: 11px;
    line-height: 14px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .rail-day.today .rd-wd {
    color: var(--today-ink);
  }
  .rail-day.here .rd-wd {
    color: #c9ced6;
  }
  .rail-day.here.today .rd-wd {
    color: #ffc768;
  }
  .rd-num {
    font-size: 20px;
    line-height: 22px;
    font-weight: 800;
  }
  .rd-dots {
    display: flex;
    gap: 3px;
    height: 8px;
    align-items: center;
  }
  .rd-dot {
    width: 7px;
    height: 7px;
    border-radius: 4px;
  }
  .rail-day.here .rd-dot {
    box-shadow: 0 0 0 1.5px var(--night);
  }
  .rd-free {
    font-size: 10px;
    line-height: 8px;
    color: var(--faint);
  }
  .rail-day.here .rd-free {
    color: #9aa1ab;
  }
  .rd-badge {
    position: absolute;
    top: -3px;
    right: -3px;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 9px;
    background: var(--bad);
    color: #fff;
    font-size: 11px;
    line-height: 18px;
    font-weight: 700;
    text-align: center;
  }

  /* Back to today: a small pill at the bottom once the board has scrolled away. */
  .back-today {
    position: absolute;
    left: 50%;
    bottom: 16px;
    z-index: 20;
    transform: translateX(-50%);
    min-height: 44px;
    padding: 0 18px 0 14px;
    border: 0;
    border-radius: 22px;
    background: var(--night);
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 6px 18px rgba(27, 31, 38, 0.28);
    animation: back-in 0.18s ease;
  }
  @keyframes back-in {
    from {
      opacity: 0;
      transform: translate(-50%, 8px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .rail,
    .rail-tab,
    .back-today {
      transition: none;
      animation: none;
    }
  }
`;function qd(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=n.h<=i,l=n.h<=r,d=t?a||!l&&i>r:!l&&(a||i>r),h=d?s.top-o-n.h:s.bottom+o,c=Math.max(8,Math.min(h,e.h-8-n.h)),f=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(f),top:Math.round(c),above:d}}function bn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var cs=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?bn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=bn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&bn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=bn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&bn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=qd(e,a,l,t,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};var Yd=new Intl.DateTimeFormat("en-US",{month:"long",timeZone:"UTC"}),Xd=new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});function hs(s){return Yd.format(new Date(`${s.start}T12:00:00Z`))}function Ti(s,n){let e=Xd.format(new Date(`${s}T12:00:00Z`)),t=Number(s.slice(8)),o=Number(n.slice(8));return t===o?`${e} ${t}`:`${e} ${t} – ${o}`}function ea(s){let n=Math.floor(s/1440),e=Math.floor(s%1440/60),t=s%60,o=(i,r,a)=>`${i} ${i===1?r:a}`;return n?e?`${o(n,"day","days")} ${o(e,"hr","hrs")}`:o(n,"day","days"):e?t?`${o(e,"hr","hrs")} ${t} min`:o(e,"hr","hrs"):`${t} min`}function us(s,n){let e=new Date(s);if(Number.isNaN(e.getTime()))return"";let t=pt(n,e);return`${de(t.date)} the ${Jd(Number(t.date.slice(8)))} at ${Ie(t.minutes)}`}function Jd(s){let n=s%100>=11&&s%100<=13?"th":{1:"st",2:"nd",3:"rd"}[s%10]??"th";return`${s}${n}`}function ta(s,n){return Object.entries(s.scores).filter(([e])=>!s.winners.includes(e)&&n.has(e)).sort(([,e],[,t])=>t-e).map(([e,t])=>`${n.get(e)} ${ve(t)}`).join(" · ")}function _i(s,n){return n.map(e=>({kid:e,points:s.scores[e]??0})).sort((e,t)=>t.points-e.points)}function na(s,n,e){if(s.winners.length>1)return`${ps(s.winners,e)} share it.`;let[t,o]=_i(s,n);if(!t||!o||o.points<=0)return`${ve(t?.points??0)} points.`;let i=t.points-o.points,r=i<=2?`Close one, ${e.get(o.kid)??"everyone"}.`:"";return`By ${i<=2?"just ":""}${ve(i)} ${i===1?"point":"points"}.${r?` ${r}`:""}`}function ps(s,n){let e=s.map(t=>n.get(t)??"Someone");return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function sa(s){return`${{month:"Best month ever",week:"Best week ever","7_days":"Best 7 days ever",streak:"Longest no-miss run ever"}[s.kind]} · ${s.kind==="streak"?String(s.value):ve(s.value)}`}(()=>{if(typeof document>"u")return;let s=null,n=new Map;kr((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var Mh=6e3,Ah=1800,Va="mydashlight.rides.view",qa="mydashlight.theme",Sh={light:"dark",dark:"auto",auto:"light"},Ba={light:"Light",dark:"Dark",auto:"Follow this device"},Dh=1100,Lh=440,Rh=700,Oh=3*6e4,Ih=2e4,Ki=1200,Nh=450,Bh=110;function zh(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ks=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,za=se`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,jh=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,ja=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Hh=new URL("emoji.json",import.meta.url).href,Ha=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Fa=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,Ua=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Fh=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,Uh=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,xn={bring:"Bring",buy:"Buy"};function Wh(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function Ce(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function Gi(s){return gt(s)}function Kh(s,n){return li(s,n)||je(s).split(",")[0]}function Gh(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function Vh(){try{return localStorage.getItem(Va)==="timeline"?"timeline":"compact"}catch{return"compact"}}function qh(){try{let s=localStorage.getItem(qa);return s==="dark"||s==="auto"?s:"light"}catch{return"light"}}function Yh(s){try{localStorage.setItem(qa,s)}catch{}}function Xh(s){try{localStorage.setItem(Va,s)}catch{}}function kn(s,n){return le(s).includes(n)?ge(s,n):$e(s,n)}function Wa(s,n,e){let t=n.map(i=>kn(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function Jh(s){let n=`${de(s.first)} ${gt(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${de(s.last)} ${gt(s.last)}`:`${n} · all day`:`${n} · ${W(s.start)}–${W(s.end)}`}function Zh(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=Ya(s,n),t=l=>(l??[]).filter(d=>n.people.includes(d)&&d!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(l=>le(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>n.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function Ya(s,n){if(n.driver==="none")return null;let e=le(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function wn(s){return s.days.every(n=>!n.events.length)}var $n=class extends Ne{constructor(){super();this.systemDark=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null;this.shownDark=null;this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=Et(location.search).view;this.urlPage=Et(location.search).page;this.urlPast=Et(location.search).past;this.urlDayPicker=Et(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.applyTheme=()=>{let e=this.theme==="dark"||this.theme==="auto"&&(this.hostDark??this.systemDark?.matches??!1);this.toggleAttribute("dark",e),e!==this.shownDark&&(this.shownDark=e,this.dispatchEvent(new CustomEvent("mydashlight-theme",{detail:{dark:e},bubbles:!0,composed:!0})))};this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.recapOpen=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==Fe&&this.showDays(Fe),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Oh))};this.onKey=e=>{e.key==="Escape"&&(this.recapOpen?this.recapOpen=!1:this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=Fe,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Vh(),this.theme=qh(),this.hostDark=void 0,this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.recapOpen=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Mh),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new cs(this,this.renderRoot),this.noteTip.connect(),this.watchBackend(),this.systemDark?.addEventListener("change",this.applyTheme),this.applyTheme()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect(),this.systemDark?.removeEventListener("change",this.applyTheme)}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend(),(e.has("theme")||e.has("hostDark"))&&this.applyTheme()}setTheme(e){this.theme=e,Yh(e)}renderThemeButton(){let e=Sh[this.theme],t=`Colors: ${Ba[this.theme]}. Tap for ${Ba[e].replace(/^F/,"f")}.`,o=this.theme==="light"?se`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`:this.theme==="dark"?se`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>`:se`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M18.08 5.92A8.6 8.6 0 0 1 5.92 18.08z"/></svg>`;return p`<div class="seg theme">
      <button type="button" class="seg-btn" title=${t} aria-label=${t} @click=${()=>this.setTheme(e)}>${o}</button>
    </div>`}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let t=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:500}):setTimeout(t,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!mn(l,a))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!Ka(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=Er(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Ah,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Dh)return!1;let e=this.plan;return!e||this.width-Lh>=si(Ee(e).length,le(e).length)}today(){return pt(this.plan?.time_zone??zh())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=this.firstWeekOnly&&e.days.length>os,i=`${t.date}|${t.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=or(e,t);this.shownFor={plan:e,key:i,shown:o?{...r,days:di(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=_r(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(h=>h.date===this.pinDay)?.h??pn,a=ri(e,i.scrollTop+r+4),l=t.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(h=>h.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,wr(o,e)-br(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let h of d.outings)h.start!=null&&(l=Math.min(l,h.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let f of this.board.dayHeads)f.y<=t+1&&(o=f);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-t-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,h=this.nowSpot(),c=this.today().date;if(h){let f=t-Math.min(this.topFor(h.t,h.date),e.scrollHeight-e.clientHeight),u=f>0?"up":"down";this.board.dayHeads.some(g=>g.date===c)&&o.date!==c?d=`${u}|Today`:this.mode==="timeline"&&Math.abs(f)>e.clientHeight*.6&&(d=`${u}|${o.date===c?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.recapOpen=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof ae?a:new ae("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return w;let r=o.leaders.includes(e),a=ve(i),l=t?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${ve(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return p`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?p`<span class="out-of">/${ve(l)}</span>`:w}</span
    >`}renderStreak(e){let t=this.chores?.points?.streaks?.[e]??0;if(!t)return w;let o=`${t} ${t===1?"chore":"chores"} in a row, none missed`;return p`<span class="streak" role="img" aria-label=${o} title=${o}>🔥${t}</span>`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?lt(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=Ft(e,t),r=o.filter(a=>a.id===e.id||i&&Ft(a,t)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof ae?o:new ae("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(as(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of t)a.delete(as(e,d));this.lunchDraft=a;let l=r instanceof ae?r:new ae("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?Hr(e):jr(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Na(),Ia))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||mi(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(Fr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof ae?t:new ae("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof ae?t:new ae("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??pn;this.keepAt=t&&this.board?ri(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||Xh(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...Ee(i),...le(i)]);this.forPick={day:e,id:t,placed:!1,label:`${W(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...Ee(o),...le(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||le(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${W(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=Zn(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...Ee(i),...le(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&Zn(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??Wa(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof ae?a:new ae("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=It(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=Zn(t,e.day,e.feed,e.key),i=p`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return p`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=g=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...g})},l=g=>a({people:e.people.includes(g)?e.people.filter(v=>v!==g):[...e.people,g]}),d=Te(t),h=Ee(t),c=It(t,o.feed),f=e.name??Wa(t,e.people,o.title),u=(g,v,k,_)=>p`<button
      type="button"
      class="who-chip"
      style="--c:${k.color};--rgb:${k.rgb}"
      aria-pressed=${e.people.includes(g)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(g)}
    >
      <span class="avatar ${_?"driver":""}" aria-hidden="true">${Ce(v)}</span>${v}
    </button>`;return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${Jh(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?p`<p class="field-hint outside-notes">${o.notes}</p>`:w}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${h.map(g=>u(g,$e(t,g),d.get(g)??ce(0),!1))}
          ${le(t).map(g=>u(g,ge(t,g),Ve,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${f}
          ?disabled=${r}
          @input=${g=>a({name:g.target.value})}
        />
      </div>
      ${o.all_day?w:this.outsideTimes(o,e,a)}
      ${o.alike>1?p`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.every?"false":"true"} ?disabled=${r} @click=${()=>a({every:!1})}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${e.every?"true":"false"} ?disabled=${r} @click=${()=>a({every:!0})}>
                All ${o.alike} like it
              </button>
            </div>
          </div>`:w}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(g=>h.includes(g))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!f.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,t,o){let i=(a,l,d,h,c,f)=>p`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${a}</span>
        <span class="field-hint">${l}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${t.busy||h<=0} @click=${()=>o({[c]:Math.max(0,h-5)})}>
          −
        </button>
        <span class="arrive-value">${W(d)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${t.busy||h+5>f} @click=${()=>o({[c]:h+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return p`${i("Arrive",t.early?`${t.early} min early`:"on time",e.start-t.early,t.early,"early",180)}
    ${t.later||(e.built_in??0)?i("Actual start",t.later?Zt(t.later):"on time",e.start+t.later,t.later,"later",r):w}`}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?Zh(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=t.label.replace(/^\S+ /,""),l=r.map(h=>kn(o,h)),d=le(o).filter(h=>r.includes(h));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:t.stay?`Saved. ${zt(d.map(h=>ge(o,h)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${zt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(h=>this.showToast(`Couldn’t undo that. ${String(h)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof ae?a:new ae("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(y=>y.date===e.day&&y.all_day?.some(P=>P.id===e.id&&(P.stay||P.can_stay))):e.placed?t?.days.some(y=>y.date===e.day&&y.events.some(P=>P.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=p`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return p`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(P=>P!==y):[...e.people,y]}),h=Te(t),c=Ee(t),f=c.length>1&&c.every(y=>e.people.includes(y)),g=[...c,...le(t)].filter(y=>e.people.includes(y)),v=g.map(y=>kn(t,y)),k=!!e.stay&&!g.some(y=>le(t).includes(y)),_=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,m=(y,P,H,X)=>p`<button
      type="button"
      class="who-chip"
      style="--c:${H.color};--rgb:${H.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${X?"driver":""}" aria-hidden="true">${Ce(P)}</span>${P}
    </button>`;return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${je(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?p`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?p`<p class="field-hint">Guessed from the names at the start of the title.</p>`:w}
      ${e.recurring?p`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${de(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:w}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>m(y,$e(t,y),h.get(y)??ce(0),!1))}
        </div>
        ${c.length>1?p`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${f?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:f?e.people.filter(y=>!c.includes(y)):[...c,...e.people.filter(y=>!c.includes(y))]})}
            >
              All the kids
            </button>`:w}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${le(t).map(y=>m(y,ge(t,y),Ve,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!k?this.renderStayDrive(t,e,l):w}
      <p class="field-hint">
        ${e.stay?p`${e.timed?p`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:p`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${g.length?p` Saved in the event’s notes as <strong>For: ${_}</strong>.`:w}`:g.length?p`Saved in the event’s notes as <strong>For: ${_}</strong>, so its title stays as it is. It shows in ${g.length>1?"their lanes":`${v[0]}’s lane`}${g.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?p`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:w}
      ${e.stay&&!e.maybe?p`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!g.length||k} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":k?"Pick a parent too":g.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(c=>le(e).includes(c)),r=Ya(e,t),a=t.people.filter(c=>c!==r),l=Te(e),d=Ee(e),h=(c,f)=>{let u=t[f]??[],g=!d.includes(c),v=g?Ve:l.get(c)??ce(0),k=kn(e,c);return p`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${u.includes(c)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[f]:u.includes(c)?u.filter(_=>_!==c):[...u,c]})}
      >
        <span class="avatar ${g?"driver":""}" aria-hidden="true">${Ce(k)}</span>${k}
      </button>`};return p`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(c=>p`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:c})}>
              ${ge(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?p`<div class="field">
              <span class="field-label">In the car there with ${ge(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>h(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>h(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:w}
      ${t.noAddress?p`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:w}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return w;let r=Te(e);return p`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??Ve,d=kn(e,a);return p`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Ce(d)}</span>${d}</span
        >`})}${i.from_notes?"":p`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof ae?i:new ae("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t){if(!this.backend||e.attending!==!1===t)return;let o=this.backend,i=this.plan,r=!t&&i?yr(i,e):null;if(r&&i){let a=Bt(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",t,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",t,()=>o.setAttending(e.id,t,"this"))}findAnyCopy(e,t){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&t.includes(r.own??r.kid))?.id??null}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(t)?r.filter(l=>l!==t):[...r,t];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Ki)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Ki)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,t){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+t);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),Ki)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,a)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Bh)},Nh)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await t.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?Cr(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?zr(this.chores,this.today().minutes).filter(f=>!this.choreDone(f)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",h=p`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,c=this.page==="rides";return p`
      <div class="app ${r?"wide":this.width<Rh?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${c?this.renderBanner(e):w}
          <main>
            ${""}
            ${Jo(c?p`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?wn(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!wn(o)?this.renderDayRail(o):w}
                  ${t&&this.away?this.renderBackToToday(this.away):w}
                </section>`:this.page==="lunch"?p`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:p`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?p`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${h}`:w}
          </main>
        </div>
        ${r?h:w}
        ${this.recapOpen&&this.page==="chores"&&this.chores?.recap?this.renderRecap(this.chores,this.chores.recap):w}
        ${this.toast?p`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?p`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:w}
            </div>`:w}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let f=e.time_zone,u=`Plan from ${As(new Date(e.updated),new Date,f)}`;if(this.error){let g=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:To(this.error),detail:g?null:this.error.message,age:u}}else e.status&&!e.status.ok?l={..._o(e.status.error),age:u}:this.backend?.live||(a=`Updated ${As(new Date(e.updated),new Date,f)}`)}let d=(f,u,g)=>p`
      <button type="button" class="seg-btn" aria-pressed=${this.page===f?"true":"false"} @click=${()=>this.setPage(f)}>
        ${g}<span class="seg-label">${u}</span>${f==="chores"&&this.chores?.recap?.new?p`<span class="new-pill" title=${`${hs(this.chores.recap)}’s chore recap is ready`}>New</span>`:w}
      </button>
    `,h=Ie(r.minutes),c=!!e&&wn(e);return p`
      <header>
        ${this.showMenu?p`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${se`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:w}
        <div class="titles">
          <h1 class="clock" aria-label=${`${je(r.date)}, ${h}`}>
            <span class="hm">${h.slice(0,-3)}</span><span class="ampm">${h.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${je(r.date)}${a?p`<span class="status"> · ${a}</span>`:w}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,Mr(e,r),t):w}
        <div class="controls">
          ${this.wide||c&&!o?w:p`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?w:d("lunch","Lunch",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
          ${this.renderThemeButton()}
        </div>
      </header>
      ${l?this.renderProblem(l):w}
    `}renderViewToggle(){let e=this.mode==="compact",t=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?se`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:se`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return p`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${se`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${t}</span>
      </button>
    </div>`}renderProblem(e){let t=p`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return p`<p class="problem-row" role="status">${t}</p>`;let o=this.problemOpen;return p`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${t}${o?p`<span class="problem-detail">${e.detail}</span>`:p`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,t,o){if(!t){let d=this.today().date,h=o.unassigned,c=o.laterUnassigned;if(h){let u=p`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${h} ${h===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?p`<div class="next idle needs">${u}</div>`:p`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${u}</button>`}if(c)return p`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${c} ${c===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let f=e.days.some(u=>u.date>=d&&u.events.length);return p`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${f?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${f?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;t.late?i=`Should have left at ${Ie(t.start)}`:t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${ft(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${Ms(t.date,this.today().date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,a=p`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Ce(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(d=>p`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${t.warn?p`<span class="next-stop warn">${t.warn}</span>`:t.stop?p`<span class="next-stop">${t.stop}</span>`:w}
      </span>
    `,l=`next ${t.late?"late":t.ongoing?"ongoing":r?"soon":""}`;return t.target?p`<button type="button" class=${l} @click=${()=>this.open(t.target)}>${a}</button>`:p`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return w;let t=this.today().date,o=Te(e),i=this.railShown;return p`<div
      class="rail-wrap ${i?"out":""}"
      @pointerenter=${()=>{this.railHeld=!0}}
      @pointerleave=${()=>{this.railHeld=!1}}
    >
      <button
        type="button"
        class="rail-tab"
        aria-label="Show the days of the week"
        aria-expanded=${i?"true":"false"}
        tabindex=${i?-1:0}
        @click=${()=>this.showRail(4e3)}
      >
        <span aria-hidden="true"></span>
      </button>
      <nav class="rail ${e.days.length>7?"weeks":""}" aria-label="Days" ?inert=${!i}>
        ${e.days.map(r=>{let a=ai(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?Ve.color:o.get(c.kid)?.color??ce(0).color),h=`${je(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return p`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${h}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":de(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>p`<span class="rd-dot" style="background:${c}"></span>`):p`<span class="rd-free">free</span>`}
            </span>
            ${a?p`<span class="rd-badge" aria-hidden="true">${a}</span>`:w}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,t){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<Bn&&this.backend!==null;return p`<div class="board-end" style="top:${t+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?p`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+Eo)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:w}
    </div>`}showDays(e){let t=Math.min(Bn,Math.max(Fe,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=t,this.backend?.showDays(t),!((this.plan?.days.length??0)>=t)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(Fe,this.plan?.days.length??Fe)},Ih))}renderBackToToday(e){let[t,o]=e.split("|");return p`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${se`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=Ee(e),o=le(e),i=Te(e),r=t.map(a=>$e(e,a));return p`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${t.slice(0,3).map((a,l)=>se`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Gh(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(a=>{let l=i.get(a);return p`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Ce($e(e,a))}</span>
            <span class="qw-name">${$e(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>p`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Ce(ge(e,a))}</span>
            <span class="qw-name">${ge(e,a)}</span>
            <span class="qw-sub">No trips</span>
          </div>`)}
      </div>
      <ol class="qw-steps">
        <li>
          <span class="qw-num">1</span>
          <span><strong>Add it to the family calendar</strong>Start the title with who it’s for, and put the address in the event’s location so drive times come out right.</span>
        </li>
        <li>
          <span class="qw-num">2</span>
          <span><strong>MyDashLight plans the rides</strong>Leave times, clashes, and who’s free to drive, worked out for you.</span>
        </li>
        <li>
          <span class="qw-num">3</span>
          <span><strong>Tap a ride to change it</strong>Changes are saved in the event’s notes in Google Calendar.</span>
        </li>
      </ol>
    </div>`}renderBanner(e){if(e?.needs_setup==="events_calendar")return p`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;let t=e?.unavailable_calendars.length??0;return t?p`<div class="notice-bar" role="status">
      Couldn’t read ${t===1?"one calendar":`${t} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:w}renderEmpty(){return this.error?p`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:p`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,t=!1){return p`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${t?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?p`<span class="tag">${e.tag}</span>`:w}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?p`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,t))}</div>`:w}
      </div>
      ${e.allDay.length>e.inline?p`<div class="day-strip" style="padding-left:${Nt}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:w}`}renderStripChip(e,t,o){let i=p`<span class="strip-title">${t.title}</span>${t.note?p`<span class="strip-note">${t.note}</span>`:w}${t.notes?za:w}`,r=t.pick,a=t.stay??t.canStay,l=t.outside;return l?p`<button
        type="button"
        class="strip-chip outside ${t.color?"":"plain"}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${t.title}, from ${t.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${i}
      </button>`:a?p`<button
        type="button"
        class="strip-chip ${t.stay?"hotel":"maybe"} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${t.notes||w}
        aria-label=${`${t.title}: ${t.note}. ${t.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?p`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${t.notes||w}
          aria-label=${`${t.title}: ${t.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:p`<span
          class="strip-chip ${t.warn?"warn":""} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
          style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
          tabindex=${t.notes&&!o?0:w}
          data-note=${t.notes||w}
          >${i}</span
        >`}renderBoard(e){let t=this.sel,o=t?this.findEvent(t):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(u=>!u.own&&u.event_id===o.event.event_id).map(u=>u.id):[]),r=u=>!!u&&!!t&&u.day===t.day&&i.has(u.event),a=e.dayHeads.find(u=>u.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],h=Math.max(e.height+8,192),c=100,f=[...e.links.map(u=>({t:"link",x:u,z:u.layer??0})),...e.preps.map(u=>({t:"prep",x:u,z:u.layer??c-1})),...e.cards.map(u=>({t:"card",x:u,z:u.layer??c})),...e.rides.map(u=>({t:"ride",x:u,z:u.layer??c+1}))].sort((u,g)=>u.z-g.z);return p`
      <div
        class="scroller"
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onUp}
        @click=${this.onClickCapture}
        @scroll=${this.onScroll}
        @wheel=${this.touchListener}
        @touchstart=${this.touchListener}
      >
        <div class="heads" style="width:${l}px">
          ${this.renderViewToggle()}
          ${e.columns.map(u=>p`<div class="col-head ${u.kind} ${wi(this.chores,u.id)?"leader":""}" style="left:${u.x}px;width:${u.w}px;--c:${u.dot};--rgb:${u.rgb}">
              <span class="avatar ${u.kind}" aria-hidden="true">${Ce(u.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${u.name}</span>${this.renderScore(u.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${u.subWarn?"warn":""}">${u.sub}</span>${u.kind==="kid"?this.renderLunchChip(u.id,!0):w}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?p`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:w}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(u=>p`<div
                class="col-bg ${u.kind}"
                style="left:${u.x}px;width:${u.w}px;height:${h}px;--rgb:${u.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${h}px"></span>
          ${d?this.renderBoardEnd(d.label,h):w}
          ${e.dayHeads.map(u=>p`<div class="day-head" style="top:${u.y}px;width:${l}px;height:${u.h}px">${this.renderHead(u)}</div>`)}
          ${e.empties.map(u=>p`<span class="empty" style="top:${u.y}px">${u.text}</span>`)}
          ${e.grid.map(u=>p`<div class="grid ${u.strong?"strong":""}" style="top:${u.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(u=>p`<span class="hour" style="top:${u.y}px">${u.label}</span>`)}
          ${Ue(e.bands,u=>u.key,u=>p`<div
                class="band"
                aria-hidden="true"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;background:rgba(${u.color.rgb},0.10);border-color:rgba(${u.color.rgb},0.45)"
              ></div>`)}
          ${Ue(e.busy,u=>u.key,u=>p`<div class="busy" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span style="top:${u.labelY}px">${u.label}</span>
              </div>`)}
          ${Ue(e.windows,u=>u.key,u=>p`<div class="window" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span>${u.label}</span>
              </div>`)}
          ${Ue(f,u=>u.x.key,u=>{if(u.t==="link"){let m=u.x;return p`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface)"
                ></div>`}if(u.t==="prep"){let m=u.x;return p`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface);color:${m.color.ink}"
                >
                  ${m.label}
                </div>`}if(u.t==="ride"){let m=u.x;return p`<button
                  type="button"
                  class="ride ${m.dashed?"dashed":""} ${m.clash?"clash":""} ${m.h>=120?"tall":""}"
                  aria-label=${m.aria}
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;padding-top:${3+(m.tuckTop??0)}px;padding-bottom:${3+(m.tuckBottom??0)}px"
                  @click=${()=>this.open(m.target)}
                >
                  <span class="l1">${m.l1}</span>${m.show2?p`<span class="l2" style="-webkit-line-clamp:${m.lines2}">${m.l2}</span>`:w}
                </button>`}let g=u.x,v=g.color,k=g.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:g.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,_=g.outside?g.event.outside:void 0;return p`<button
                type="button"
                class="card ${g.wrap?"wrap":""} ${r(g.target)?"sel":""} ${g.clash?"clash":""} ${g.skipped?"skipped":""} ${g.cut?"cut":""} ${g.event.notes?"noted":""} ${_?"outside":""}"
                aria-label=${_?`${g.aria}. From ${_.name}, not on your calendar. Tap to add it`:g.aria}
                data-note=${g.event.notes||w}
                style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;${_?"":`background:${k};`}border-color:${g.clash?"var(--bad)":`rgba(${v.rgb},${_?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>_?this.openOutside(g.target.day,_.feed,_.key):this.open(g.target)}
              >
                ${g.event.notes?za:w}
                <span class="top">
                  <span class="title">${g.title}</span>
                  <span class="time">${g.time}${g.inline&&g.drop?p`<span class="line tone-${g.drop.tone} inline"> · ${g.drop.text}</span>`:w}</span>
                  ${g.showDrop&&g.drop&&!g.inline?p`<span class="line tone-${g.drop.tone}">${g.drop.text}</span>`:w}
                </span>
                ${g.showPick&&g.pick?p`<span class="line tone-${g.pick.tone}">${g.pick.text}</span>`:w}
                ${g.flag?p`<span class="line flag tone-${g.flag.tone}">${g.flag.text}</span>`:w}
              </button>`})}
          ${Ue(e.stays,u=>u.key,u=>p`<button
                type="button"
                class="stay ${u.cut?"cut":""}"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;border-color:${u.color.color};background:repeating-linear-gradient(135deg, rgba(${u.color.rgb},0.28) 0px, rgba(${u.color.rgb},0.28) 5px, var(--surface) 5px, var(--surface) 10px)"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1" style="color:${u.color.ink}">${u.l1}</span><span class="l2">${u.l2}</span>
              </button>`)}
          ${Ue(e.trips,u=>u.key,u=>p`<button
                type="button"
                class="trip ${u.bad?"bad":""} ${u.stops?"list":""} ${u.h>=120?"tall":""}"
                aria-label=${u.aria}
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1">${u.l1}${u.kids.map(g=>p`<span class="kid-dot" style="background:${g}"></span>`)}</span>
                ${u.show2?p`<span class="l2">${u.l2}</span>`:w}
                ${u.stops?u.stops.map(g=>g.target?p`<span
                            class="stop link ${g.warn?"warn":""} ${r(g.target)?"sel":""}"
                            @click=${v=>{v.stopPropagation(),this.open(g.target)}}
                            >${g.text}</span
                          >`:p`<span class="stop ${g.warn?"warn":""}">${g.text}</span>`):w}
                ${u.show3?p`<span class="l3">${u.l3}</span>`:w}
              </button>`)}
          ${Ue(e.overlaps,u=>u.key,u=>p`<div class="overlap" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"></div>`)}
          ${Ue(e.marks,u=>u.key,u=>p`<span class="mark" style="left:${u.x}px;top:${u.y}px;${u.right?"transform:translateX(-100%)":""}">${u.text}</span>`)}
          ${Ue(e.folds,u=>u.key,u=>p`<div class="fold" style="top:${u.y}px;width:${l-60}px;height:${u.h}px" aria-hidden="true">
                ${Qh(l-60,u.h)}
              </div>
              <span class="fold-label" style="top:${u.y+u.h/2-9}px" title="${Ie(u.from)} to ${Ie(u.to)}">${u.label}</span>`)}
          ${e.now?p`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:w}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+t.length,d=this.chores,h=!!d&&!fi(d);return p`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?w:p`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${h?p`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?p`<div class="attn-chores">${t.map(c=>this.renderChoreRow(c,!0))}</div>`:p`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:p`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?p`<div class="all-clear">
            <span class="check" aria-hidden="true">${se`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${wn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:w}
      ${o.map(c=>p`<div class="issue ${c.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${c.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${c.pick?p`<button type="button" class="issue-title" @click=${()=>c.pick&&this.openForPick(c.pick.day,c.pick.id)}>${c.title}</button>`:c.target?p`<button type="button" class="issue-title" @click=${()=>this.open(c.target,!0)}>${c.title}</button>`:p`<strong class="issue-title">${c.title}</strong>`}
              <span class="issue-body"
                >${c.parts?c.parts.map(f=>typeof f=="string"?f:p`<button type="button" class="issue-link" @click=${()=>this.open(f.target,!0)}>${f.text}</button>`):c.body}</span
              >
            </div>
          </div>
          ${c.suggestions.length?p`<div class="fixes">
                ${c.suggestions.map(f=>p`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(f.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${f.id}`?"Saving…":f.label}</span>
                    <span class="fix-note">${f.note}</span>
                  </button>`)}
              </div>`:w}
        </div>`)}
      ${this.wide&&a&&!wn(a)&&this.page==="rides"?this.renderLegend():w}
    `}kidColorOf(e){let t=this.plan?Te(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return ce(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(h=>h.id===e);if(!o||!i)return w;this.tick;let r=this.today(),a=Zr(i,r.date,r.minutes,this.lunchDraft);if(!a)return w;let l=xn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return p`<span class="lunch-chip ${a.lunch} ${t?"small":""}" title=${d}
      >${a.lunch==="bring"?Fa:Ua}<span class="lunch-chip-text"
        >${l}${t?w:` ${a.when}`}${!t&&a.menu?p`<span class="lunch-chip-menu"> · ${a.menu}</span>`:w}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return p`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return p`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=qr(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:Be(e.today),i=t.indexOf(o),r=h=>{let c=t[i+h];c&&(this.lunchMonth=c)},a=e.kids.some(h=>h.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(h=>h.id===a):e.kids,d=e.status&&!e.status.ok?p`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:w;return p`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${se`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${ds(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${se`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<Be(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":p`${ja} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${Ue(e.kids,h=>h.id,h=>this.renderLunchCard(e,h,o,h.id===a,a!==null&&h.id!==a))}
      </div>
      <p class="message-aside">
        Each day’s lunch is an all-day event on the lunch calendar that starts with the kid’s name, like
        <strong>${e.kids[0]?.name??"Ava"} Lunch: Pizza</strong>, with the rest of the menu in its notes and the Bring
        or Buy pick at the end. Menus can
        come from the school’s menu feed (set in Home Assistant under MyDashLight’s options, Lunch), a calendar file
        imported once a month, or <strong>Edit menus</strong> here.
        Days off come from <strong>No School</strong> all-day events on the family calendar. A day nobody picked gets the kid’s default, set in
        Home Assistant under MyDashLight’s options. For a Pack lunch reminder, add a School days chore set to
        <strong>Only on Bring lunch days</strong>.
      </p>
    </div>`}renderLunchCard(e,t,o,i,r=!1){let a=this.kidColorOf(t.id),l=Yr(e,t,o,this.lunchDraft),d=o<Be(e.today),h=Jr(l,d),c=l.flat(),f=c.filter(_=>!_.outside&&!_.past&&_.lunch),u=t.days_off.filter(_=>Be(_.first)<=o&&o<=Be(_.last)),g=_=>f.filter(m=>ls(m.date)===_),v=_=>{let m=g(_);if(!m.length)return;let y=m.every(P=>P.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,m.map(P=>P.date),y)},k=h.bring+h.buy?`${h.bring} Bring · ${h.buy} Buy${o===Be(e.today)?" left this month":""}`:d?"No school days this month":"No school days left this month";return p`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Ce(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${k}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${xn[t.default]} unless picked</span>
          ${e.kids.length<2?w:p`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?Uh:Fh}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?p`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:w}
      <div class="lunch-grid ${d?"over":""}" role="grid" aria-label=${`${t.name}, ${ds(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((_,m)=>p`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!g(m).length}
            aria-label=${`${g(m).every(y=>y.lunch==="bring")?"Buy":"Bring"} every ${_} left in ${ds(o)} for ${t.name}`}
            @click=${()=>v(m)}
          >
            ${_}
          </button>`)}
        ${c.map(_=>this.renderLunchCell(t,_,i))}
      </div>
      ${u.length?p`<p class="lunch-offs">
            No school:
            ${u.map(_=>{let m=_.first<`${o}-01`?`${o}-01`:_.first,y=Be(_.last)>o?Ht(`${ki(o)}-01`,-1):_.last;return`${m===y?Gi(m):`${Gi(m)}–${Gi(y)}`} ${Xr(_.title)}`}).join(" · ")}
          </p>`:w}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return p`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return p`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",a=t.menu?`, ${t.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),h=l?`${e.name}, ${je(t.date)}${a||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${je(t.date)}: ${xn[i]}${t.picked?"":" (not picked yet)"}${a}. Tap to ${xn[r]}.`;return p`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${t.past&&!l}
      aria-label=${h}
      @click=${()=>l?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?Fa:Ua}${xn[i]}</span>
      ${t.menu?p`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?p`<span class="lunch-sides">${t.sides}</span>`:w}`:l?p`<span class="lunch-menu add">${ks} Menu</span>`:w}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(H=>H.id===e.kid),a=(this.plan?Te(this.plan).get(e.kid):void 0)??ce(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),h=d===void 0||Ka(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=i&&h.done_by&&h.done_by!==e.kid?o.people?.find(H=>H.id===h.done_by)?.name??h.done_by_name??null:null,f=`${rs(h,o.today,o.time_zone)}${c?` · by ${c}`:""}`,u=i||Or(e),g=i?this.pointsFlash.get(e.id):void 0,v=!i&&Ir(e,Date.now()),k=t&&!i?Ur(e,o):null,_=`${t?`${l}: `:""}${e.title}. ${f?`${f}. `:""}${v?"Up for grabs. ":""}${k?`Worth ${ve(k)}. `:""}${g?`Earned ${ve(g)}. `:""}${i?"Done.":"Tap when it’s done."}`,m=p`<span class="box" aria-hidden="true"
        >${i?se`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${jt(h.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:w}</span
      >
      ${e.icon?p`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:w}
      <span class="chore-text">
        <span class="chore-title">${t?p`<span class="chore-kid">${l}</span> · `:w}${e.title}</span>
        ${f||v?p`<span class="chore-note">${f}${v?p`<span class="grabs">${f?" · ":""}up for grabs</span>`:w}</span>`:w}
      </span>
      ${g?p`<span class="pts-flash" aria-hidden="true">+${ve(g)}</span>`:k?p`<span class="chore-worth" aria-hidden="true">+${ve(k)}</span>`:w}`,y=`chore ${i?"done":""} ${jt(h.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${u?"":"later"}`,P=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return u?p`<button type="button" class=${y} style=${P} aria-pressed=${i?"true":"false"} aria-label=${_} @click=${()=>this.tapChore(e)}>
          ${m}
        </button>`:p`<div class=${y} style=${P}>${m}</div>`}renderRecap(e,t){let o=e.kids.map(P=>P.id),i=new Map((e.people??e.kids).map(P=>[P.id,P.name])),r=this.plan?Te(this.plan):void 0,a=P=>r?.get(P)??ce(Math.max(0,o.indexOf(P))),l=P=>{let H=a(P);return`--c:${H.color};--rgb:${H.rgb};--k:${H.ink}`},d=(P,H="sm")=>p`<span class="rc-who ${H}" style=${l(P)}
        ><span class="avatar" aria-hidden="true">${Ce(i.get(P)??"?")}</span><span class="rc-name">${i.get(P)??"?"}</span></span
      >`,h=hs(t),c=_i(t,o),f=Math.max(1,c[0]?.points??0),u=()=>{this.recapOpen=!1},g=(P,H,X,T,M)=>p`<div class="rc-card rc-award">
        <span class="rc-icon" aria-hidden="true">${P}</span>
        <span class="rc-award-title">${H}</span>
        ${X.length?p`<span class="rc-award-who">${X.map(x=>d(x.kid))}</span>
              <span class="rc-big">${T(0)}</span>
              <span class="rc-note">${M(0)}</span>`:p`<span class="rc-note">Nobody this month.</span>`}
      </div>`,v=e.time_zone,k=t.lead[0],_=t.best_7_days[0],m=t.thief[0],y=t.no_miss[0];return p`<div class="rc-back" @click=${u}></div>
      <div class="recap" role="dialog" aria-modal="true" aria-label=${`${h} chore recap`}>
        <div class="rc-top">
          <span class="rc-trophy" aria-hidden="true">🏆</span>
          <div class="rc-titles">
            <h2>${h} recap</h2>
            <span class="rc-sub">Points from chores checked off ${Ti(t.start,t.end)}</span>
          </div>
          <button type="button" class="btn dark" @click=${u}>Done</button>
        </div>
        <div class="rc-body">
          <section class="rc-card rc-hero" aria-label="Month winner">
            <span class="rc-label">Month winner</span>
            ${t.winners.length?p`<div class="rc-crown">
                  <span class="rc-crown-av">
                    ${t.winners.map(P=>p`<span class="avatar big" style=${l(P)} aria-hidden="true">${Ce(i.get(P)??"?")}</span>`)}
                    <span class="rc-crown-icon" aria-hidden="true">👑</span>
                  </span>
                  <div class="rc-winner">
                    ${ps(t.winners,i)} ${t.winners.length>1?"win":"wins"} ${h}!
                    <small>${na(t,o,i)}</small>
                  </div>
                </div>`:p`<div class="rc-winner">No kid scored in ${h}.</div>`}
            <div class="rc-rows">
              ${c.map(P=>p`<div class="rc-row" style=${l(P.kid)}>
                  ${d(P.kid,"md")}
                  <span class="rc-bar"><i style=${`width:${P.points/f*100}%`}></i></span>
                  <span class="rc-pts">${ve(P.points)}</span>
                </div>`)}
            </div>
            ${t.bests.length?p`<div class="rc-bests">
                  <span class="rc-label">New personal bests</span>
                  ${t.bests.map(P=>p`<span class="rc-best" style=${l(P.kid)}>${d(P.kid)}<span>${sa(P)}</span></span>`)}
                </div>`:w}
          </section>
          <div class="rc-right">
            <section aria-label="Weekly winners">
              <h3 class="rc-label">Weekly winners</h3>
              <div class="rc-weeks" style=${`--w:${t.weeks.length}`}>
                ${t.weeks.map((P,H)=>p`<div class="rc-card rc-week ${P.bonus?"bonus":""}">
                    <span class="rc-week-head"><b>${P.bonus?"Bonus round":`Week ${H+1}`}</b><span>${Ti(P.start,P.end)}</span></span>
                    ${P.winners.length?p`<span class="rc-week-who">${P.winners.map(X=>d(X))}<span class="rc-pts">${ve(P.scores[P.winners[0]]??0)}</span></span>`:p`<span class="rc-note">No points</span>`}
                    <span class="rc-rest">${ta(P,i)}</span>
                  </div>`)}
              </div>
            </section>
            <section aria-label="Awards">
              <h3 class="rc-label">Awards</h3>
              <div class="rc-awards">
                ${g("👑","Longest in the lead",t.lead,()=>k?ea(k.minutes):"",()=>k?.from&&k.to?`Held the ★ from ${us(k.from,v)} to ${us(k.to,v)}`:"")}
                ${g("📈","Best 7 days",t.best_7_days,()=>_?ve(_.points):"",()=>_?.at?`The highest the 7-day points got, on ${us(_.at,v)}`:"")}
                ${g("🦝","Biggest thief",t.thief,()=>m?`${m.chores} ${m.chores===1?"chore":"chores"}`:"",()=>m?`Grabbed ${m.chores===1?"a chore":`${m.chores} chores`} that were up for grabs, for ${ve(m.points)} ${m.points===1?"point":"points"}`:"")}
                ${g("🔥","Longest no-miss run",t.no_miss,()=>y?`${y.streak} in a row`:"",()=>"Chores done without missing one. Excused ones don’t break it.")}
              </div>
            </section>
            <div class="rc-family">
              <div class="rc-card">
                <span class="rc-label">Family total</span>
                <span class="rc-fam"><b>${ve(t.family)}</b> points, all of us</span>
              </div>
              ${t.parents?p`<div class="rc-card">
                    <span class="rc-label">Missed opportunities</span>
                    <span class="rc-tease"><span class="rc-tease-icon" aria-hidden="true">😏</span><span
                        ><b>${ps(t.parents.who,i)}</b> swooped in on <b>${t.parents.chores}</b> of your chores, worth
                        <b>${ve(t.parents.points)} ${t.parents.points===1?"point":"points"}</b>. Those could have been yours.</span
                      ></span>
                  </div>`:w}
            </div>
          </div>
        </div>
      </div>`}renderChores(){let e=this.chores;if(e===void 0)return p`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return p`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return p`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return p`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(fi(e))return p`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ks} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?p`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:w;this.tick;let i=Br(e,this.plan?Te(this.plan):void 0,this.today().minutes);return p`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.recap?p`<button type="button" class="btn recap-btn" @click=${()=>{this.closeChorePanels(),this.recapOpen=!0}}><span aria-hidden="true">🏆</span> ${hs(e.recap)} recap${e.recap.new?p`<span class="new-pill">New</span>`:w}</button>`:w}
        ${e.points?p`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":p`${jh} Points this week`}</button>`:w}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ks} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${ja} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return p`<section class="chore-col ${wi(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Ce(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}${this.renderStreak(r.kid)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?eu(ui(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,t){return p`<div class="chore-list">
            ${t.overdue.length?p`<h3 class="chore-group overdue">Missed</h3>
                  ${t.overdue.map(o=>this.renderChoreRow(o))}`:w}
            ${t.now.length?p`<h3 class="chore-group">To do</h3>
                  ${t.now.map(o=>this.renderChoreRow(o))}`:w}
            ${t.done.length?p`<h3 class="chore-group">Done</h3>
                  ${t.done.map(o=>this.renderChoreRow(o))}`:w}
            ${t.later.map(o=>p`<h3 class="chore-group">${o.date===e.today?"Later today":Kh(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?p`<p class="chore-none">No chores this week.</p>`:w}
          </div>`}renderPointsLog(e,t){let o=ui(e,t);return p`<div class="points-log">
      ${o.length?o.map(i=>p`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?p`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:p`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${Sr(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${ve(i.points)}`:"0"}</span>
            </div>`):p`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=Kr(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?Te(this.plan):void 0;return p`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??ce(r);return p`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Ce(i.name)}</span>${i.name} <strong>${ve(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?Te(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?p`<span class="tmpl-note bad">${e.problems.map(xi).join(" · ")} · tap to set up</span>`:p`<span class="tmpl-note">${yi(e.who,o,e.take_turns)} · ${vi(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${Ga(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return p`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?p` <span class="tag-paused">Paused</span>`:w}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(c=>c.id===l),h=i?.get(l)??ce(Math.max(0,d));return p`<span class="kid-dot" style="background:${h.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return p`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ks} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):w}
      ${e.templates.length?t.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?p`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:w}):p`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return p``;let o=t.kids,i=this.plan?Te(this.plan):void 0,r=this.choreBusy,a=e.template?t.templates.find(v=>v.id===e.template):void 0,l=mi(e),d=(a?.problems??[]).filter(v=>v!=="who:"),h=(v,k,_,m=!1)=>p`<button type="button" class="choice ${m?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${_}>${k}</button>`,c=(v,k,_,m)=>p`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${m??w} ?disabled=${r} @click=${_}>${k}</button>`,f=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??gn(v):gn(v)})},u=v=>{let k=e.who.includes(v)?e.who.filter(_=>_!==v):o.filter(_=>_.id===v||e.who.includes(_.id)).map(_=>_.id);this.changeDraft({who:k})},g;if(e.repeats==="school"){let v=e.days===_t?new Set:e.days===""?new Set([0,1,2,3,4]):fn(e.days)??new Set,k=_=>{let m=new Set(v);m.has(_)?m.delete(_):m.add(_),this.changeDraft({days:m.size===5?"":m.size?gi(m):_t})};g=p`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${Tt.slice(0,5).map((_,m)=>c(v.has(m),_.slice(0,2),()=>k(m),_))}
          </div>
          <p class="field-hint">Weekdays with no “No School” event for the kid on the family calendar.</p>
        </div>
        <div class="field">
          <span class="field-label">When</span>
          <div role="group" aria-label="When" class="choices" style="grid-template-columns:1fr 1fr">
            ${h(!e.night_before,"That morning",()=>this.changeDraft({night_before:!1}))}
            ${h(e.night_before,"The night before",()=>this.changeDraft({night_before:!0}))}
          </div>
          <p class="field-hint">${e.night_before?"Shows from the evening before each school day. Still on time that morning.":"Due on the school day itself."}</p>
        </div>
        <div class="field">
          ${h(e.bring_only,e.bring_only?"Only on Bring lunch days":"Every school day, Bring or Buy",()=>this.changeDraft({bring_only:!e.bring_only}),!0)}
          <p class="field-hint">${e.bring_only?"Made only when the kid brings lunch, like Pack lunch.":"Tap to make it only on Bring lunch days, like Pack lunch."}</p>
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),k=/^\d+$/.test(v)?Number(v):null,_=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&k===null;g=p`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${_?4:3}, minmax(0, 1fr))">
          ${h(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${h(k!==null,"On a date",()=>this.changeDraft({days:String(k??1)}))}
          ${h(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${_?h(!0,v,()=>{}):w}
        </div>
        ${k!==null?p`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||k<=1} @click=${()=>this.changeDraft({days:String(k-1)})}>−</button>
                <span class="arrive-value">${bi(k)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||k>=31} @click=${()=>this.changeDraft({days:String(k+1)})}>+</button>
              </span>
            </div>`:p`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":_?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")g=p`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",k=e.days===_t?new Set:v?new Set:fn(e.days)??new Set,_=m=>{let y=new Set(k);y.has(m)?y.delete(m):y.add(m),this.changeDraft({days:y.size?gi(y)||"Mon-Sun":_t})};g=p`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${h(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${h(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?p`<p class="field-hint">Shows all week, due on Sunday.</p>`:p`<div role="group" aria-label="Days of the week" class="day-chips">
                ${Tt.map((m,y)=>c(k.has(y),m.slice(0,2),()=>_(y),m))}
              </div>
              <div class="chips">
                ${c(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${c(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?p`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?yi(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===_t?"No days picked":vi(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?p`<p class="field-hint bad">${d.map(xi).join(". ")}. Saving fixes it.</p>`:w}
      <div class="field">
        <label class="field-label" for="chore-name">Chore</label>
        <input
          id="chore-name"
          class="text-input"
          type="text"
          autocomplete="off"
          placeholder="Make bed"
          .value=${e.title}
          ?disabled=${r}
          @input=${v=>this.changeDraft({title:v.target.value})}
        />
        <div role="group" aria-label="Picture" class="icon-chips">
          ${Ha.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!Ha.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):w}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?p`<emoji-picker
              class="emoji-more ${this.shownDark?"dark":"light"}"
              .dataSource=${Hh}
              @emoji-click=${v=>{let k=v.detail.unicode;k&&this.changeDraft({icon:k}),this.iconMore=!1}}
            ></emoji-picker>`:w}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((v,k)=>{let _=i?.get(v.id)??ce(k),m=e.who.includes(v.id);return p`<button type="button" class="who-chip" style="--c:${_.color};--rgb:${_.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${r} @click=${()=>u(v.id)}>
              <span class="avatar" aria-hidden="true">${Ce(v.name)}</span>${v.name}
            </button>`})}
        </div>
        ${e.who.length>1?p`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${h(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${h(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:w}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${h(e.repeats==="daily","Every day",()=>f("daily"))}
          ${h(e.repeats==="weekly","Every week",()=>f("weekly"))}
          ${h(e.repeats==="monthly","Every month",()=>f("monthly"))}
          ${h(e.repeats==="school","School days",()=>f("school"))}
        </div>
      </div>
      ${g}
      ${e.repeats==="school"?w:p`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${Wh(e.repeats,e.every)}</span>
      </div>`}
      <div class="field">
        <label class="field-label" for="chore-points">Points <span class="field-hint">For doing it on time</span></label>
        <input
          id="chore-points"
          class="text-input points-input"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          placeholder=${String(t.points?.default??1)}
          .value=${e.points===null?"":String(e.points)}
          ?disabled=${r}
          @input=${v=>{let k=v.target,_=Wr(k.value);k.value=_===null?"":String(_),this.changeDraft({points:_})}}
        />
        <p class="field-hint">Blank uses the default from Configure › Chore points.</p>
      </div>
      <div class="field">
        ${h(!e.can_be_stolen,"Can’t be stolen",()=>this.changeDraft({can_be_stolen:!e.can_be_stolen}),!0)}
        <p class="field-hint">${e.can_be_stolen?"Off: once it’s late, anyone who does it earns points. Turn on for chores like practicing piano.":"On: only the kid it’s for can do it, however late, like practicing piano."}</p>
      </div>
      <div class="field">
        <label class="field-label" for="chore-details">Notes <span class="field-hint">Optional, shown with the chore</span></label>
        <textarea
          id="chore-details"
          class="text-input"
          rows="2"
          .value=${e.details}
          ?disabled=${r}
          @input=${v=>this.changeDraft({details:v.target.value})}
        ></textarea>
      </div>
      ${e.template?p`<div class="field">
              ${h(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return p``;let o=e.busy,i=h=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...h})},r=h=>i({kids:e.kids.includes(h)?e.kids.filter(c=>c!==h):[...e.kids,h]}),a=t.kids.filter(h=>mn(h,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${je(e.date)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${o} @click=${()=>this.menuEdit=null}>Cancel</button>
      </div>
      <div class="field">
        <label class="field-label" for="menu-dish">What’s served</label>
        <input
          id="menu-dish"
          class="text-input"
          type="text"
          autocomplete="off"
          placeholder="Pizza, side salad"
          .value=${e.dish}
          ?disabled=${o}
          @input=${h=>i({dish:h.target.value})}
        />
        <span class="field-hint">Shown on the Lunch tab and on each kid’s lunch tag.</span>
      </div>
      <div class="field">
        <label class="field-label" for="menu-details">More <span class="field-hint">Optional, like other choices or sides</span></label>
        <textarea
          id="menu-details"
          class="text-input"
          rows="3"
          .value=${e.details}
          ?disabled=${o}
          @input=${h=>i({details:h.target.value})}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${a.map(h=>{let c=this.kidColorOf(h.id),f=e.kids.includes(h.id);return p`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${f?"true":"false"} ?disabled=${o} @click=${()=>r(h.id)}>
              <span class="avatar" aria-hidden="true">${Ce(h.name)}</span>${h.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?p`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!d} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return p``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(c=>({...c,role:"kid"})),i=t.kids.findIndex(c=>c.id===e.kid),r=t.kids[i],a=this.plan?Te(this.plan):void 0,l=a?.get(e.kid)??ce(Math.max(0,i)),d=o.filter(c=>c.id!==e.kid),h=c=>{let f=t.kids.findIndex(u=>u.id===c.id);return f>=0?(a?.get(c.id)??ce(f)).color:"var(--dark)"};return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?p`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${rs(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Ce(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?p`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?p`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>p`<button type="button" class="done-by" style="--c:${h(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Ce(c.name)}</span>
                  <span>${c.name}</span>
                </button>`)}
            </div>`:p`<button type="button" class="choice wide" @click=${()=>this.whoOthers=!0}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `}renderDoneChore(e,t){let o=t.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${rs(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,a=!jt(e.state)&&e.earned!=null?` · ${Ga(e.earned)}`:"";return p`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?p`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.title}</span>
          <span class="ed-meta">${o?.name??""} · ${r}${a}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${()=>void this.toggleChore(e)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${e.earned?", and takes off its points":""}.</p>
      </div>
    `}renderLegend(){return p`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`}ownHint(e,t){let o=Bt(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${W(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${W(t.start)} to ${W(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>le(e).includes(r)?ge(e,r):$e(e,r));return`${o} drives there and back${i.length?`, with ${zt(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return p``;let{day:o,event:i}=t,r=le(e),a=xr(e,i),l=Bt(e,i),d=!!this.pending,h=$=>this.pending?.key===$?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let $ of e.days)for(let L of $.events)for(let C of[L.drop,L.pick])C&&C!=="none"&&!r.includes(C)&&!c.some(B=>B.toLowerCase()===C.toLowerCase())&&c.push(C);let f=new Set(e.days.flatMap($=>$.events.filter(L=>L.title===i.title).flatMap(L=>[L.drop,L.pick].map(C=>(C??"").toLowerCase()))));c.sort(($,L)=>Number(f.has(L.toLowerCase()))-Number(f.has($.toLowerCase())));let u=$=>{if(!i.sides.includes($))return w;let L=h($)??h("both"),C=$==="drop"?i.drop:i.pick,B=L!==void 0?String(L):i.no_ride_unless_named&&C==="none"?"":C,R=B===""&&!(L===void 0&&i.no_ride_unless_named),G=B&&B!=="none"&&!r.includes(B)?B:"",J=D=>{this.otherOpen=null,this.setRide(i,$,B===D?"":D,r)},j=[...r.map(D=>[D,ii(e,D)]),["none","Not needed"]],we=`${i.id}|${$}`,ye=this.otherOpen===we;return p`<div class="field ride-box">
        <span class="field-label">${$==="drop"?"Drop-off":"Pick-up"} ${R?p`<span class="nobody">· nobody yet</span>`:w}</span>
        <div role="group" aria-label=${$==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${j.length+1}, minmax(0, 1fr))">
          ${j.map(([D,ee])=>p`<button type="button" class="choice" aria-pressed=${B===D?"true":"false"} ?disabled=${d} @click=${()=>J(D)}>
                ${ee}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${G?"true":"false"}
            aria-expanded=${ye?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=ye?null:we}
          >
            ${G||"Other"}
          </button>
        </div>
        ${ye?p`${c.length?p`<div role="group" aria-label=${$==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(D=>p`<button type="button" class="chip" aria-pressed=${B.toLowerCase()===D.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>J(D)}>
                    ${D}
                  </button>`)}
            </div>`:w}
        <input
          type="text"
          .value=${G&&!c.some(D=>D.toLowerCase()===G.toLowerCase())?G:""}
          ?disabled=${d}
          aria-label=${$==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${D=>{let ee=D.target.value.trim();ee&&ee!==B&&J(ee)}}
          @keydown=${D=>{D.key==="Enter"&&D.target.blur()}}
        />`:w}
        ${!m&&B!==""&&B!=="none"?g($,B):w}
      </div>`},g=($,L)=>{let C=h(`along-${$}`),B=C!==void 0?C:$==="pick"?i.pick_along??[]:i.along,R=new Set(o.events.filter(j=>j.event_id===i.event_id&&!j.own).map(j=>j.kid)),G=[...Ee(e).filter(j=>j!==i.kid&&!R.has(j)),...r.filter(j=>j!==L)];return G.length?p`<div class="field-sub">
        <span class="field-label">${$==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${$==="pick"?"Coming home too. Anyone already there just gets in.":$==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${$==="drop"?"Riding along on the drop-off":$==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${G.map(j=>{let we=r.includes(j),ye=we?ge(e,j):$e(e,j),D=we?Ve:Te(e).get(j)??ce(0);return p`<button
              type="button"
              class="who-chip"
              style="--c:${D.color};--rgb:${D.rgb}"
              aria-pressed=${B.includes(j)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,j,$)}
            >
              <span class="avatar ${we?"driver":""}" aria-hidden="true">${Ce(ye)}</span>${ye}
            </button>`})}
        </div>
      </div>`:w},v=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",k=i.drop===i.pick&&r.includes(i.drop),_=h("stay"),m=_!==void 0?!!_:i.stay&&k,y=h("along"),P=y!==void 0?y:i.along,H=i.own?[...Ee(e),...r.filter($=>$!==i.own)]:[],X=i.own!=null&&i.takes!=null,T=i.own!=null&&!X,M=h("takes"),x=M!==void 0?M:i.takes??null,S=h("arrive"),A=this.arriveDraft!==void 0?this.arriveDraft:S!==void 0?S:i.arrive_by,I=h("leave"),F=this.leaveDraft!==void 0?this.leaveDraft:I!==void 0?I:i.leave_by??null,Y=h("starts"),ne=this.startsDraft!==void 0?this.startsDraft:Y!==void 0?Y:i.actual_start??null,Z=($,L)=>{let C=$!=="leave",B=C?i.start:i.end,R=J=>()=>$==="arrive"?this.nudgeArrive(i,J):$==="starts"?this.nudgeStarts(i,J):this.nudgeLeave(i,J),G=(J,j,we,ye)=>p`<button
          type="button"
          class="step"
          aria-label=${j}
          ?disabled=${d||ye}
          @pointerdown=${()=>this.startHold(R(J))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(R(J))}
        >
          ${we}
        </button>`;return p`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${$==="arrive"?"Arrive":$==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${$==="starts"?Zt(L-B):Rn(L-B)}</span>
        </span>
        <span class="stepper">
          ${G(-5,"Five minutes earlier","−",!C&&L-5<=i.start)}
          <span class="arrive-value">${W(L)}</span>
          ${G(5,"Five minutes later","+",$==="starts"&&L+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${$==="arrive"?"Arrive on time":$==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>$==="arrive"?this.clearArrive():$==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},K=i.sides.includes("pick")||i.own!=null,te=A!=null||this.timesOpen.arrive,me=K&&(F!=null||this.timesOpen.leave),Le=ne!=null||this.timesOpen.starts,We=$=>()=>{this.timesOpen={...this.timesOpen,[$]:!0}},Ye=()=>p`${te?Z("arrive",A??i.start):w}
      ${me?Z("leave",F??i.end):w}
      ${Le?Z("starts",ne??i.start):w}
      ${!te||!me&&K||!Le?p`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${te?w:p`<button type="button" class="chip" ?disabled=${d} @click=${We("arrive")}>Arrive early or late</button>`}
              ${!me&&K?p`<button type="button" class="chip" ?disabled=${d} @click=${We("leave")}>Leave early or late</button>`:w}
              ${Le?w:p`<button type="button" class="chip" ?disabled=${d} @click=${We("starts")}>Really starts later</button>`}
            </div>
          </div>`:w}`,_e=i.sides.includes("drop")&&i.sides.includes("pick"),Re=_e&&(m||this.stayDraft===i.id),nt=()=>{let $=_e?p`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Re?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Re?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(i,!0,v):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:w;if(!Re)return p`${$} ${u("drop")} ${u("pick")}`;let L=m&&k?i.drop:"";return p`${$}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${L?w:p`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(C=>p`<button
                type="button"
                class="choice"
                aria-pressed=${L===C?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(L===C||!this.backend)return;let B=this.backend;this.stayDraft=null,this.save("stay",!0,()=>B.setRide(i.id,"both",C,this.scope,!0))}}
              >
                ${ge(e,C)}
              </button>`)}
          </div>
          ${L?g("both",L):w}
        </div>`},Pe=[],xe=$=>$==="none"?"Not needed":ii(e,$),De=$=>r.includes($)?ge(e,$):$e(e,$),Xe=($,L,C)=>{L===""&&!C.length||Pe.push(`${$}: ${[L===""?"TBD":xe(L),...C.map(De)].join(", ")}`)},E=$=>i.no_ride_unless_named&&$==="none"?"":$;i.own||Xe("Drop-off",E(i.drop),i.along),i.own||Xe("Pick-up",E(i.pick),i.pick_along??[]),!i.own&&i.stay&&Pe.push("Stay: yes"),X&&Pe.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&Pe.push(`Take along: ${i.along.map(De).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&Pe.push(`Arrive: ${Rn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&Pe.push(`Leave: ${Rn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&Pe.push(`Actual start: ${Zt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&Pe.push(`Actual end: ${Zt(i.actual_end-i.end)}`);let N=h("attending"),U=N!==void 0?!!N:i.attending!==!1;i.attending===!1&&Pe.splice(0,Pe.length,"Attending: no");let V=dn(e,i);V&&Pe.push(`From: ${V.feed_name}`);let ie=this.renderAddedFrom(e,V),he=this.today().date,Me=o.date===he?"":`${Ms(o.date,he)} · `,ze=ss(i)+(X?"":oi(i)),b=p`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${Me}${X?"any time ":""}${ze}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let $=i.place_name&&i.place_name!==i.title?i.place_name:"",L=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return p`${b}
        ${this.pending?p`<p class="saving" role="status">Saving to Google Calendar…</p>`:w}
        ${$?p`<div class="field"><span class="field-label">Where</span><span class="field-hint">${$}</span></div>`:w}
        <p class="field-hint">
          ${U?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${L}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!U)}>
          ${U?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?p`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:w}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...V?[`From: ${V.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${ie}`}return i.where==="home"?p`${b}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${ie}`:p`
      ${b}
      ${this.pending?p`<p class="saving" role="status">Saving to Google Calendar…</p>`:w}
      ${i.recurring?p`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${de(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:w}
      ${U?p`${i.where==="anywhere"?p`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:w}
            ${i.own?p`<p class="field-hint">${this.ownHint(e,i)}</p>`:nt()}
      ${i.own?p`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${W(i.start)}–${W(i.end)}`:"At its set time"}</span>
            </span>
            ${x!=null?p`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||x<=5} @click=${()=>this.setTakes(i,Math.max(5,x-5))}>−</button>
                  <span class="arrive-value">${x} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||x+5>i.end-i.start} @click=${()=>this.setTakes(i,x+5)}>+</button>
                </span>`:w}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,x!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${x!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:w}
      ${T&&H.length?p`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${H.map($=>p`<button type="button" class="chip" aria-pressed=${P.includes($)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,$)}>
                  ${r.includes($)?ge(e,$):$e(e,$)}
                </button>`)}
            </div>
          </div>`:w}
      ${X?w:Ye()}
`:p`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!U)}>
        ${U?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?p`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:w}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${Pe.length?Pe.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${U&&!i.own?p`<p class="field-hint">Tap a selected driver again to clear it.</p>`:w}
      ${ie}
    `}renderAddedFrom(e,t){if(!t)return w;let o=e.outside?.feeds.find(l=>l.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,a=this.pending?.key==="removeAll";return p`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?p`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:w}
    </div>`}};$n.styles=Qr,$n.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},theme:{state:!0},hostDark:{attribute:!1},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},recapOpen:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",$n);function Qh(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let h=+(d*i).toFixed(1);r.push(`${h},${d%2?5:0}`),a.push(`${h},${n-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return p`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${se`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function Ka(s,n){return n===!1?!lt(s):n===!0?lt(s)&&!jt(s.state):s.state===n}function eu(s){return`${s} ${s===1?"chore":"chores"} done`}function Ga(s){return`${ve(s)} ${s===1?"point":"points"}`}function tu(){let s=[document];for(let n of document.querySelectorAll("*"))n.shadowRoot&&s.push(n.shadowRoot);return s}function Xa(s=3e3){let n=new CSSStyleSheet;n.replaceSync("*, *::before, *::after { cursor: none !important; }"),n.disabled=!0;let e,t=i=>{if(i)for(let r of tu())r.adoptedStyleSheets.includes(n)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,n]);n.disabled=!i},o=i=>{if(clearTimeout(e),i.pointerType==="touch"){t(!0);return}t(!1),e=setTimeout(()=>t(!0),s)};window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("pointerdown",o,{passive:!0}),e=setTimeout(()=>t(!0),s)}function Ja(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function Za(s,n,e){if(!n)return()=>{};let t=e.everyMs??6e5,o=e.retryMs??3e4,i=e.idleMs??12e4,r=null,a=null,l=0,d=!1,h=g=>{if(d||a)return;let v=e.idleFor();if(v>=i){e.reload(g);return}a=setTimeout(()=>{a=null,h(g)},i-v)},c=async()=>{try{let g=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=g["kiosk.js"];!d&&v&&v!==n&&h(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},o)}},f=()=>{l=0,c()};s.addEventListener?.("ready",f);let u=setInterval(()=>void c(),t);return()=>{d=!0,clearInterval(u),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",f)}}function Qa(s,n=6e4,e=15e3){let t=null,o=setInterval(()=>{if(!s.connected||t)return;let i=!1;t=setTimeout(()=>{t=null,!i&&s.connected&&s.reconnect(!0)},e);let r=()=>{i=!0,t&&clearTimeout(t),t=null};s.ping().then(r,r)},n);return()=>{clearInterval(o),t&&clearTimeout(t),t=null}}var el=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],tl=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function nl(s,n,e,t){let o=Math.max(0,Math.min(n,s.length)),i=Math.max(o,Math.min(e,s.length));return{value:s.slice(0,o)+t+s.slice(i),caret:o+t.length}}function sl(s,n,e){let t=Math.max(0,Math.min(n,s.length)),o=Math.max(t,Math.min(e,s.length));if(t!==o)return{value:s.slice(0,t)+s.slice(o),caret:t};if(t===0)return{value:s,caret:0};let i=Array.from(s.slice(0,t));i.pop();let r=i.join("");return{value:r+s.slice(t),caret:r.length}}function il(s,n){return n===0||/\s$/.test(s.slice(0,n))}var nu=new Set(["text","search","email","url","tel","number","password"]);function ol(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&nu.has(s.type)&&!s.readOnly&&!s.disabled}var su={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},iu={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},Tn=class extends Ne{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=t=>t.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let t=e.selectionStart,o=e.selectionEnd;if(t!==null&&o!==null)return[t,o]}catch{}return[e.value.length,e.value.length]}apply(e,t,o){e.value=t;try{e.setSelectionRange(o,o)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=il(this.field.value,e)}press(e){let t=this.field;if(t){switch(e){case"hide":t.blur();return;case"done":this.commit(),t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),t.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[o,i]=this.selection(t),r=sl(t.value,o,i);this.apply(t,r.value,r.caret);break}default:{let o=e==="space"?" ":this.shift?e.toUpperCase():e,[i,r]=this.selection(t),a=nl(t.value,i,r,o);this.apply(t,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let t=e.length>1,o=e==="layout"?this.layout==="letters"?"123":"ABC":su[e]??(this.shift?e.toUpperCase():e);return p`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":t?"wide":""}
      aria-label=${iu[e]??o}
      aria-pressed=${e==="shift"?String(this.shift):w}
      @click=${()=>this.press(e)}
    >
      ${o}
    </button>`}render(){let e=this.layout==="letters"?el:tl;return p`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(t=>p`<div class="row">${t.map(o=>this.key(o))}</div>`)}
      </div>`}};Tn.styles=mt`
    :host {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 60;
      display: block;
      padding: 10px 12px 14px;
      background: #d9d7d1;
      border-top: 1px solid #c8c5bd;
      box-shadow: 0 -6px 20px rgba(28, 30, 34, 0.12);
      font-family: Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif;
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
      transform: translateY(0);
      transition: transform 160ms ease-out;
    }
    :host([hidden]) {
      display: none;
    }
    /* The board went dark, so the keyboard does too. */
    :host([dark]) {
      background: #2a2e36;
      border-top-color: #3d424b;
      box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.4);
    }
    :host([dark]) button {
      background: #3d4450;
      color: #eceae5;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.5);
    }
    :host([dark]) button:active,
    :host([dark]) button[aria-pressed="true"] {
      background: #555d6b;
    }
    :host([dark]) button.wide {
      background: #323843;
    }
    :host([dark]) button.space {
      color: #a3a9b2;
    }
    :host([dark]) button.done {
      background: #eceae5;
      color: #15181d;
    }
    :host([dark]) .top button {
      background: transparent;
      box-shadow: none;
      color: #c9ccd1;
    }
    .rows {
      display: grid;
      gap: 8px;
      max-width: 1100px;
      margin: 0 auto;
    }
    .row {
      display: flex;
      gap: 8px;
      justify-content: center;
    }
    button {
      flex: 1 1 0;
      max-width: 96px;
      height: 58px;
      border: 0;
      border-radius: 10px;
      background: #fff;
      color: #1c1e22;
      font: inherit;
      font-size: 22px;
      box-shadow: 0 1px 0 rgba(28, 30, 34, 0.25);
      cursor: pointer;
    }
    button:active,
    button[aria-pressed="true"] {
      background: #c4c1b9;
    }
    button.wide {
      flex-grow: 1.5;
      max-width: 144px;
      font-size: 17px;
      font-weight: 600;
      background: #eceae5;
    }
    button.space {
      flex-grow: 5;
      max-width: 520px;
      font-size: 16px;
      color: #5a6069;
    }
    button.done {
      flex-grow: 1.8;
      max-width: 170px;
      background: #23272e;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }
    button.done:active {
      background: #000;
    }
    .top {
      display: flex;
      justify-content: flex-end;
      max-width: 1100px;
      margin: 0 auto 6px;
    }
    .top button {
      flex: none;
      width: auto;
      max-width: none;
      height: 36px;
      padding: 0 14px;
      font-size: 15px;
      font-weight: 600;
      background: transparent;
      box-shadow: none;
      color: #3d434b;
    }
  `,Tn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",Tn);function ou(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function rl(s){let n=new WeakSet,e=r=>{let a=r.composedPath();i(a);let l=a[0];ol(l)&&s.attach(l)},t=()=>{setTimeout(()=>{let r=ou();!s.target||r===s.target||(ol(r)?s.attach(r):s.detach())},0)},o=r=>{n.has(r)||(n.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",t))},i=r=>{for(let a of r)a instanceof ShadowRoot&&o(a)};o(document),document.addEventListener("pointerdown",r=>i(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var Vi="mydashlight",ru=`/api/${Vi}/pair`,au=`/api/${Vi}/pair/poll`,qi=`/${Vi}`,Yi="pair";function al(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function ll(s,n){return`${s}${qi}?${Yi}=${encodeURIComponent(n)}`}function lu(s,n,e=Date.now()){return{hassUrl:s,clientId:n.client_id,access_token:n.access_token,refresh_token:n.refresh_token,expires_in:n.expires_in,expires:e+n.expires_in*1e3}}var St=class extends Error{constructor(n,e=!1){super(n),this.busy=e}};async function dl(s=fetch){let n=await s(ru,{method:"POST",cache:"no-store"});if(n.status===429)throw new St("Too many screens are asking to pair right now.",!0);if(!n.ok)throw new St(`Home Assistant answered ${n.status}.`);return await n.json()}async function cl(s,n,e=fetch){let t=await e(au,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(t.status===404)return{status:"expired"};if(!t.ok)throw new St(`Home Assistant answered ${t.status}.`);let o=await t.json();return o.status==="paired"&&o.auth?{status:"paired",auth:lu(n,o.auth)}:{status:"pending"}}var Vt=function(s,n){let o=s,i=_n[n],r=null,a=0,l=null,d=[],h={},c=function(T,M){a=o*4+17,r=(function(x){let S=new Array(x);for(let A=0;A<x;A+=1){S[A]=new Array(x);for(let I=0;I<x;I+=1)S[A][I]=null}return S})(a),f(0,0),f(a-7,0),f(0,a-7),v(),g(),_(T,M),o>=7&&k(T),l==null&&(l=P(o,i,d)),m(l,M)},f=function(T,M){for(let x=-1;x<=7;x+=1)if(!(T+x<=-1||a<=T+x))for(let S=-1;S<=7;S+=1)M+S<=-1||a<=M+S||(0<=x&&x<=6&&(S==0||S==6)||0<=S&&S<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=S&&S<=4?r[T+x][M+S]=!0:r[T+x][M+S]=!1)},u=function(){let T=0,M=0;for(let x=0;x<8;x+=1){c(!0,x);let S=ct.getLostPoint(h);(x==0||T>S)&&(T=S,M=x)}return M},g=function(){for(let T=8;T<a-8;T+=1)r[T][6]==null&&(r[T][6]=T%2==0);for(let T=8;T<a-8;T+=1)r[6][T]==null&&(r[6][T]=T%2==0)},v=function(){let T=ct.getPatternPosition(o);for(let M=0;M<T.length;M+=1)for(let x=0;x<T.length;x+=1){let S=T[M],A=T[x];if(r[S][A]==null)for(let I=-2;I<=2;I+=1)for(let F=-2;F<=2;F+=1)I==-2||I==2||F==-2||F==2||I==0&&F==0?r[S+I][A+F]=!0:r[S+I][A+F]=!1}},k=function(T){let M=ct.getBCHTypeNumber(o);for(let x=0;x<18;x+=1){let S=!T&&(M>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=S}for(let x=0;x<18;x+=1){let S=!T&&(M>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=S}},_=function(T,M){let x=i<<3|M,S=ct.getBCHTypeInfo(x);for(let A=0;A<15;A+=1){let I=!T&&(S>>A&1)==1;A<6?r[A][8]=I:A<8?r[A+1][8]=I:r[a-15+A][8]=I}for(let A=0;A<15;A+=1){let I=!T&&(S>>A&1)==1;A<8?r[8][a-A-1]=I:A<9?r[8][15-A-1+1]=I:r[8][15-A-1]=I}r[a-8][8]=!T},m=function(T,M){let x=-1,S=a-1,A=7,I=0,F=ct.getMaskFunction(M);for(let Y=a-1;Y>0;Y-=2)for(Y==6&&(Y-=1);;){for(let ne=0;ne<2;ne+=1)if(r[S][Y-ne]==null){let Z=!1;I<T.length&&(Z=(T[I]>>>A&1)==1),F(S,Y-ne)&&(Z=!Z),r[S][Y-ne]=Z,A-=1,A==-1&&(I+=1,A=7)}if(S+=x,S<0||a<=S){S-=x,x=-x;break}}},y=function(T,M){let x=0,S=0,A=0,I=new Array(M.length),F=new Array(M.length);for(let K=0;K<M.length;K+=1){let te=M[K].dataCount,me=M[K].totalCount-te;S=Math.max(S,te),A=Math.max(A,me),I[K]=new Array(te);for(let _e=0;_e<I[K].length;_e+=1)I[K][_e]=255&T.getBuffer()[_e+x];x+=te;let Le=ct.getErrorCorrectPolynomial(me),Ye=En(I[K],Le.getLength()-1).mod(Le);F[K]=new Array(Le.getLength()-1);for(let _e=0;_e<F[K].length;_e+=1){let Re=_e+Ye.getLength()-F[K].length;F[K][_e]=Re>=0?Ye.getAt(Re):0}}let Y=0;for(let K=0;K<M.length;K+=1)Y+=M[K].totalCount;let ne=new Array(Y),Z=0;for(let K=0;K<S;K+=1)for(let te=0;te<M.length;te+=1)K<I[te].length&&(ne[Z]=I[te][K],Z+=1);for(let K=0;K<A;K+=1)for(let te=0;te<M.length;te+=1)K<F[te].length&&(ne[Z]=F[te][K],Z+=1);return ne},P=function(T,M,x){let S=hl.getRSBlocks(T,M),A=ul();for(let F=0;F<x.length;F+=1){let Y=x[F];A.put(Y.getMode(),4),A.put(Y.getLength(),ct.getLengthInBits(Y.getMode(),T)),Y.write(A)}let I=0;for(let F=0;F<S.length;F+=1)I+=S[F].dataCount;if(A.getLengthInBits()>I*8)throw"code length overflow. ("+A.getLengthInBits()+">"+I*8+")";for(A.getLengthInBits()+4<=I*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=I*8||(A.put(236,8),A.getLengthInBits()>=I*8));)A.put(17,8);return y(A,S)};h.addData=function(T,M){M=M||"Byte";let x=null;switch(M){case"Numeric":x=du(T);break;case"Alphanumeric":x=cu(T);break;case"Byte":x=hu(T);break;case"Kanji":x=uu(T);break;default:throw"mode:"+M}d.push(x),l=null},h.isDark=function(T,M){if(T<0||a<=T||M<0||a<=M)throw T+","+M;return r[T][M]},h.getModuleCount=function(){return a},h.make=function(){if(o<1){let T=1;for(;T<40;T++){let M=hl.getRSBlocks(T,i),x=ul();for(let A=0;A<d.length;A++){let I=d[A];x.put(I.getMode(),4),x.put(I.getLength(),ct.getLengthInBits(I.getMode(),T)),I.write(x)}let S=0;for(let A=0;A<M.length;A++)S+=M[A].dataCount;if(x.getLengthInBits()<=S*8)break}o=T}c(!1,u())},h.createTableTag=function(T,M){T=T||2,M=typeof M>"u"?T*4:M;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+M+"px;",x+='">',x+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){x+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+T+"px;",x+=" height: "+T+"px;",x+=" background-color: ",x+=h.isDark(S,A)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(T,M,x,S){let A={};typeof arguments[0]=="object"&&(A=arguments[0],T=A.cellSize,M=A.margin,x=A.alt,S=A.title),T=T||2,M=typeof M>"u"?T*4:M,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let I=h.getModuleCount()*T+M*2,F,Y,ne,Z,K="",te;for(te="l"+T+",0 0,"+T+" -"+T+",0 0,-"+T+"z ",K+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',K+=A.scalable?"":' width="'+I+'px" height="'+I+'px"',K+=' viewBox="0 0 '+I+" "+I+'" ',K+=' preserveAspectRatio="xMinYMin meet"',K+=S.text||x.text?' role="img" aria-labelledby="'+H([S.id,x.id].join(" ").trim())+'"':"",K+=">",K+=S.text?'<title id="'+H(S.id)+'">'+H(S.text)+"</title>":"",K+=x.text?'<description id="'+H(x.id)+'">'+H(x.text)+"</description>":"",K+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',K+='<path d="',ne=0;ne<h.getModuleCount();ne+=1)for(Z=ne*T+M,F=0;F<h.getModuleCount();F+=1)h.isDark(ne,F)&&(Y=F*T+M,K+="M"+Y+","+Z+te);return K+='" stroke="transparent" fill="black"/>',K+="</svg>",K},h.createDataURL=function(T,M){T=T||2,M=typeof M>"u"?T*4:M;let x=h.getModuleCount()*T+M*2,S=M,A=x-M;return mu(x,x,function(I,F){if(S<=I&&I<A&&S<=F&&F<A){let Y=Math.floor((I-S)/T),ne=Math.floor((F-S)/T);return h.isDark(ne,Y)?0:1}else return 1})},h.createImgTag=function(T,M,x){T=T||2,M=typeof M>"u"?T*4:M;let S=h.getModuleCount()*T+M*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(T,M),A+='"',A+=' width="',A+=S,A+='"',A+=' height="',A+=S,A+='"',x&&(A+=' alt="',A+=H(x),A+='"'),A+="/>",A};let H=function(T){let M="";for(let x=0;x<T.length;x+=1){let S=T.charAt(x);switch(S){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=S;break}}return M},X=function(T){T=typeof T>"u"?2:T;let x=h.getModuleCount()*1+T*2,S=T,A=x-T,I,F,Y,ne,Z,K={"██":"█","█ ":"▀"," █":"▄","  ":" "},te={"██":"▀","█ ":"▀"," █":" ","  ":" "},me="";for(I=0;I<x;I+=2){for(Y=Math.floor((I-S)/1),ne=Math.floor((I+1-S)/1),F=0;F<x;F+=1)Z="█",S<=F&&F<A&&S<=I&&I<A&&h.isDark(Y,Math.floor((F-S)/1))&&(Z=" "),S<=F&&F<A&&S<=I+1&&I+1<A&&h.isDark(ne,Math.floor((F-S)/1))?Z+=" ":Z+="█",me+=T<1&&I+1>=A?te[Z]:K[Z];me+=`
`}return x%2&&T>0?me.substring(0,me.length-x-1)+Array(x+1).join("▀"):me.substring(0,me.length-1)};return h.createASCII=function(T,M){if(T=T||1,T<2)return X(M);T-=1,M=typeof M>"u"?T*2:M;let x=h.getModuleCount()*T+M*2,S=M,A=x-M,I,F,Y,ne,Z=Array(T+1).join("██"),K=Array(T+1).join("  "),te="",me="";for(I=0;I<x;I+=1){for(Y=Math.floor((I-S)/T),me="",F=0;F<x;F+=1)ne=1,S<=F&&F<A&&S<=I&&I<A&&h.isDark(Y,Math.floor((F-S)/T))&&(ne=0),me+=ne?Z:K;for(Y=0;Y<T;Y+=1)te+=me+`
`}return te.substring(0,te.length-1)},h.renderTo2dContext=function(T,M){M=M||2;let x=h.getModuleCount();for(let S=0;S<x;S++)for(let A=0;A<x;A++)T.fillStyle=h.isDark(S,A)?"black":"white",T.fillRect(A*M,S*M,M,M)},h};Vt.stringToBytes=function(s){let n=[];for(let e=0;e<s.length;e+=1){let t=s.charCodeAt(e);n.push(t&255)}return n};Vt.createStringToBytes=function(s,n){let e=(function(){let o=fu(s),i=function(){let l=o.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=i(),h=i(),c=i(),f=String.fromCharCode(l<<8|d),u=h<<8|c;a[f]=u,r+=1}if(r!=n)throw r+" != "+n;return a})(),t=63;return function(o){let i=[];for(let r=0;r<o.length;r+=1){let a=o.charCodeAt(r);if(a<128)i.push(a);else{let l=e[o.charAt(r)];typeof l=="number"?(l&255)==l?i.push(l):(i.push(l>>>8),i.push(l&255)):i.push(t)}}return i}};var Se={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},_n={L:1,M:0,Q:3,H:2},dt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ct=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n=1335,e=7973,t=21522,o={},i=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return o.getBCHTypeInfo=function(r){let a=r<<10;for(;i(a)-i(n)>=0;)a^=n<<i(a)-i(n);return(r<<10|a)^t},o.getBCHTypeNumber=function(r){let a=r<<12;for(;i(a)-i(e)>=0;)a^=e<<i(a)-i(e);return r<<12|a},o.getPatternPosition=function(r){return s[r-1]},o.getMaskFunction=function(r){switch(r){case dt.PATTERN000:return function(a,l){return(a+l)%2==0};case dt.PATTERN001:return function(a,l){return a%2==0};case dt.PATTERN010:return function(a,l){return l%3==0};case dt.PATTERN011:return function(a,l){return(a+l)%3==0};case dt.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case dt.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case dt.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case dt.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){let a=En([1],0);for(let l=0;l<r;l+=1)a=a.multiply(En([1,ht.gexp(l)],0));return a},o.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case Se.MODE_NUMBER:return 10;case Se.MODE_ALPHA_NUM:return 9;case Se.MODE_8BIT_BYTE:return 8;case Se.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case Se.MODE_NUMBER:return 12;case Se.MODE_ALPHA_NUM:return 11;case Se.MODE_8BIT_BYTE:return 16;case Se.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case Se.MODE_NUMBER:return 14;case Se.MODE_ALPHA_NUM:return 13;case Se.MODE_8BIT_BYTE:return 16;case Se.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},o.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let f=0;f<a;f+=1){let u=0,g=r.isDark(c,f);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let k=-1;k<=1;k+=1)f+k<0||a<=f+k||v==0&&k==0||g==r.isDark(c+v,f+k)&&(u+=1);u>5&&(l+=3+u-5)}for(let c=0;c<a-1;c+=1)for(let f=0;f<a-1;f+=1){let u=0;r.isDark(c,f)&&(u+=1),r.isDark(c+1,f)&&(u+=1),r.isDark(c,f+1)&&(u+=1),r.isDark(c+1,f+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let f=0;f<a-6;f+=1)r.isDark(c,f)&&!r.isDark(c,f+1)&&r.isDark(c,f+2)&&r.isDark(c,f+3)&&r.isDark(c,f+4)&&!r.isDark(c,f+5)&&r.isDark(c,f+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let f=0;f<a-6;f+=1)r.isDark(f,c)&&!r.isDark(f+1,c)&&r.isDark(f+2,c)&&r.isDark(f+3,c)&&r.isDark(f+4,c)&&!r.isDark(f+5,c)&&r.isDark(f+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let f=0;f<a;f+=1)r.isDark(f,c)&&(d+=1);let h=Math.abs(100*d/a/a-50)/5;return l+=h*10,l},o})(),ht=(function(){let s=new Array(256),n=new Array(256);for(let t=0;t<8;t+=1)s[t]=1<<t;for(let t=8;t<256;t+=1)s[t]=s[t-4]^s[t-5]^s[t-6]^s[t-8];for(let t=0;t<255;t+=1)n[s[t]]=t;let e={};return e.glog=function(t){if(t<1)throw"glog("+t+")";return n[t]},e.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return s[t]},e})(),En=function(s,n){if(typeof s.length>"u")throw s.length+"/"+n;let e=(function(){let o=0;for(;o<s.length&&s[o]==0;)o+=1;let i=new Array(s.length-o+n);for(let r=0;r<s.length-o;r+=1)i[r]=s[r+o];return i})(),t={};return t.getAt=function(o){return e[o]},t.getLength=function(){return e.length},t.multiply=function(o){let i=new Array(t.getLength()+o.getLength()-1);for(let r=0;r<t.getLength();r+=1)for(let a=0;a<o.getLength();a+=1)i[r+a]^=ht.gexp(ht.glog(t.getAt(r))+ht.glog(o.getAt(a)));return En(i,0)},t.mod=function(o){if(t.getLength()-o.getLength()<0)return t;let i=ht.glog(t.getAt(0))-ht.glog(o.getAt(0)),r=new Array(t.getLength());for(let a=0;a<t.getLength();a+=1)r[a]=t.getAt(a);for(let a=0;a<o.getLength();a+=1)r[a]^=ht.gexp(ht.glog(o.getAt(a))+i);return En(r,0).mod(o)},t},hl=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],n=function(o,i){let r={};return r.totalCount=o,r.dataCount=i,r},e={},t=function(o,i){switch(i){case _n.L:return s[(o-1)*4+0];case _n.M:return s[(o-1)*4+1];case _n.Q:return s[(o-1)*4+2];case _n.H:return s[(o-1)*4+3];default:return}};return e.getRSBlocks=function(o,i){let r=t(o,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+i;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let h=r[d*3+0],c=r[d*3+1],f=r[d*3+2];for(let u=0;u<h;u+=1)l.push(n(c,f))}return l},e})(),ul=function(){let s=[],n=0,e={};return e.getBuffer=function(){return s},e.getAt=function(t){let o=Math.floor(t/8);return(s[o]>>>7-t%8&1)==1},e.put=function(t,o){for(let i=0;i<o;i+=1)e.putBit((t>>>o-i-1&1)==1)},e.getLengthInBits=function(){return n},e.putBit=function(t){let o=Math.floor(n/8);s.length<=o&&s.push(0),t&&(s[o]|=128>>>n%8),n+=1},e},du=function(s){let n=Se.MODE_NUMBER,e=s,t={};t.getMode=function(){return n},t.getLength=function(r){return e.length},t.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(o(a.substring(l,l+1)),4):a.length-l==2&&r.put(o(a.substring(l,l+2)),7))};let o=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+i(r.charAt(l));return a},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return t},cu=function(s){let n=Se.MODE_ALPHA_NUM,e=s,t={};t.getMode=function(){return n},t.getLength=function(i){return e.length},t.write=function(i){let r=e,a=0;for(;a+1<r.length;)i.put(o(r.charAt(a))*45+o(r.charAt(a+1)),11),a+=2;a<r.length&&i.put(o(r.charAt(a)),6)};let o=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return t},hu=function(s){let n=Se.MODE_8BIT_BYTE,e=s,t=Vt.stringToBytes(s),o={};return o.getMode=function(){return n},o.getLength=function(i){return t.length},o.write=function(i){for(let r=0;r<t.length;r+=1)i.put(t[r],8)},o},uu=function(s){let n=Se.MODE_KANJI,e=s,t=Vt.stringToBytes;(function(r,a){let l=t(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=t(s),i={};return i.getMode=function(){return n},i.getLength=function(r){return~~(o.length/2)},i.write=function(r){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},i},pl=function(){let s=[],n={};return n.writeByte=function(e){s.push(e&255)},n.writeShort=function(e){n.writeByte(e),n.writeByte(e>>>8)},n.writeBytes=function(e,t,o){t=t||0,o=o||e.length;for(let i=0;i<o;i+=1)n.writeByte(e[i+t])},n.writeString=function(e){for(let t=0;t<e.length;t+=1)n.writeByte(e.charCodeAt(t))},n.toByteArray=function(){return s},n.toString=function(){let e="";e+="[";for(let t=0;t<s.length;t+=1)t>0&&(e+=","),e+=s[t];return e+="]",e},n},pu=function(){let s=0,n=0,e=0,t="",o={},i=function(a){t+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(s=s<<8|a&255,n+=8,e+=1;n>=6;)i(s>>>n-6),n-=6},o.flush=function(){if(n>0&&(i(s<<6-n),s=0,n=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)t+="="}},o.toString=function(){return t},o},fu=function(s){let n=s,e=0,t=0,o=0,i={};i.read=function(){for(;o<8;){if(e>=n.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=n.charAt(e);if(e+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;t=t<<6|r(l.charCodeAt(0)),o+=6}let a=t>>>o-8&255;return o-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return i},gu=function(s,n){let e=s,t=n,o=new Array(s*n),i={};i.setPixel=function(d,h,c){o[h*e+d]=c},i.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(t),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(t),d.writeByte(0);let h=2,c=a(h);d.writeByte(h);let f=0;for(;c.length-f>255;)d.writeByte(255),d.writeBytes(c,f,255),f+=255;d.writeByte(c.length-f),d.writeBytes(c,f,c.length-f),d.writeByte(0),d.writeString(";")};let r=function(d){let h=d,c=0,f=0,u={};return u.write=function(g,v){if(g>>>v)throw"length over";for(;c+v>=8;)h.writeByte(255&(g<<c|f)),v-=8-c,g>>>=8-c,f=0,c=0;f=g<<c|f,c=c+v},u.flush=function(){c>0&&h.writeByte(f)},u},a=function(d){let h=1<<d,c=(1<<d)+1,f=d+1,u=l();for(let m=0;m<h;m+=1)u.add(String.fromCharCode(m));u.add(String.fromCharCode(h)),u.add(String.fromCharCode(c));let g=pl(),v=r(g);v.write(h,f);let k=0,_=String.fromCharCode(o[k]);for(k+=1;k<o.length;){let m=String.fromCharCode(o[k]);k+=1,u.contains(_+m)?_=_+m:(v.write(u.indexOf(_),f),u.size()<4095&&(u.size()==1<<f&&(f+=1),u.add(_+m)),_=m)}return v.write(u.indexOf(_),f),v.write(c,f),v.flush(),g.toByteArray()},l=function(){let d={},h=0,c={};return c.add=function(f){if(c.contains(f))throw"dup key:"+f;d[f]=h,h+=1},c.size=function(){return h},c.indexOf=function(f){return d[f]},c.contains=function(f){return typeof d[f]<"u"},c};return i},mu=function(s,n,e){let t=gu(s,n);for(let a=0;a<n;a+=1)for(let l=0;l<s;l+=1)t.setPixel(l,a,e(l,a));let o=pl();t.write(o);let i=pu(),r=o.toByteArray();for(let a=0;a<r.length;a+=1)i.writeByte(r[a]);return i.flush(),"data:image/gif;base64,"+i},fl=Vt,_f=Vt.stringToBytes;function gl(s){let n=fl(0,"M");n.addData(s),n.make();let e=n.getModuleCount(),t="";for(let o=0;o<e;o++)for(let i=0;i<e;i++)n.isDark(o,i)&&(t+=`M${i} ${o}h1v1h-1z`);return{size:e,d:t}}var bu=1e4,Cn=class extends Ne{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,t){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,t))}async newCode(){try{let e=await dl();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof St&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),bu)}}async poll(e){let t=this.secret;if(t)try{let o=await cl(t,location.origin);if(!this.running||t!==this.secret)return;if(this.problem=null,o.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:o.auth}));return}if(o.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return w;let{size:e,d:t}=gl(ll(location.origin,this.code));return p`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${se`<path d=${t} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return p`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?al(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${qi}?${Yi}</span> and type the code.
          </li>
          <li>You’ll need to be a Home Assistant admin. The screen signs in as you.</li>
        </ol>
      </div>
      <div class="qr">${this.qr()}</div>
      <div class="foot">
        ${this.problem?p`<span class="problem" role="alert">${this.problem}</span>`:p`<span>${this.code?`A new code appears in ${e} minute${e===1?"":"s"}.`:"Getting a code…"}</span>`}
        <button type="button" class="link" @click=${()=>this.dispatchEvent(new CustomEvent("password"))}>
          Sign in with a password instead
        </button>
      </div>
    </div>`}};Cn.styles=mt`
    :host {
      position: fixed;
      inset: 0;
      z-index: 40;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #f4f3ef;
      color: #1c1e22;
      font-family: Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    :host([hidden]) {
      display: none;
    }
    .card {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 48px;
      align-items: center;
      width: min(920px, 100%);
      padding: 44px 48px;
      border-radius: 24px;
      background: #fff;
      border: 1px solid #e3e1db;
      box-shadow: 0 1px 2px rgba(28, 30, 34, 0.06), 0 8px 24px rgba(28, 30, 34, 0.06);
    }
    h1 {
      margin: 0 0 8px;
      font-size: 30px;
      line-height: 38px;
      font-weight: 700;
      letter-spacing: -0.01em;
    }
    .lead {
      margin: 0 0 28px;
      font-size: 18px;
      line-height: 27px;
      color: #3d434b;
    }
    .code {
      margin: 0;
      font-size: 64px;
      line-height: 72px;
      font-weight: 700;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      font-feature-settings: "zero" 1;
    }
    .code.wait {
      color: #b8b5ad;
    }
    .steps {
      margin: 24px 0 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 10px;
      font-size: 16px;
      line-height: 24px;
      color: #3d434b;
    }
    .steps b {
      color: #1c1e22;
    }
    .addr {
      font-weight: 600;
      color: #1c1e22;
      overflow-wrap: anywhere;
    }
    .qr {
      width: 280px;
      height: 280px;
      padding: 24px;
      border-radius: 16px;
      border: 1px solid #e3e1db;
      background: #fff;
    }
    .qr svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .foot {
      grid-column: 1 / -1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding-top: 20px;
      border-top: 1px solid #efede8;
      font-size: 14px;
      line-height: 20px;
      color: #5a6069;
    }
    .problem {
      color: #b42318;
      font-weight: 600;
    }
    button.link {
      border: 0;
      padding: 8px 0;
      background: none;
      font: inherit;
      color: #2d5fc4;
      cursor: pointer;
    }
    @media (max-width: 760px) {
      .card {
        grid-template-columns: 1fr;
        gap: 28px;
        padding: 28px 24px;
      }
      .code {
        font-size: 44px;
        line-height: 52px;
      }
      .qr {
        width: 220px;
        height: 220px;
      }
    }
  `,Cn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",Cn);var Xi="hassTokens";function ml(){try{let s=localStorage.getItem(Xi);return s?JSON.parse(s):null}catch{return null}}function Ji(s){try{s?localStorage.setItem(Xi,JSON.stringify(s)):localStorage.removeItem(Xi)}catch{}}function vu(s){let n=document.getElementById("problem");n&&(n.hidden=!1,n.querySelector("p").textContent=s)}function yu(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(n=>{let e=t=>{s.stop(),s.hidden=!0,n(t)};s.addEventListener("paired",t=>e(t.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function xu(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let n=location.search.includes("auth_callback");if(!n&&!ml()){let e=await yu();e&&Ji(e)}try{let e=await vo({hassUrl:location.origin,loadTokens:async()=>ml(),saveTokens:Ji});n&&history.replaceState(null,"",location.pathname+$i(location.search));let t=await yo({auth:e});s.backend=new Nn(t),Qa(t),Za(t,Ja(import.meta.url),{reload:wu,idleFor:()=>Date.now()-yl}),t.addEventListener("reconnect-error",(o,i)=>{i===2&&vl()})}catch(e){if(e===2){vl();return}vu(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var yl=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>yl=Date.now(),{capture:!0,passive:!0});var bl="mydashlight-reloaded-for";function wu(s){try{if(sessionStorage.getItem(bl)===s)return;sessionStorage.setItem(bl,s)}catch{}location.reload()}function vl(){Ji(null),location.replace(location.pathname+$i(location.search))}var xl=Et(location.search),Zi=document.querySelector("mydashlight-keyboard");function wl(s){Zi?.toggleAttribute("dark",s),document.documentElement.style.colorScheme=s?"dark":"light",document.body.style.background=s?"#121418":"",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",s?"#121418":"#f4f3ef")}document.addEventListener("mydashlight-theme",s=>wl(s.detail.dark));wl(!!document.querySelector("mydashlight-board")?.hasAttribute("dark"));Zi&&xl.keyboard!==!1&&rl(Zi);xl.cursor!=="show"&&Xa();xu();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/cache.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
