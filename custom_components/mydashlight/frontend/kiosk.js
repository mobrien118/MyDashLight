var Qa=Object.defineProperty;var ms=(s,n)=>()=>(s&&(n=s(s=0)),n);var Za=(s,n)=>{for(var e in n)Qa(s,e,{get:n[e],enumerable:!0})};function is(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function ui(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function Ld(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Ir(s){return Ld(s,n=>n.unicode)}function Rd(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}n(Ht),n(Tt,Cd,{[Nr]:[Ed,!0],[zr]:[[Pd,Ad]],[Hr]:[Md,!0]}),n(gi,void 0,{[jr]:[""]})}function Fr(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function Od(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,Td);pi[s]=o,o.onupgradeneeded=i=>{i.oldVersion<_d&&Rd(o.result)},Fr(e,t,o)});return n.onclose=()=>bi(s),n}function Id(s){return rs[s]||(rs[s]=Od(s)),rs[s]}function Ze(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),a=typeof n=="string"?r.objectStore(n):n.map(d=>r.objectStore(d)),l;t(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function bi(s){let n=pi[s],e=n&&n.result;if(e){e.close();let t=ls[s];if(t)for(let o of t)o()}delete pi[s],delete rs[s],delete ls[s]}function Bd(s){return new Promise((n,e)=>{bi(s);let t=indexedDB.deleteDatabase(s);Fr(n,e,t)})}function Nd(s,n){let e=ls[s];e||(e=ls[s]=[]),e.push(n)}function zt(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||jd.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Ur(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=zd)}function Hd(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:u})=>{let c=[...new Set(Ur([...(r||[]).map(zt).flat(),...(l||[]).map(zt).flat(),...zt(e),t]))].sort(),p={annotation:e,group:o,order:i,tags:l,tokens:c,unicode:d,version:u};if(t&&(p.emoticon=t),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:h,emoji:m,version:v}of a)p.skinTones.push(h),p.skinUnicodes.push(m),p.skinVersions.push(v)}return p})}function Wr(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function kt(s,n,e){Wr(s,"get",n,e)}function Kr(s,n,e){Wr(s,"getAll",n,e)}function vi(s){s.commit&&s.commit()}function Fd(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function Gr(s,n){let e=Fd(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function Ud(s){return!await yi(s,Ht,as)}async function Wd(s,n,e){let[t,o]=await Promise.all([hi,as].map(i=>yi(s,Ht,i)));return t===e&&o===n}async function Kd(s,n){return Ze(s,Tt,Ut,(t,o,i)=>{let r,a=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let u of d)if(r=u.unicode,n(u))return i(u);if(d.length<50)return i();a()}};a()})}async function Vr(s,n,e,t){try{let o=Hd(n);await Ze(s,[Tt,Ht],mi,([i,r],a)=>{let l,d,u=0;function c(){++u===2&&p()}function p(){if(!(l===t&&d===e)){i.clear();for(let h of o)i.put(h);r.put(t,hi),r.put(e,as),vi(a)}}kt(r,hi,h=>{l=h,c()}),kt(r,as,h=>{d=h,c()})})}finally{}}async function Gd(s,n){return Ze(s,Tt,Ut,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);Kr(e.index(zr),i,o)})}async function qr(s,n){let e=Ur(zt(n));return e.length?Ze(s,Tt,Ut,(t,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Gr(r,u=>u.unicode);i(d.sort((u,c)=>u.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let u=e[d],c=d===e.length-1?IDBKeyRange.bound(u,u+"￿",!1,!0):IDBKeyRange.only(u);Kr(t.index(Nr),c,p=>{r.push(p),a()})}}):[]}async function Vd(s,n){let e=await qr(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await Kd(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function qd(s,n){return Ze(s,Tt,Ut,(e,t,o)=>kt(e,n,i=>{if(i)return o(i);kt(e.index(Hr),n,r=>o(r||null))}))}function yi(s,n,e){return Ze(s,n,Ut,(t,o,i)=>kt(t,e,i))}function Yd(s,n,e,t){return Ze(s,n,mi,(o,i)=>{o.put(t,e),vi(i)})}function Xd(s,n){return Ze(s,gi,mi,(e,t)=>kt(e,n,o=>{e.put((o||0)+1,n),vi(t)}))}function Jd(s,n,e){return e===0?[]:Ze(s,[gi,Tt],Ut,([t,o],i,r)=>{let a=[];t.index(jr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function u(h){if(a.push(h),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=n.byName(c);if(p)return u(p);kt(o,c,h=>{if(h)return u(h);d.continue()})}})}function Qd(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let u=r.charAt(d),c=a.get(u);c||(c=new Map,a.set(u,c)),a=c}let l=a.get(os);l||(l=[],a.set(os,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let u=o.charAt(d),c=r.get(u);if(c)r=c;else return[]}if(i)return r.get(os)||[];let a=[],l=[r];for(;l.length;){let u=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of u)c===os?a.push(...p):l.push(p)}return a}}function ec(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||Zd.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function Br(s){ec(s);let n=(p,h)=>p.name.toLowerCase()<h.name.toLowerCase()?-1:1,e=s.sort(n),o=Qd(s,p=>{let h=new Set;if(p.shortcodes)for(let m of p.shortcodes)for(let v of zt(m))h.add(v);return h}),i=p=>o(p,!0),r=p=>o(p,!1),a=p=>{let h=zt(p),m=h.map((v,w)=>(w<h.length-1?i:r)(v));return Gr(m,v=>v.name).sort(n)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let h of p.shortcodes||[])l.set(h.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function fn(s){if(!s)return s;if(tc&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Yr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function sc(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||nc.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function Xr(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function ic(s){let n=await fetch(s,{method:"HEAD"});Xr(n,s);let e=n.headers.get("etag");return Yr(e),e}async function fi(s){let n=await fetch(s);Xr(n,s);let e=n.headers.get("etag");Yr(e);let t=await n.json();return sc(t),[e,t]}function oc(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function rc(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function Jr(s){let n=JSON.stringify(s),e=rc(n),t=await crypto.subtle.digest("SHA-1",e),o=oc(t);return btoa(o)}async function ac(s,n){let e,t=await ic(n);if(!t){let o=await fi(n);t=o[0],e=o[1],t||(t=await Jr(e))}await Wd(s,n,t)||(e||(e=(await fi(n))[1]),await Vr(s,e,n,t))}async function lc(s,n){let[e,t]=await fi(n);e||(e=await Jr(t)),await Vr(s,t,n,e)}async function dc(s,n){try{await ac(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var Td,_d,Tt,Ht,gi,Ed,Nr,Cd,jr,Pd,Ad,zr,hi,as,Or,Ut,mi,Hr,Md,Sd,Dd,pi,rs,ls,jd,zd,os,Zd,tc,nc,Ft,xi=ms(()=>{Td=1,_d=1,Tt="emoji",Ht="keyvalue",gi="favorites",Ed="tokens",Nr="tokens",Cd="unicode",jr="count",Pd="group",Ad="order",zr="group-order",hi="eTag",as="url",Or="skinTone",Ut="readonly",mi="readwrite",Hr="skinUnicodes",Md="skinUnicodes",Sd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Dd="en";pi={},rs={},ls={};jd=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);zd=2;os="";Zd=["name","url"];tc=typeof wrappedJSObject<"u";nc=["annotation","emoji","group","order","version"];Ft=class{constructor({dataSource:n=Sd,locale:e=Dd,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Br(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await Id(this._dbName);Nd(this._dbName,this._clear);let e=this.dataSource;await Ud(n)?await lc(n,e):this._lazyUpdate=dc(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return ui(n),await this.ready(),Ir(await Gd(this._db,n)).map(fn)}async getEmojiBySearchQuery(n){is(n),await this.ready();let e=this._custom.search(n),t=Ir(await qr(this._db,n)).map(fn);return[...e,...t]}async getEmojiByShortcode(n){is(n),await this.ready();let e=this._custom.byShortcode(n);return e||fn(await Vd(this._db,n))}async getEmojiByUnicodeOrName(n){is(n),await this.ready();let e=this._custom.byName(n);return e||fn(await qd(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await yi(this._db,Ht,Or)||0}async setPreferredSkinTone(n){return ui(n),await this.ready(),Yd(this._db,Ht,Or,n)}async incrementFavoriteEmojiCount(n){return is(n),await this.ready(),Xd(this._db,n)}async getTopFavoriteEmoji(n){return ui(n),await this.ready(),(await Jd(this._db,this._custom,n)).map(fn)}set customEmoji(n){this._custom=Br(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await bi(this._dbName)}async delete(){await this._shutdown(),await Bd(this._dbName)}}});function Zr(s){return s.unicode.includes("‍")}function vc(s){let n=ea(s,"#000"),e=ea(s,"#fff");return n&&e&&bc(n,e)}function yc(){let s=Object.entries(uc);try{for(let[n,e]of s)if(vc(n))return e}catch{}finally{}return s[0][1]}function _c(s,n){if(n===0)return s;let e=s.indexOf($c);return e!==-1?s.substring(0,e)+String.fromCodePoint(kc+n-1)+s.substring(e):(s.endsWith(xc)&&(s=s.substring(0,s.length-1)),s+wc+String.fromCodePoint(Tc+n-1))}function Ke(s){s.preventDefault(),s.stopPropagation()}function Ti(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function da(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Ec(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:t,name:a,shortcodes:i,url:r,category:l,annotation:d,id:t||a,skins:o&&e(o)}))}function Pc(s,n,e){let t;Cc?(t=new ResizeObserver(e),t.observe(s)):cs(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function ta(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function na(s,n,e){let t=ta(n);if(!t){if(!_t){_t=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])_t.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(_t),_t.firstChild.nodeValue=s,ta(_t)}finally{_t.remove()}}return t}function Mc(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof _i>"u"&&(_i=na(Ac,n,n));let a=na(o.unicode,i,n)/1.8<_i;Ai.set(o.unicode,a),a||(t=!1)}return t}function Sc(s){return da(s,n=>n)}function Dc(s){s&&(s.scrollTop=0)}function gn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function sa(s){return""+s}function Lc(s){let n=document.createElement("template");return n.innerHTML=s,n}function Nc(s,n){Bc?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function jc(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function zc(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=jc(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&Nc(t,s)}function Hc(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)t.removeAttribute(r);else{let u=a+sa(d)+l;t.setAttribute(r,u)}else{let u;Array.isArray(d)?zc(d,e):d instanceof Element?(u=d,t.replaceWith(u)):t.nodeValue=sa(d),u&&(e.targetNode=u)}}}function Fc(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,u=s.length;d<u;d++){let c=s[d];if(n+=c.slice(a),d===u-1)break;for(let b=0;b<c.length;b++)switch(c.charAt(b)){case"<":{c.charAt(b+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let p=r[r.length-1],h=gn(i,p,()=>[]),m,v,w;if(t){let b=/(\S+)="?([^"=]*)$/.exec(c);m=b[1],v=b[2];let y=/^([^">]*)("?)/.exec(s[d+1]);w=y[1],n=n.slice(0,-1*b[0].length),a=y[0].length}else a=0;let C={attributeName:m,attributeValuePre:v,attributeValuePost:w,expressionIndex:d};h.push(C),!e&&!t&&(n+=" ")}return{template:Lc(n),elementsToBindings:i}}function ia(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Uc(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))ia(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=n.get(++r);a&&ia(a,i,e)}while(i=o.nextNode())}return e}function Wc(s){let{template:n,elementsToBindings:e}=gn(Rc,s,()=>Fc(s)),t=n.cloneNode(!0).content.firstElementChild,o=Uc(t,e);return function(r){return Hc(r,o),t}}function Kc(s){let n=gn(Oc,s,()=>new Map),e=Ic;function t(i,...r){let a=gn(n,i,()=>new Map);return gn(a,e,()=>Wc(i))(r)}function o(i,r,a){return i.map((l,d)=>{let u=e;e=a(l);try{return r(l,d)}finally{e=u}})}return{map:o,html:t}}function Gc(s,n,e,t,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:u,unicodeWithSkin:c}=e,{html:p,map:h}=Kc(n);function m(b,y,B){return h(b,(V,Z)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?Z===n.activeSearchItem:null}" aria-label="${d(V,n.currentSkinTone)}" title="${u(V)}" class="${"emoji"+(y&&Z===n.activeSearchItem?" active":"")+(V.unicode?"":" custom-emoji")}" id="${`${B}-${V.id}`}" style="${V.unicode?null:`--custom-emoji-background: url(${JSON.stringify(V.url)})`}">${V.unicode?c(V,n.currentSkinTone):""}</button>`,V=>`${B}-${V.id}`)}let w=p`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${h(n.skinTones,(b,y)=>p`<div id="skintone-${y}" class="emoji ${y===n.activeSkinTone?"active":""}" aria-selected="${y===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[y]}" aria-label="${n.i18n.skinTones[y]}">${b}</div>`,b=>b)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${h(n.groups,b=>p`<button role="tab" class="nav-button" aria-controls="tab-${b.id}" aria-label="${n.i18n.categories[b.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===b.id}" title="${n.i18n.categories[b.name]}" data-group-id="${b.id}"><div class="nav-emoji emoji">${b.emoji}</div></button>`,b=>b.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${h(n.currentEmojisWithCategories,(b,y)=>p`<div><div id="menu-label-${y}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:b.category?b.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(b.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${n.searchMode?"search-results":null}">${m(b.emojis,n.searchMode,"emo")}</div></div>`,b=>b.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${m(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,C=(b,y)=>{for(let B of s.querySelectorAll(`[${b}]`))y(B,B.getAttribute(b))};if(l){s.appendChild(w);for(let b of["click","focusout","input","keydown","keyup"])C(`data-on-${b}`,(y,B)=>{y.addEventListener(b,t[B])});C("data-ref",(b,y)=>{i[y]=b}),r.addEventListener("abort",()=>{s.removeChild(w)})}C("data-action",(b,y)=>{let B=a.get(y);B||a.set(y,B=new WeakSet),B.has(b)||(B.add(b),o[y](b))})}function Vc(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let d=[...o];o.clear();try{for(let u of d)u()}finally{i=!1,o.size&&(i=!0,us(r))}},a=new Proxy({},{get(d,u){if(e){let c=t.get(u);c||(c=new Set,t.set(u,c)),c.add(e)}return d[u]},set(d,u,c){if(d[u]!==c){d[u]=c;let p=t.get(u);if(p){for(let h of p)o.add(h);i||(i=!0,us(r))}}return!0}}),l=d=>{let u=()=>{let c=e;e=u;try{return d()}finally{e=c}};return u()};return s.addEventListener("abort",()=>{n=!0}),{state:a,createEffect:l}}function Ei(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function qc(s,n,e){{let t=s.closest(".tabpanel"),o=oa.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),oa.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Yc(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=Vc(o),a=new Map;ds(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ds(i,n),ds(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:fc,isRtl:!1,currentGroupIndex:0,groups:wi,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=T=>{s.getElementById(T).focus()},d=T=>s.getElementById(`emo-${T.id}`),u=(T,I)=>{e.rootElement.dispatchEvent(new CustomEvent(T,{detail:I,bubbles:!0,composed:!0}))},c=(T,I)=>T.id===I.id,p=(T,I)=>{let{category:H,emojis:G}=T,{category:ie,emojis:pe}=I;return H!==ie?!1:Ei(G,pe,c)},h=T=>{Ei(i.currentEmojis,T,c)||(i.currentEmojis=T)},m=T=>{i.searchMode!==T&&(i.searchMode=T)},v=T=>{Ei(i.currentEmojisWithCategories,T,p)||(i.currentEmojisWithCategories=T)},w=(T,I)=>I&&T.skins&&T.skins[I]||T.unicode,y={labelWithSkin:(T,I)=>Sc([T.name||w(T,I),T.annotation,...T.shortcodes||Ci].filter(Boolean)).join(", "),titleForEmoji:T=>T.annotation||(T.shortcodes||Ci).join(", "),unicodeWithSkin:w},B={onClickSkinToneButton:et,onEmojiClick:Ge,onNavClick:ee,onNavKeydown:be,onSearchKeydown:W,onSkinToneOptionsClick:Le,onSkinToneOptionsFocusOut:Se,onSkinToneOptionsKeydown:Ee,onSkinToneOptionsKeyup:ye,onSearchInput:Ve},V={calculateEmojiGridStyle:A,updateOnIntersection:x},Z=!0;r(()=>{Gc(s,i,y,B,V,e,o,a,Z),Z=!1}),i.emojiVersion||ki().then(T=>{T||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function T(){let I=!1,H=setTimeout(()=>{I=!0,i.message=i.i18n.loadingMessage},hc);try{await i.database.ready(),i.databaseLoaded=!0}catch(G){console.error(G),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(H),I&&(I=!1,i.message="")}}i.database&&T()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Qr};`}),r(()=>{i.customEmoji&&i.database&&k()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Pi&&(i.groups=Pi):i.groups!==wi&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=wi)}),r(()=>{async function T(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}T()}),r(()=>{i.skinTones=Array(Qr).fill().map((T,I)=>_c(i.skinToneEmoji,I))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function T(){let{database:I}=i,H=(await Promise.all(gc.map(G=>I.getEmojiByUnicodeOrName(G)))).filter(Boolean);i.defaultFavoriteEmojis=H}i.databaseLoaded&&T()});function k(){let{customEmoji:T,database:I}=i,H=T||Ci;I.customEmoji!==H&&(I.customEmoji=H)}r(()=>{async function T(){k();let{database:I,defaultFavoriteEmojis:H,numColumns:G}=i,ie=await I.getTopFavoriteEmoji(G),pe=await X(da([...ie,...H],Ce=>Ce.unicode||Ce.name).slice(0,G));i.currentFavorites=pe}i.databaseLoaded&&i.defaultFavoriteEmojis&&T()});function A(T){Pc(T,o,()=>{{let I=getComputedStyle(e.rootElement),H=parseInt(I.getPropertyValue("--num-columns"),10),G=I.getPropertyValue("direction")==="rtl";i.numColumns=H,i.isRtl=G}})}function x(T){qc(T,o,I=>{for(let{target:H,isIntersecting:G}of I)H.classList.toggle("onscreen",G)})}r(()=>{async function T(){let{searchText:I,currentGroup:H,databaseLoaded:G,customEmoji:ie}=i;if(!G)i.currentEmojis=[],i.searchMode=!1;else if(I.length>=cc){let pe=await J(I);i.searchText===I&&(h(pe),m(!0))}else{let{id:pe}=H;if(pe!==-1||ie&&ie.length){let Ce=await te(pe);i.currentGroup.id===pe&&(h(Ce),m(!1))}}}T()});let P=()=>{cs(()=>Dc(e.tabpanelElement))};r(()=>{let{currentEmojis:T,emojiVersion:I}=i,H=T.filter(G=>G.unicode).filter(G=>Zr(G)&&!Ai.has(G.unicode));if(!I&&H.length)h(T),cs(()=>E(H));else{let G=I?T:T.filter(O);h(G),P()}});function E(T){Mc(T,e.baselineEmoji,d)?P():i.currentEmojis=[...i.currentEmojis]}function O(T){return!T.unicode||!Zr(T)||Ai.get(T.unicode)}async function j(T){let I=i.emojiVersion||await ki();return T.filter(({version:H})=>!H||H<=I)}async function X(T){return Ec(T,i.emojiVersion||await ki())}async function te(T){let I=T===-1?i.customEmoji:await i.database.getEmojiByGroup(T);return X(await j(I))}async function J(T){return X(await j(await i.database.getEmojiBySearchQuery(T)))}r(()=>{}),r(()=>{function T(){let{searchMode:H,currentEmojis:G}=i;if(H)return[{category:"",emojis:G}];let ie=new Map;for(let pe of G){let Ce=pe.category||"",Oe=ie.get(Ce);Oe||(Oe=[],ie.set(Ce,Oe)),Oe.push(pe)}return[...ie.entries()].map(([pe,Ce])=>({category:pe,emojis:Ce})).sort((pe,Ce)=>i.customCategorySorting(pe.category,Ce.category))}let I=T();v(I)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:T}=i;aa(()=>{i.searchText=(T||"").trim(),i.activeSearchItem=-1})});function W(T){if(!i.searchMode||!i.currentEmojis.length)return;let I=H=>{Ke(T),i.activeSearchItem=Ti(H,i.activeSearchItem,i.currentEmojis)};switch(T.key){case"ArrowDown":return I(!1);case"ArrowUp":return I(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Ke(T),je(i.currentEmojis[i.activeSearchItem].id)}}function ee(T){let{target:I}=T,H=I.closest(".nav-button");if(!H)return;let G=parseInt(H.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(ie=>ie.id===G)}function be(T){let{target:I,key:H}=T,G=ie=>{ie&&(Ke(T),ie.focus())};switch(H){case"ArrowLeft":return G(I.previousElementSibling);case"ArrowRight":return G(I.nextElementSibling);case"Home":return G(I.parentElement.firstElementChild);case"End":return G(I.parentElement.lastElementChild)}}async function De(T){let I=await i.database.getEmojiByUnicodeOrName(T),H=[...i.currentEmojis,...i.currentFavorites].find(ie=>ie.id===T),G=H.unicode&&w(H,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(T),{emoji:I,skinTone:i.currentSkinTone,...G&&{unicode:G},...H.name&&{name:H.name}}}async function je(T){let I=De(T);u("emoji-click-sync",I),u("emoji-click",await I)}function Ge(T){let{target:I}=T;if(!I.classList.contains("emoji"))return;Ke(T);let H=I.id.substring(4);je(H)}function $e(T){i.currentSkinTone=T,i.skinTonePickerExpanded=!1,l("skintone-button"),u("skin-tone-change",{skinTone:T}),i.database.setPreferredSkinTone(T)}function Le(T){let{target:{id:I}}=T,H=I&&I.match(/^skintone-(\d)/);if(!H)return;Ke(T);let G=parseInt(H[1],10);$e(G)}function et(T){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Ke(T),cs(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function Ee(T){if(!i.skinTonePickerExpanded)return;let I=async H=>{Ke(T),i.activeSkinTone=H};switch(T.key){case"ArrowUp":return I(Ti(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return I(Ti(!1,i.activeSkinTone,i.skinTones));case"Home":return I(0);case"End":return I(i.skinTones.length-1);case"Enter":return Ke(T),$e(i.activeSkinTone);case"Escape":return Ke(T),i.skinTonePickerExpanded=!1,l("skintone-button")}}function ye(T){if(i.skinTonePickerExpanded)switch(T.key){case" ":return Ke(T),$e(i.activeSkinTone)}}async function Se(T){let{relatedTarget:I}=T;(!I||I.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Ve(T){i.rawSearchText=T.target.value}return{$set(T){ds(i,T)},$destroy(){t.abort()}}}function ra(s){s instanceof Et||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Pi,wi,cc,Qr,aa,uc,hc,pc,fc,gc,la,mc,ea,bc,$i,ki,Ai,xc,wc,$c,kc,Tc,cs,Cc,Ac,_i,_t,Rc,Oc,Ic,Bc,us,oa,Ci,ds,Xc,Jc,Qc,Zc,ca,eu,Et,ua,ha=ms(()=>{xi();Pi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),wi=Pi.slice(1),cc=2,Qr=6,aa=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;uc={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},hc=1e3,pc="🖐️",fc=8,gc=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],la='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',mc=(s,n)=>s<n?-1:s>n?1:0,ea=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${la}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},bc=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};ki=()=>($i||($i=new Promise(s=>aa(()=>s(yc())))),$i),Ai=new Map,xc="️",wc="\uD83C",$c="‍",kc=127995,Tc=57339;cs=requestAnimationFrame,Cc=typeof ResizeObserver=="function";Ac="😀";Rc=new WeakMap,Oc=new WeakMap,Ic=Symbol("un-keyed"),Bc="replaceChildren"in Element.prototype;us=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);oa=new WeakMap;Ci=[],{assign:ds}=Object;Xc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Jc="en",Qc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Zc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',ca=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],eu=`:host{--emoji-font-family:${la}}`,Et=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Zc+eu,this.shadowRoot.appendChild(e),this._ctx={locale:Jc,dataSource:Xc,skinToneEmoji:pc,customCategorySorting:mc,customEmoji:null,i18n:Qc,emojiVersion:null,...n};for(let t of ca)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){ra(this),this._cmp||(this._cmp=Yc(this.shadowRoot,this._ctx))}disconnectedCallback(){ra(this),us(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Ft({locale:n,dataSource:e}))}_dbFlush(){us(()=>this._dbCreate())}},ua={};for(let s of ca)ua[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(Et.prototype,ua);customElements.get("emoji-picker")||customElements.define("emoji-picker",Et)});var pa={};Za(pa,{Database:()=>Ft,Picker:()=>Et});var fa=ms(()=>{ha();xi()});function Fi(s){return{type:"auth",access_token:s}}function Ui(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function Wi(s){let n={type:"subscribe_events"};return s&&(n.event_type=s),n}function bs(s){return{type:"unsubscribe_events",subscription:s}}function Ki(){return{type:"ping"}}function Gi(s,n){return{type:"result",success:!1,error:{code:s,message:n}}}function qi(s){let n={},e=s.split("&");for(let t=0;t<e.length;t++){let o=e[t].split("="),i=decodeURIComponent(o[0]),r=o.length>1?decodeURIComponent(o[1]):void 0;n[i]=r}return n}var Yi=(s,n,e,t)=>{let[o,i,r]=s.split(".",3);return Number(o)>n||Number(o)===n&&(t===void 0?Number(i)>=e:Number(i)>e)||t!==void 0&&Number(o)===n&&Number(i)===e&&Number(r)>=t};var Pn=!1,tl="auth_required",nl="auth_invalid",sl="auth_ok";function Ji(s){if(!s.auth)throw 4;let n=s.auth,e=n.expired?n.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,t=n.wsUrl;Pn&&console.log("[Auth phase] Initializing",t);function o(i,r,a){Pn&&console.log("[Auth Phase] New connection",t);let l=new WebSocket(t),d=!1,u=()=>{if(l.removeEventListener("close",u),d){a(2);return}if(i===0){a(1);return}let h=i===-1?-1:i-1;setTimeout(()=>o(h,r,a),1e3)},c=async h=>{try{n.expired&&await(e||n.refreshAccessToken()),l.send(JSON.stringify(Fi(n.accessToken)))}catch(m){d=m===2,l.close()}},p=async h=>{let m=JSON.parse(h.data);switch(Pn&&console.log("[Auth phase] Received",m),m.type){case nl:d=!0,l.close();break;case sl:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",u),l.removeEventListener("error",u),l.haVersion=m.ha_version,Yi(l.haVersion,2022,9)&&l.send(JSON.stringify(Ui())),r(l);break;default:Pn&&m.type!==tl&&console.warn("[Auth phase] Unhandled message",m)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",u),l.addEventListener("error",u)}return new Promise((i,r)=>o(s.setupRetry,i,r))}var Vt=!1,An=class{constructor(n,e){this._handleMessage=t=>{let o=JSON.parse(t.data);Array.isArray(o)||(o=[o]),o.forEach(i=>{Vt&&console.log("Received",i);let r=this.commands.get(i.id);switch(i.type){case"event":r?r.callback(i.event):(console.warn(`Received event for unknown subscription ${i.id}. Unsubscribing.`),this.sendMessagePromise(bs(i.id)).catch(a=>{Vt&&console.warn(` Error unsubsribing from unknown subscription ${i.id}`,a)}));break;case"result":r&&(i.success?(r.resolve(i.result),"subscribe"in r||this.commands.delete(i.id)):(r.reject(i.error),this.commands.delete(i.id)));break;case"pong":r?(r.resolve(),this.commands.delete(i.id)):console.warn(`Received unknown pong response ${i.id}`);break;default:Vt&&console.warn("Unhandled message",i)}})},this._handleClose=async()=>{let t=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,t.forEach(r=>{"subscribe"in r||r.reject(Gi(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let o=Object.assign(Object.assign({},this.options),{setupRetry:0}),i=r=>{setTimeout(async()=>{if(!this.closeRequested){Vt&&console.log("Trying to reconnect");try{let a=await o.createSocket(o);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):i(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),i(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(n)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(n){this.socket=n,this.haVersion=n.haVersion,n.addEventListener("message",this._handleMessage),n.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(o=>{"subscribe"in o&&o.subscribe&&o.subscribe().then(i=>{o.unsubscribe=i,o.resolve()})}));let t=this._queuedMessages;if(t){this._queuedMessages=void 0;for(let o of t)o.resolve()}this.fireEvent("ready")}addEventListener(n,e){let t=this.eventListeners.get(n);t||(t=[],this.eventListeners.set(n,t)),t.push(e)}removeEventListener(n,e){let t=this.eventListeners.get(n);if(!t)return;let o=t.indexOf(e);o!==-1&&t.splice(o,1)}fireEvent(n,e){(this.eventListeners.get(n)||[]).forEach(t=>t(this,e))}suspendReconnectUntil(n){this.suspendReconnectPromise=n}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(n=!1){if(this.socket){if(!n){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(n,e){return this.subscribeMessage(n,Wi(e))}ping(){return this.sendMessagePromise(Ki())}sendMessage(n,e){if(!this.connected)throw 3;if(Vt&&console.log("Sending",n),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(n)});return}e||(e=this._genCmdId()),n.id=e,this.socket.send(JSON.stringify(n))}sendMessagePromise(n){return new Promise((e,t)=>{if(this._queuedMessages){this._queuedMessages.push({reject:t,resolve:async()=>{try{e(await this.sendMessagePromise(n))}catch(i){t(i)}}});return}let o=this._genCmdId();this.commands.set(o,{resolve:e,reject:t}),this.sendMessage(n,o)})}async subscribeMessage(n,e,t){if(this._queuedMessages&&await new Promise((i,r)=>{this._queuedMessages.push({resolve:i,reject:r})}),t?.preCheck&&!await t.preCheck())throw new Error("Pre-check failed");let o;return await new Promise((i,r)=>{let a=this._genCmdId();o={resolve:i,reject:r,callback:n,subscribe:t?.resubscribe!==!1?()=>this.subscribeMessage(n,e,t):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(bs(a)),this.commands.delete(a)}},this.commands.set(a,o);try{this.sendMessage(e,a)}catch{}}),()=>o.unsubscribe()}_genCmdId(){return++this.commandId}};var il=()=>`${location.protocol}//${location.host}/`,ol=s=>s*1e3+Date.now();function rl(){let{protocol:s,host:n,pathname:e,search:t}=location;return`${s}//${n}${e}${t}`}function al(s,n,e,t){let o=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return n!==null&&(o+=`&client_id=${encodeURIComponent(n)}`),t&&(o+=`&state=${encodeURIComponent(t)}`),o}function ll(s,n,e,t){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=al(s,n,e,t)}async function eo(s,n,e){let t=typeof location<"u"&&location;if(t&&t.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let o=new FormData;n!==null&&o.append("client_id",n),Object.keys(e).forEach(a=>{o.append(a,e[a])});let i=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:o});if(!i.ok)throw i.status===400||i.status===403?2:new Error("Unable to fetch tokens");let r=await i.json();return r.hassUrl=s,r.clientId=n,r.expires=ol(r.expires_in),r}function Zi(s,n,e){return eo(s,n,{code:e,grant_type:"authorization_code"})}function dl(s){return btoa(JSON.stringify(s))}function cl(s){return JSON.parse(atob(s))}var vs=class{constructor(n,e){this.data=n,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let n=await eo(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});n.refresh_token=this.data.refresh_token,this.data=n,this._saveTokens&&this._saveTokens(n)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let n=new FormData;n.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:n}),this._saveTokens&&this._saveTokens(null)}};async function to(s={}){let n,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let t=s.clientId!==void 0?s.clientId:il(),o=s.limitHassInstance===!0;if(s.authCode&&e&&(n=await Zi(e,t,s.authCode),s.saveTokens&&s.saveTokens(n)),!n){let i=qi(location.search.substr(1));if("auth_callback"in i){let r=cl(i.state);if(o&&(r.hassUrl!==e||r.clientId!==t))throw 6;n=await Zi(r.hassUrl,r.clientId,i.code),s.saveTokens&&s.saveTokens(n)}}if(!n&&s.loadTokens&&(n=await s.loadTokens()),n&&(e===void 0||n.hassUrl===e))return new vs(n,s.saveTokens);if(e===void 0)throw 4;return ll(e,t,s.redirectUrl||rl(),dl({hassUrl:e,clientId:t})),new Promise(()=>{})}async function no(s){let n=Object.assign({setupRetry:0,createSocket:Ji},s),e=await n.createSocket(n);return new An(e,n)}function U(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function qe(s){let n=Math.floor(Math.round(s)/60)%24;return`${U(s)} ${n<12?"AM":"PM"}`}function io(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function ct(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function Mn(s){return s?`${ct(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Xt(s){return s?`${ct(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function Sn(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var ul=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),hl=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),pl=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),fl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function qt(s){return new Date(`${s}T12:00:00Z`)}function Ne(s){let n=qt(s);return`${ul.format(n)}, ${pl.format(n)}`}function Mt(s){return fl.format(qt(s))}function ge(s){return hl.format(qt(s))}function He(s,n){return Math.round((qt(n).getTime()-qt(s).getTime())/864e5)}function Yt(s,n=new Date){let e=gl(s);if(!e)return Yt("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var so=new Map;function gl(s){let n=so.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return so.set(s,n),n}function ys(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=Yt(e,s),i=Yt(e,n).date;return o.date===i?`at ${qe(o.minutes)}`:`on ${ge(o.date)} at ${qe(o.minutes)}`}var ae=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function ao(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function lo(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var st="mydashlight",ml=7,xs=3e4,oo=3e4;function Dn(s){if(s instanceof ae)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new ae(String(n.code??"error"),n.message)}return typeof s=="number"?new ae("connection_lost","Lost the connection to Home Assistant."):new ae("error",String(s))}function ro(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new ae("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Jt=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.type=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},Ln=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new ae("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new Jt(this.conn,`${st}/rides/subscribe`,n=>{n.plan?this.emit(n.plan):this.fail(new ae("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},xs),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await ro(this.conn.sendMessagePromise({type:"call_service",domain:st,service:"get_plan",service_data:{days:ml},return_response:!0}),oo);this.emit(n.response)}catch(n){this.fail(Dn(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:st,service:n,service_data:e})}catch(t){throw Dn(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:st,service:n,service_data:e,return_response:!0})}catch(o){throw Dn(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i,r,a){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i,...r!=null?{arrive_early:r}:{},...a!=null?{built_in:a}:{}}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:Sn(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:Sn(e),scope:t})}setActualStart(n,e,t){return this.call("set_actual_start",e==null?{event:n,scope:t}:{event:n,time:Sn(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let a=await ro(this.conn.sendMessagePromise({type:"call_service",domain:st,service:"get_chores",service_data:{},return_response:!0}),oo);if(e)return;t=!0,n(a.response??null)}catch{!e&&!t&&n(null)}},i=new Jt(this.conn,`${st}/chores/subscribe`,a=>{e||(t=!0,n(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},xs);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Jt(this.conn,`${st}/lunch/subscribe`,r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},xs);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:st,service:n,service_data:e})}catch(t){throw Dn(t)}}};var Rn=globalThis,On=Rn.ShadowRoot&&(Rn.ShadyCSS===void 0||Rn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ws=Symbol(),co=new WeakMap,Qt=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==ws)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(On&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=co.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&co.set(e,n))}return n}toString(){return this.cssText}},uo=s=>new Qt(typeof s=="string"?s:s+"",void 0,ws),ut=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Qt(e,s,ws)},ho=(s,n)=>{if(On)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=Rn.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},$s=On?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return uo(e)})(s):s;var{is:bl,defineProperty:vl,getOwnPropertyDescriptor:yl,getOwnPropertyNames:xl,getOwnPropertySymbols:wl,getPrototypeOf:$l}=Object,In=globalThis,po=In.trustedTypes,kl=po?po.emptyScript:"",Tl=In.reactiveElementPolyfillSupport,Zt=(s,n)=>s,ks={toAttribute(s,n){switch(n){case Boolean:s=s?kl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},go=(s,n)=>!bl(s,n),fo={attribute:!0,type:String,converter:ks,reflect:!1,useDefault:!1,hasChanged:go};Symbol.metadata??=Symbol("metadata"),In.litPropertyMetadata??=new WeakMap;var Ye=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=fo){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&vl(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=yl(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??fo}static _$Ei(){if(this.hasOwnProperty(Zt("elementProperties")))return;let n=$l(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Zt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zt("properties"))){let e=this.properties,t=[...xl(e),...wl(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift($s(o))}else n!==void 0&&e.push($s(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ho(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:ks).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ks;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??go)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Ye.elementStyles=[],Ye.shadowRootOptions={mode:"open"},Ye[Zt("elementProperties")]=new Map,Ye[Zt("finalized")]=new Map,Tl?.({ReactiveElement:Ye}),(In.reactiveElementVersions??=[]).push("2.1.2");var _s=globalThis,mo=s=>s,Bn=_s.trustedTypes,bo=Bn?Bn.createPolicy("lit-html",{createHTML:s=>s}):void 0,Es="$lit$",Xe=`lit$${Math.random().toFixed(9).slice(2)}$`,Cs="?"+Xe,_l=`<${Cs}>`,ft=document,tn=()=>ft.createComment(""),nn=s=>s===null||typeof s!="object"&&typeof s!="function",Ps=Array.isArray,ko=s=>Ps(s)||typeof s?.[Symbol.iterator]=="function",Ts=`[ 	
\f\r]`,en=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,vo=/-->/g,yo=/>/g,ht=RegExp(`>|${Ts}(?:([^\\s"'>=/]+)(${Ts}*=${Ts}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xo=/'/g,wo=/"/g,To=/^(?:script|style|textarea|title)$/i,As=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),f=As(1),de=As(2),xh=As(3),Je=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),$o=new WeakMap,pt=ft.createTreeWalker(ft,129);function _o(s,n){if(!Ps(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return bo!==void 0?bo.createHTML(n):n}var Eo=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=en;for(let a=0;a<e;a++){let l=s[a],d,u,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,u=r.exec(l),u!==null);)p=r.lastIndex,r===en?u[1]==="!--"?r=vo:u[1]!==void 0?r=yo:u[2]!==void 0?(To.test(u[2])&&(o=RegExp("</"+u[2],"g")),r=ht):u[3]!==void 0&&(r=ht):r===ht?u[0]===">"?(r=o??en,c=-1):u[1]===void 0?c=-2:(c=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?ht:u[3]==='"'?wo:xo):r===wo||r===xo?r=ht:r===vo||r===yo?r=en:(r=ht,o=void 0);let h=r===ht&&s[a+1].startsWith("/>")?" ":"";i+=r===en?l+_l:c>=0?(t.push(d),l.slice(0,c)+Es+l.slice(c)+Xe+h):l+Xe+(c===-2?a:h)}return[_o(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},sn=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,a=n.length-1,l=this.parts,[d,u]=Eo(n,e);if(this.el=s.createElement(d,t),pt.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=pt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(Es)){let p=u[r++],h=o.getAttribute(c).split(Xe),m=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:m[2],strings:h,ctor:m[1]==="."?jn:m[1]==="?"?zn:m[1]==="@"?Hn:mt}),o.removeAttribute(c)}else c.startsWith(Xe)&&(l.push({type:6,index:i}),o.removeAttribute(c));if(To.test(o.tagName)){let c=o.textContent.split(Xe),p=c.length-1;if(p>0){o.textContent=Bn?Bn.emptyScript:"";for(let h=0;h<p;h++)o.append(c[h],tn()),pt.nextNode(),l.push({type:2,index:++i});o.append(c[p],tn())}}}else if(o.nodeType===8)if(o.data===Cs)l.push({type:2,index:i});else{let c=-1;for(;(c=o.data.indexOf(Xe,c+1))!==-1;)l.push({type:7,index:i}),c+=Xe.length-1}i++}}static createElement(n,e){let t=ft.createElement("template");return t.innerHTML=n,t}};function gt(s,n,e=s,t){if(n===Je)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=nn(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=gt(s,o._$AS(s,n.values),o,t)),n}var Nn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??ft).importNode(e,!0);pt.currentNode=o;let i=pt.nextNode(),r=0,a=0,l=t[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new St(i,i.nextSibling,this,n):l.type===1?d=new l.ctor(i,l.name,l.strings,this,n):l.type===6&&(d=new Fn(i,this,n)),this._$AV.push(d),l=t[++a]}r!==l?.index&&(i=pt.nextNode(),r++)}return pt.currentNode=ft,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},St=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=gt(this,n,e),nn(n)?n===$||n==null||n===""?(this._$AH!==$&&this._$AR(),this._$AH=$):n!==this._$AH&&n!==Je&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):ko(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==$&&nn(this._$AH)?this._$AA.nextSibling.data=n:this.T(ft.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=sn.createElement(_o(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Nn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=$o.get(n.strings);return e===void 0&&$o.set(n.strings,e=new sn(n)),e}k(n){Ps(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(tn()),this.O(tn()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=mo(n).nextSibling;mo(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},mt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=$,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=$}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=gt(this,n,e,0),r=!nn(n)||n!==this._$AH&&n!==Je,r&&(this._$AH=n);else{let a=n,l,d;for(n=i[0],l=0;l<i.length-1;l++)d=gt(this,a[t+l],e,l),d===Je&&(d=this._$AH[l]),r||=!nn(d)||d!==this._$AH[l],d===$?n=$:n!==$&&(n+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(n)}j(n){n===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},jn=class extends mt{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===$?void 0:n}},zn=class extends mt{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==$)}},Hn=class extends mt{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=gt(this,n,e,0)??$)===Je)return;let t=this._$AH,o=n===$&&t!==$||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==$&&(t===$||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Fn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){gt(this,n)}},Co={M:Es,P:Xe,A:Cs,C:1,L:Eo,R:Nn,D:ko,V:gt,I:St,H:mt,N:zn,U:Hn,B:jn,F:Fn},El=_s.litHtmlPolyfillSupport;El?.(sn,St),(_s.litHtmlVersions??=[]).push("3.3.3");var Po=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new St(n.insertBefore(tn(),i),i,void 0,e??{})}return o._$AI(s),o};var Ms=globalThis,Ie=class extends Ye{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Po(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Je}};Ie._$litElement$=!0,Ie.finalized=!0,Ms.litElementHydrateSupport?.({LitElement:Ie});var Cl=Ms.litElementPolyfillSupport;Cl?.({LitElement:Ie});(Ms.litElementVersions??=[]).push("4.2.2");var Ao={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Mo=s=>(...n)=>({_$litDirective$:s,values:n}),Un=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Pl}=Co,So=s=>s;var Do=()=>document.createComment(""),Dt=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(Do(),o),r=t.insertBefore(Do(),o);e=new Pl(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=So(l).nextSibling;So(t).insertBefore(l,o),l=d}}}return e},it=(s,n,e=s)=>(s._$AI(n,e),s),Al={},Lo=(s,n=Al)=>s._$AH=n,Ro=s=>s._$AH,Wn=s=>{s._$AR(),s._$AA.remove()};var Oo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},Fe=Mo(class extends Un{constructor(s){if(super(s),s.type!==Ao.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let a of s)o[r]=t?t(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=Ro(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,u,c=0,p=o.length-1,h=0,m=i.length-1;for(;c<=p&&h<=m;)if(o[c]===null)c++;else if(o[p]===null)p--;else if(a[c]===r[h])l[h]=it(o[c],i[h]),c++,h++;else if(a[p]===r[m])l[m]=it(o[p],i[m]),p--,m--;else if(a[c]===r[m])l[m]=it(o[c],i[m]),Dt(s,l[m+1],o[c]),c++,m--;else if(a[p]===r[h])l[h]=it(o[p],i[h]),Dt(s,o[c],o[p]),p--,h++;else if(d===void 0&&(d=Oo(r,h,m),u=Oo(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=u.get(r[h]),w=v!==void 0?o[v]:null;if(w===null){let C=Dt(s,o[c]);it(C,i[h]),l[h]=C}else l[h]=it(w,i[h]),Dt(s,o[c],w),o[v]=null;h++}else Wn(o[p]),p--;else Wn(o[c]),c++;for(;h<=m;){let v=Dt(s,l[m+1]);it(v,i[h]),l[h++]=v}for(;c<=p;){let v=o[c++];v!==null&&Wn(v)}return this.ut=r,Lo(s,l),Je}});var Kn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function ue(s){return Kn[(s%Kn.length+Kn.length)%Kn.length]}var Gn="#23272E",Ss="35,39,46";function Lt(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function Bo(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let a=Lt(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;t.push(Ml(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:t,items:o}}function Ml(s,n,e,t){let o={text:t,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:n,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function No(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function Vn(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function on(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function Io(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${ge(t)} `:"";return o==null?ge(t):`${i}${U(o)}`}function jo(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${Io(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${Io(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function zo(s){let n=[s.date!==s.was_date?`${ge(s.date)} ${s.start==null?"":U(s.start)}`.trim():s.start==null?"":U(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}var Ds=3,dn=36,Ls=12,Rs=8,Ho=30,Ue=16,rn=100,Rt=60,Sl=120,Fo=44,Uo=20,Dl=45,Ll=30,Wo=20,zs=10,qn=30,Hs=10,Rl=150,Ol=150,Xn=1;function Qo(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??dn}function Il(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var Bl=26,Zo=4;function Ws(s,n){let e=Math.max(Rl,Ol/Xn);return Math.ceil(Rt+Math.max(0,s-1)*zs+qn+Math.max(0,n-1)*Hs+e*(s+Xn*n))}function ke(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function le(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function er(s,n){let e=s.who?.[n.event_id]?.people??[],t=n.own??n.kid;if(!e.includes(t))return null;let o=e.filter(r=>r!==t),i=ke(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function Te(s){return new Map(ke(s).map((n,e)=>[n,ue(e)]))}function we(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function me(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function Ks(s,n){return n==="none"?"Not needed":le(s).includes(n)?me(s,n):n}function Qn(s){let n=Math.min(s.actual_start??s.start,s.end),e=Math.max(n,s.actual_end??s.end),t=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:n,end:e,there:t!==n?t:null,leave:o!==e&&o>n?o:null}}function Gs(s){let n=Qn(s).there;return n!=null?` · arrive ${U(n)}`:""}function Nl(s){let n=Qn(s).leave;return n!=null?` · leave ${U(n)}`:""}function Jn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${U(s.end)}`;if(s.end>=1440)return`From ${U(s.start)}`}let n=Qn(s);return`${U(n.start)}–${U(n.end)}`}function Ot(s,n){return n.own?me(s,n.own):we(s,n.kid)}var We={color:Gn,rgb:Ss,ink:Gn};function tr(s,n){return n.own?We:Te(s).get(n.kid)??ue(0)}function jl(s,n){let e=ke(s);return n.along.map(t=>e.includes(t)?we(s,t):me(s,t))}function It(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function zl(s,n){let e=ke(s),t=le(s).filter(a=>n.includes(a)),o=e.filter(a=>n.includes(a)),i=e.length>1&&o.length===e.length;if(i&&t.length===le(s).length)return"Everyone";let r=[...t.map(a=>me(s,a)),...i?["the kids"]:o.map(a=>we(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Hl(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function Yn(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function Os(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(Yn(n,t.from)),e.push(Yn(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(Yn(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Fl(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let a=t.findIndex(l=>l<=r.s);a<0?(a=t.length,t.push(r.en)):t[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),n}function Ul(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function Wl(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function nr(s,n){return Ul(s.anchors,n)}function Vs(s,n){return Wl(s.anchors,n)}function Kl(s,n){let e=ke(s),t=le(s),o=Math.max(n,Ws(e.length,t.length)),r=(o-Rt-Math.max(0,e.length-1)*zs-qn-Math.max(0,t.length-1)*Hs)/(e.length+Xn*t.length||1),a=Math.floor(r),l=Math.floor(r*Xn),d=s.whole_week??s.days,u=new Map;for(let v of d)for(let w of v.events)for(let C of w.own?w.along:[w.kid]){let b=u.get(C)??[];b.some(y=>y.event_id===w.event_id&&y.calendar_id===w.calendar_id)||b.push(w),u.set(C,b)}let c=Te(s),p=[],h=Rt;e.forEach((v,w)=>{let C=u.get(v)??[],b=s.days.some(y=>y.events.some(B=>B.kid===v&&(B.sides.includes("drop")&&B.drop===""||B.sides.includes("pick")&&B.pick==="")));p.push({id:v,kind:"kid",x:h,w:a,name:we(s,v),dot:c.get(v).color,rgb:c.get(v).rgb,sub:b?"Needs a ride":`${C.length} this week`,subWarn:b}),h+=a+(w<e.length-1?zs:0)});let m=h+qn/2;return h+=qn,t.forEach((v,w)=>{let C=0,b=0;for(let y of d){let B=y.drivers[v];B&&(C+=B.outings.length,b+=B.drive??0)}p.push({id:v,kind:"driver",x:h,w:l,name:me(s,v),dot:Gn,rgb:Ss,sub:`${C} ${C===1?"trip":"trips"} this week · ${ct(b)} driving`,subWarn:!1}),h+=l+(w<t.length-1?Hs:0)}),{columns:p,sepX:m,width:o}}function Gl(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Ko(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${U(s.start)}`:e||!n?`${s.title} until ${U(s.end)}`:`${s.title} ${U(s.start)}–${U(s.end)}`}function qs(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Ys(s,n){let e=He(n,s);return e===0?"Today":e===1?"Tomorrow":""}function he(s,n=0){return s==null||!Number.isFinite(s)?n:s}var Fs=null;function sr(s){Fs=s}var an='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',ot={title:`800 14.5px ${an}`,time:`400 12px ${an}`,line:`600 12px ${an}`,stop:`400 12px ${an}`,lead:`700 13px ${an}`};function Vl(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=t?i+=1+a:(o++,i=a);i>t;)o++,i-=t}return o}function ql(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=t(l,e);if(d==null)return null;if(d<=n){r=l;continue}r&&i++;let u=t(a,e);if(u==null)return null;u>n&&(i+=Math.ceil(u/n)-1),r=a}return i}function vt(s,n,e=7,t){if(t&&Fs){let o=ql(s,n-.5,t,Fs);if(o!=null)return o}return Vl(s,n,e)}var ir=25,Yl=15,or=3;function Go(s){return Math.max(0,Math.min(or,Math.floor((s-ir)/Yl)))}var Xl=ir+2,Is=5,Bs=6,Ns=14;function Us(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function Vo(s){let n=s.home??"Home";if(!Us(s.lines,n))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function js(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(a=>(a.start??1/0)<=t&&t<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var ln="🚗";function qo(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var Yo={muted:0,normal:1,pending:2,problem:3};function Jl(s){let{drop:n,pick:e}=s,t=n?qo(n.text,"drop"):null,o=e?qo(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((l,d)=>d&&(Yo[d.tone]??1)>(Yo[l]??1)?d.tone:l,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${ln} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let l=`${ln} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${l} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${ln} ${a.join(" · ")}`,tone:i},pick:null}}function Ql(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Zl=5,ed=13;function td(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*Zl;i+=vt(s.title,o-(e.noted?ed:0),9,ot.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+vt(r,o,6.6,s.inline?ot.line:ot.time)*16,s.drop&&!s.inline&&(i+=1+vt(s.drop.text,o,7,ot.line)*16),s.pick&&(i+=2+vt(s.pick.text,o,7,ot.line)*16),s.flag&&(i+=2+vt(s.flag.text,o,7,ot.line)*16),Math.ceil(i)+1}function Xo(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function Jo(s,n,e="Home"){let t=o=>o.replace(/ /gu," ");return n?`${t(s)} · ${t(`${e!=="Home"?e:"home"} ${n}`)}`:t(s)}var nd=15;function sd(s,n,e="",t=0){let o=s.reduce((r,a)=>r+vt(a,n-20,7,ot.stop),0);return 12+(e?vt(e,n-20-t*nd,7.5,ot.lead):1)*16+s.length+o*16+1}function rr(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:a}=Kl(s,e),l=new Map(i.map(b=>[b.id,b])),d=ke(s),u=le(s),c=[...d,...u],p=Te(s),h=Hl(s),m=b=>we(s,b),v=b=>me(s,b),w={mode:n,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},C=0;return s.days.forEach((b,y)=>{let B=y*1440,V=Bo(s,b,d),Z=V.events.length?{...b,events:[...b.events,...V.events],kids:Object.fromEntries([...new Set([...Object.keys(b.kids),...Object.keys(V.items)])].map(g=>[g,{name:b.kids[g]?.name??we(s,g),items:[...b.kids[g]?.items??[],...V.items[g]??[]]}]))}:b,k=new Map(Z.events.map(g=>[g.id,g])),A=g=>g&&k.has(g)?{day:b.date,event:g}:null,x=qs(b),P=b.events.length,E=Ys(b.date,t.date),O=Ne(b.date),j=(P?`${P} ${P===1?"activity":"activities"}${b.done?" left":""}`:b.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),X=ud(s,b,p,a,a-Il(O,E,j));w.dayHeads.push({date:b.date,y:C,label:O,tag:E,sub:j,warn:x>0,h:dn+(X&&X.h?X.h+Zo+2:0),allDay:X?.chips??[],inline:X?.inline??0}),w.anchors.push({t:B,y:C});let te=w.dayHeads[w.dayHeads.length-1],J=C+te.h+Ls,W=u.flatMap(g=>b.drivers[g]?.outings??[]);if(!P&&!W.length&&!V.events.length){w.empties.push({key:b.date,y:J,text:b.done?"Nothing else today":"Nothing planned"}),C=J+40,w.anchors.push({t:B+1439,y:C});return}let ee=(g,M,L=g.kid)=>{let _=!!g.own&&L===g.own,F=!!g.own&&L!==g.own,D=_?v(L):m(L),q=F?{drop:{text:`${M?`${ln} `:""}With ${v(g.own)}`,tone:g.attending===!1?"muted":"normal"},pick:null}:M&&!g.own&&!g.outside?Jl(g.lines):g.lines,K=_?jl(s,g):[],z=(g.takes!=null?`${g.takes} min, any time ${U(g.start)}–${U(g.end)}`:Jn(g)+Gs(g)+Nl(g))+(K.length?` · with ${It(K)}`:""),_e=on(s,g);return{who:D,mine:_,title:g.outside?g.title:Gl(g.title,D),time:z,drop:q.drop,pick:q.pick,inline:M&&Ql(q,g.attending===!1),flag:_e?jo(_e):null}},be=(g,M,L,_)=>td(ee(g,!0,L),M,{noted:!!g.notes,clash:_}),De=(g,M,L,_,F,D,q,K=g.kid)=>{let z=ee(g,q,K),_e=z.mine?We:p.get(K)??ue(0),ne=z.who,S={drop:z.drop,pick:z.pick};return{key:`${b.date}|card|${g.id}`+(g.own?`|${K}`:""),x:M,y:L,w:_,h:F,target:{day:b.date,event:g.id},event:g,color:_e,kidName:ne,clash:D,stayed:!g.own&&g.stay&&u.includes(g.drop),skipped:g.attending===!1,title:z.title,time:z.time,drop:S.drop,pick:S.pick,showDrop:!!S.drop&&(q||F>=56),showPick:!!S.pick&&(q||F>=74),wrap:q,inline:z.inline,flag:z.flag??null,outside:!!g.outside,aria:`${ne}, ${g.title} ${g.takes!=null?`any time from ${U(g.start)} to ${U(g.end)}`:Jn(g).replace("–"," to ")}. `+(g.attending===!1&&!S.drop?"Not attending. ":"")+[S.drop,S.pick].filter(se=>!!se).map(se=>se.text).join(". ")}},je=g=>{let M=b.rides[g];return M?(b.drivers[M.driver]?.segments??[]).filter(_=>_.type!=="home"&&_.kids.includes(M.kid)&&he(_.start)>=he(M.start)&&he(_.end)<=he(M.end)):[]},Ge=g=>{let M=b.rides[g];if(!M)return null;let L=M.serves.find(_=>k.get(_)?.kid===M.kid);return A(L??M.serves[0])},$e=(g,M)=>{if(M.event)return M;let L=b.events.find(_=>_.own&&_.own!==g&&_.along.includes(g)&&_.title===M.title);return L?{...M,title:`${M.title} with ${v(L.own)}`}:M},Le=g=>{if(g.takes==null)return[g.start,g.end];let M=g.planned??g.start;return[M,M+g.takes]},et=new Map;for(let g of b.issues)g.level!=="problem"||!g.event||(g.kind==="late"&&et.set(g.event,`${Math.round(he(g.minutes))} min late`),g.kind==="waiting"&&et.set(`${g.event}|pick`,`Waits ${Math.round(he(g.minutes))} min`));if(!o){let g=1/0,M=-1/0;for(let S of Z.events)S.start<=0&&S.end>=1440||(S.start>0?g=Math.min(g,S.start-20,S.arrive_by!=null?S.arrive_by-10:1/0):g=Math.min(g,S.end-30),S.end<1440?M=Math.max(M,S.end+20):M=Math.max(M,S.start+30));for(let S of W)S.start!=null&&(g=Math.min(g,S.start)),S.end!=null&&(M=Math.max(M,S.end));let L=b.from;L!=null&&Number.isFinite(g)&&g<L+60?g=L-15:b.date===t.date&&Number.isFinite(g)&&t.minutes>g-60&&t.minutes<M&&(g=Math.min(g,t.minutes-15));let _=Number.isFinite(g)?Math.floor((g-5)/30)*30:900,F=Math.max(Number.isFinite(M)?Math.ceil((M+5)/30)*30:960,_+60),D=S=>L!=null&&he(S)<=_,q=S=>L!=null&&he(S)<_,K=od(id(Z,u,Le,b.date===t.date?t.minutes:null),_,F),z=S=>Math.round(J+rd(Math.max(_,Math.min(F,S))-_,K,_));w.anchors.push({t:B+_,y:z(_)});for(let S of K)w.anchors.push({t:B+S.from,y:z(S.from)},{t:B+S.to,y:z(S.to)}),w.folds.push({key:`${b.date}|fold|${S.from}`,y:z(S.from),h:z(S.to)-z(S.from),from:S.from,to:S.to,label:ad(S.to-S.from)});w.anchors.push({t:B+F,y:z(F)});let _e=(S,se)=>K.some(ce=>se?S>=ce.from&&S<=ce.to:S>ce.from&&S<ce.to);for(let S of d){let se=l.get(S),ce=p.get(S),tt=(Z.kids[S]?.items??[]).filter(R=>R.start!=null&&R.end!=null&&!D(R.end)).map(R=>({item:R,s:he(R.start),en:he(R.end)})),Pe=[];for(let R of Fl(tt)){let Y=se.w/R.cols,Q=Math.round(se.x+R.col*Y),oe=Math.round(Y-(R.cols>1?4:0)),Re=z(R.s),re=R.item;if(re.type==="act"){let ze=k.get(re.event??"");if(!ze)continue;let fs=Qn(ze),_n=ze.takes!=null?R.s:Math.min(Math.max(R.s,fs.start),R.en),Ja=ze.takes!=null?R.en:Math.max(_n,Math.min(R.en,fs.end)),nt=z(_n),En=Math.max(30,z(Ja)-nt),Pt=De(ze,Q,nt,oe,En,re.clash,!1,S);Pt.layer=rn,Pt.cut=q(R.s),w.cards.push(Pt);let Cn=fs.there??_n;if(_n-Cn>=5&&!Pt.cut){let gs=z(Cn),Hi={key:`${b.date}|prep|${ze.id}`,x:Q,y:gs,w:oe,h:nt-gs+Ue,color:ce,label:`Arrive by ${U(Cn)}`,layer:rn-1};w.preps.push(Hi),Pe.push({s:Cn,en:R.en,top:gs,bottom:nt+En,x:Q,w:oe,prep:Hi,card:Pt})}else Pe.push({s:R.s,en:R.en,top:nt,bottom:nt+En,x:Q,w:oe,card:Pt});let ji=et.get(ze.id);ji&&w.marks.push({key:`${b.date}|late|${ze.id}`,x:Q+oe-4,y:nt+4,text:ji,right:!0});let zi=et.get(`${ze.id}|pick`);zi&&w.marks.push({key:`${b.date}|wait|${ze.id}`,x:Q+4,y:nt+En+2,text:zi,right:!1});continue}let fe=b.rides[re.ride??-1];if(!fe)continue;let ve=Math.max(22,z(R.en)-Re),dt=Os(je(fe.index),js(h,b,fe.driver,fe.start??void 0)),Gt=v(fe.driver),Bi={key:`${b.date}|ride|${fe.index}`,x:Q,y:Re,w:oe,h:ve,target:Ge(fe.index),l1:`${fe.own?"In":"Along in"} ${Gt}’s car`,l2:dt.join(" → "),show2:Go(ve)>0,lines2:Go(ve),dashed:!fe.own,clash:re.clash,aria:`${m(S)} ${fe.own?"in":"riding along in"} ${Gt}’s car, ${U(he(fe.start))} to ${U(he(fe.end))}: ${dt.join(" to ")}`};w.rides.push(Bi);let Ni=l.get(fe.driver),ps=null;Ni&&(ps={key:`${b.date}|band|${fe.index}`,x:Q+oe,y:Re,w:Math.max(0,Ni.x+8-(Q+oe)),h:ve,color:ce},w.bands.push(ps)),Pe.push({s:R.s,en:R.en,top:Re,bottom:Re+ve,x:Q,w:oe,ride:Bi,band:ps})}let Tn=R=>R.ride?.layer??(R.prep?rn-1:rn),Kt=(R,Y,Q,oe)=>{Q>Ue&&w.links.push({key:`${R.key}|link`,x:R.x,y:Y,w:R.w,h:Q,color:ce,layer:oe})},N=(R,Y)=>{if(!(Y.x<R.x||Y.x+Y.w>R.x+R.w)&&(R.x=Y.x,R.w=Y.w,R.ride.x=Y.x,R.ride.w=Y.w,R.band)){let Q=R.band.x+R.band.w;R.band.x=Y.x+Y.w,R.band.w=Math.max(0,Q-R.band.x)}},xe=new Set;for(let R of[...Pe].sort((Y,Q)=>Q.s-Y.s)){let Y=R.ride;if(!Y)continue;let Q=Pe.filter(re=>re!==R&&re.s>=R.en&&re.s-R.en<=Ho&&re.top>=R.bottom).sort((re,fe)=>re.s-fe.s||re.top-fe.top)[0];if(!Q)continue;xe.add(R),N(R,Q);let oe=Tn(Q),Re=Q.top-R.bottom;Kt(Y,R.bottom,Re+Ue,oe-1),Y.layer=oe-(Re>0?2:1),Y.h+=Ue,Y.tuckBottom=Ue}for(let R of[...Pe].sort((Y,Q)=>Y.s-Q.s)){let Y=R.ride;if(!Y||xe.has(R))continue;let Q=Pe.filter(re=>re!==R&&re.en<=R.s&&R.s-re.en<=Ho&&re.bottom<=R.top&&(re.card||re.ride?.layer!=null)).sort((re,fe)=>fe.en-re.en||fe.bottom-re.bottom)[0];if(!Q)continue;N(R,Q);let oe=Q.ride?.layer??rn,Re=R.top-Q.bottom;Kt(Y,Q.bottom-Ue,Re+Ue,oe-1),Y.layer=oe-(Re>0?2:1),Y.y-=Ue,Y.h+=Ue,Y.tuckTop=Ue}}for(let S of u){let se=l.get(S),ce=b.drivers[S];if(!ce)continue;let tt=[],Pe=null;for(let N of ce.segments)if(!(N.start==null||N.end==null)){if(N.type==="home"){Pe=null;continue}if(N.type==="stay"){Pe=null,tt.push({type:"stay",g:N,s:N.start,en:N.end});continue}Pe&&Pe.en===N.start?(Pe.en=N.end,Pe.legs.push(N)):(Pe={type:"trip",s:N.start,en:N.end,legs:[N]},tt.push(Pe))}let Tn=new Set,Kt=(N,xe,R,Y)=>{Tn.add(N.id);let Q=z(xe),oe=De(N,se.x+8,Q,se.w-16,Math.max(30,z(R)-Q),!1,!1,S);oe.cut=q(xe),Y&&oe.drop?.tone==="normal"&&(oe.drop=null,oe.showDrop=!1),w.cards.push(oe)};for(let N of tt){if(D(N.en))continue;let xe=z(N.s),R=Math.max(24,z(N.en)-xe);if(N.type==="stay"){let ve=k.get(N.g.event??N.g.serves??"");if(ve?.own===S){Kt(ve,N.s,N.en,!0);continue}let dt=ve?p.get(ve.kid)??ue(0):ue(0),Gt=N.g.kids.map(m);w.stays.push({cut:q(N.s),key:`${b.date}|stay|${S}|${N.s}`,x:se.x+8,y:xe,w:se.w-16,h:R,target:A(ve?.id),color:dt,l1:ve?`At ${ve.title} with ${m(ve.kid)}`:"Staying",l2:`until ${U(N.en)}`+(Gt.length?` · ${Gt.join(" and ")} too`:"")});continue}let Y=N.legs[0],Q=N.legs[N.legs.length-1],oe=[];for(let ve of N.legs)for(let dt of ve.kids)oe.includes(dt)||oe.push(dt);let Re=Q.type==="drive"&&Q.to==="home",re=js(h,b,S,N.s),fe=Os(N.legs,re);w.trips.push({key:`${b.date}|trip|${S}|${N.s}`,x:se.x+8,y:xe,w:se.w-16,h:R,target:A(N.legs.find(ve=>ve.serves)?.serves),l1:Y.type==="drive"&&Y.from==="home"?`Leave ${U(N.s)}`:`From ${Yn(h,Y.from??Y.place)} ${U(N.s)}`,l2:fe.join(" → "),show2:R>=36,l3:Re?`${re.get("home")??"Home"} ${U(N.en)}`:"",show3:Re&&R>=62,stops:null,kids:oe.map(ve=>(p.get(ve)??ue(0)).color),bad:N.legs.some(ve=>ve.overlaps_busy),aria:`${v(S)} drives ${fe.join(" to ")}, ${U(N.s)} to ${U(N.en)}`})}for(let N of ce.segments)if(!(!N.overlaps_busy||N.start==null||N.end==null))for(let xe of ce.busy){let R=Math.max(N.start,xe.start),Y=Math.min(N.end,xe.end);Y<=R||D(Y)||w.overlaps.push({key:`${b.date}|overlap|${S}|${R}`,x:se.x+6,y:z(R)-2,w:se.w-12,h:Math.max(8,z(Y)-z(R)+4)})}for(let N of b.events)if(N.own===S&&(!Tn.has(N.id)&&!D(Le(N)[1])&&Kt(N,...Le(N),!1),N.takes!=null&&N.attending!==!1&&!D(N.end))){let xe=z(N.start);w.windows.push({key:`${b.date}|window|${N.id}`,x:se.x+4,y:xe,w:se.w-8,h:Math.max(24,z(N.end)-xe),label:`${N.title} · any time ${U(N.start)}–${U(N.end)}`})}for(let N of ce.busy){if(N.event||N.end<=_||N.start>=F)continue;let xe=$e(S,N),R=z(xe.start),Y=z(xe.end);w.busy.push({key:`${b.date}|busy|${S}|${xe.start}`,x:se.x+1,y:R,w:se.w-2,h:Y-R,labelY:8,label:Ko(xe,!1)})}}let ne=-1/0;for(let S=_;S<=F;S+=30)_e(S,!0)||w.grid.push({key:`${b.date}|grid|${S}`,y:z(S),strong:S%60===0}),(K.some(ce=>ce.from===S||ce.to===S)||S%60===0&&!_e(S,!1))&&z(S)-ne>=22&&(w.hours.push({key:`${b.date}|hour|${S}`,y:z(S)-8,label:S%60===0?io(S):qe(S)}),ne=z(S));b.date===t.date&&t.minutes>_&&t.minutes<F&&(w.now={y:z(t.minutes),label:`Now ${U(t.minutes)}`}),C=z(F)+Ls;return}let Ee=(g,M,L)=>{let _=b.rides.find(D=>D.kid===g&&D.serves.includes(M)&&he(D.start)<=L),F=_?b.drivers[_.driver]?.outings.find(D=>D.start!=null&&D.start<=he(_.start)&&he(_.start)<=he(D.end,D.start)):void 0;return Math.min(L,F?.start??L)},ye=[];for(let g of d){let M=l.get(g);for(let L of Z.kids[g]?.items??[])if(L.start!=null){if(L.type==="act"){let _=k.get(L.event??"");if(!_)continue;ye.push({col:g,s:Ee(g,_.id,L.start),h:be(_,M.w,g,L.clash),kind:"act",item:L})}else if(!b.rides[L.ride??-1]?.own){let _=b.rides[L.ride??-1],F=_?b.drivers[_.driver]?.outings.find(D=>D.start!=null&&D.start<=he(_.start)&&he(_.start)<=he(D.end,D.start)):void 0;ye.push({col:g,s:F?.start??L.start,h:Xl,kind:"along",item:L})}}}for(let g of u){let M=b.drivers[g];if(!M)continue;for(let _ of M.busy)_.event||ye.push({col:g,s:_.start,h:32,kind:"busy",busy:$e(g,_)});let L=l.get(g).w;for(let _ of b.events)_.own!==g||!_.busy_only&&_.attending!==!1&&(_.takes==null||_.planned!=null)||ye.push({col:g,s:Le(_)[0],h:be(_,L-16,g,!1),kind:"own",event:_});for(let _ of M.outings){if(_.start==null)continue;let F=Vo(_).map(D=>Xo(D,_.home));ye.push({col:g,s:_.start,h:sd([...F,..._.warn?[_.warn]:[]],L-16,Jo(_.lead,Us(_.lines,_.home),_.home),_.kids.length),kind:"out",out:_})}}ye.sort((g,M)=>g.s-M.s||c.indexOf(g.col)-c.indexOf(M.col));let Se=new Map,Ve=g=>{Se.clear();let M=[],L=new Map,_=J-Is;for(let F=0;F<ye.length;){let D=F,q=_+Is,K=-1/0;for(;D<ye.length&&ye[D].s===ye[F].s;D++){let se=Se.get(ye[D].col);se!=null&&(K=Math.max(K,se+Rs))}let z=g?.get(ye[F].s);z&&(q=Math.max(q,L.get(z.anchor)+z.at));let _e=K>q||!M.length;q=Math.max(q,K);let ne=new Set,S=0;for(let se=F;se<D;se++){let ce=ye[se],tt=ne.has(ce.col)?Se.get(ce.col)+Rs:q;ne.add(ce.col),Se.set(ce.col,tt+ce.h),S=Math.max(S,tt+ce.h-q)}M.push({s:ye[F].s,pushed:_e,tall:S}),L.set(ye[F].s,q),_=q,F=D}return{rows:M,tops:L,end:Math.max(J,...Se.values())}},{rows:T,end:I}=Ve(null),H=new Map;for(let g=0;g<T.length;){let M=g+1;for(;M<T.length&&!T[M].pushed;)M++;let L=M-g-1,_=F=>{for(let D=1;D<=L;D++)H.set(T[g+D].s,{anchor:T[g].s,at:Math.max(Is*D,F*T[g].tall*D/(L+1))})};if(_(1),L&&Ve(H).end>I+.01){let F=0,D=1;for(let q=0;q<8;q++){let K=(F+D)/2;_(K),Ve(H).end>I+.01?D=K:F=K}_(F)}g=M}let G=Ve(H).tops,ie=[];for(let[g,M]of[...G].sort((L,_)=>L[1]-_[1])){let L={s:[g],want:M+Bs,y:M+Bs};for(let _=ie.at(-1);_&&_.y+_.s.length*Ns>L.y;_=ie.at(-1)){ie.pop();let F=_.s.length,D=(_.want*F+L.want*L.s.length)/(F+L.s.length);L={s:[..._.s,...L.s],want:D,y:0},L.y=Math.max(J+Bs,D-(L.s.length-1)*Ns/2)}ie.push(L)}for(let g of ie)g.s.forEach((M,L)=>w.hours.push({key:`${b.date}|start|${M}`,y:g.y+L*Ns,label:qe(M)}));Se.clear();let pe=[],Ce=g=>(g.kind==="busy"?g.busy.end:g.kind==="own"?Le(g.event)[1]:g.kind==="act"?k.get(g.item.event??"")?.end??0:0)>=1439;ye.forEach((g,M)=>{let L=Se.get(g.col),_=Math.max(L!=null?L+Rs:J,G.get(g.s));Se.set(g.col,_+g.h),w.anchors.push({t:B+g.s,y:G.get(g.s)});let F=l.get(g.col);if(g.kind==="busy"){let D={key:`${b.date}|busy|${g.col}|${M}`,x:F.x+1,y:_,w:F.w-2,h:g.h,labelY:8,label:Ko(g.busy,!0)};w.busy.push(D),Ce(g)&&pe.push({col:g.col,box:D})}else if(g.kind==="out"){let D=g.out,q=Us(D.lines,D.home),K=Vo(D);w.trips.push({key:`${b.date}|trip|${g.col}|${M}`,x:F.x+8,y:_,w:F.w-16,h:g.h,target:A(D.target),l1:Jo(D.lead,q,D.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...K.map(z=>({text:Xo(z,D.home),warn:!1})),...D.warn?[{text:D.warn,warn:!0}]:[]],kids:D.kids.map(z=>(p.get(z)??ue(0)).color),bad:!!D.warn,aria:`${v(g.col)}: ${D.lead}. ${D.lines.join(". ")}${D.warn?`. ${D.warn}`:""}`})}else if(g.kind==="own"){let D=De(g.event,F.x+8,_,F.w-16,g.h,!1,!0,g.col);w.cards.push(D),Ce(g)&&pe.push({col:g.col,box:D})}else if(g.kind==="act"){let D=k.get(g.item.event??""),q=De(D,F.x,_,F.w,g.h,g.item.clash,!0,g.col);w.cards.push(q),Ce(g)&&pe.push({col:g.col,box:q})}else{let D=b.rides[g.item.ride??-1],q=Os(je(D.index),js(h,b,D.driver,D.start??void 0)),K=v(D.driver);w.rides.push({key:`${b.date}|ride|${D.index}`,x:F.x,y:_,w:F.w,h:g.h,target:Ge(D.index),l1:`${ln} with ${K}`,l2:q.join(" → "),show2:!1,lines2:or,dashed:!0,clash:g.item.clash,aria:`${m(g.col)} riding along with ${K}, ${U(he(D.start))} to ${U(he(D.end))}: ${q.join(" to ")}`})}});let Oe=J;for(let g of Se.values())Oe=Math.max(Oe,g);for(let{col:g,box:M}of pe)Se.get(g)===M.y+M.h&&(M.h=Math.max(M.h,Oe-M.y));C=Oe+Ls+6,w.anchors.push({t:B+1439,y:C})}),w.height=C,w}function id(s,n,e,t){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-Uo,Math.min(a,r+Dl)+Wo],[Math.max(r,a-Ll)-Uo,a+Wo])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of n){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return t!=null&&o.push([t-30,t+30]),o}function od(s,n,e){let t=s.map(([l,d])=>[Math.max(n,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=n,r=(l,d)=>{let u=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-u>=Sl&&o.push({from:u,to:c})},a=!1;for(let[l,d]of t)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function rd(s,n,e){let t=s*Ds,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*Ds-Fo:o>i.from&&(t-=(o-i.from)*Ds-(o-i.from)/r*Fo)}return t}function ad(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var ld=["","¼","½","¾"];function bt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return ct(t);let o=Math.round(t*4),i=Math.floor(o/4),r=ld[o%4];return`${i||!r?i:""}${r} min`})}function ar(s){let n=e=>e?{...e,text:bt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:{drop:n(t.lines.drop),pick:n(t.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(bt),warn:i.warn==null?i.warn:bt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:bt(t.title),body:bt(t.body),note:t.note==null?t.note:bt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:bt(o.note)}))}:{}}))}))}}var dd=2,cd=48;function lr(s,n,e=cd){let t=[],o=new Set(le(s)),i=ke(s).map(p=>we(s,p)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,u=0,c=n.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let h=p.waiting_first;t.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${h?`. The first is ${h.title}, ${ge(h.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let h=He(n.date,p.date),m=h===0?"":`${ge(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),w=y=>y&&v.has(y)?{day:p.date,event:y}:null,C=(y,B)=>h*1440+(y??v.get(B??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!C(y.at,y.event)){d++,y.kind==="unassigned"&&u++;continue}a++,y.kind==="unassigned"&&l++,t.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:m+y.title,body:y.body,target:w(y.event),suggestions:(y.suggestions??[]).map(B=>({id:B.id,label:B.label,note:B.note}))})}if(p.clashes.forEach((y,B)=>{if(!C(y.a.start,y.a.event)){d++;return}a++;let V=v.get(y.a.event??""),Z=we(s,y.kid),k=(x,P)=>{let E=w(P);return E?{text:x,target:E}:x},A=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");V&&x&&(A=[k(V.title,V.id),` ${U(V.start)}–${U(V.end)} and `,k(x.title,x.id),` ${U(x.start)}–${U(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];V&&x&&(A=[`${Z} is in `,k(`${me(s,x.driver)}’s car`,x.serves[0]),` ${U(he(y.b.start))}–${U(he(y.b.end))}, during `,k(V.title,V.id),"."])}t.push({key:`${p.date}|clash|${B}`,tone:"problem",title:`${m}${Z} is double-booked`,body:A.map(x=>typeof x=="string"?x:x.text).join(""),parts:A,target:null,suggestions:[]})}),h>=0&&h<dd)for(let y of p.issues)y.level!=="heads_up"||!C(y.at,y.event)||t.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:m+y.title,body:y.body,target:w(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!C(y.at)){d++;continue}a++;let B=y.people.map(Z=>o.has(Z)?me(s,Z):we(s,Z)),V=y.from_notes?"The For line in its notes":"Its title";t.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${m}${U(y.at)} ${y.title}: ${dr(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${V} names “${y.word}”, who isn’t anyone in the family, so ${B.length?`it’s only in ${It(B)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let b=new Set;for(let y of p.events){let B=on(s,y);if(!B||!B.gone&&!B.offer||b.has(y.event_id)||!C(y.start))continue;b.add(y.event_id),a++;let V=`${Ot(s,y)}’s ${y.title}`,Z=k=>`outside|${k}|${y.event_id}`;if(B.gone)t.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${m}${B.feed_name} dropped ${V}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:w(y.id),suggestions:[{id:Z("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:Z("keep"),label:"Keep it",note:"Stops asking"}]});else if(B.offer){let k=zo(B.offer);t.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${m}${B.feed_name} changed ${V}`,body:`They have it ${k||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:w(y.id),suggestions:[{id:Z("theirs"),label:"Use theirs",note:k?`Moves it to ${k}`:"Takes their change"},{id:Z("ours"),label:"Keep ours",note:`Stays at ${U(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!C(y.start)||t.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${m}Check the notes on ${Ot(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:w(y.id),suggestions:[]})}return{items:t,problems:a,unassigned:l,later:d,laterUnassigned:u}}function dr(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function ud(s,n,e,t,o=0){let i=new Set(le(s)),r=m=>{let v=m[0];return v==null?null:i.has(v)?We:e.get(v)??null},a=[...(n.all_day??[]).map(m=>{let v=m.days>1?`Day ${m.day_number} of ${m.days}`:"";return{key:`${n.date}|allday|${m.id}`,title:m.stay?`🏨 ${m.title}`:m.title,note:m.stay?[zl(s,m.people),v].filter(Boolean).join(" · "):v,color:r(m.people),cancelled:m.cancelled,warn:!1,pick:null,stay:m.stay&&!m.cancelled?m.id:null,canStay:!m.stay&&m.can_stay?m.id:null,notes:m.notes??""}}),...(n.unplaced??[]).map(m=>({key:`${n.date}|unplaced|${m.id}`,title:`${U(m.at)} ${m.title}`,note:dr(m),color:null,cancelled:!1,warn:!0,pick:m.id,stay:null,canStay:null,notes:m.notes??""})),...No(s,n,ke(s)).map(m=>({key:`${n.date}|outside|${m.feed}|${m.key}`,title:m.all_day?m.title:`${U(m.start)} ${m.title}`,note:Lt(s,m.feed),color:r(m.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:m.feed,key:m.key}}))];if(!a.length)return null;let l=Math.max(120,t-Rt),d=(m,v=7)=>30+v*m.title.length+(m.note?Math.min(v,5.6)*(m.note.length+2):0)+(m.notes?16:0)+(m.stay?12:0),u=0,c=0;for(;u<a.length&&c+d(a[u],6.4)<=o;)c+=d(a[u++],6.4);let p=0;c=0;for(let m of a.slice(u)){let v=Math.min(l,d(m));(!p||c+v>l)&&(p++,c=0),c+=v}let h=p?p*Bl+(p-1)*Zo:0;return{key:`${n.date}|allday`,h,chips:a,inline:u}}function cr(s,n){let e=Te(s),t=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=He(n.date,i.date);if(!(r<0))for(let a of le(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+he(l.end,l.start)<=n.minutes)continue;let c=d-n.minutes,p={driver:a,name:me(s,a),date:i.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(h=>e.get(h)??ue(0)),warn:l.warn,target:l.target&&i.events.some(h=>h.id===l.target)?{day:i.date,event:l.target}:null};(!t||o(p)<o(t)||o(p)===o(t)&&p.inMinutes<t.inMinutes)&&(t=p)}}return t}function Qs(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function hr(s,n){let e=[s.done_at?vr(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function xt(s){return s.state==="done"||s.state==="late"||Bt(s.state)}function Bt(s){return s==="skipped"||s==="excused"}var pr=780;function Zs(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function hd(s,n,e){return s.state==="open"&&Zs(s,n)&&e<pr}function fr(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function gr(s,n){return s.chores.map(e=>hd(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=pr&&fr(e,s.today)?{...e,state:"overdue"}:e)}function pd(s,n){return s.state==="overdue"&&s.for_day===n}function mr(s){return s.state==="open"||s.state==="overdue"}function br(s,n){if(xt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function Zn(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(xt(s)){let t=s.done_at?vr(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Xs(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Xs(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=He(n,s.due);return`By ${o===1?"tomorrow":o<7?ge(s.due):Js(s.due)}`}if(Zs(s,n))return`Tonight · for ${Xs(s.for_day,n)}`;if(fr(s,n))return"For school today";if(s.due&&s.due>n){let t=He(n,s.due);return t===1?"By tomorrow":`By ${t<7?ge(s.due):Js(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Xs(s,n){let e=He(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?ge(s):Js(s)}function Js(s){return Mt(s)}function vr(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=fd(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${ge(i)} ${r}`}var ur=new Map;function fd(s){let n=ur.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},ur.set(s,n),n}function yr(s,n,e=1440){let t=gr(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(u=>u.kid===o.id),a=new Map;for(let u of r){if(u.state!=="upcoming")continue;let c=u.shows_from??u.due??s.today;a.set(c,[...a.get(c)??[],u])}let l=r.filter(u=>u.state==="overdue"),d=r.filter(u=>u.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??ue(i),overdue:l,now:d,done:r.filter(xt),later:[...a.entries()].sort(([u],[c])=>u.localeCompare(c)).map(([u,c])=>({date:u,chores:c})),left:l.length+d.length}})}function xr(s,n=1440){return gr(s,n).filter(e=>e.state==="overdue"&&!pd(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Zs(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function ei(s){return!s.chores.length&&!s.templates.length}var yt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function cn(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>yt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function ti(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${yt[t[0]]}-${yt[t.at(-1)]}`]:t.map(o=>yt[o])).join(", ")}var wt="none";function un(s){return s==="daily"||s==="school"?"":"Any"}function wr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function $r(s){let n=s.days??un(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function ni(s){return s.title.trim()?s.who.length?s.days===wt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function kr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function si(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function ii(s,n,e=1,t=!1,o=!1){if(s==="school"){let u=n.trim().replace(/-/g,"–"),c=o?u?`${u} Bring lunch days`:"Bring lunch days":u?`${u} school days`:"Every school day";return t?`${c}, the night before`:c}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(u=>{let c=u.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${si(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function oi(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function ri(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function Qe(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function ai(s,n){return!!s?.points?.leaders.includes(n)}function Tr(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function gd(s){let n=Math.max(1,s.every??1),e=(s.days??un(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?cn(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(cn(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function _r(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*gd(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function es(s,n){return`${s}|${n}`}function Nt(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function ts(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function Er(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function Cr(s,n){return ts(n)<5&&!Er(s,n)}function hn(s,n,e=new Map){if(!Cr(s,n))return null;let t=es(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function jt(s,n){return Cr(s,n)?s.menus?.[n]??null:null}var md="From the school's menu feed.";function bd(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==md);return n.length?n.join(`
`):null}function Be(s){return s.slice(0,7)}function ns(s){let[n,e]=s.split("-").map(Number);return new Date(Date.UTC(n,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function li(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function Pr(s){let n=[];for(let e=Be(s.first);e<=Be(s.last);e=li(e))n.push(e);return n}function Ar(s,n,e,t=new Map){let o=`${e}-01`,i=Nt(o,-ts(o)),r=[];for(;Be(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=Nt(i,l),u=Be(d)!==e,c=u?null:Er(n,d),p=u?null:hn(n,d,t);a.push({date:d,day:Number(d.slice(8)),outside:u,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:u?null:jt(n,d)?.dish??null,sides:u?null:bd(jt(n,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Nt(i,7)}return r}function Mr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function Sr(s,n=!1){let e=0,t=0;for(let o of s.flat())o.outside||o.past&&!n||!o.lunch||(o.lunch==="bring"?e++:t++);return{bring:e,buy:t}}function Dr(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Nt(n,i),a=hn(s,r,t);if(!a)continue;let l=He(n,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":ge(r),date:r,menu:jt(s,r)?.dish??null}}return null}var vd={timeline:"timeline",full:"timeline",compact:"compact"};function $t(s){let n=new URLSearchParams(s),e={},t=vd[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var yd=["auth_callback","code","state"];function di(s){let n=new URLSearchParams(s);for(let t of yd)n.delete(t);let e=n.toString();return e?`?${e}`:""}function ci(s,n=0){return s==null||!Number.isFinite(s)?n:s}function xd(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.includes(n.id)&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function wd(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&ci(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function $d(s,n){let e=new Set(s.events.filter(i=>xd(s,i)<=n).map(i=>i.id)),t=i=>ci(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:wd(r.segments,n),outings:r.outings.filter(a=>a.start==null||ci(a.end,a.start)>n),busy:r.busy.filter(a=>a.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function Lr(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?$d(e,n.minutes):e)}}var Rr=ut`
  :host {
    --bg: #f4f3ef;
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
    outline: 3px solid #2d5fc4;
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
  .seg-btn[aria-pressed="true"] {
    background: var(--surface);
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
    background: #fff8e8;
    border: 1px solid #ebcb7e;
    color: #5c3d00;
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
  .pinned,
  .day-head {
    box-sizing: border-box;
    padding: 0 4px;
    background: var(--bg);
    border-bottom: 1px solid var(--line);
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
    background: rgba(28, 30, 34, 0.05);
  }
  .dh-jump:active {
    background: rgba(28, 30, 34, 0.1);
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
    background: var(--night);
    color: #fff;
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
    color: var(--muted);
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
    background: #d6d3cb;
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
    background: #fff6e0;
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
    background: #ffeec2;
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
    background: rgba(0, 0, 0, 0.05);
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
    background: rgba(255, 255, 255, 0.72);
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
    background: rgba(0, 0, 0, 0.04);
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
    stroke: #cfccc4;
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
      rgba(90, 96, 105, 0.16) 0px,
      rgba(90, 96, 105, 0.16) 6px,
      rgba(90, 96, 105, 0.05) 6px,
      rgba(90, 96, 105, 0.05) 12px
    );
  }
  .busy span {
    position: absolute;
    left: 10px;
    right: 6px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    color: #4a5059;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .window {
    border: 1.5px dashed rgba(35, 39, 46, 0.22);
    border-radius: 10px;
    background: rgba(35, 39, 46, 0.035);
  }
  .window span {
    position: absolute;
    left: 10px;
    right: 6px;
    top: 6px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    color: #6a707a;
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
    background: rgba(255, 255, 255, 0.72);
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
    color: #4a5059;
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
    background: #fff;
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
    background: #ecf6ef;
    border: 1px solid #b9dcc4;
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
    border: 1px solid #f0c2be;
    background: #fdf1f0;
    border-radius: 12px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .issue.unassigned {
    border-color: #ebcb7e;
    background: #fff8e8;
  }
  .issue.heads_up {
    border-color: #e1e4e8;
    background: #f6f7f9;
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
    text-decoration-color: rgba(28, 30, 34, 0.25);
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
    text-decoration-color: rgba(28, 30, 34, 0.35);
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
    background: #fff;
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
    border-top: 1px solid #eceae5;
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
    background: #fff;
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
      #fff 4px,
      #fff 8px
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
    background: #fff;
    font-size: 14px;
    font-weight: 600;
    flex: none;
  }
  .btn.dark {
    border-color: var(--ink);
    background: var(--ink);
    color: #fff;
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
    background: #fff;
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
    color: #fff;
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
    background: #fff;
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
    background: #fff;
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
    background: #fff;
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
    color: #fff;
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
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 18px;
    background: transparent;
    color: #fff;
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
    color: #fff;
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
    border-color: #f0c2be;
    background: #fdf1f0;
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
    text-decoration-color: rgba(28, 30, 34, 0.35);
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
      0 0 0 2px #fff,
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
    background: #fff8e8;
    border: 1px solid #ebcb7e;
  }
  .setup-head {
    margin: 0 4px;
    color: #5c3d00;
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
    border: 1px dashed #c9a24d;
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
    background: #fff;
    font: inherit;
    font-size: 16px;
    color: var(--ink);
    resize: vertical;
  }
  .text-input:focus {
    outline: 3px solid #2d5fc4;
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
    background: #e8eefb;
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
    --border-color: var(--line, #e3e5e8);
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
    background: #fff;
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
    background: #fff;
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
    background: #fff;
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
      rgba(255, 255, 255, 0),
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
    border-color: #f0c2be;
  }
  .done-by {
    min-height: 56px;
    padding: 0 16px 0 8px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: #fff;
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
    background: rgba(28, 30, 34, 0.24);
  }
  .rail-tab:hover span,
  .rail-tab:active span {
    background: rgba(28, 30, 34, 0.45);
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
    background: rgba(255, 255, 255, 0.96);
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
    color: #c26a00;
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
`;function kd(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=n.h<=i,l=n.h<=r,d=t?a||!l&&i>r:!l&&(a||i>r),u=d?s.top-o-n.h:s.bottom+o,c=Math.max(8,Math.min(u,e.h-8-n.h)),p=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(p),top:Math.round(c),above:d}}function pn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var ss=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?pn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=pn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&pn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=pn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&pn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=kd(e,a,l,t,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,n=new Map;sr((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var tu=6e3,nu=1800,ka="mydashlight.rides.view",su=1100,iu=440,ou=700,ru=3*6e4,Mi=1200,au=450,lu=110;function du(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var hs=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,ga=de`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,cu=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,ma=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,uu=new URL("emoji.json",import.meta.url).href,ba=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],va=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,ya=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,hu=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,pu=de`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,mn={bring:"Bring",buy:"Buy"};function fu(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function Ae(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function Si(s){return Mt(s)}function gu(s,n){return Ys(s,n)||Ne(s).split(",")[0]}function mu(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function bu(){try{return localStorage.getItem(ka)==="timeline"?"timeline":"compact"}catch{return"compact"}}function vu(s){try{localStorage.setItem(ka,s)}catch{}}function vn(s,n){return le(s).includes(n)?me(s,n):we(s,n)}function xa(s,n,e){let t=n.map(i=>vn(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function yu(s){let n=`${ge(s.first)} ${Mt(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${ge(s.last)} ${Mt(s.last)}`:`${n} · all day`:`${n} · ${U(s.start)}–${U(s.end)}`}function xu(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=Ta(s,n),t=l=>(l??[]).filter(d=>n.people.includes(d)&&d!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(l=>le(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>n.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function Ta(s,n){if(n.driver==="none")return null;let e=le(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function bn(s){return s.days.every(n=>!n.events.length)}var yn=class extends Ie{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=$t(location.search).view;this.urlPage=$t(location.search).page;this.urlPast=$t(location.search).past;this.urlDayPicker=$t(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},ru))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??bu(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),tu),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new ss(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!hn(l,a))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!wa(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=ar(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:nu,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<su)return!1;let e=this.plan;return!e||this.width-iu>=Ws(ke(e).length,le(e).length)}today(){return Yt(this.plan?.time_zone??du())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=`${t.date}|${t.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==o)&&(this.shownFor={plan:e,key:o,shown:Lr(e,t)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=rr(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(u=>u.date===this.pinDay)?.h??dn,a=Vs(e,i.scrollTop+r+4),l=t.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(u=>u.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,nr(o,e)-Qo(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let u of d.outings)u.start!=null&&(l=Math.min(l,u.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let p of this.board.dayHeads)p.y<=t+1&&(o=p);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-t-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,u=this.nowSpot(),c=this.today().date;if(u){let p=t-Math.min(this.topFor(u.t,u.date),e.scrollHeight-e.clientHeight),h=p>0?"up":"down";this.board.dayHeads.some(m=>m.date===c)&&o.date!==c?d=`${h}|Today`:this.mode==="timeline"&&Math.abs(p)>e.clientHeight*.6&&(d=`${h}|${o.date===c?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof ae?a:new ae("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return $;let r=o.leaders.includes(e),a=Qe(i),l=t?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${Qe(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${Qe(l)}</span>`:$}</span
    >`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?xt(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=jt(e,t),r=o.filter(a=>a.id===e.id||i&&jt(a,t)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof ae?o:new ae("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(es(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of t)a.delete(es(e,d));this.lunchDraft=a;let l=r instanceof ae?r:new ae("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?$r(e):wr(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(fa(),pa))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||ni(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(kr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof ae?t:new ae("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof ae?t:new ae("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??dn;this.keepAt=t&&this.board?Vs(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||vu(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ke(i),...le(i)]);this.forPick={day:e,id:t,placed:!1,label:`${U(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ke(o),...le(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||le(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${U(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=Vn(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...ke(i),...le(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&Vn(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??xa(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof ae?a:new ae("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Lt(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=Vn(t,e.day,e.feed,e.key),i=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=m=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...m})},l=m=>a({people:e.people.includes(m)?e.people.filter(v=>v!==m):[...e.people,m]}),d=Te(t),u=ke(t),c=Lt(t,o.feed),p=e.name??xa(t,e.people,o.title),h=(m,v,w,C)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${w.color};--rgb:${w.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(m)}
    >
      <span class="avatar ${C?"driver":""}" aria-hidden="true">${Ae(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${yu(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?f`<p class="field-hint outside-notes">${o.notes}</p>`:$}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${u.map(m=>h(m,we(t,m),d.get(m)??ue(0),!1))}
          ${le(t).map(m=>h(m,me(t,m),We,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${p}
          ?disabled=${r}
          @input=${m=>a({name:m.target.value})}
        />
      </div>
      ${o.all_day?$:this.outsideTimes(o,e,a)}
      ${o.alike>1?f`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.every?"false":"true"} ?disabled=${r} @click=${()=>a({every:!1})}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${e.every?"true":"false"} ?disabled=${r} @click=${()=>a({every:!0})}>
                All ${o.alike} like it
              </button>
            </div>
          </div>`:$}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(m=>u.includes(m))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,t,o){let i=(a,l,d,u,c,p)=>f`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${a}</span>
        <span class="field-hint">${l}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${t.busy||u<=0} @click=${()=>o({[c]:Math.max(0,u-5)})}>
          −
        </button>
        <span class="arrive-value">${U(d)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${t.busy||u+5>p} @click=${()=>o({[c]:u+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return f`${i("Arrive",t.early?`${t.early} min early`:"on time",e.start-t.early,t.early,"early",180)}
    ${t.later||(e.built_in??0)?i("Actual start",t.later?Xt(t.later):"on time",e.start+t.later,t.later,"later",r):$}`}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?xu(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=t.label.replace(/^\S+ /,""),l=r.map(u=>vn(o,u)),d=le(o).filter(u=>r.includes(u));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:t.stay?`Saved. ${It(d.map(u=>me(o,u)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${It(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(u=>this.showToast(`Couldn’t undo that. ${String(u)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof ae?a:new ae("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(y=>y.date===e.day&&y.all_day?.some(B=>B.id===e.id&&(B.stay||B.can_stay))):e.placed?t?.days.some(y=>y.date===e.day&&y.events.some(B=>B.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(B=>B!==y):[...e.people,y]}),u=Te(t),c=ke(t),p=c.length>1&&c.every(y=>e.people.includes(y)),m=[...c,...le(t)].filter(y=>e.people.includes(y)),v=m.map(y=>vn(t,y)),w=!!e.stay&&!m.some(y=>le(t).includes(y)),C=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,b=(y,B,V,Z)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${V.color};--rgb:${V.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${Z?"driver":""}" aria-hidden="true">${Ae(B)}</span>${B}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Ne(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?f`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?f`<p class="field-hint">Guessed from the names at the start of the title.</p>`:$}
      ${e.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${ge(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:$}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>b(y,we(t,y),u.get(y)??ue(0),!1))}
        </div>
        ${c.length>1?f`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${p?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:p?e.people.filter(y=>!c.includes(y)):[...c,...e.people.filter(y=>!c.includes(y))]})}
            >
              All the kids
            </button>`:$}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${le(t).map(y=>b(y,me(t,y),We,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!w?this.renderStayDrive(t,e,l):$}
      <p class="field-hint">
        ${e.stay?f`${e.timed?f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${m.length?f` Saved in the event’s notes as <strong>For: ${C}</strong>.`:$}`:m.length?f`Saved in the event’s notes as <strong>For: ${C}</strong>, so its title stays as it is. It shows in ${m.length>1?"their lanes":`${v[0]}’s lane`}${m.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:$}
      ${e.stay&&!e.maybe?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!m.length||w} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":w?"Pick a parent too":m.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(c=>le(e).includes(c)),r=Ta(e,t),a=t.people.filter(c=>c!==r),l=Te(e),d=ke(e),u=(c,p)=>{let h=t[p]??[],m=!d.includes(c),v=m?We:l.get(c)??ue(0),w=vn(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${h.includes(c)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[p]:h.includes(c)?h.filter(C=>C!==c):[...h,c]})}
      >
        <span class="avatar ${m?"driver":""}" aria-hidden="true">${Ae(w)}</span>${w}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:c})}>
              ${me(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${me(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>u(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>u(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:$}
      ${t.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:$}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return $;let r=Te(e);return f`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??We,d=vn(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Ae(d)}</span>${d}</span
        >`})}${i.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof ae?i:new ae("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t){if(!this.backend||e.attending!==!1===t)return;let o=this.backend,i=this.plan,r=!t&&i?er(i,e):null;if(r&&i){let a=Ot(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",t,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",t,()=>o.setAttending(e.id,t,"this"))}findAnyCopy(e,t){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&t.includes(r.own??r.kid))?.id??null}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(t)?r.filter(l=>l!==t):[...r,t];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Mi)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Mi)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,t){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+t);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),Mi)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,a)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,lu)},au)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await t.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?lr(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?xr(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",u=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<ou?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${c?this.renderBanner(e):$}
          <main>
            ${c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?bn(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!bn(o)?this.renderDayRail(o):$}
                  ${t&&this.away?this.renderBackToToday(this.away):$}
                </section>`:this.page==="lunch"?f`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:f`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?f`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${u}`:$}
          </main>
        </div>
        ${r?u:$}
        ${this.toast?f`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?f`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:$}
            </div>`:$}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,h=`Plan from ${ys(new Date(e.updated),new Date,p)}`;if(this.error){let m=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:ao(this.error),detail:m?null:this.error.message,age:h}}else e.status&&!e.status.ok?l={...lo(e.status.error),age:h}:this.backend?.live||(a=`Updated ${ys(new Date(e.updated),new Date,p)}`)}let d=(p,h,m)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${m}<span class="seg-label">${h}</span>
      </button>
    `,u=qe(r.minutes),c=!!e&&bn(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${de`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:$}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ne(r.date)}, ${u}`}>
            <span class="hm">${u.slice(0,-3)}</span><span class="ampm">${u.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ne(r.date)}${a?f`<span class="status"> · ${a}</span>`:$}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,cr(e,r),t):$}
        <div class="controls">
          ${this.wide||c&&!o?$:f`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",de`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",de`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?$:d("lunch","Lunch",de`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):$}
    `}renderViewToggle(){let e=this.mode==="compact",t=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?de`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:de`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return f`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${de`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${t}</span>
      </button>
    </div>`}renderProblem(e){let t=f`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return f`<p class="problem-row" role="status">${t}</p>`;let o=this.problemOpen;return f`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${t}${o?f`<span class="problem-detail">${e.detail}</span>`:f`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,t,o){if(!t){let d=this.today().date,u=o.unassigned,c=o.laterUnassigned;if(u){let h=f`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${u} ${u===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?f`<div class="next idle needs">${h}</div>`:f`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${h}</button>`}if(c)return f`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${c} ${c===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let p=e.days.some(h=>h.date>=d&&h.events.length);return f`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${p?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${p?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${ct(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${ge(t.date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,a=f`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Ae(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${t.warn?f`<span class="next-stop warn">${t.warn}</span>`:t.stop?f`<span class="next-stop">${t.stop}</span>`:$}
      </span>
    `,l=`next ${t.ongoing?"ongoing":r?"soon":""}`;return t.target?f`<button type="button" class=${l} @click=${()=>this.open(t.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return $;let t=this.today().date,o=Te(e),i=this.railShown;return f`<div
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
      <nav class="rail" aria-label="Days" ?inert=${!i}>
        ${e.days.map(r=>{let a=qs(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?We.color:o.get(c.kid)?.color??ue(0).color),u=`${Ne(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${u}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":ge(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:$}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[t,o]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${de`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=ke(e),o=le(e),i=Te(e),r=t.map(a=>we(e,a));return f`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${t.slice(0,3).map((a,l)=>de`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${mu(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(a=>{let l=i.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Ae(we(e,a))}</span>
            <span class="qw-name">${we(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>f`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Ae(me(e,a))}</span>
            <span class="qw-name">${me(e,a)}</span>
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
    </div>`}renderBanner(e){if(e?.needs_setup==="events_calendar")return f`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;let t=e?.unavailable_calendars.length??0;return t?f`<div class="notice-bar" role="status">
      Couldn’t read ${t===1?"one calendar":`${t} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:$}renderEmpty(){return this.error?f`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:f`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,t=!1){return f`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${t?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?f`<span class="tag">${e.tag}</span>`:$}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?f`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,t))}</div>`:$}
      </div>
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${Rt}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:$}`}renderStripChip(e,t,o){let i=f`<span class="strip-title">${t.title}</span>${t.note?f`<span class="strip-note">${t.note}</span>`:$}${t.notes?ga:$}`,r=t.pick,a=t.stay??t.canStay,l=t.outside;return l?f`<button
        type="button"
        class="strip-chip outside ${t.color?"":"plain"}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${t.title}, from ${t.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${i}
      </button>`:a?f`<button
        type="button"
        class="strip-chip ${t.stay?"hotel":"maybe"} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${t.notes||$}
        aria-label=${`${t.title}: ${t.note}. ${t.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?f`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${t.notes||$}
          aria-label=${`${t.title}: ${t.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:f`<span
          class="strip-chip ${t.warn?"warn":""} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
          style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
          tabindex=${t.notes&&!o?0:$}
          data-note=${t.notes||$}
          >${i}</span
        >`}renderBoard(e){let t=this.sel,o=t?this.findEvent(t):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(h=>!h.own&&h.event_id===o.event.event_id).map(h=>h.id):[]),r=h=>!!h&&!!t&&h.day===t.day&&i.has(h.event),a=e.dayHeads.find(h=>h.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],u=Math.max(e.height+8,192),c=100,p=[...e.links.map(h=>({t:"link",x:h,z:h.layer??0})),...e.preps.map(h=>({t:"prep",x:h,z:h.layer??c-1})),...e.cards.map(h=>({t:"card",x:h,z:h.layer??c})),...e.rides.map(h=>({t:"ride",x:h,z:h.layer??c+1}))].sort((h,m)=>h.z-m.z);return f`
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
          ${e.columns.map(h=>f`<div class="col-head ${h.kind} ${ai(this.chores,h.id)?"leader":""}" style="left:${h.x}px;width:${h.w}px;--c:${h.dot};--rgb:${h.rgb}">
              <span class="avatar ${h.kind}" aria-hidden="true">${Ae(h.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${h.name}</span>${this.renderScore(h.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${h.subWarn?"warn":""}">${h.sub}</span>${h.kind==="kid"?this.renderLunchChip(h.id,!0):$}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?f`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:$}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(h=>f`<div
                class="col-bg ${h.kind}"
                style="left:${h.x}px;width:${h.w}px;height:${u}px;--rgb:${h.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${u}px"></span>
          ${d?f`<span class="empty board-end" style="top:${u+14}px">That’s everything through ${d.label}.</span>`:$}
          ${e.dayHeads.map(h=>f`<div class="day-head" style="top:${h.y}px;width:${l}px;height:${h.h}px">${this.renderHead(h)}</div>`)}
          ${e.empties.map(h=>f`<span class="empty" style="top:${h.y}px">${h.text}</span>`)}
          ${e.grid.map(h=>f`<div class="grid ${h.strong?"strong":""}" style="top:${h.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(h=>f`<span class="hour" style="top:${h.y}px">${h.label}</span>`)}
          ${Fe(e.bands,h=>h.key,h=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;background:rgba(${h.color.rgb},0.10);border-color:rgba(${h.color.rgb},0.45)"
              ></div>`)}
          ${Fe(e.busy,h=>h.key,h=>f`<div class="busy" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span style="top:${h.labelY}px">${h.label}</span>
              </div>`)}
          ${Fe(e.windows,h=>h.key,h=>f`<div class="window" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span>${h.label}</span>
              </div>`)}
          ${Fe(p,h=>h.x.key,h=>{if(h.t==="link"){let b=h.x;return f`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface)"
                ></div>`}if(h.t==="prep"){let b=h.x;return f`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface);color:${b.color.ink}"
                >
                  ${b.label}
                </div>`}if(h.t==="ride"){let b=h.x;return f`<button
                  type="button"
                  class="ride ${b.dashed?"dashed":""} ${b.clash?"clash":""} ${b.h>=120?"tall":""}"
                  aria-label=${b.aria}
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;padding-top:${3+(b.tuckTop??0)}px;padding-bottom:${3+(b.tuckBottom??0)}px"
                  @click=${()=>this.open(b.target)}
                >
                  <span class="l1">${b.l1}</span>${b.show2?f`<span class="l2" style="-webkit-line-clamp:${b.lines2}">${b.l2}</span>`:$}
                </button>`}let m=h.x,v=m.color,w=m.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:m.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,C=m.outside?m.event.outside:void 0;return f`<button
                type="button"
                class="card ${m.wrap?"wrap":""} ${r(m.target)?"sel":""} ${m.clash?"clash":""} ${m.skipped?"skipped":""} ${m.cut?"cut":""} ${m.event.notes?"noted":""} ${C?"outside":""}"
                aria-label=${C?`${m.aria}. From ${C.name}, not on your calendar. Tap to add it`:m.aria}
                data-note=${m.event.notes||$}
                style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;${C?"":`background:${w};`}border-color:${m.clash?"var(--bad)":`rgba(${v.rgb},${C?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>C?this.openOutside(m.target.day,C.feed,C.key):this.open(m.target)}
              >
                ${m.event.notes?ga:$}
                <span class="top">
                  <span class="title">${m.title}</span>
                  <span class="time">${m.time}${m.inline&&m.drop?f`<span class="line tone-${m.drop.tone} inline"> · ${m.drop.text}</span>`:$}</span>
                  ${m.showDrop&&m.drop&&!m.inline?f`<span class="line tone-${m.drop.tone}">${m.drop.text}</span>`:$}
                </span>
                ${m.showPick&&m.pick?f`<span class="line tone-${m.pick.tone}">${m.pick.text}</span>`:$}
                ${m.flag?f`<span class="line flag tone-${m.flag.tone}">${m.flag.text}</span>`:$}
              </button>`})}
          ${Fe(e.stays,h=>h.key,h=>f`<button
                type="button"
                class="stay ${h.cut?"cut":""}"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;border-color:${h.color.color};background:repeating-linear-gradient(135deg, rgba(${h.color.rgb},0.28) 0px, rgba(${h.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1" style="color:${h.color.ink}">${h.l1}</span><span class="l2">${h.l2}</span>
              </button>`)}
          ${Fe(e.trips,h=>h.key,h=>f`<button
                type="button"
                class="trip ${h.bad?"bad":""} ${h.stops?"list":""} ${h.h>=120?"tall":""}"
                aria-label=${h.aria}
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1">${h.l1}${h.kids.map(m=>f`<span class="kid-dot" style="background:${m}"></span>`)}</span>
                ${h.show2?f`<span class="l2">${h.l2}</span>`:$}
                ${h.stops?h.stops.map(m=>f`<span class="stop ${m.warn?"warn":""}">${m.text}</span>`):$}
                ${h.show3?f`<span class="l3">${h.l3}</span>`:$}
              </button>`)}
          ${Fe(e.overlaps,h=>h.key,h=>f`<div class="overlap" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"></div>`)}
          ${Fe(e.marks,h=>h.key,h=>f`<span class="mark" style="left:${h.x}px;top:${h.y}px;${h.right?"transform:translateX(-100%)":""}">${h.text}</span>`)}
          ${Fe(e.folds,h=>h.key,h=>f`<div class="fold" style="top:${h.y}px;width:${l-60}px;height:${h.h}px" aria-hidden="true">
                ${wu(l-60,h.h)}
              </div>
              <span class="fold-label" style="top:${h.y+h.h/2-9}px" title="${qe(h.from)} to ${qe(h.to)}">${h.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:$}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+t.length,d=this.chores,u=!!d&&!ei(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?$:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${u?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?f`<div class="attn-chores">${t.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${de`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${bn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:$}
      ${o.map(c=>f`<div class="issue ${c.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${c.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${c.pick?f`<button type="button" class="issue-title" @click=${()=>c.pick&&this.openForPick(c.pick.day,c.pick.id)}>${c.title}</button>`:c.target?f`<button type="button" class="issue-title" @click=${()=>this.open(c.target,!0)}>${c.title}</button>`:f`<strong class="issue-title">${c.title}</strong>`}
              <span class="issue-body"
                >${c.parts?c.parts.map(p=>typeof p=="string"?p:f`<button type="button" class="issue-link" @click=${()=>this.open(p.target,!0)}>${p.text}</button>`):c.body}</span
              >
            </div>
          </div>
          ${c.suggestions.length?f`<div class="fixes">
                ${c.suggestions.map(p=>f`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(p.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${p.id}`?"Saving…":p.label}</span>
                    <span class="fix-note">${p.note}</span>
                  </button>`)}
              </div>`:$}
        </div>`)}
      ${this.wide&&a&&!bn(a)&&this.page==="rides"?this.renderLegend():$}
    `}kidColorOf(e){let t=this.plan?Te(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return ue(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(u=>u.id===e);if(!o||!i)return $;this.tick;let r=this.today(),a=Dr(i,r.date,r.minutes,this.lunchDraft);if(!a)return $;let l=mn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${t?"small":""}" title=${d}
      >${a.lunch==="bring"?va:ya}<span class="lunch-chip-text"
        >${l}${t?$:` ${a.when}`}${!t&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:$}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=Pr(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:Be(e.today),i=t.indexOf(o),r=u=>{let c=t[i+u];c&&(this.lunchMonth=c)},a=e.kids.some(u=>u.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(u=>u.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:$;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${de`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${ns(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${de`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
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
          ${this.menuMode?"Done":f`${ma} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${l.map(u=>this.renderLunchCard(e,u,o,a!==null))}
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
    </div>`}renderLunchCard(e,t,o,i){let r=this.kidColorOf(t.id),a=Ar(e,t,o,this.lunchDraft),l=o<Be(e.today),d=Sr(a,l),u=a.flat(),c=u.filter(w=>!w.outside&&!w.past&&w.lunch),p=t.days_off.filter(w=>Be(w.first)<=o&&o<=Be(w.last)),h=w=>c.filter(C=>ts(C.date)===w),m=w=>{let C=h(w);if(!C.length)return;let b=C.every(y=>y.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,C.map(y=>y.date),b)},v=d.bring+d.buy?`${d.bring} Bring · ${d.buy} Buy${o===Be(e.today)?" left this month":""}`:l?"No school days this month":"No school days left this month";return f`<section class="chore-col lunch-card ${i?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Ae(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${v}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${mn[t.default]} unless picked</span>
          ${e.kids.length<2?$:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?pu:hu}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:$}
      <div class="lunch-grid ${l?"over":""}" role="grid" aria-label=${`${t.name}, ${ns(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((w,C)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!h(C).length}
            aria-label=${`${h(C).every(b=>b.lunch==="bring")?"Buy":"Bring"} every ${w} left in ${ns(o)} for ${t.name}`}
            @click=${()=>m(C)}
          >
            ${w}
          </button>`)}
        ${u.map(w=>this.renderLunchCell(t,w,i))}
      </div>
      ${p.length?f`<p class="lunch-offs">
            No school:
            ${p.map(w=>{let C=w.first<`${o}-01`?`${o}-01`:w.first,b=Be(w.last)>o?Nt(`${li(o)}-01`,-1):w.last;return`${C===b?Si(C):`${Si(C)}–${Si(b)}`} ${Mr(w.title)}`}).join(" · ")}
          </p>`:$}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return f`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",a=t.menu?`, ${t.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),u=l?`${e.name}, ${Ne(t.date)}${a||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${Ne(t.date)}: ${mn[i]}${t.picked?"":" (not picked yet)"}${a}. Tap to ${mn[r]}.`;return f`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${t.past&&!l}
      aria-label=${u}
      @click=${()=>l?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?va:ya}${mn[i]}</span>
      ${t.menu?f`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?f`<span class="lunch-sides">${t.sides}</span>`:$}`:l?f`<span class="lunch-menu add">${hs} Menu</span>`:$}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(B=>B.id===e.kid),a=(this.plan?Te(this.plan).get(e.kid):void 0)??ue(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),u=d===void 0||wa(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=i&&u.done_by&&u.done_by!==e.kid?o.people?.find(B=>B.id===u.done_by)?.name??u.done_by_name??null:null,p=`${Zn(u,o.today,o.time_zone)}${c?` · by ${c}`:""}`,h=i||mr(e),m=i?this.pointsFlash.get(e.id):void 0,v=!i&&br(e,Date.now()),w=`${t?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${m?`Earned ${Qe(m)}. `:""}${i?"Done.":"Tap when it’s done."}`,C=f`<span class="box" aria-hidden="true"
        >${i?de`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Bt(u.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:$}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:$}
      <span class="chore-text">
        <span class="chore-title">${t?f`<span class="chore-kid">${l}</span> · `:$}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:$}</span>`:$}
      </span>
      ${m?f`<span class="pts-flash" aria-hidden="true">+${Qe(m)}</span>`:$}`,b=`chore ${i?"done":""} ${Bt(u.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${h?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return h?f`<button type="button" class=${b} style=${y} aria-pressed=${i?"true":"false"} aria-label=${w} @click=${()=>this.tapChore(e)}>
          ${C}
        </button>`:f`<div class=${b} style=${y}>${C}</div>`}renderChores(){let e=this.chores;if(e===void 0)return f`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return f`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return f`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(ei(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:$;this.tick;let i=yr(e,this.plan?Te(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${cu} Points this week`}</button>`:$}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${ma} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return f`<section class="chore-col ${ai(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Ae(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?$u(Qs(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,t){return f`<div class="chore-list">
            ${t.overdue.length?f`<h3 class="chore-group overdue">Missed</h3>
                  ${t.overdue.map(o=>this.renderChoreRow(o))}`:$}
            ${t.now.length?f`<h3 class="chore-group">To do</h3>
                  ${t.now.map(o=>this.renderChoreRow(o))}`:$}
            ${t.done.length?f`<h3 class="chore-group">Done</h3>
                  ${t.done.map(o=>this.renderChoreRow(o))}`:$}
            ${t.later.map(o=>f`<h3 class="chore-group">${o.date===e.today?"Later today":gu(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?f`<p class="chore-none">No chores this week.</p>`:$}
          </div>`}renderPointsLog(e,t){let o=Qs(e,t);return f`<div class="points-log">
      ${o.length?o.map(i=>f`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?f`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${hr(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${Qe(i.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=_r(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?Te(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??ue(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Ae(i.name)}</span>${i.name} <strong>${Qe(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?Te(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(ri).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${oi(e.who,o,e.take_turns)} · ${ii(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${$a(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:$}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(c=>c.id===l),u=i?.get(l)??ue(Math.max(0,d));return f`<span class="kid-dot" style="background:${u.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):$}
      ${e.templates.length?t.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?f`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:$}):f`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return f``;let o=t.kids,i=this.plan?Te(this.plan):void 0,r=this.choreBusy,a=e.template?t.templates.find(v=>v.id===e.template):void 0,l=ni(e),d=(a?.problems??[]).filter(v=>v!=="who:"),u=(v,w,C,b=!1)=>f`<button type="button" class="choice ${b?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${C}>${w}</button>`,c=(v,w,C,b)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${b??$} ?disabled=${r} @click=${C}>${w}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??un(v):un(v)})},h=v=>{let w=e.who.includes(v)?e.who.filter(C=>C!==v):o.filter(C=>C.id===v||e.who.includes(C.id)).map(C=>C.id);this.changeDraft({who:w})},m;if(e.repeats==="school"){let v=e.days===wt?new Set:e.days===""?new Set([0,1,2,3,4]):cn(e.days)??new Set,w=C=>{let b=new Set(v);b.has(C)?b.delete(C):b.add(C),this.changeDraft({days:b.size===5?"":b.size?ti(b):wt})};m=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${yt.slice(0,5).map((C,b)=>c(v.has(b),C.slice(0,2),()=>w(b),C))}
          </div>
          <p class="field-hint">Weekdays with no “No School” event for the kid on the family calendar.</p>
        </div>
        <div class="field">
          <span class="field-label">When</span>
          <div role="group" aria-label="When" class="choices" style="grid-template-columns:1fr 1fr">
            ${u(!e.night_before,"That morning",()=>this.changeDraft({night_before:!1}))}
            ${u(e.night_before,"The night before",()=>this.changeDraft({night_before:!0}))}
          </div>
          <p class="field-hint">${e.night_before?"Shows from the evening before each school day. Still on time that morning.":"Due on the school day itself."}</p>
        </div>
        <div class="field">
          ${u(e.bring_only,e.bring_only?"Only on Bring lunch days":"Every school day, Bring or Buy",()=>this.changeDraft({bring_only:!e.bring_only}),!0)}
          <p class="field-hint">${e.bring_only?"Made only when the kid brings lunch, like Pack lunch.":"Tap to make it only on Bring lunch days, like Pack lunch."}</p>
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),w=/^\d+$/.test(v)?Number(v):null,C=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&w===null;m=f`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${C?4:3}, minmax(0, 1fr))">
          ${u(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${u(w!==null,"On a date",()=>this.changeDraft({days:String(w??1)}))}
          ${u(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${C?u(!0,v,()=>{}):$}
        </div>
        ${w!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||w<=1} @click=${()=>this.changeDraft({days:String(w-1)})}>−</button>
                <span class="arrive-value">${si(w)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||w>=31} @click=${()=>this.changeDraft({days:String(w+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":C?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")m=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",w=e.days===wt?new Set:v?new Set:cn(e.days)??new Set,C=b=>{let y=new Set(w);y.has(b)?y.delete(b):y.add(b),this.changeDraft({days:y.size?ti(y)||"Mon-Sun":wt})};m=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${u(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${u(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${yt.map((b,y)=>c(w.has(y),b.slice(0,2),()=>C(y),b))}
              </div>
              <div class="chips">
                ${c(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${c(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?oi(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===wt?"No days picked":ii(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(ri).join(". ")}. Saving fixes it.</p>`:$}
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
          ${ba.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!ba.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):$}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${uu}
              @emoji-click=${v=>{let w=v.detail.unicode;w&&this.changeDraft({icon:w}),this.iconMore=!1}}
            ></emoji-picker>`:$}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((v,w)=>{let C=i?.get(v.id)??ue(w),b=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${C.color};--rgb:${C.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${r} @click=${()=>h(v.id)}>
              <span class="avatar" aria-hidden="true">${Ae(v.name)}</span>${v.name}
            </button>`})}
        </div>
        ${e.who.length>1?f`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${u(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${u(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:$}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${u(e.repeats==="daily","Every day",()=>p("daily"))}
          ${u(e.repeats==="weekly","Every week",()=>p("weekly"))}
          ${u(e.repeats==="monthly","Every month",()=>p("monthly"))}
          ${u(e.repeats==="school","School days",()=>p("school"))}
        </div>
      </div>
      ${m}
      ${e.repeats==="school"?$:f`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${fu(e.repeats,e.every)}</span>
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
          @input=${v=>{let w=v.target,C=Tr(w.value);w.value=C===null?"":String(C),this.changeDraft({points:C})}}
        />
        <p class="field-hint">Blank uses the default from Configure › Chore points.</p>
      </div>
      <div class="field">
        ${u(!e.can_be_stolen,"Can’t be stolen",()=>this.changeDraft({can_be_stolen:!e.can_be_stolen}),!0)}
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
      ${e.template?f`<div class="field">
              ${u(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return f``;let o=e.busy,i=u=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...u})},r=u=>i({kids:e.kids.includes(u)?e.kids.filter(c=>c!==u):[...e.kids,u]}),a=t.kids.filter(u=>hn(u,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Ne(e.date)}</span>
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
          @input=${u=>i({dish:u.target.value})}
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
          @input=${u=>i({details:u.target.value})}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${a.map(u=>{let c=this.kidColorOf(u.id),p=e.kids.includes(u.id);return f`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${p?"true":"false"} ?disabled=${o} @click=${()=>r(u.id)}>
              <span class="avatar" aria-hidden="true">${Ae(u.name)}</span>${u.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?f`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!d} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return f``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(c=>({...c,role:"kid"})),i=t.kids.findIndex(c=>c.id===e.kid),r=t.kids[i],a=this.plan?Te(this.plan):void 0,l=a?.get(e.kid)??ue(Math.max(0,i)),d=o.filter(c=>c.id!==e.kid),u=c=>{let p=t.kids.findIndex(h=>h.id===c.id);return p>=0?(a?.get(c.id)??ue(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Zn(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Ae(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?f`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?f`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${u(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Ae(c.name)}</span>
                  <span>${c.name}</span>
                </button>`)}
            </div>`:f`<button type="button" class="choice wide" @click=${()=>this.whoOthers=!0}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `}renderDoneChore(e,t){let o=t.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Zn(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,a=!Bt(e.state)&&e.earned!=null?` · ${$a(e.earned)}`:"";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${o?.name??""} · ${r}${a}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${()=>void this.toggleChore(e)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${e.earned?", and takes off its points":""}.</p>
      </div>
    `}renderLegend(){return f`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`}ownHint(e,t){let o=Ot(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${U(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${U(t.start)} to ${U(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>le(e).includes(r)?me(e,r):we(e,r));return`${o} drives there and back${i.length?`, with ${It(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return f``;let{day:o,event:i}=t,r=le(e),a=tr(e,i),l=Ot(e,i),d=!!this.pending,u=g=>this.pending?.key===g?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let g of e.days)for(let M of g.events)for(let L of[M.drop,M.pick])L&&L!=="none"&&!r.includes(L)&&!c.some(_=>_.toLowerCase()===L.toLowerCase())&&c.push(L);let p=new Set(e.days.flatMap(g=>g.events.filter(M=>M.title===i.title).flatMap(M=>[M.drop,M.pick].map(L=>(L??"").toLowerCase()))));c.sort((g,M)=>Number(p.has(M.toLowerCase()))-Number(p.has(g.toLowerCase())));let h=g=>{if(!i.sides.includes(g))return $;let M=u(g)??u("both"),L=g==="drop"?i.drop:i.pick,_=M!==void 0?String(M):i.no_ride_unless_named&&L==="none"?"":L,F=_===""&&!(M===void 0&&i.no_ride_unless_named),D=_&&_!=="none"&&!r.includes(_)?_:"",q=ne=>{this.otherOpen=null,this.setRide(i,g,_===ne?"":ne,r)},K=[...r.map(ne=>[ne,Ks(e,ne)]),["none","Not needed"]],z=`${i.id}|${g}`,_e=this.otherOpen===z;return f`<div class="field ride-box">
        <span class="field-label">${g==="drop"?"Drop-off":"Pick-up"} ${F?f`<span class="nobody">· nobody yet</span>`:$}</span>
        <div role="group" aria-label=${g==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${K.length+1}, minmax(0, 1fr))">
          ${K.map(([ne,S])=>f`<button type="button" class="choice" aria-pressed=${_===ne?"true":"false"} ?disabled=${d} @click=${()=>q(ne)}>
                ${S}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${D?"true":"false"}
            aria-expanded=${_e?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=_e?null:z}
          >
            ${D||"Other"}
          </button>
        </div>
        ${_e?f`${c.length?f`<div role="group" aria-label=${g==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(ne=>f`<button type="button" class="chip" aria-pressed=${_.toLowerCase()===ne.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>q(ne)}>
                    ${ne}
                  </button>`)}
            </div>`:$}
        <input
          type="text"
          .value=${D&&!c.some(ne=>ne.toLowerCase()===D.toLowerCase())?D:""}
          ?disabled=${d}
          aria-label=${g==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${ne=>{let S=ne.target.value.trim();S&&S!==_&&q(S)}}
          @keydown=${ne=>{ne.key==="Enter"&&ne.target.blur()}}
        />`:$}
        ${!b&&_!==""&&_!=="none"?m(g,_):$}
      </div>`},m=(g,M)=>{let L=u(`along-${g}`),_=L!==void 0?L:g==="pick"?i.pick_along??[]:i.along,F=new Set(o.events.filter(K=>K.event_id===i.event_id&&!K.own).map(K=>K.kid)),D=[...ke(e).filter(K=>K!==i.kid&&!F.has(K)),...r.filter(K=>K!==M)];return D.length?f`<div class="field-sub">
        <span class="field-label">${g==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${g==="pick"?"Coming home too. Anyone already there just gets in.":g==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${g==="drop"?"Riding along on the drop-off":g==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${D.map(K=>{let z=r.includes(K),_e=z?me(e,K):we(e,K),ne=z?We:Te(e).get(K)??ue(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${ne.color};--rgb:${ne.rgb}"
              aria-pressed=${_.includes(K)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,K,g)}
            >
              <span class="avatar ${z?"driver":""}" aria-hidden="true">${Ae(_e)}</span>${_e}
            </button>`})}
        </div>
      </div>`:$},v=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",w=i.drop===i.pick&&r.includes(i.drop),C=u("stay"),b=C!==void 0?!!C:i.stay&&w,y=u("along"),B=y!==void 0?y:i.along,V=i.own?[...ke(e),...r.filter(g=>g!==i.own)]:[],Z=i.own!=null&&i.takes!=null,k=i.own!=null&&!Z,A=u("takes"),x=A!==void 0?A:i.takes??null,P=u("arrive"),E=this.arriveDraft!==void 0?this.arriveDraft:P!==void 0?P:i.arrive_by,O=u("leave"),j=this.leaveDraft!==void 0?this.leaveDraft:O!==void 0?O:i.leave_by??null,X=u("starts"),te=this.startsDraft!==void 0?this.startsDraft:X!==void 0?X:i.actual_start??null,J=(g,M)=>{let L=g!=="leave",_=L?i.start:i.end,F=q=>()=>g==="arrive"?this.nudgeArrive(i,q):g==="starts"?this.nudgeStarts(i,q):this.nudgeLeave(i,q),D=(q,K,z,_e)=>f`<button
          type="button"
          class="step"
          aria-label=${K}
          ?disabled=${d||_e}
          @pointerdown=${()=>this.startHold(F(q))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(F(q))}
        >
          ${z}
        </button>`;return f`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${g==="arrive"?"Arrive":g==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${g==="starts"?Xt(M-_):Mn(M-_)}</span>
        </span>
        <span class="stepper">
          ${D(-5,"Five minutes earlier","−",!L&&M-5<=i.start)}
          <span class="arrive-value">${U(M)}</span>
          ${D(5,"Five minutes later","+",g==="starts"&&M+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${g==="arrive"?"Arrive on time":g==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>g==="arrive"?this.clearArrive():g==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},W=i.sides.includes("pick")||i.own!=null,ee=E!=null||this.timesOpen.arrive,be=W&&(j!=null||this.timesOpen.leave),De=te!=null||this.timesOpen.starts,je=g=>()=>{this.timesOpen={...this.timesOpen,[g]:!0}},Ge=()=>f`${ee?J("arrive",E??i.start):$}
      ${be?J("leave",j??i.end):$}
      ${De?J("starts",te??i.start):$}
      ${!ee||!be&&W||!De?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${ee?$:f`<button type="button" class="chip" ?disabled=${d} @click=${je("arrive")}>Arrive early or late</button>`}
              ${!be&&W?f`<button type="button" class="chip" ?disabled=${d} @click=${je("leave")}>Leave early or late</button>`:$}
              ${De?$:f`<button type="button" class="chip" ?disabled=${d} @click=${je("starts")}>Really starts later</button>`}
            </div>
          </div>`:$}`,$e=i.sides.includes("drop")&&i.sides.includes("pick"),Le=$e&&(b||this.stayDraft===i.id),et=()=>{let g=$e?f`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Le?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Le?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(i,!0,v):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:$;if(!Le)return f`${g} ${h("drop")} ${h("pick")}`;let M=b&&w?i.drop:"";return f`${g}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${M?$:f`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(L=>f`<button
                type="button"
                class="choice"
                aria-pressed=${M===L?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(M===L||!this.backend)return;let _=this.backend;this.stayDraft=null,this.save("stay",!0,()=>_.setRide(i.id,"both",L,this.scope,!0))}}
              >
                ${me(e,L)}
              </button>`)}
          </div>
          ${M?m("both",M):$}
        </div>`},Ee=[],ye=g=>g==="none"?"Not needed":Ks(e,g),Se=g=>r.includes(g)?me(e,g):we(e,g),Ve=(g,M,L)=>{M===""&&!L.length||Ee.push(`${g}: ${[M===""?"TBD":ye(M),...L.map(Se)].join(", ")}`)},T=g=>i.no_ride_unless_named&&g==="none"?"":g;i.own||Ve("Drop-off",T(i.drop),i.along),i.own||Ve("Pick-up",T(i.pick),i.pick_along??[]),!i.own&&i.stay&&Ee.push("Stay: yes"),Z&&Ee.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&Ee.push(`Take along: ${i.along.map(Se).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&Ee.push(`Arrive: ${Mn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&Ee.push(`Leave: ${Mn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&Ee.push(`Actual start: ${Xt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&Ee.push(`Actual end: ${Xt(i.actual_end-i.end)}`);let I=u("attending"),H=I!==void 0?!!I:i.attending!==!1;i.attending===!1&&Ee.splice(0,Ee.length,"Attending: no");let G=on(e,i);G&&Ee.push(`From: ${G.feed_name}`);let ie=this.renderAddedFrom(e,G),pe=o.date===this.today().date?"":`${ge(o.date)} · `,Ce=Jn(i)+(Z?"":Gs(i)),Oe=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${pe}${Z?"any time ":""}${Ce}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let g=i.place_name&&i.place_name!==i.title?i.place_name:"",M=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${Oe}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
        ${g?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${g}</span></div>`:$}
        <p class="field-hint">
          ${H?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${M}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!H)}>
          ${H?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:$}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...G?[`From: ${G.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${ie}`}return i.where==="home"?f`${Oe}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${ie}`:f`
      ${Oe}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
      ${i.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${ge(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:$}
      ${H?f`${i.where==="anywhere"?f`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:$}
            ${i.own?f`<p class="field-hint">${this.ownHint(e,i)}</p>`:et()}
      ${i.own?f`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${U(i.start)}–${U(i.end)}`:"At its set time"}</span>
            </span>
            ${x!=null?f`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||x<=5} @click=${()=>this.setTakes(i,Math.max(5,x-5))}>−</button>
                  <span class="arrive-value">${x} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||x+5>i.end-i.start} @click=${()=>this.setTakes(i,x+5)}>+</button>
                </span>`:$}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,x!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${x!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:$}
      ${k&&V.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${V.map(g=>f`<button type="button" class="chip" aria-pressed=${B.includes(g)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,g)}>
                  ${r.includes(g)?me(e,g):we(e,g)}
                </button>`)}
            </div>
          </div>`:$}
      ${Z?$:Ge()}
`:f`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!H)}>
        ${H?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:$}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${Ee.length?Ee.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${H&&!i.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:$}
      ${ie}
    `}renderAddedFrom(e,t){if(!t)return $;let o=e.outside?.feeds.find(l=>l.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:$}
    </div>`}};yn.styles=Rr,yn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",yn);function wu(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let u=+(d*i).toFixed(1);r.push(`${u},${d%2?5:0}`),a.push(`${u},${n-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${de`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function wa(s,n){return n===!1?!xt(s):n===!0?xt(s)&&!Bt(s.state):s.state===n}function $u(s){return`${s} ${s===1?"chore":"chores"} done`}function $a(s){return`${Qe(s)} ${s===1?"point":"points"}`}function ku(){let s=[document];for(let n of document.querySelectorAll("*"))n.shadowRoot&&s.push(n.shadowRoot);return s}function _a(s=3e3){let n=new CSSStyleSheet;n.replaceSync("*, *::before, *::after { cursor: none !important; }"),n.disabled=!0;let e,t=i=>{if(i)for(let r of ku())r.adoptedStyleSheets.includes(n)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,n]);n.disabled=!i},o=i=>{if(clearTimeout(e),i.pointerType==="touch"){t(!0);return}t(!1),e=setTimeout(()=>t(!0),s)};window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("pointerdown",o,{passive:!0}),e=setTimeout(()=>t(!0),s)}function Ea(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function Ca(s,n,e){if(!n)return()=>{};let t=e.everyMs??6e5,o=e.retryMs??3e4,i=e.idleMs??12e4,r=null,a=null,l=0,d=!1,u=m=>{if(d||a)return;let v=e.idleFor();if(v>=i){e.reload(m);return}a=setTimeout(()=>{a=null,u(m)},i-v)},c=async()=>{try{let m=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=m["kiosk.js"];!d&&v&&v!==n&&u(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},o)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let h=setInterval(()=>void c(),t);return()=>{d=!0,clearInterval(h),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function Pa(s,n=6e4,e=15e3){let t=null,o=setInterval(()=>{if(!s.connected||t)return;let i=!1;t=setTimeout(()=>{t=null,!i&&s.connected&&s.reconnect(!0)},e);let r=()=>{i=!0,t&&clearTimeout(t),t=null};s.ping().then(r,r)},n);return()=>{clearInterval(o),t&&clearTimeout(t),t=null}}var Aa=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],Ma=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function Sa(s,n,e,t){let o=Math.max(0,Math.min(n,s.length)),i=Math.max(o,Math.min(e,s.length));return{value:s.slice(0,o)+t+s.slice(i),caret:o+t.length}}function Da(s,n,e){let t=Math.max(0,Math.min(n,s.length)),o=Math.max(t,Math.min(e,s.length));if(t!==o)return{value:s.slice(0,t)+s.slice(o),caret:t};if(t===0)return{value:s,caret:0};let i=Array.from(s.slice(0,t));i.pop();let r=i.join("");return{value:r+s.slice(t),caret:r.length}}function La(s,n){return n===0||/\s$/.test(s.slice(0,n))}var Tu=new Set(["text","search","email","url","tel","number","password"]);function Ra(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&Tu.has(s.type)&&!s.readOnly&&!s.disabled}var _u={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},Eu={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},xn=class extends Ie{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=t=>t.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let t=e.selectionStart,o=e.selectionEnd;if(t!==null&&o!==null)return[t,o]}catch{}return[e.value.length,e.value.length]}apply(e,t,o){e.value=t;try{e.setSelectionRange(o,o)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=La(this.field.value,e)}press(e){let t=this.field;if(t){switch(e){case"hide":t.blur();return;case"done":this.commit(),t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),t.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[o,i]=this.selection(t),r=Da(t.value,o,i);this.apply(t,r.value,r.caret);break}default:{let o=e==="space"?" ":this.shift?e.toUpperCase():e,[i,r]=this.selection(t),a=Sa(t.value,i,r,o);this.apply(t,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let t=e.length>1,o=e==="layout"?this.layout==="letters"?"123":"ABC":_u[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":t?"wide":""}
      aria-label=${Eu[e]??o}
      aria-pressed=${e==="shift"?String(this.shift):$}
      @click=${()=>this.press(e)}
    >
      ${o}
    </button>`}render(){let e=this.layout==="letters"?Aa:Ma;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(t=>f`<div class="row">${t.map(o=>this.key(o))}</div>`)}
      </div>`}};xn.styles=ut`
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
  `,xn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",xn);function Cu(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function Oa(s){let n=new WeakSet,e=r=>{let a=r.composedPath();i(a);let l=a[0];Ra(l)&&s.attach(l)},t=()=>{setTimeout(()=>{let r=Cu();!s.target||r===s.target||(Ra(r)?s.attach(r):s.detach())},0)},o=r=>{n.has(r)||(n.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",t))},i=r=>{for(let a of r)a instanceof ShadowRoot&&o(a)};o(document),document.addEventListener("pointerdown",r=>i(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var Di="mydashlight",Pu=`/api/${Di}/pair`,Au=`/api/${Di}/pair/poll`,Li=`/${Di}`,Ri="pair";function Ia(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Ba(s,n){return`${s}${Li}?${Ri}=${encodeURIComponent(n)}`}function Mu(s,n,e=Date.now()){return{hassUrl:s,clientId:n.client_id,access_token:n.access_token,refresh_token:n.refresh_token,expires_in:n.expires_in,expires:e+n.expires_in*1e3}}var Ct=class extends Error{constructor(n,e=!1){super(n),this.busy=e}};async function Na(s=fetch){let n=await s(Pu,{method:"POST",cache:"no-store"});if(n.status===429)throw new Ct("Too many screens are asking to pair right now.",!0);if(!n.ok)throw new Ct(`Home Assistant answered ${n.status}.`);return await n.json()}async function ja(s,n,e=fetch){let t=await e(Au,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(t.status===404)return{status:"expired"};if(!t.ok)throw new Ct(`Home Assistant answered ${t.status}.`);let o=await t.json();return o.status==="paired"&&o.auth?{status:"paired",auth:Mu(n,o.auth)}:{status:"pending"}}var Wt=function(s,n){let o=s,i=wn[n],r=null,a=0,l=null,d=[],u={},c=function(k,A){a=o*4+17,r=(function(x){let P=new Array(x);for(let E=0;E<x;E+=1){P[E]=new Array(x);for(let O=0;O<x;O+=1)P[E][O]=null}return P})(a),p(0,0),p(a-7,0),p(0,a-7),v(),m(),C(k,A),o>=7&&w(k),l==null&&(l=B(o,i,d)),b(l,A)},p=function(k,A){for(let x=-1;x<=7;x+=1)if(!(k+x<=-1||a<=k+x))for(let P=-1;P<=7;P+=1)A+P<=-1||a<=A+P||(0<=x&&x<=6&&(P==0||P==6)||0<=P&&P<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=P&&P<=4?r[k+x][A+P]=!0:r[k+x][A+P]=!1)},h=function(){let k=0,A=0;for(let x=0;x<8;x+=1){c(!0,x);let P=at.getLostPoint(u);(x==0||k>P)&&(k=P,A=x)}return A},m=function(){for(let k=8;k<a-8;k+=1)r[k][6]==null&&(r[k][6]=k%2==0);for(let k=8;k<a-8;k+=1)r[6][k]==null&&(r[6][k]=k%2==0)},v=function(){let k=at.getPatternPosition(o);for(let A=0;A<k.length;A+=1)for(let x=0;x<k.length;x+=1){let P=k[A],E=k[x];if(r[P][E]==null)for(let O=-2;O<=2;O+=1)for(let j=-2;j<=2;j+=1)O==-2||O==2||j==-2||j==2||O==0&&j==0?r[P+O][E+j]=!0:r[P+O][E+j]=!1}},w=function(k){let A=at.getBCHTypeNumber(o);for(let x=0;x<18;x+=1){let P=!k&&(A>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=P}for(let x=0;x<18;x+=1){let P=!k&&(A>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=P}},C=function(k,A){let x=i<<3|A,P=at.getBCHTypeInfo(x);for(let E=0;E<15;E+=1){let O=!k&&(P>>E&1)==1;E<6?r[E][8]=O:E<8?r[E+1][8]=O:r[a-15+E][8]=O}for(let E=0;E<15;E+=1){let O=!k&&(P>>E&1)==1;E<8?r[8][a-E-1]=O:E<9?r[8][15-E-1+1]=O:r[8][15-E-1]=O}r[a-8][8]=!k},b=function(k,A){let x=-1,P=a-1,E=7,O=0,j=at.getMaskFunction(A);for(let X=a-1;X>0;X-=2)for(X==6&&(X-=1);;){for(let te=0;te<2;te+=1)if(r[P][X-te]==null){let J=!1;O<k.length&&(J=(k[O]>>>E&1)==1),j(P,X-te)&&(J=!J),r[P][X-te]=J,E-=1,E==-1&&(O+=1,E=7)}if(P+=x,P<0||a<=P){P-=x,x=-x;break}}},y=function(k,A){let x=0,P=0,E=0,O=new Array(A.length),j=new Array(A.length);for(let W=0;W<A.length;W+=1){let ee=A[W].dataCount,be=A[W].totalCount-ee;P=Math.max(P,ee),E=Math.max(E,be),O[W]=new Array(ee);for(let $e=0;$e<O[W].length;$e+=1)O[W][$e]=255&k.getBuffer()[$e+x];x+=ee;let De=at.getErrorCorrectPolynomial(be),Ge=$n(O[W],De.getLength()-1).mod(De);j[W]=new Array(De.getLength()-1);for(let $e=0;$e<j[W].length;$e+=1){let Le=$e+Ge.getLength()-j[W].length;j[W][$e]=Le>=0?Ge.getAt(Le):0}}let X=0;for(let W=0;W<A.length;W+=1)X+=A[W].totalCount;let te=new Array(X),J=0;for(let W=0;W<P;W+=1)for(let ee=0;ee<A.length;ee+=1)W<O[ee].length&&(te[J]=O[ee][W],J+=1);for(let W=0;W<E;W+=1)for(let ee=0;ee<A.length;ee+=1)W<j[ee].length&&(te[J]=j[ee][W],J+=1);return te},B=function(k,A,x){let P=za.getRSBlocks(k,A),E=Ha();for(let j=0;j<x.length;j+=1){let X=x[j];E.put(X.getMode(),4),E.put(X.getLength(),at.getLengthInBits(X.getMode(),k)),X.write(E)}let O=0;for(let j=0;j<P.length;j+=1)O+=P[j].dataCount;if(E.getLengthInBits()>O*8)throw"code length overflow. ("+E.getLengthInBits()+">"+O*8+")";for(E.getLengthInBits()+4<=O*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=O*8||(E.put(236,8),E.getLengthInBits()>=O*8));)E.put(17,8);return y(E,P)};u.addData=function(k,A){A=A||"Byte";let x=null;switch(A){case"Numeric":x=Su(k);break;case"Alphanumeric":x=Du(k);break;case"Byte":x=Lu(k);break;case"Kanji":x=Ru(k);break;default:throw"mode:"+A}d.push(x),l=null},u.isDark=function(k,A){if(k<0||a<=k||A<0||a<=A)throw k+","+A;return r[k][A]},u.getModuleCount=function(){return a},u.make=function(){if(o<1){let k=1;for(;k<40;k++){let A=za.getRSBlocks(k,i),x=Ha();for(let E=0;E<d.length;E++){let O=d[E];x.put(O.getMode(),4),x.put(O.getLength(),at.getLengthInBits(O.getMode(),k)),O.write(x)}let P=0;for(let E=0;E<A.length;E++)P+=A[E].dataCount;if(x.getLengthInBits()<=P*8)break}o=k}c(!1,h())},u.createTableTag=function(k,A){k=k||2,A=typeof A>"u"?k*4:A;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+A+"px;",x+='">',x+="<tbody>";for(let P=0;P<u.getModuleCount();P+=1){x+="<tr>";for(let E=0;E<u.getModuleCount();E+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+k+"px;",x+=" height: "+k+"px;",x+=" background-color: ",x+=u.isDark(P,E)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},u.createSvgTag=function(k,A,x,P){let E={};typeof arguments[0]=="object"&&(E=arguments[0],k=E.cellSize,A=E.margin,x=E.alt,P=E.title),k=k||2,A=typeof A>"u"?k*4:A,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-title":null;let O=u.getModuleCount()*k+A*2,j,X,te,J,W="",ee;for(ee="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",W+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',W+=E.scalable?"":' width="'+O+'px" height="'+O+'px"',W+=' viewBox="0 0 '+O+" "+O+'" ',W+=' preserveAspectRatio="xMinYMin meet"',W+=P.text||x.text?' role="img" aria-labelledby="'+V([P.id,x.id].join(" ").trim())+'"':"",W+=">",W+=P.text?'<title id="'+V(P.id)+'">'+V(P.text)+"</title>":"",W+=x.text?'<description id="'+V(x.id)+'">'+V(x.text)+"</description>":"",W+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',W+='<path d="',te=0;te<u.getModuleCount();te+=1)for(J=te*k+A,j=0;j<u.getModuleCount();j+=1)u.isDark(te,j)&&(X=j*k+A,W+="M"+X+","+J+ee);return W+='" stroke="transparent" fill="black"/>',W+="</svg>",W},u.createDataURL=function(k,A){k=k||2,A=typeof A>"u"?k*4:A;let x=u.getModuleCount()*k+A*2,P=A,E=x-A;return Nu(x,x,function(O,j){if(P<=O&&O<E&&P<=j&&j<E){let X=Math.floor((O-P)/k),te=Math.floor((j-P)/k);return u.isDark(te,X)?0:1}else return 1})},u.createImgTag=function(k,A,x){k=k||2,A=typeof A>"u"?k*4:A;let P=u.getModuleCount()*k+A*2,E="";return E+="<img",E+=' src="',E+=u.createDataURL(k,A),E+='"',E+=' width="',E+=P,E+='"',E+=' height="',E+=P,E+='"',x&&(E+=' alt="',E+=V(x),E+='"'),E+="/>",E};let V=function(k){let A="";for(let x=0;x<k.length;x+=1){let P=k.charAt(x);switch(P){case"<":A+="&lt;";break;case">":A+="&gt;";break;case"&":A+="&amp;";break;case'"':A+="&quot;";break;default:A+=P;break}}return A},Z=function(k){k=typeof k>"u"?2:k;let x=u.getModuleCount()*1+k*2,P=k,E=x-k,O,j,X,te,J,W={"██":"█","█ ":"▀"," █":"▄","  ":" "},ee={"██":"▀","█ ":"▀"," █":" ","  ":" "},be="";for(O=0;O<x;O+=2){for(X=Math.floor((O-P)/1),te=Math.floor((O+1-P)/1),j=0;j<x;j+=1)J="█",P<=j&&j<E&&P<=O&&O<E&&u.isDark(X,Math.floor((j-P)/1))&&(J=" "),P<=j&&j<E&&P<=O+1&&O+1<E&&u.isDark(te,Math.floor((j-P)/1))?J+=" ":J+="█",be+=k<1&&O+1>=E?ee[J]:W[J];be+=`
`}return x%2&&k>0?be.substring(0,be.length-x-1)+Array(x+1).join("▀"):be.substring(0,be.length-1)};return u.createASCII=function(k,A){if(k=k||1,k<2)return Z(A);k-=1,A=typeof A>"u"?k*2:A;let x=u.getModuleCount()*k+A*2,P=A,E=x-A,O,j,X,te,J=Array(k+1).join("██"),W=Array(k+1).join("  "),ee="",be="";for(O=0;O<x;O+=1){for(X=Math.floor((O-P)/k),be="",j=0;j<x;j+=1)te=1,P<=j&&j<E&&P<=O&&O<E&&u.isDark(X,Math.floor((j-P)/k))&&(te=0),be+=te?J:W;for(X=0;X<k;X+=1)ee+=be+`
`}return ee.substring(0,ee.length-1)},u.renderTo2dContext=function(k,A){A=A||2;let x=u.getModuleCount();for(let P=0;P<x;P++)for(let E=0;E<x;E++)k.fillStyle=u.isDark(P,E)?"black":"white",k.fillRect(E*A,P*A,A,A)},u};Wt.stringToBytes=function(s){let n=[];for(let e=0;e<s.length;e+=1){let t=s.charCodeAt(e);n.push(t&255)}return n};Wt.createStringToBytes=function(s,n){let e=(function(){let o=Iu(s),i=function(){let l=o.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=i(),u=i(),c=i(),p=String.fromCharCode(l<<8|d),h=u<<8|c;a[p]=h,r+=1}if(r!=n)throw r+" != "+n;return a})(),t=63;return function(o){let i=[];for(let r=0;r<o.length;r+=1){let a=o.charCodeAt(r);if(a<128)i.push(a);else{let l=e[o.charAt(r)];typeof l=="number"?(l&255)==l?i.push(l):(i.push(l>>>8),i.push(l&255)):i.push(t)}}return i}};var Me={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},wn={L:1,M:0,Q:3,H:2},rt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},at=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n=1335,e=7973,t=21522,o={},i=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return o.getBCHTypeInfo=function(r){let a=r<<10;for(;i(a)-i(n)>=0;)a^=n<<i(a)-i(n);return(r<<10|a)^t},o.getBCHTypeNumber=function(r){let a=r<<12;for(;i(a)-i(e)>=0;)a^=e<<i(a)-i(e);return r<<12|a},o.getPatternPosition=function(r){return s[r-1]},o.getMaskFunction=function(r){switch(r){case rt.PATTERN000:return function(a,l){return(a+l)%2==0};case rt.PATTERN001:return function(a,l){return a%2==0};case rt.PATTERN010:return function(a,l){return l%3==0};case rt.PATTERN011:return function(a,l){return(a+l)%3==0};case rt.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case rt.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case rt.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case rt.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){let a=$n([1],0);for(let l=0;l<r;l+=1)a=a.multiply($n([1,lt.gexp(l)],0));return a},o.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case Me.MODE_NUMBER:return 10;case Me.MODE_ALPHA_NUM:return 9;case Me.MODE_8BIT_BYTE:return 8;case Me.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case Me.MODE_NUMBER:return 12;case Me.MODE_ALPHA_NUM:return 11;case Me.MODE_8BIT_BYTE:return 16;case Me.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case Me.MODE_NUMBER:return 14;case Me.MODE_ALPHA_NUM:return 13;case Me.MODE_8BIT_BYTE:return 16;case Me.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},o.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let h=0,m=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let w=-1;w<=1;w+=1)p+w<0||a<=p+w||v==0&&w==0||m==r.isDark(c+v,p+w)&&(h+=1);h>5&&(l+=3+h-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let h=0;r.isDark(c,p)&&(h+=1),r.isDark(c+1,p)&&(h+=1),r.isDark(c,p+1)&&(h+=1),r.isDark(c+1,p+1)&&(h+=1),(h==0||h==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let u=Math.abs(100*d/a/a-50)/5;return l+=u*10,l},o})(),lt=(function(){let s=new Array(256),n=new Array(256);for(let t=0;t<8;t+=1)s[t]=1<<t;for(let t=8;t<256;t+=1)s[t]=s[t-4]^s[t-5]^s[t-6]^s[t-8];for(let t=0;t<255;t+=1)n[s[t]]=t;let e={};return e.glog=function(t){if(t<1)throw"glog("+t+")";return n[t]},e.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return s[t]},e})(),$n=function(s,n){if(typeof s.length>"u")throw s.length+"/"+n;let e=(function(){let o=0;for(;o<s.length&&s[o]==0;)o+=1;let i=new Array(s.length-o+n);for(let r=0;r<s.length-o;r+=1)i[r]=s[r+o];return i})(),t={};return t.getAt=function(o){return e[o]},t.getLength=function(){return e.length},t.multiply=function(o){let i=new Array(t.getLength()+o.getLength()-1);for(let r=0;r<t.getLength();r+=1)for(let a=0;a<o.getLength();a+=1)i[r+a]^=lt.gexp(lt.glog(t.getAt(r))+lt.glog(o.getAt(a)));return $n(i,0)},t.mod=function(o){if(t.getLength()-o.getLength()<0)return t;let i=lt.glog(t.getAt(0))-lt.glog(o.getAt(0)),r=new Array(t.getLength());for(let a=0;a<t.getLength();a+=1)r[a]=t.getAt(a);for(let a=0;a<o.getLength();a+=1)r[a]^=lt.gexp(lt.glog(o.getAt(a))+i);return $n(r,0).mod(o)},t},za=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],n=function(o,i){let r={};return r.totalCount=o,r.dataCount=i,r},e={},t=function(o,i){switch(i){case wn.L:return s[(o-1)*4+0];case wn.M:return s[(o-1)*4+1];case wn.Q:return s[(o-1)*4+2];case wn.H:return s[(o-1)*4+3];default:return}};return e.getRSBlocks=function(o,i){let r=t(o,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+i;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let u=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let h=0;h<u;h+=1)l.push(n(c,p))}return l},e})(),Ha=function(){let s=[],n=0,e={};return e.getBuffer=function(){return s},e.getAt=function(t){let o=Math.floor(t/8);return(s[o]>>>7-t%8&1)==1},e.put=function(t,o){for(let i=0;i<o;i+=1)e.putBit((t>>>o-i-1&1)==1)},e.getLengthInBits=function(){return n},e.putBit=function(t){let o=Math.floor(n/8);s.length<=o&&s.push(0),t&&(s[o]|=128>>>n%8),n+=1},e},Su=function(s){let n=Me.MODE_NUMBER,e=s,t={};t.getMode=function(){return n},t.getLength=function(r){return e.length},t.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(o(a.substring(l,l+1)),4):a.length-l==2&&r.put(o(a.substring(l,l+2)),7))};let o=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+i(r.charAt(l));return a},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return t},Du=function(s){let n=Me.MODE_ALPHA_NUM,e=s,t={};t.getMode=function(){return n},t.getLength=function(i){return e.length},t.write=function(i){let r=e,a=0;for(;a+1<r.length;)i.put(o(r.charAt(a))*45+o(r.charAt(a+1)),11),a+=2;a<r.length&&i.put(o(r.charAt(a)),6)};let o=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return t},Lu=function(s){let n=Me.MODE_8BIT_BYTE,e=s,t=Wt.stringToBytes(s),o={};return o.getMode=function(){return n},o.getLength=function(i){return t.length},o.write=function(i){for(let r=0;r<t.length;r+=1)i.put(t[r],8)},o},Ru=function(s){let n=Me.MODE_KANJI,e=s,t=Wt.stringToBytes;(function(r,a){let l=t(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=t(s),i={};return i.getMode=function(){return n},i.getLength=function(r){return~~(o.length/2)},i.write=function(r){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},i},Fa=function(){let s=[],n={};return n.writeByte=function(e){s.push(e&255)},n.writeShort=function(e){n.writeByte(e),n.writeByte(e>>>8)},n.writeBytes=function(e,t,o){t=t||0,o=o||e.length;for(let i=0;i<o;i+=1)n.writeByte(e[i+t])},n.writeString=function(e){for(let t=0;t<e.length;t+=1)n.writeByte(e.charCodeAt(t))},n.toByteArray=function(){return s},n.toString=function(){let e="";e+="[";for(let t=0;t<s.length;t+=1)t>0&&(e+=","),e+=s[t];return e+="]",e},n},Ou=function(){let s=0,n=0,e=0,t="",o={},i=function(a){t+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(s=s<<8|a&255,n+=8,e+=1;n>=6;)i(s>>>n-6),n-=6},o.flush=function(){if(n>0&&(i(s<<6-n),s=0,n=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)t+="="}},o.toString=function(){return t},o},Iu=function(s){let n=s,e=0,t=0,o=0,i={};i.read=function(){for(;o<8;){if(e>=n.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=n.charAt(e);if(e+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;t=t<<6|r(l.charCodeAt(0)),o+=6}let a=t>>>o-8&255;return o-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return i},Bu=function(s,n){let e=s,t=n,o=new Array(s*n),i={};i.setPixel=function(d,u,c){o[u*e+d]=c},i.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(t),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(t),d.writeByte(0);let u=2,c=a(u);d.writeByte(u);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let u=d,c=0,p=0,h={};return h.write=function(m,v){if(m>>>v)throw"length over";for(;c+v>=8;)u.writeByte(255&(m<<c|p)),v-=8-c,m>>>=8-c,p=0,c=0;p=m<<c|p,c=c+v},h.flush=function(){c>0&&u.writeByte(p)},h},a=function(d){let u=1<<d,c=(1<<d)+1,p=d+1,h=l();for(let b=0;b<u;b+=1)h.add(String.fromCharCode(b));h.add(String.fromCharCode(u)),h.add(String.fromCharCode(c));let m=Fa(),v=r(m);v.write(u,p);let w=0,C=String.fromCharCode(o[w]);for(w+=1;w<o.length;){let b=String.fromCharCode(o[w]);w+=1,h.contains(C+b)?C=C+b:(v.write(h.indexOf(C),p),h.size()<4095&&(h.size()==1<<p&&(p+=1),h.add(C+b)),C=b)}return v.write(h.indexOf(C),p),v.write(c,p),v.flush(),m.toByteArray()},l=function(){let d={},u=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=u,u+=1},c.size=function(){return u},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return i},Nu=function(s,n,e){let t=Bu(s,n);for(let a=0;a<n;a+=1)for(let l=0;l<s;l+=1)t.setPixel(l,a,e(l,a));let o=Fa();t.write(o);let i=Ou(),r=o.toByteArray();for(let a=0;a<r.length;a+=1)i.writeByte(r[a]);return i.flush(),"data:image/gif;base64,"+i},Ua=Wt,Lp=Wt.stringToBytes;function Wa(s){let n=Ua(0,"M");n.addData(s),n.make();let e=n.getModuleCount(),t="";for(let o=0;o<e;o++)for(let i=0;i<e;i++)n.isDark(o,i)&&(t+=`M${i} ${o}h1v1h-1z`);return{size:e,d:t}}var ju=1e4,kn=class extends Ie{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,t){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,t))}async newCode(){try{let e=await Na();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof Ct&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),ju)}}async poll(e){let t=this.secret;if(t)try{let o=await ja(t,location.origin);if(!this.running||t!==this.secret)return;if(this.problem=null,o.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:o.auth}));return}if(o.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return $;let{size:e,d:t}=Wa(Ba(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${de`<path d=${t} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return f`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?Ia(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${Li}?${Ri}</span> and type the code.
          </li>
          <li>You’ll need to be a Home Assistant admin. The screen signs in as you.</li>
        </ol>
      </div>
      <div class="qr">${this.qr()}</div>
      <div class="foot">
        ${this.problem?f`<span class="problem" role="alert">${this.problem}</span>`:f`<span>${this.code?`A new code appears in ${e} minute${e===1?"":"s"}.`:"Getting a code…"}</span>`}
        <button type="button" class="link" @click=${()=>this.dispatchEvent(new CustomEvent("password"))}>
          Sign in with a password instead
        </button>
      </div>
    </div>`}};kn.styles=ut`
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
  `,kn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",kn);var Oi="hassTokens";function Ka(){try{let s=localStorage.getItem(Oi);return s?JSON.parse(s):null}catch{return null}}function Ii(s){try{s?localStorage.setItem(Oi,JSON.stringify(s)):localStorage.removeItem(Oi)}catch{}}function zu(s){let n=document.getElementById("problem");n&&(n.hidden=!1,n.querySelector("p").textContent=s)}function Hu(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(n=>{let e=t=>{s.stop(),s.hidden=!0,n(t)};s.addEventListener("paired",t=>e(t.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function Fu(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let n=location.search.includes("auth_callback");if(!n&&!Ka()){let e=await Hu();e&&Ii(e)}try{let e=await to({hassUrl:location.origin,loadTokens:async()=>Ka(),saveTokens:Ii});n&&history.replaceState(null,"",location.pathname+di(location.search));let t=await no({auth:e});s.backend=new Ln(t),Pa(t),Ca(t,Ea(import.meta.url),{reload:Uu,idleFor:()=>Date.now()-Ya}),t.addEventListener("reconnect-error",(o,i)=>{i===2&&Va()})}catch(e){if(e===2){Va();return}zu(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var Ya=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>Ya=Date.now(),{capture:!0,passive:!0});var Ga="mydashlight-reloaded-for";function Uu(s){try{if(sessionStorage.getItem(Ga)===s)return;sessionStorage.setItem(Ga,s)}catch{}location.reload()}function Va(){Ii(null),location.replace(location.pathname+di(location.search))}var Xa=$t(location.search),qa=document.querySelector("mydashlight-keyboard");qa&&Xa.keyboard!==!1&&Oa(qa);Xa.cursor!=="show"&&_a();Fu();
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
