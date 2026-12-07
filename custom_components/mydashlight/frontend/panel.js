var Qr=Object.defineProperty;var rs=(s,t)=>()=>(s&&(t=s(s=0)),t);var ea=(s,t)=>{for(var e in t)Qr(s,e,{get:t[e],enumerable:!0})};function Yn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function ni(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function kl(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function dr(s){return kl(s,t=>t.unicode)}function Tl(s){function t(e,n,o){let i=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}t(It),t(bt,bl,{[hr]:[ml,!0],[ur]:[[vl,yl]],[fr]:[xl,!0]}),t(ri,void 0,{[pr]:[""]})}function gr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function El(s){let t=await new Promise((e,n)=>{let o=indexedDB.open(s,fl);ii[s]=o,o.onupgradeneeded=i=>{i.oldVersion<gl&&Tl(o.result)},gr(e,n,o)});return t.onclose=()=>li(s),t}function _l(s){return Zn[s]||(Zn[s]=El(s)),Zn[s]}function Ve(s,t,e,n){return new Promise((o,i)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(d=>r.objectStore(d)),l;n(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function li(s){let t=ii[s],e=t&&t.result;if(e){e.close();let n=Qn[s];if(n)for(let o of n)o()}delete ii[s],delete Zn[s],delete Qn[s]}function Cl(s){return new Promise((t,e)=>{li(s);let n=indexedDB.deleteDatabase(s);gr(t,e,n)})}function Pl(s,t){let e=Qn[s];e||(e=Qn[s]=[]),e.push(t)}function Ot(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||Sl.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function mr(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=Al)}function Ml(s){return s.map(({annotation:e,emoticon:n,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:p})=>{let u=[...new Set(mr([...(r||[]).map(Ot).flat(),...(l||[]).map(Ot).flat(),...Ot(e),n]))].sort(),b={annotation:e,group:o,order:i,tags:l,tokens:u,unicode:d,version:p};if(n&&(b.emoticon=n),r&&(b.shortcodes=r),a){b.skinTones=[],b.skinUnicodes=[],b.skinVersions=[];for(let{tone:c,emoji:g,version:x}of a)b.skinTones.push(c),b.skinUnicodes.push(g),b.skinVersions.push(x)}return b})}function br(s,t,e,n){s[t](e).onsuccess=o=>n&&n(o.target.result)}function mt(s,t,e){br(s,"get",t,e)}function vr(s,t,e){br(s,"getAll",t,e)}function di(s){s.commit&&s.commit()}function Dl(s,t){let e=s[0];for(let n=1;n<s.length;n++){let o=s[n];t(e)>t(o)&&(e=o)}return e}function yr(s,t){let e=Dl(s,o=>o.length),n=[];for(let o of e)s.some(i=>i.findIndex(r=>t(r)===t(o))===-1)||n.push(o);return n}async function Ll(s){return!await ci(s,It,Jn)}async function Rl(s,t,e){let[n,o]=await Promise.all([si,Jn].map(i=>ci(s,It,i)));return n===e&&o===t}async function Ol(s,t){return Ve(s,bt,zt,(n,o,i)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let p of d)if(r=p.unicode,t(p))return i(p);if(d.length<50)return i();a()}};a()})}async function xr(s,t,e,n){try{let o=Ml(t);await Ve(s,[bt,It],ai,([i,r],a)=>{let l,d,p=0;function u(){++p===2&&b()}function b(){if(!(l===n&&d===e)){i.clear();for(let c of o)i.put(c);r.put(n,si),r.put(e,Jn),di(a)}}mt(r,si,c=>{l=c,u()}),mt(r,Jn,c=>{d=c,u()})})}finally{}}async function Il(s,t){return Ve(s,bt,zt,(e,n,o)=>{let i=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);vr(e.index(ur),i,o)})}async function wr(s,t){let e=mr(Ot(t));return e.length?Ve(s,bt,zt,(n,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=yr(r,p=>p.unicode);i(d.sort((p,u)=>p.order<u.order?-1:1))};for(let d=0;d<e.length;d++){let p=e[d],u=d===e.length-1?IDBKeyRange.bound(p,p+"￿",!1,!0):IDBKeyRange.only(p);vr(n.index(hr),u,b=>{r.push(b),a()})}}):[]}async function jl(s,t){let e=await wr(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(i=>i.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Ol(s,o=>(o.shortcodes||[]).includes(t.toLowerCase()))||null}async function zl(s,t){return Ve(s,bt,zt,(e,n,o)=>mt(e,t,i=>{if(i)return o(i);mt(e.index(fr),t,r=>o(r||null))}))}function ci(s,t,e){return Ve(s,t,zt,(n,o,i)=>mt(n,e,i))}function Nl(s,t,e,n){return Ve(s,t,ai,(o,i)=>{o.put(n,e),di(i)})}function Bl(s,t){return Ve(s,ri,ai,(e,n)=>mt(e,t,o=>{e.put((o||0)+1,t),di(n)}))}function Hl(s,t,e){return e===0?[]:Ve(s,[ri,bt],zt,([n,o],i,r)=>{let a=[];n.index(pr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function p(c){if(a.push(c),a.length===e)return r(a);d.continue()}let u=d.primaryKey,b=t.byName(u);if(b)return p(b);mt(o,u,c=>{if(c)return p(c);d.continue()})}})}function Fl(s,t){let e=new Map;for(let o of s){let i=t(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let p=r.charAt(d),u=a.get(p);u||(u=new Map,a.set(p,u)),a=u}let l=a.get(Xn);l||(l=[],a.set(Xn,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let p=o.charAt(d),u=r.get(p);if(u)r=u;else return[]}if(i)return r.get(Xn)||[];let a=[],l=[r];for(;l.length;){let p=[...l.shift().entries()].sort((u,b)=>u[0]<b[0]?-1:1);for(let[u,b]of p)u===Xn?a.push(...b):l.push(b)}return a}}function Wl(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Ul.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function cr(s){Wl(s);let t=(b,c)=>b.name.toLowerCase()<c.name.toLowerCase()?-1:1,e=s.sort(t),o=Fl(s,b=>{let c=new Set;if(b.shortcodes)for(let g of b.shortcodes)for(let x of Ot(g))c.add(x);return c}),i=b=>o(b,!0),r=b=>o(b,!1),a=b=>{let c=Ot(b),g=c.map((x,$)=>($<c.length-1?i:r)(x));return yr(g,x=>x.name).sort(t)},l=new Map,d=new Map;for(let b of s){d.set(b.name.toLowerCase(),b);for(let c of b.shortcodes||[])l.set(c.toLowerCase(),b)}return{all:e,search:a,byShortcode:b=>l.get(b.toLowerCase()),byName:b=>d.get(b.toLowerCase())}}function hn(s){if(!s)return s;if(Kl&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function $r(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Gl(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Vl.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function kr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function ql(s){let t=await fetch(s,{method:"HEAD"});kr(t,s);let e=t.headers.get("etag");return $r(e),e}async function oi(s){let t=await fetch(s);kr(t,s);let e=t.headers.get("etag");$r(e);let n=await t.json();return Gl(n),[e,n]}function Yl(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,o=-1;++o<n;)t+=String.fromCharCode(e[o]);return t}function Xl(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),o=-1;++o<t;)n[o]=s.charCodeAt(o);return e}async function Tr(s){let t=JSON.stringify(s),e=Xl(t),n=await crypto.subtle.digest("SHA-1",e),o=Yl(n);return btoa(o)}async function Zl(s,t){let e,n=await ql(t);if(!n){let o=await oi(t);n=o[0],e=o[1],n||(n=await Tr(e))}await Rl(s,t,n)||(e||(e=(await oi(t))[1]),await xr(s,e,t,n))}async function Jl(s,t){let[e,n]=await oi(t);e||(e=await Tr(n)),await xr(s,n,t,e)}async function Ql(s,t){try{await Zl(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var fl,gl,bt,It,ri,ml,hr,bl,pr,vl,yl,ur,si,Jn,lr,zt,ai,fr,xl,wl,$l,ii,Zn,Qn,Sl,Al,Xn,Ul,Kl,Vl,jt,hi=rs(()=>{fl=1,gl=1,bt="emoji",It="keyvalue",ri="favorites",ml="tokens",hr="tokens",bl="unicode",pr="count",vl="group",yl="order",ur="group-order",si="eTag",Jn="url",lr="skinTone",zt="readonly",ai="readwrite",fr="skinUnicodes",xl="skinUnicodes",wl="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",$l="en";ii={},Zn={},Qn={};Sl=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);Al=2;Xn="";Ul=["name","url"];Kl=typeof wrappedJSObject<"u";Vl=["annotation","emoji","group","order","version"];jt=class{constructor({dataSource:t=wl,locale:e=$l,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=cr(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await _l(this._dbName);Pl(this._dbName,this._clear);let e=this.dataSource;await Ll(t)?await Jl(t,e):this._lazyUpdate=Ql(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return ni(t),await this.ready(),dr(await Il(this._db,t)).map(hn)}async getEmojiBySearchQuery(t){Yn(t),await this.ready();let e=this._custom.search(t),n=dr(await wr(this._db,t)).map(hn);return[...e,...n]}async getEmojiByShortcode(t){Yn(t),await this.ready();let e=this._custom.byShortcode(t);return e||hn(await jl(this._db,t))}async getEmojiByUnicodeOrName(t){Yn(t),await this.ready();let e=this._custom.byName(t);return e||hn(await zl(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await ci(this._db,It,lr)||0}async setPreferredSkinTone(t){return ni(t),await this.ready(),Nl(this._db,It,lr,t)}async incrementFavoriteEmojiCount(t){return Yn(t),await this.ready(),Bl(this._db,t)}async getTopFavoriteEmoji(t){return ni(t),await this.ready(),(await Hl(this._db,this._custom,t)).map(hn)}set customEmoji(t){this._custom=cr(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await li(this._dbName)}async delete(){await this._shutdown(),await Cl(this._dbName)}}});function _r(s){return s.unicode.includes("‍")}function ld(s){let t=Cr(s,"#000"),e=Cr(s,"#fff");return t&&e&&ad(t,e)}function dd(){let s=Object.entries(td);try{for(let[t,e]of s)if(ld(t))return e}catch{}finally{}return s[0][1]}function gd(s,t){if(t===0)return s;let e=s.indexOf(pd);return e!==-1?s.substring(0,e)+String.fromCodePoint(ud+t-1)+s.substring(e):(s.endsWith(cd)&&(s=s.substring(0,s.length-1)),s+hd+String.fromCodePoint(fd+t-1))}function Oe(s){s.preventDefault(),s.stopPropagation()}function gi(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function Ir(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function md(s,t){let e=n=>{let o={};for(let i of n)typeof i.tone=="number"&&i.version<=t&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:n,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:n,name:a,shortcodes:i,url:r,category:l,annotation:d,id:n||a,skins:o&&e(o)}))}function vd(s,t,e){let n;bd?(n=new ResizeObserver(e),n.observe(s)):ts(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function Pr(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function Sr(s,t,e){let n=Pr(t);if(!n){if(!vt){vt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])vt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(vt),vt.firstChild.nodeValue=s,Pr(vt)}finally{vt.remove()}}return n}function xd(s,t,e){let n=!0;for(let o of s){let i=e(o);if(!i)continue;typeof mi>"u"&&(mi=Sr(yd,t,t));let a=Sr(o.unicode,i,t)/1.8<mi;xi.set(o.unicode,a),a||(n=!1)}return n}function wd(s){return Ir(s,t=>t)}function $d(s){s&&(s.scrollTop=0)}function pn(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function Ar(s){return""+s}function kd(s){let t=document.createElement("template");return t.innerHTML=s,t}function Pd(s,t){Cd?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function Sd(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function Ad(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,o=!1;n?o=Sd(n,s):(o=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),o&&Pd(n,s)}function Md(s,t){for(let e of t){let{targetNode:n,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)n.removeAttribute(r);else{let p=a+Ar(d)+l;n.setAttribute(r,p)}else{let p;Array.isArray(d)?Ad(d,e):d instanceof Element?(p=d,n.replaceWith(p)):n.nodeValue=Ar(d),p&&(e.targetNode=p)}}}function Dd(s){let t="",e=!1,n=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,p=s.length;d<p;d++){let u=s[d];if(t+=u.slice(a),d===p-1)break;for(let m=0;m<u.length;m++)switch(u.charAt(m)){case"<":{u.charAt(m+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let b=r[r.length-1],c=pn(i,b,()=>[]),g,x,$;if(n){let m=/(\S+)="?([^"=]*)$/.exec(u);g=m[1],x=m[2];let v=/^([^">]*)("?)/.exec(s[d+1]);$=v[1],t=t.slice(0,-1*m[0].length),a=v[0].length}else a=0;let k={attributeName:g,attributeValuePre:x,attributeValuePost:$,expressionIndex:d};c.push(k),!e&&!n&&(t+=" ")}return{template:kd(t),elementsToBindings:i}}function Mr(s,t,e){for(let n=0;n<s.length;n++){let o=s[n],i=o.attributeName?t:t.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Ld(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))Mr(n,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=t.get(++r);a&&Mr(a,i,e)}while(i=o.nextNode())}return e}function Rd(s){let{template:t,elementsToBindings:e}=pn(Td,s,()=>Dd(s)),n=t.cloneNode(!0).content.firstElementChild,o=Ld(n,e);return function(r){return Md(r,o),n}}function Od(s){let t=pn(Ed,s,()=>new Map),e=_d;function n(i,...r){let a=pn(t,i,()=>new Map);return pn(a,e,()=>Rd(i))(r)}function o(i,r,a){return i.map((l,d)=>{let p=e;e=a(l);try{return r(l,d)}finally{e=p}})}return{map:o,html:n}}function Id(s,t,e,n,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:p,unicodeWithSkin:u}=e,{html:b,map:c}=Od(t);function g(m,v,A){return c(m,(z,V)=>b`<button role="${v?"option":"menuitem"}" aria-selected="${v?V===t.activeSearchItem:null}" aria-label="${d(z,t.currentSkinTone)}" title="${p(z)}" class="${"emoji"+(v&&V===t.activeSearchItem?" active":"")+(z.unicode?"":" custom-emoji")}" id="${`${A}-${z.id}`}" style="${z.unicode?null:`--custom-emoji-background: url(${JSON.stringify(z.url)})`}">${z.unicode?u(z,t.currentSkinTone):""}</button>`,z=>`${A}-${z.id}`)}let $=b`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${c(t.skinTones,(m,v)=>b`<div id="skintone-${v}" class="emoji ${v===t.activeSkinTone?"active":""}" aria-selected="${v===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[v]}" aria-label="${t.i18n.skinTones[v]}">${m}</div>`,m=>m)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${c(t.groups,m=>b`<button role="tab" class="nav-button" aria-controls="tab-${m.id}" aria-label="${t.i18n.categories[m.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===m.id}" title="${t.i18n.categories[m.name]}" data-group-id="${m.id}"><div class="nav-emoji emoji">${m.emoji}</div></button>`,m=>m.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${c(t.currentEmojisWithCategories,(m,v)=>b`<div><div id="menu-label-${v}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:m.category?m.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${v!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(m.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${v}" id="${t.searchMode?"search-results":null}">${g(m.emojis,t.searchMode,"emo")}</div></div>`,m=>m.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,k=(m,v)=>{for(let A of s.querySelectorAll(`[${m}]`))v(A,A.getAttribute(m))};if(l){s.appendChild($);for(let m of["click","focusout","input","keydown","keyup"])k(`data-on-${m}`,(v,A)=>{v.addEventListener(m,n[A])});k("data-ref",(m,v)=>{i[v]=m}),r.addEventListener("abort",()=>{s.removeChild($)})}k("data-action",(m,v)=>{let A=a.get(v);A||a.set(v,A=new WeakSet),A.has(m)||(A.add(m),o[v](m))})}function jd(s){let t=!1,e,n=new Map,o=new Set,i,r=()=>{if(t)return;let d=[...o];o.clear();try{for(let p of d)p()}finally{i=!1,o.size&&(i=!0,ns(r))}},a=new Proxy({},{get(d,p){if(e){let u=n.get(p);u||(u=new Set,n.set(p,u)),u.add(e)}return d[p]},set(d,p,u){if(d[p]!==u){d[p]=u;let b=n.get(p);if(b){for(let c of b)o.add(c);i||(i=!0,ns(r))}}return!0}}),l=d=>{let p=()=>{let u=e;e=p;try{return d()}finally{e=u}};return p()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function bi(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function zd(s,t,e){{let n=s.closest(".tabpanel"),o=Dr.get(n);o||(o=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),Dr.set(n,o),t.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Nd(s,t){let e={},n=new AbortController,o=n.signal,{state:i,createEffect:r}=jd(o),a=new Map;es(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),es(i,t),es(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:id,isRtl:!1,currentGroupIndex:0,groups:pi,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=w=>{s.getElementById(w).focus()},d=w=>s.getElementById(`emo-${w.id}`),p=(w,P)=>{e.rootElement.dispatchEvent(new CustomEvent(w,{detail:P,bubbles:!0,composed:!0}))},u=(w,P)=>w.id===P.id,b=(w,P)=>{let{category:j,emojis:B}=w,{category:J,emojis:Q}=P;return j!==J?!1:bi(B,Q,u)},c=w=>{bi(i.currentEmojis,w,u)||(i.currentEmojis=w)},g=w=>{i.searchMode!==w&&(i.searchMode=w)},x=w=>{bi(i.currentEmojisWithCategories,w,b)||(i.currentEmojisWithCategories=w)},$=(w,P)=>P&&w.skins&&w.skins[P]||w.unicode,v={labelWithSkin:(w,P)=>wd([w.name||$(w,P),w.annotation,...w.shortcodes||vi].filter(Boolean)).join(", "),titleForEmoji:w=>w.annotation||(w.shortcodes||vi).join(", "),unicodeWithSkin:$},A={onClickSkinToneButton:Ne,onEmojiClick:wt,onNavClick:nt,onNavKeydown:xt,onSearchKeydown:qe,onSkinToneOptionsClick:ze,onSkinToneOptionsFocusOut:ve,onSkinToneOptionsKeydown:$t,onSkinToneOptionsKeyup:ce,onSearchInput:$e},z={calculateEmojiGridStyle:xe,updateOnIntersection:K},V=!0;r(()=>{Id(s,i,v,A,z,e,o,a,V),V=!1}),i.emojiVersion||fi().then(w=>{w||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function w(){let P=!1,j=setTimeout(()=>{P=!0,i.message=i.i18n.loadingMessage},nd);try{await i.database.ready(),i.databaseLoaded=!0}catch(B){console.error(B),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(j),P&&(P=!1,i.message="")}}i.database&&w()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Er};`}),r(()=>{i.customEmoji&&i.database&&se()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==yi&&(i.groups=yi):i.groups!==pi&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=pi)}),r(()=>{async function w(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}w()}),r(()=>{i.skinTones=Array(Er).fill().map((w,P)=>gd(i.skinToneEmoji,P))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function w(){let{database:P}=i,j=(await Promise.all(od.map(B=>P.getEmojiByUnicodeOrName(B)))).filter(Boolean);i.defaultFavoriteEmojis=j}i.databaseLoaded&&w()});function se(){let{customEmoji:w,database:P}=i,j=w||vi;P.customEmoji!==j&&(P.customEmoji=j)}r(()=>{async function w(){se();let{database:P,defaultFavoriteEmojis:j,numColumns:B}=i,J=await P.getTopFavoriteEmoji(B),Q=await Ee(Ir([...J,...j],M=>M.unicode||M.name).slice(0,B));i.currentFavorites=Q}i.databaseLoaded&&i.defaultFavoriteEmojis&&w()});function xe(w){vd(w,o,()=>{{let P=getComputedStyle(e.rootElement),j=parseInt(P.getPropertyValue("--num-columns"),10),B=P.getPropertyValue("direction")==="rtl";i.numColumns=j,i.isRtl=B}})}function K(w){zd(w,o,P=>{for(let{target:j,isIntersecting:B}of P)j.classList.toggle("onscreen",B)})}r(()=>{async function w(){let{searchText:P,currentGroup:j,databaseLoaded:B,customEmoji:J}=i;if(!B)i.currentEmojis=[],i.searchMode=!1;else if(P.length>=ed){let Q=await we(P);i.searchText===P&&(c(Q),g(!0))}else{let{id:Q}=j;if(Q!==-1||J&&J.length){let M=await tt(Q);i.currentGroup.id===Q&&(c(M),g(!1))}}}w()});let Te=()=>{ts(()=>$d(e.tabpanelElement))};r(()=>{let{currentEmojis:w,emojiVersion:P}=i,j=w.filter(B=>B.unicode).filter(B=>_r(B)&&!xi.has(B.unicode));if(!P&&j.length)c(w),ts(()=>De(j));else{let B=P?w:w.filter(et);c(B),Te()}});function De(w){xd(w,e.baselineEmoji,d)?Te():i.currentEmojis=[...i.currentEmojis]}function et(w){return!w.unicode||!_r(w)||xi.get(w.unicode)}async function Ge(w){let P=i.emojiVersion||await fi();return w.filter(({version:j})=>!j||j<=P)}async function Ee(w){return md(w,i.emojiVersion||await fi())}async function tt(w){let P=w===-1?i.customEmoji:await i.database.getEmojiByGroup(w);return Ee(await Ge(P))}async function we(w){return Ee(await Ge(await i.database.getEmojiBySearchQuery(w)))}r(()=>{}),r(()=>{function w(){let{searchMode:j,currentEmojis:B}=i;if(j)return[{category:"",emojis:B}];let J=new Map;for(let Q of B){let M=Q.category||"",F=J.get(M);F||(F=[],J.set(M,F)),F.push(Q)}return[...J.entries()].map(([Q,M])=>({category:Q,emojis:M})).sort((Q,M)=>i.customCategorySorting(Q.category,M.category))}let P=w();x(P)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:w}=i;Rr(()=>{i.searchText=(w||"").trim(),i.activeSearchItem=-1})});function qe(w){if(!i.searchMode||!i.currentEmojis.length)return;let P=j=>{Oe(w),i.activeSearchItem=gi(j,i.activeSearchItem,i.currentEmojis)};switch(w.key){case"ArrowDown":return P(!1);case"ArrowUp":return P(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Oe(w),je(i.currentEmojis[i.activeSearchItem].id)}}function nt(w){let{target:P}=w,j=P.closest(".nav-button");if(!j)return;let B=parseInt(j.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(J=>J.id===B)}function xt(w){let{target:P,key:j}=w,B=J=>{J&&(Oe(w),J.focus())};switch(j){case"ArrowLeft":return B(P.previousElementSibling);case"ArrowRight":return B(P.nextElementSibling);case"Home":return B(P.parentElement.firstElementChild);case"End":return B(P.parentElement.lastElementChild)}}async function Ie(w){let P=await i.database.getEmojiByUnicodeOrName(w),j=[...i.currentEmojis,...i.currentFavorites].find(J=>J.id===w),B=j.unicode&&$(j,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(w),{emoji:P,skinTone:i.currentSkinTone,...B&&{unicode:B},...j.name&&{name:j.name}}}async function je(w){let P=Ie(w);p("emoji-click-sync",P),p("emoji-click",await P)}function wt(w){let{target:P}=w;if(!P.classList.contains("emoji"))return;Oe(w);let j=P.id.substring(4);je(j)}function ge(w){i.currentSkinTone=w,i.skinTonePickerExpanded=!1,l("skintone-button"),p("skin-tone-change",{skinTone:w}),i.database.setPreferredSkinTone(w)}function ze(w){let{target:{id:P}}=w,j=P&&P.match(/^skintone-(\d)/);if(!j)return;Oe(w);let B=parseInt(j[1],10);ge(B)}function Ne(w){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Oe(w),ts(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function $t(w){if(!i.skinTonePickerExpanded)return;let P=async j=>{Oe(w),i.activeSkinTone=j};switch(w.key){case"ArrowUp":return P(gi(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return P(gi(!1,i.activeSkinTone,i.skinTones));case"Home":return P(0);case"End":return P(i.skinTones.length-1);case"Enter":return Oe(w),ge(i.activeSkinTone);case"Escape":return Oe(w),i.skinTonePickerExpanded=!1,l("skintone-button")}}function ce(w){if(i.skinTonePickerExpanded)switch(w.key){case" ":return Oe(w),ge(i.activeSkinTone)}}async function ve(w){let{relatedTarget:P}=w;(!P||P.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function $e(w){i.rawSearchText=w.target.value}return{$set(w){es(i,w)},$destroy(){n.abort()}}}function Lr(s){s instanceof yt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var yi,pi,ed,Er,Rr,td,nd,sd,id,od,Or,rd,Cr,ad,ui,fi,xi,cd,hd,pd,ud,fd,ts,bd,yd,mi,vt,Td,Ed,_d,Cd,ns,Dr,vi,es,Bd,Hd,Fd,Ud,jr,Wd,yt,zr,Nr=rs(()=>{hi();yi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),pi=yi.slice(1),ed=2,Er=6,Rr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;td={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},nd=1e3,sd="🖐️",id=8,od=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Or='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',rd=(s,t)=>s<t?-1:s>t?1:0,Cr=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${Or}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},ad=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};fi=()=>(ui||(ui=new Promise(s=>Rr(()=>s(dd())))),ui),xi=new Map,cd="️",hd="\uD83C",pd="‍",ud=127995,fd=57339;ts=requestAnimationFrame,bd=typeof ResizeObserver=="function";yd="😀";Td=new WeakMap,Ed=new WeakMap,_d=Symbol("un-keyed"),Cd="replaceChildren"in Element.prototype;ns=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Dr=new WeakMap;vi=[],{assign:es}=Object;Bd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Hd="en",Fd={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Ud=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',jr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Wd=`:host{--emoji-font-family:${Or}}`,yt=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Ud+Wd,this.shadowRoot.appendChild(e),this._ctx={locale:Hd,dataSource:Bd,skinToneEmoji:sd,customCategorySorting:rd,customEmoji:null,i18n:Fd,emojiVersion:null,...t};for(let n of jr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Lr(this),this._cmp||(this._cmp=Nd(this.shadowRoot,this._ctx))}disconnectedCallback(){Lr(this),ns(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new jt({locale:t,dataSource:e}))}_dbFlush(){ns(()=>this._dbCreate())}},zr={};for(let s of jr)zr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties(yt.prototype,zr);customElements.get("emoji-picker")||customElements.define("emoji-picker",yt)});var Br={};ea(Br,{Database:()=>jt,Picker:()=>yt});var Hr=rs(()=>{Nr();hi()});var xn=globalThis,wn=xn.ShadowRoot&&(xn.ShadyCSS===void 0||xn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,as=Symbol(),Ci=new WeakMap,Ht=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==as)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(wn&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=Ci.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Ci.set(e,t))}return t}toString(){return this.cssText}},Pi=s=>new Ht(typeof s=="string"?s:s+"",void 0,as),it=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,o,i)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Ht(e,s,as)},Si=(s,t)=>{if(wn)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=xn.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,s.appendChild(n)}},ls=wn?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return Pi(e)})(s):s;var{is:ta,defineProperty:na,getOwnPropertyDescriptor:sa,getOwnPropertyNames:ia,getOwnPropertySymbols:oa,getPrototypeOf:ra}=Object,$n=globalThis,Ai=$n.trustedTypes,aa=Ai?Ai.emptyScript:"",la=$n.reactiveElementPolyfillSupport,Ft=(s,t)=>s,ds={toAttribute(s,t){switch(t){case Boolean:s=s?aa:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Di=(s,t)=>!ta(s,t),Mi={attribute:!0,type:String,converter:ds,reflect:!1,useDefault:!1,hasChanged:Di};Symbol.metadata??=Symbol("metadata"),$n.litPropertyMetadata??=new WeakMap;var Be=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Mi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&na(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:i}=sa(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Mi}static _$Ei(){if(this.hasOwnProperty(Ft("elementProperties")))return;let t=ra(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ft("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ft("properties"))){let e=this.properties,n=[...ia(e),...oa(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(ls(o))}else t!==void 0&&e.push(ls(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Si(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:ds).toAttribute(e,n.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ds;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,n,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??Di)(i,e)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:i},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Be.elementStyles=[],Be.shadowRootOptions={mode:"open"},Be[Ft("elementProperties")]=new Map,Be[Ft("finalized")]=new Map,la?.({ReactiveElement:Be}),($n.reactiveElementVersions??=[]).push("2.1.2");var hs=globalThis,Li=s=>s,kn=hs.trustedTypes,Ri=kn?kn.createPolicy("lit-html",{createHTML:s=>s}):void 0,ps="$lit$",He=`lit$${Math.random().toFixed(9).slice(2)}$`,us="?"+He,da=`<${us}>`,at=document,Wt=()=>at.createComment(""),Kt=s=>s===null||typeof s!="object"&&typeof s!="function",fs=Array.isArray,Bi=s=>fs(s)||typeof s?.[Symbol.iterator]=="function",cs=`[ 	
\f\r]`,Ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Oi=/-->/g,Ii=/>/g,ot=RegExp(`>|${cs}(?:([^\\s"'>=/]+)(${cs}*=${cs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ji=/'/g,zi=/"/g,Hi=/^(?:script|style|textarea|title)$/i,gs=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),h=gs(1),oe=gs(2),yc=gs(3),Fe=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Ni=new WeakMap,rt=at.createTreeWalker(at,129);function Fi(s,t){if(!fs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ri!==void 0?Ri.createHTML(t):t}var Ui=(s,t)=>{let e=s.length-1,n=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Ut;for(let a=0;a<e;a++){let l=s[a],d,p,u=-1,b=0;for(;b<l.length&&(r.lastIndex=b,p=r.exec(l),p!==null);)b=r.lastIndex,r===Ut?p[1]==="!--"?r=Oi:p[1]!==void 0?r=Ii:p[2]!==void 0?(Hi.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=ot):p[3]!==void 0&&(r=ot):r===ot?p[0]===">"?(r=o??Ut,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,d=p[1],r=p[3]===void 0?ot:p[3]==='"'?zi:ji):r===zi||r===ji?r=ot:r===Oi||r===Ii?r=Ut:(r=ot,o=void 0);let c=r===ot&&s[a+1].startsWith("/>")?" ":"";i+=r===Ut?l+da:u>=0?(n.push(d),l.slice(0,u)+ps+l.slice(u)+He+c):l+He+(u===-2?a:c)}return[Fi(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Vt=class s{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let i=0,r=0,a=t.length-1,l=this.parts,[d,p]=Ui(t,e);if(this.el=s.createElement(d,n),rt.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=rt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(ps)){let b=p[r++],c=o.getAttribute(u).split(He),g=/([.?@])?(.*)/.exec(b);l.push({type:1,index:i,name:g[2],strings:c,ctor:g[1]==="."?En:g[1]==="?"?_n:g[1]==="@"?Cn:dt}),o.removeAttribute(u)}else u.startsWith(He)&&(l.push({type:6,index:i}),o.removeAttribute(u));if(Hi.test(o.tagName)){let u=o.textContent.split(He),b=u.length-1;if(b>0){o.textContent=kn?kn.emptyScript:"";for(let c=0;c<b;c++)o.append(u[c],Wt()),rt.nextNode(),l.push({type:2,index:++i});o.append(u[b],Wt())}}}else if(o.nodeType===8)if(o.data===us)l.push({type:2,index:i});else{let u=-1;for(;(u=o.data.indexOf(He,u+1))!==-1;)l.push({type:7,index:i}),u+=He.length-1}i++}}static createElement(t,e){let n=at.createElement("template");return n.innerHTML=t,n}};function lt(s,t,e=s,n){if(t===Fe)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,i=Kt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=lt(s,o._$AS(s,t.values),o,n)),t}var Tn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??at).importNode(e,!0);rt.currentNode=o;let i=rt.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Tt(i,i.nextSibling,this,t):l.type===1?d=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(d=new Pn(i,this,t)),this._$AV.push(d),l=n[++a]}r!==l?.index&&(i=rt.nextNode(),r++)}return rt.currentNode=at,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},Tt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=lt(this,t,e),Kt(t)?t===y||t==null||t===""?(this._$AH!==y&&this._$AR(),this._$AH=y):t!==this._$AH&&t!==Fe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Bi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==y&&Kt(this._$AH)?this._$AA.nextSibling.data=t:this.T(at.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Vt.createElement(Fi(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Tn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(t){let e=Ni.get(t.strings);return e===void 0&&Ni.set(t.strings,e=new Vt(t)),e}k(t){fs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let i of t)o===e.length?e.push(n=new s(this.O(Wt()),this.O(Wt()),this,this.options)):n=e[o],n._$AI(i),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=Li(t).nextSibling;Li(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},dt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=y}_$AI(t,e=this,n,o){let i=this.strings,r=!1;if(i===void 0)t=lt(this,t,e,0),r=!Kt(t)||t!==this._$AH&&t!==Fe,r&&(this._$AH=t);else{let a=t,l,d;for(t=i[0],l=0;l<i.length-1;l++)d=lt(this,a[n+l],e,l),d===Fe&&(d=this._$AH[l]),r||=!Kt(d)||d!==this._$AH[l],d===y?t=y:t!==y&&(t+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(t)}j(t){t===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},En=class extends dt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===y?void 0:t}},_n=class extends dt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==y)}},Cn=class extends dt{constructor(t,e,n,o,i){super(t,e,n,o,i),this.type=5}_$AI(t,e=this){if((t=lt(this,t,e,0)??y)===Fe)return;let n=this._$AH,o=t===y&&n!==y||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==y&&(n===y||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Pn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){lt(this,t)}},Wi={M:ps,P:He,A:us,C:1,L:Ui,R:Tn,D:Bi,V:lt,I:Tt,H:dt,N:_n,U:Cn,B:En,F:Pn},ca=hs.litHtmlPolyfillSupport;ca?.(Vt,Tt),(hs.litHtmlVersions??=[]).push("3.3.3");var Sn=(s,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let i=e?.renderBefore??null;n._$litPart$=o=new Tt(t.insertBefore(Wt(),i),i,void 0,e??{})}return o._$AI(s),o};var ms=globalThis,_e=class extends Be{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Sn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Fe}};_e._$litElement$=!0,_e.finalized=!0,ms.litElementHydrateSupport?.({LitElement:_e});var ha=ms.litElementPolyfillSupport;ha?.({LitElement:_e});(ms.litElementVersions??=[]).push("4.2.2");var Et="mydashlight",Dc=`/api/${Et}/pair`,Lc=`/api/${Et}/pair/poll`,Rc=`/${Et}`,Gt="pair";function Ki(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function bs(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function Vi(s){let t=new URLSearchParams(s);return t.has(Gt)?bs(t.get(Gt)??""):null}function pa(s){if(s<60)return"just now";let t=Math.round(s/60);return`${t} minute${t===1?"":"s"} ago`}var qt=class extends _e{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let n=await this.connection.sendMessagePromise({type:`${Et}/pair/check`,code:e});n.found?(this.waiting=n,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(n){this.error=this.message(n),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${Et}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let n=e?.code;return n==="unauthorized"?"Only a Home Assistant admin can pair a screen.":n==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":n==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return h`<form @submit=${o=>{o.preventDefault();let i=bs(this.typed);i&&this.check(i)}}>
      <h2>Pair a screen</h2>
      <p>Type the code the screen is showing.</p>
      ${this.error?h`<p class="error" role="alert">${this.error}</p>`:y}
      <input
        aria-label="Code"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        placeholder="ABCD-1234"
        .value=${this.typed}
        @input=${o=>this.typed=o.target.value}
        ?disabled=${e}
      />
      <div class="actions">
        <button type="button" @click=${()=>this.close()}>Cancel</button>
        <button type="submit" class="dark" ?disabled=${e}>${e?"Checking…":"Next"}</button>
      </div>
    </form>`}confirm(){let e=this.waiting,n=this.step==="approving",o=e.home===!1;return h`<h2>Allow this screen?</h2>
      <p class="code">${Ki(e.code??"")}</p>
      ${o?h`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:y}
      <p>
        A screen at ${e.address} asked ${pa(e.age??0)}. Check the code matches the one on the screen. It will be
        signed in to Home Assistant as <b>${this.userName||"you"}</b>.
      </p>
      <p>To sign it out later, delete its entry under Refresh tokens on your Home Assistant profile’s Security tab.</p>
      <div class="actions">
        <button type="button" @click=${()=>this.close()} ?disabled=${n}>Cancel</button>
        <button type="button" class="dark" @click=${()=>void this.approve()} ?disabled=${n}>
          ${n?"Allowing…":o?"Allow anyway":"Allow"}
        </button>
      </div>`}render(){let e;return this.isAdmin?this.step==="done"?e=h`<h2>Screen paired</h2>
        <p>It will open the board in a few seconds.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Done</button></div>`:this.step==="confirm"||this.step==="approving"?e=this.confirm():e=this.enter():e=h`<h2>Pair a screen</h2>
        <p>Only a Home Assistant admin can pair a screen. Ask an admin to scan the code instead.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,h`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};qt.styles=it`
    :host {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(28, 30, 34, 0.45);
      font-family: Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif;
      color: #1c1e22;
    }
    .card {
      width: min(440px, 100%);
      padding: 24px;
      border-radius: 18px;
      background: #fff;
      box-shadow: 0 12px 40px rgba(28, 30, 34, 0.25);
    }
    h2 {
      margin: 0 0 8px;
      font-size: 21px;
      line-height: 28px;
    }
    p {
      margin: 0 0 16px;
      font-size: 15px;
      line-height: 22px;
      color: #3d434b;
    }
    .code {
      font-size: 30px;
      line-height: 38px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #1c1e22;
      font-variant-numeric: tabular-nums;
    }
    input {
      width: 100%;
      box-sizing: border-box;
      min-height: 52px;
      padding: 0 14px;
      margin-bottom: 16px;
      border: 1px solid #cfccc4;
      border-radius: 10px;
      font: inherit;
      font-size: 24px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .error {
      color: #b42318;
      font-weight: 600;
    }
    .warning {
      padding: 12px 14px;
      border-radius: 10px;
      background: #fdecea;
      color: #8a1c12;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    button {
      min-height: 44px;
      padding: 0 18px;
      border-radius: 10px;
      border: 1px solid #cfccc4;
      background: #fff;
      font: inherit;
      font-size: 15px;
      font-weight: 600;
      color: inherit;
      cursor: pointer;
    }
    button.dark {
      border-color: #1c1e22;
      background: #1c1e22;
      color: #fff;
    }
    button:disabled {
      opacity: 0.55;
      cursor: default;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 3px solid #2d5fc4;
      outline-offset: 2px;
    }
  `,qt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",qt);function I(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function Ue(s){let t=Math.floor(Math.round(s)/60)%24;return`${I(s)} ${t<12?"AM":"PM"}`}function qi(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function _t(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function An(s){return s?`${_t(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function vs(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var ua=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),fa=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),ga=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),ma=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Yt(s){return new Date(`${s}T12:00:00Z`)}function Pe(s){let t=Yt(s);return`${ua.format(t)}, ${ga.format(t)}`}function ct(s){return ma.format(Yt(s))}function re(s){return fa.format(Yt(s))}function ys(s,t){let e=Se(t,s);return e>=0&&e<7?re(s):`${re(s)} ${ct(s)}`}function Se(s,t){return Math.round((Yt(t).getTime()-Yt(s).getTime())/864e5)}function Xt(s,t=new Date){let e=ba(s);if(!e)return Xt("UTC",t);let n=e.formatToParts(t),o=i=>n.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var Gi=new Map;function ba(s){let t=Gi.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return Gi.set(s,t),t}function xs(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let o=Xt(e,s),i=Xt(e,t).date;return o.date===i?`at ${Ue(o.minutes)}`:`on ${re(o.date)} at ${Ue(o.minutes)}`}var X=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function Zi(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Ji(s){let t=(s??"").trim(),e=o=>{let i=o.exec(t);return i?(t=t.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var Ze="mydashlight",Ae=14,Qi=7,Ln=28,ws=3e4,Yi=3e4;function Mn(s){if(s instanceof X)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new X(String(t.code??"error"),t.message)}return typeof s=="number"?new X("connection_lost","Lost the connection to Home Assistant."):new X("error",String(s))}function Xi(s,t){return new Promise((e,n)=>{let o=setTimeout(()=>n(new X("timeout","Home Assistant didn’t answer.")),t);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),n(i)})})}var Zt=class{constructor(t,e,n,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.message=e,this.onMessage=n,this.onFailed=o,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},Dn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=Ae;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new X("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},ws),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let t={type:`${Ze}/rides/subscribe`};this.days!==Ae&&(t.days=this.days),this.rides=new Zt(this.conn,t,e=>{e.plan?this.emit(e.plan):this.fail(new X("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(t){let e=Math.min(Ln,Math.max(Ae,Math.round(t)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await Xi(this.conn.sendMessagePromise({type:"call_service",domain:Ze,service:"get_plan",service_data:{days:Ae},return_response:!0}),Yi);this.emit(t.response)}catch(t){this.fail(Mn(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Ze,service:t,service_data:e})}catch(n){throw Mn(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:Ze,service:t,service_data:e,return_response:!0})}catch(o){throw Mn(o)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,o,i){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:o,alike:i}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,o,i){return this.call("set_ride",i===void 0?{event:t,side:e,driver:n,scope:o}:{event:t,side:e,driver:n,scope:o,stay:i})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:vs(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:vs(e),scope:n})}setTakeAlong(t,e,n,o="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:o})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,o,i){return this.call("set_people",{event:t,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:n,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(t){let e=!1,n=!1,o=async()=>{try{let a=await Xi(this.conn.sendMessagePromise({type:"call_service",domain:Ze,service:"get_chores",service_data:{},return_response:!0}),Yi);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},i=new Zt(this.conn,{type:`${Ze}/chores/subscribe`},a=>{e||(n=!0,t(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},ws);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(t){let e=!1,n=!1,o=new Zt(this.conn,{type:`${Ze}/lunch/subscribe`},r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});o.open();let i=setInterval(()=>{o.live||o.open()},ws);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,o){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:o})}async setChoreDone(t,e,n,o){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Ze,service:t,service_data:e})}catch(n){throw Mn(n)}}};var eo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Rn=s=>(...t)=>({_$litDirective$:s,values:t}),Ct=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:va}=Wi,to=s=>s;var $s=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t,so=s=>s?._$litType$?.h!=null;var no=()=>document.createComment(""),We=(s,t,e)=>{let n=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=n.insertBefore(no(),o),r=n.insertBefore(no(),o);e=new va(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=to(l).nextSibling;to(n).insertBefore(l,o),l=d}}}return e},Je=(s,t,e=s)=>(s._$AI(t,e),s),ya={},Jt=(s,t=ya)=>s._$AH=t,Qt=s=>s._$AH,On=s=>{s._$AR(),s._$AA.remove()},io=s=>{s._$AR()};var oo=s=>so(s)?s._$litType$.h:s.strings,ro=Rn(class extends Ct{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[t]){let e=$s(this.it)?oo(this.it):null,n=$s(t)?oo(t):null;if(e!==null&&(n===null||e!==n)){let o=Qt(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=Sn(y,r),i.setConnected(!1),this.et.set(e,i)}Jt(i,[o]),We(i,void 0,o)}if(n!==null){if(e===null||e!==n){let o=this.et.get(n);if(o!==void 0){let i=Qt(o).pop();io(s),We(s,void 0,i),Jt(s,[i])}}this.it=t}else this.it=void 0;return this.render(t)}});var ao=(s,t,e)=>{let n=new Map;for(let o=t;o<=e;o++)n.set(s[o],o);return n},Me=Rn(class extends Ct{constructor(s){if(super(s),s.type!==eo.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let o=[],i=[],r=0;for(let a of s)o[r]=n?n(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let o=Qt(s),{values:i,keys:r}=this.dt(t,e,n);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,p,u=0,b=o.length-1,c=0,g=i.length-1;for(;u<=b&&c<=g;)if(o[u]===null)u++;else if(o[b]===null)b--;else if(a[u]===r[c])l[c]=Je(o[u],i[c]),u++,c++;else if(a[b]===r[g])l[g]=Je(o[b],i[g]),b--,g--;else if(a[u]===r[g])l[g]=Je(o[u],i[g]),We(s,l[g+1],o[u]),u++,g--;else if(a[b]===r[c])l[c]=Je(o[b],i[c]),We(s,o[u],o[b]),b--,c++;else if(d===void 0&&(d=ao(r,c,g),p=ao(a,u,b)),d.has(a[u]))if(d.has(a[b])){let x=p.get(r[c]),$=x!==void 0?o[x]:null;if($===null){let k=We(s,o[u]);Je(k,i[c]),l[c]=k}else l[c]=Je($,i[c]),We(s,o[u],$),o[x]=null;c++}else On(o[b]),b--;else On(o[u]),u++;for(;c<=g;){let x=We(s,l[g+1]);Je(x,i[c]),l[c++]=x}for(;u<=b;){let x=o[u++];x!==null&&On(x)}return this.ut=r,Jt(s,l),Fe}});var In=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function te(s){return In[(s%In.length+In.length)%In.length]}var jn="#23272E",ks="35,39,46";function Pt(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function co(s,t,e){let n=[],o={};for(let i of s.outside?.days[t.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||t.from!=null&&i.end<=t.from)continue;let a=Pt(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;n.push(xa(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:n,items:o}}function xa(s,t,e,n){let o={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function ho(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(o=>e.includes(o)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function zn(s,t,e,n){return s?.outside?.days[t]?.find(o=>o.feed===e&&o.key===n)??null}function en(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function lo(s,t,e){let n=t?s.was_date:s.date,o=t?s.was_start:s.start,i=e?`${re(n)} `:"";return o==null?re(n):`${i}${I(o)}`}function po(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${lo(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${lo(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function uo(s){let t=[s.date!==s.was_date?`${re(s.date)} ${s.start==null?"":I(s.start)}`.trim():s.start==null?"":I(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var Ts=3,on=36,Es=12,_s=8,fo=30,Le=16,tn=100,St=60,wa=120,go=44,mo=20,$a=45,ka=30,bo=20,Ds=10,Nn=30,Ls=10,Ta=150,Ea=150,Hn=1;function Eo(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??on}function _a(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var Ca=26,_o=4;function Is(s,t){let e=Math.max(Ta,Ea/Hn);return Math.ceil(St+Math.max(0,s-1)*Ds+Nn+Math.max(0,t-1)*Ls+e*(s+Hn*t))}function ue(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function Z(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Co(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let o=e.filter(r=>r!==n),i=ue(s);return o.length&&(t.own!=null||o.some(r=>i.includes(r)))?o:null}function fe(s){return new Map(ue(s).map((t,e)=>[t,te(e)]))}function pe(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function ae(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function js(s,t){return t==="none"?"Not needed":Z(s).includes(t)?ae(s,t):t}function Pa(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${I(s.leave_by)}`:""}function Fn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${I(s.end)}`;if(s.end>=1440)return`From ${I(s.start)}`}return`${I(s.start)}–${I(s.end)}`}function At(s,t){return t.own?ae(s,t.own):pe(s,t.kid)}var Re={color:jn,rgb:ks,ink:jn};function Po(s,t){return t.own?Re:fe(s).get(t.kid)??te(0)}function Sa(s,t){let e=ue(s);return t.along.map(n=>e.includes(n)?pe(s,n):ae(s,n))}function Mt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Aa(s,t){let e=ue(s),n=Z(s).filter(a=>t.includes(a)),o=e.filter(a=>t.includes(a)),i=e.length>1&&o.length===e.length;if(i&&n.length===Z(s).length)return"Everyone";let r=[...n.map(a=>ae(s,a)),...i?["the kids"]:o.map(a=>pe(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Ma(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function Bn(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function Cs(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(Bn(t,n.from)),e.push(Bn(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(Bn(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Da(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],o=-1/0,i=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=o&&(i(),o=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),t}function La(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.t)return o.t===n.t?n.y:Math.round(n.y+(t-n.t)/(o.t-n.t)*(o.y-n.y))}return s[s.length-1].y}function Ra(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.y)return o.y===n.y?n.t:n.t+(t-n.y)/(o.y-n.y)*(o.t-n.t)}return s[s.length-1].t}function So(s,t){return La(s.anchors,t)}function zs(s,t){return Ra(s.anchors,t)}function Oa(s,t){let e=ue(s),n=Z(s),o=Math.max(t,Is(e.length,n.length)),r=(o-St-Math.max(0,e.length-1)*Ds-Nn-Math.max(0,n.length-1)*Ls)/(e.length+Hn*n.length||1),a=Math.floor(r),l=Math.floor(r*Hn),d=Hs(s.whole_week??s.days),p=new Set(d.map($=>$.date)),u=new Map;for(let $ of d)for(let k of $.events)for(let m of k.own?k.along:[k.kid]){let v=u.get(m)??[];v.some(A=>A.event_id===k.event_id&&A.calendar_id===k.calendar_id)||v.push(k),u.set(m,v)}let b=fe(s),c=[],g=St;e.forEach(($,k)=>{let m=u.get($)??[],v=s.days.some(A=>p.has(A.date)&&A.events.some(z=>z.kid===$&&(z.sides.includes("drop")&&z.drop===""||z.sides.includes("pick")&&z.pick==="")));c.push({id:$,kind:"kid",x:g,w:a,name:pe(s,$),dot:b.get($).color,rgb:b.get($).rgb,sub:v?"Needs a ride":`${m.length} this week`,subWarn:v}),g+=a+(k<e.length-1?Ds:0)});let x=g+Nn/2;return g+=Nn,n.forEach(($,k)=>{let m=0,v=0;for(let A of d){let z=A.drivers[$];z&&(m+=z.outings.length,v+=z.drive??0)}c.push({id:$,kind:"driver",x:g,w:l,name:ae(s,$),dot:jn,rgb:ks,sub:`${m} ${m===1?"trip":"trips"} this week · ${_t(v)} driving`,subWarn:!1}),g+=l+(k<n.length-1?Ls:0)}),{columns:c,sepX:x,width:o}}function Ia(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(t.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function vo(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${I(s.start)}`:e||!t?`${s.title} until ${I(s.end)}`:`${s.title} ${I(s.start)}–${I(s.end)}`}function Ns(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Bs(s,t){let e=Se(t,s);return e===0?"Today":e===1?"Tomorrow":""}function ne(s,t=0){return s==null||!Number.isFinite(s)?t:s}var Rs=null;function Ao(s){Rs=s}var nn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',Qe={title:`800 14.5px ${nn}`,time:`400 12px ${nn}`,line:`600 12px ${nn}`,stop:`400 12px ${nn}`,lead:`700 13px ${nn}`};function ja(s,t,e){let n=Math.max(8,Math.floor(t/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=n?i+=1+a:(o++,i=a);i>n;)o++,i-=n}return o}function za(s,t,e,n){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=n(l,e);if(d==null)return null;if(d<=t){r=l;continue}r&&i++;let p=n(a,e);if(p==null)return null;p>t&&(i+=Math.ceil(p/t)-1),r=a}return i}function pt(s,t,e=7,n){if(n&&Rs){let o=za(s,t-.5,n,Rs);if(o!=null)return o}return ja(s,t,e)}var Mo=25,Na=15,Do=3;function yo(s){return Math.max(0,Math.min(Do,Math.floor((s-Mo)/Na)))}var Ba=Mo+2,Ps=5,Ss=6,As=14;function Os(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function xo(s){let t=s.home??"Home";if(!Os(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Ms(s,t,e,n){let o=t.drivers[e],i=o?.home;if(!i)return s;let r=n==null?void 0:o.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var sn="🚗";function wo(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var $o={muted:0,normal:1,pending:2,problem:3};function Ha(s){let{drop:t,pick:e}=s,n=t?wo(t.text,"drop"):null,o=e?wo(e.text,"pick"):null;if(t&&!n||e&&!o||!n&&!o)return s;let i=[t,e].reduce((l,d)=>d&&($o[d.tone]??1)>($o[l]??1)?d.tone:l,(t??e).tone);if(n==="needed"&&o==="needed")return{drop:{text:`${sn} No rides yet`,tone:i},pick:null};if(n&&o&&n!=="needed"&&o!=="needed"&&n.who===o.who&&!n.extra&&!o.extra){let l=`${sn} ${n.who}${n.stays?" stays":""}`;return!n.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!n.at||!o.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${sn} ${a.join(" · ")}`,tone:i},pick:null}}function Fa(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Ua=5,Wa=13;function Ka(s,t,e={}){let n=e.clash?4:2,o=t-n-13-9,i=n+2*Ua;i+=pt(s.title,o-(e.noted?Wa:0),9,Qe.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+pt(r,o,6.6,s.inline?Qe.line:Qe.time)*16,s.drop&&!s.inline&&(i+=1+pt(s.drop.text,o,7,Qe.line)*16),s.pick&&(i+=2+pt(s.pick.text,o,7,Qe.line)*16),s.flag&&(i+=2+pt(s.flag.text,o,7,Qe.line)*16),Math.ceil(i)+1}function ko(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function To(s,t,e="Home"){let n=o=>o.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var Va=15;function Ga(s,t,e="",n=0){let o=s.reduce((r,a)=>r+pt(a,t-20,7,Qe.stop),0);return 12+(e?pt(e,t-20-n*Va,7.5,Qe.lead):1)*16+s.length+o*16+1}function Lo(s,t,e,n){let o=t==="compact",{columns:i,sepX:r,width:a}=Oa(s,e),l=new Map(i.map(m=>[m.id,m])),d=ue(s),p=Z(s),u=[...d,...p],b=fe(s),c=Ma(s),g=m=>pe(s,m),x=m=>ae(s,m),$={mode:t,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},k=0;return s.days.forEach((m,v)=>{let A=v*1440,z=co(s,m,d),V=z.events.length?{...m,events:[...m.events,...z.events],kids:Object.fromEntries([...new Set([...Object.keys(m.kids),...Object.keys(z.items)])].map(f=>[f,{name:m.kids[f]?.name??pe(s,f),items:[...m.kids[f]?.items??[],...z.items[f]??[]]}]))}:m,se=new Map(V.events.map(f=>[f.id,f])),xe=f=>f&&se.has(f)?{day:m.date,event:f}:null,K=Ns(m),Te=m.events.length,De=Bs(m.date,n.date),et=Pe(m.date),Ge=(Te?`${Te} ${Te===1?"activity":"activities"}${m.done?" left":""}`:m.done?"All done for today":"Nothing scheduled")+(K?` · ${K} to sort out`:""),Ee=tl(s,m,b,a,a-_a(et,De,Ge));$.dayHeads.push({date:m.date,y:k,label:et,tag:De,sub:Ge,warn:K>0,h:on+(Ee&&Ee.h?Ee.h+_o+2:0),allDay:Ee?.chips??[],inline:Ee?.inline??0}),$.anchors.push({t:A,y:k});let tt=$.dayHeads[$.dayHeads.length-1],we=k+tt.h+Es,qe=p.flatMap(f=>m.drivers[f]?.outings??[]);if(!Te&&!qe.length&&!z.events.length){$.empties.push({key:m.date,y:we,text:m.done?"Nothing else today":"Nothing planned"}),k=we+40,$.anchors.push({t:A+1439,y:k});return}let nt=(f,_,L=f.kid)=>{let T=!!f.own&&L===f.own,O=!!f.own&&L!==f.own,E=T?x(L):g(L),H=O?{drop:{text:`${_?`${sn} `:""}With ${x(f.own)}`,tone:f.attending===!1?"muted":"normal"},pick:null}:_&&!f.own&&!f.outside?Ha(f.lines):f.lines,W=T?Sa(s,f):[],R=(f.takes!=null?`${f.takes} min, any time ${I(f.start)}–${I(f.end)}`:Fn(f)+(f.arrive_by!=null?` · arrive ${I(f.arrive_by)}`:"")+Pa(f))+(W.length?` · with ${Mt(W)}`:""),ye=en(s,f);return{who:E,mine:T,title:f.outside?f.title:Ia(f.title,E),time:R,drop:H.drop,pick:H.pick,inline:_&&Fa(H,f.attending===!1),flag:ye?po(ye):null}},xt=(f,_,L,T)=>Ka(nt(f,!0,L),_,{noted:!!f.notes,clash:T}),Ie=(f,_,L,T,O,E,H,W=f.kid)=>{let R=nt(f,H,W),ye=R.mine?Re:b.get(W)??te(0),Ye=R.who,C={drop:R.drop,pick:R.pick};return{key:`${m.date}|card|${f.id}`+(f.own?`|${W}`:""),x:_,y:L,w:T,h:O,target:{day:m.date,event:f.id},event:f,color:ye,kidName:Ye,clash:E,stayed:!f.own&&f.stay&&p.includes(f.drop),skipped:f.attending===!1,title:R.title,time:R.time,drop:C.drop,pick:C.pick,showDrop:!!C.drop&&(H||O>=56),showPick:!!C.pick&&(H||O>=74),wrap:H,inline:R.inline,flag:R.flag??null,outside:!!f.outside,aria:`${Ye}, ${f.title} ${f.takes!=null?`any time from ${I(f.start)} to ${I(f.end)}`:Fn(f).replace("–"," to ")}. `+(f.attending===!1&&!C.drop?"Not attending. ":"")+[C.drop,C.pick].filter(G=>!!G).map(G=>G.text).join(". ")}},je=f=>{let _=m.rides[f];return _?(m.drivers[_.driver]?.segments??[]).filter(T=>T.type!=="home"&&T.kids.includes(_.kid)&&ne(T.start)>=ne(_.start)&&ne(T.end)<=ne(_.end)):[]},wt=f=>{let _=m.rides[f];if(!_)return null;let L=_.serves.find(T=>se.get(T)?.kid===_.kid);return xe(L??_.serves[0])},ge=(f,_)=>{if(_.event)return _;let L=m.events.find(T=>T.own&&T.own!==f&&T.along.includes(f)&&T.title===_.title);return L?{..._,title:`${_.title} with ${x(L.own)}`}:_},ze=f=>{if(f.takes==null)return[f.start,f.end];let _=f.planned??f.start;return[_,_+f.takes]},Ne=new Map;for(let f of m.issues)f.level!=="problem"||!f.event||(f.kind==="late"&&Ne.set(f.event,`${Math.round(ne(f.minutes))} min late`),f.kind==="waiting"&&Ne.set(`${f.event}|pick`,`Waits ${Math.round(ne(f.minutes))} min`));if(!o){let f=1/0,_=-1/0;for(let C of V.events)C.start<=0&&C.end>=1440||(C.start>0?f=Math.min(f,C.start-20,C.arrive_by!=null?C.arrive_by-10:1/0):f=Math.min(f,C.end-30),C.end<1440?_=Math.max(_,C.end+20):_=Math.max(_,C.start+30));for(let C of qe)C.start!=null&&(f=Math.min(f,C.start)),C.end!=null&&(_=Math.max(_,C.end));let L=m.from;L!=null&&Number.isFinite(f)&&f<L+60?f=L-15:m.date===n.date&&Number.isFinite(f)&&n.minutes>f-60&&n.minutes<_&&(f=Math.min(f,n.minutes-15));let T=Number.isFinite(f)?Math.floor((f-5)/30)*30:900,O=Math.max(Number.isFinite(_)?Math.ceil((_+5)/30)*30:960,T+60),E=C=>L!=null&&ne(C)<=T,H=C=>L!=null&&ne(C)<T,W=Ya(qa(V,p,ze,m.date===n.date?n.minutes:null),T,O),R=C=>Math.round(we+Xa(Math.max(T,Math.min(O,C))-T,W,T));$.anchors.push({t:A+T,y:R(T)});for(let C of W)$.anchors.push({t:A+C.from,y:R(C.from)},{t:A+C.to,y:R(C.to)}),$.folds.push({key:`${m.date}|fold|${C.from}`,y:R(C.from),h:R(C.to)-R(C.from),from:C.from,to:C.to,label:Za(C.to-C.from)});$.anchors.push({t:A+O,y:R(O)});let ye=(C,G)=>W.some(ee=>G?C>=ee.from&&C<=ee.to:C>ee.from&&C<ee.to);for(let C of d){let G=l.get(C),ee=b.get(C),Xe=(V.kids[C]?.items??[]).filter(S=>S.start!=null&&S.end!=null&&!E(S.end)).map(S=>({item:S,s:ne(S.start),en:ne(S.end)})),me=[];for(let S of Da(Xe)){let N=G.w/S.cols,U=Math.round(G.x+S.col*N),q=Math.round(N-(S.cols>1?4:0)),le=R(S.s),Y=S.item;if(Y.type==="act"){let ke=se.get(Y.event??"");if(!ke)continue;let yn=Math.max(30,R(S.en)-le),kt=Ie(ke,U,le,q,yn,Y.clash,!1,C);if(kt.layer=tn,kt.cut=H(S.s),$.cards.push(kt),ke.arrive_by!=null&&ke.start-ke.arrive_by>=5&&!kt.cut){let os=R(ke.arrive_by),_i={key:`${m.date}|prep|${ke.id}`,x:U,y:os,w:q,h:le-os+Le,color:ee,label:`Arrive by ${I(ke.arrive_by)}`,layer:tn-1};$.preps.push(_i),me.push({s:ke.arrive_by,en:S.en,top:os,bottom:le+yn,x:U,w:q,prep:_i,card:kt})}else me.push({s:S.s,en:S.en,top:le,bottom:le+yn,x:U,w:q,card:kt});let Ti=Ne.get(ke.id);Ti&&$.marks.push({key:`${m.date}|late|${ke.id}`,x:U+q-4,y:le+4,text:Ti,right:!0});let Ei=Ne.get(`${ke.id}|pick`);Ei&&$.marks.push({key:`${m.date}|wait|${ke.id}`,x:U+4,y:le+yn+2,text:Ei,right:!1});continue}let ie=m.rides[Y.ride??-1];if(!ie)continue;let de=Math.max(22,R(S.en)-le),st=Cs(je(ie.index),Ms(c,m,ie.driver,ie.start??void 0)),Bt=x(ie.driver),$i={key:`${m.date}|ride|${ie.index}`,x:U,y:le,w:q,h:de,target:wt(ie.index),l1:`${ie.own?"In":"Along in"} ${Bt}’s car`,l2:st.join(" → "),show2:yo(de)>0,lines2:yo(de),dashed:!ie.own,clash:Y.clash,aria:`${g(C)} ${ie.own?"in":"riding along in"} ${Bt}’s car, ${I(ne(ie.start))} to ${I(ne(ie.end))}: ${st.join(" to ")}`};$.rides.push($i);let ki=l.get(ie.driver),is=null;ki&&(is={key:`${m.date}|band|${ie.index}`,x:U+q,y:le,w:Math.max(0,ki.x+8-(U+q)),h:de,color:ee},$.bands.push(is)),me.push({s:S.s,en:S.en,top:le,bottom:le+de,x:U,w:q,ride:$i,band:is})}let vn=S=>S.ride?.layer??(S.prep?tn-1:tn),Nt=(S,N,U,q)=>{U>Le&&$.links.push({key:`${S.key}|link`,x:S.x,y:N,w:S.w,h:U,color:ee,layer:q})},D=(S,N)=>{if(!(N.x<S.x||N.x+N.w>S.x+S.w)&&(S.x=N.x,S.w=N.w,S.ride.x=N.x,S.ride.w=N.w,S.band)){let U=S.band.x+S.band.w;S.band.x=N.x+N.w,S.band.w=Math.max(0,U-S.band.x)}},he=new Set;for(let S of[...me].sort((N,U)=>U.s-N.s)){let N=S.ride;if(!N)continue;let U=me.filter(Y=>Y!==S&&Y.s>=S.en&&Y.s-S.en<=fo&&Y.top>=S.bottom).sort((Y,ie)=>Y.s-ie.s||Y.top-ie.top)[0];if(!U)continue;he.add(S),D(S,U);let q=vn(U),le=U.top-S.bottom;Nt(N,S.bottom,le+Le,q-1),N.layer=q-(le>0?2:1),N.h+=Le,N.tuckBottom=Le}for(let S of[...me].sort((N,U)=>N.s-U.s)){let N=S.ride;if(!N||he.has(S))continue;let U=me.filter(Y=>Y!==S&&Y.en<=S.s&&S.s-Y.en<=fo&&Y.bottom<=S.top&&(Y.card||Y.ride?.layer!=null)).sort((Y,ie)=>ie.en-Y.en||ie.bottom-Y.bottom)[0];if(!U)continue;D(S,U);let q=U.ride?.layer??tn,le=S.top-U.bottom;Nt(N,U.bottom-Le,le+Le,q-1),N.layer=q-(le>0?2:1),N.y-=Le,N.h+=Le,N.tuckTop=Le}}for(let C of p){let G=l.get(C),ee=m.drivers[C];if(!ee)continue;let Xe=[],me=null;for(let D of ee.segments)if(!(D.start==null||D.end==null)){if(D.type==="home"){me=null;continue}if(D.type==="stay"){me=null,Xe.push({type:"stay",g:D,s:D.start,en:D.end});continue}me&&me.en===D.start?(me.en=D.end,me.legs.push(D)):(me={type:"trip",s:D.start,en:D.end,legs:[D]},Xe.push(me))}let vn=new Set,Nt=(D,he,S,N)=>{vn.add(D.id);let U=R(he),q=Ie(D,G.x+8,U,G.w-16,Math.max(30,R(S)-U),!1,!1,C);q.cut=H(he),N&&q.drop?.tone==="normal"&&(q.drop=null,q.showDrop=!1),$.cards.push(q)};for(let D of Xe){if(E(D.en))continue;let he=R(D.s),S=Math.max(24,R(D.en)-he);if(D.type==="stay"){let de=se.get(D.g.event??D.g.serves??"");if(de?.own===C){Nt(de,D.s,D.en,!0);continue}let st=de?b.get(de.kid)??te(0):te(0),Bt=D.g.kids.map(g);$.stays.push({cut:H(D.s),key:`${m.date}|stay|${C}|${D.s}`,x:G.x+8,y:he,w:G.w-16,h:S,target:xe(de?.id),color:st,l1:de?`At ${de.title} with ${g(de.kid)}`:"Staying",l2:`until ${I(D.en)}`+(Bt.length?` · ${Bt.join(" and ")} too`:"")});continue}let N=D.legs[0],U=D.legs[D.legs.length-1],q=[];for(let de of D.legs)for(let st of de.kids)q.includes(st)||q.push(st);let le=U.type==="drive"&&U.to==="home",Y=Ms(c,m,C,D.s),ie=Cs(D.legs,Y);$.trips.push({key:`${m.date}|trip|${C}|${D.s}`,x:G.x+8,y:he,w:G.w-16,h:S,target:xe(D.legs.find(de=>de.serves)?.serves),l1:N.type==="drive"&&N.from==="home"?`Leave ${I(D.s)}`:`From ${Bn(c,N.from??N.place)} ${I(D.s)}`,l2:ie.join(" → "),show2:S>=36,l3:le?`${Y.get("home")??"Home"} ${I(D.en)}`:"",show3:le&&S>=62,stops:null,kids:q.map(de=>(b.get(de)??te(0)).color),bad:D.legs.some(de=>de.overlaps_busy),aria:`${x(C)} drives ${ie.join(" to ")}, ${I(D.s)} to ${I(D.en)}`})}for(let D of ee.segments)if(!(!D.overlaps_busy||D.start==null||D.end==null))for(let he of ee.busy){let S=Math.max(D.start,he.start),N=Math.min(D.end,he.end);N<=S||E(N)||$.overlaps.push({key:`${m.date}|overlap|${C}|${S}`,x:G.x+6,y:R(S)-2,w:G.w-12,h:Math.max(8,R(N)-R(S)+4)})}for(let D of m.events)if(D.own===C&&(!vn.has(D.id)&&!E(ze(D)[1])&&Nt(D,...ze(D),!1),D.takes!=null&&D.attending!==!1&&!E(D.end))){let he=R(D.start);$.windows.push({key:`${m.date}|window|${D.id}`,x:G.x+4,y:he,w:G.w-8,h:Math.max(24,R(D.end)-he),label:`${D.title} · any time ${I(D.start)}–${I(D.end)}`})}for(let D of ee.busy){if(D.event||D.end<=T||D.start>=O)continue;let he=ge(C,D),S=R(he.start),N=R(he.end);$.busy.push({key:`${m.date}|busy|${C}|${he.start}`,x:G.x+1,y:S,w:G.w-2,h:N-S,labelY:8,label:vo(he,!1)})}}let Ye=-1/0;for(let C=T;C<=O;C+=30)ye(C,!0)||$.grid.push({key:`${m.date}|grid|${C}`,y:R(C),strong:C%60===0}),(W.some(ee=>ee.from===C||ee.to===C)||C%60===0&&!ye(C,!1))&&R(C)-Ye>=22&&($.hours.push({key:`${m.date}|hour|${C}`,y:R(C)-8,label:C%60===0?qi(C):Ue(C)}),Ye=R(C));m.date===n.date&&n.minutes>T&&n.minutes<O&&($.now={y:R(n.minutes),label:`Now ${I(n.minutes)}`}),k=R(O)+Es;return}let $t=(f,_,L)=>{let T=m.rides.find(E=>E.kid===f&&E.serves.includes(_)&&ne(E.start)<=L),O=T?m.drivers[T.driver]?.outings.find(E=>E.start!=null&&E.start<=ne(T.start)&&ne(T.start)<=ne(E.end,E.start)):void 0;return Math.min(L,O?.start??L)},ce=[];for(let f of d){let _=l.get(f);for(let L of V.kids[f]?.items??[])if(L.start!=null){if(L.type==="act"){let T=se.get(L.event??"");if(!T)continue;ce.push({col:f,s:$t(f,T.id,L.start),h:xt(T,_.w,f,L.clash),kind:"act",item:L})}else if(!m.rides[L.ride??-1]?.own){let T=m.rides[L.ride??-1],O=T?m.drivers[T.driver]?.outings.find(E=>E.start!=null&&E.start<=ne(T.start)&&ne(T.start)<=ne(E.end,E.start)):void 0;ce.push({col:f,s:O?.start??L.start,h:Ba,kind:"along",item:L})}}}for(let f of p){let _=m.drivers[f];if(!_)continue;for(let T of _.busy)T.event||ce.push({col:f,s:T.start,h:32,kind:"busy",busy:ge(f,T)});let L=l.get(f).w;for(let T of m.events)T.own!==f||!T.busy_only&&T.attending!==!1&&(T.takes==null||T.planned!=null)||ce.push({col:f,s:ze(T)[0],h:xt(T,L-16,f,!1),kind:"own",event:T});for(let T of _.outings){if(T.start==null)continue;let O=xo(T).map(E=>ko(E,T.home));ce.push({col:f,s:T.start,h:Ga([...O,...T.warn?[T.warn]:[]],L-16,To(T.lead,Os(T.lines,T.home),T.home),T.kids.length),kind:"out",out:T})}}ce.sort((f,_)=>f.s-_.s||u.indexOf(f.col)-u.indexOf(_.col));let ve=new Map,$e=f=>{ve.clear();let _=[],L=new Map,T=we-Ps;for(let O=0;O<ce.length;){let E=O,H=T+Ps,W=-1/0;for(;E<ce.length&&ce[E].s===ce[O].s;E++){let G=ve.get(ce[E].col);G!=null&&(W=Math.max(W,G+_s))}let R=f?.get(ce[O].s);R&&(H=Math.max(H,L.get(R.anchor)+R.at));let ye=W>H||!_.length;H=Math.max(H,W);let Ye=new Set,C=0;for(let G=O;G<E;G++){let ee=ce[G],Xe=Ye.has(ee.col)?ve.get(ee.col)+_s:H;Ye.add(ee.col),ve.set(ee.col,Xe+ee.h),C=Math.max(C,Xe+ee.h-H)}_.push({s:ce[O].s,pushed:ye,tall:C}),L.set(ce[O].s,H),T=H,O=E}return{rows:_,tops:L,end:Math.max(we,...ve.values())}},{rows:w,end:P}=$e(null),j=new Map;for(let f=0;f<w.length;){let _=f+1;for(;_<w.length&&!w[_].pushed;)_++;let L=_-f-1,T=O=>{for(let E=1;E<=L;E++)j.set(w[f+E].s,{anchor:w[f].s,at:Math.max(Ps*E,O*w[f].tall*E/(L+1))})};if(T(1),L&&$e(j).end>P+.01){let O=0,E=1;for(let H=0;H<8;H++){let W=(O+E)/2;T(W),$e(j).end>P+.01?E=W:O=W}T(O)}f=_}let B=$e(j).tops,J=[];for(let[f,_]of[...B].sort((L,T)=>L[1]-T[1])){let L={s:[f],want:_+Ss,y:_+Ss};for(let T=J.at(-1);T&&T.y+T.s.length*As>L.y;T=J.at(-1)){J.pop();let O=T.s.length,E=(T.want*O+L.want*L.s.length)/(O+L.s.length);L={s:[...T.s,...L.s],want:E,y:0},L.y=Math.max(we+Ss,E-(L.s.length-1)*As/2)}J.push(L)}for(let f of J)f.s.forEach((_,L)=>$.hours.push({key:`${m.date}|start|${_}`,y:f.y+L*As,label:Ue(_)}));ve.clear();let Q=[],M=f=>(f.kind==="busy"?f.busy.end:f.kind==="own"?ze(f.event)[1]:f.kind==="act"?se.get(f.item.event??"")?.end??0:0)>=1439;ce.forEach((f,_)=>{let L=ve.get(f.col),T=Math.max(L!=null?L+_s:we,B.get(f.s));ve.set(f.col,T+f.h),$.anchors.push({t:A+f.s,y:B.get(f.s)});let O=l.get(f.col);if(f.kind==="busy"){let E={key:`${m.date}|busy|${f.col}|${_}`,x:O.x+1,y:T,w:O.w-2,h:f.h,labelY:8,label:vo(f.busy,!0)};$.busy.push(E),M(f)&&Q.push({col:f.col,box:E})}else if(f.kind==="out"){let E=f.out,H=Os(E.lines,E.home),W=xo(E);$.trips.push({key:`${m.date}|trip|${f.col}|${_}`,x:O.x+8,y:T,w:O.w-16,h:f.h,target:xe(E.target),l1:To(E.lead,H,E.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...W.map(R=>({text:ko(R,E.home),warn:!1})),...E.warn?[{text:E.warn,warn:!0}]:[]],kids:E.kids.map(R=>(b.get(R)??te(0)).color),bad:!!E.warn,aria:`${x(f.col)}: ${E.lead}. ${E.lines.join(". ")}${E.warn?`. ${E.warn}`:""}`})}else if(f.kind==="own"){let E=Ie(f.event,O.x+8,T,O.w-16,f.h,!1,!0,f.col);$.cards.push(E),M(f)&&Q.push({col:f.col,box:E})}else if(f.kind==="act"){let E=se.get(f.item.event??""),H=Ie(E,O.x,T,O.w,f.h,f.item.clash,!0,f.col);$.cards.push(H),M(f)&&Q.push({col:f.col,box:H})}else{let E=m.rides[f.item.ride??-1],H=Cs(je(E.index),Ms(c,m,E.driver,E.start??void 0)),W=x(E.driver);$.rides.push({key:`${m.date}|ride|${E.index}`,x:O.x,y:T,w:O.w,h:f.h,target:wt(E.index),l1:`${sn} with ${W}`,l2:H.join(" → "),show2:!1,lines2:Do,dashed:!0,clash:f.item.clash,aria:`${g(f.col)} riding along with ${W}, ${I(ne(E.start))} to ${I(ne(E.end))}: ${H.join(" to ")}`})}});let F=we;for(let f of ve.values())F=Math.max(F,f);for(let{col:f,box:_}of Q)ve.get(f)===_.y+_.h&&(_.h=Math.max(_.h,F-_.y));k=F+Es+6,$.anchors.push({t:A+1439,y:k})}),$.height=k,$}function qa(s,t,e,n){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-mo,Math.min(a,r+$a)+bo],[Math.max(r,a-ka)-mo,a+bo])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return n!=null&&o.push([n-30,n+30]),o}function Ya(s,t,e){let n=s.map(([l,d])=>[Math.max(t,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=t,r=(l,d)=>{let p=Math.ceil(l/30)*30,u=Math.floor(d/30)*30;u-p>=wa&&o.push({from:p,to:u})},a=!1;for(let[l,d]of n)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function Xa(s,t,e){let n=s*Ts,o=e+s;for(let i of t){let r=i.to-i.from;o>=i.to?n-=r*Ts-go:o>i.from&&(n-=(o-i.from)*Ts-(o-i.from)/r*go)}return n}function Za(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var Ja=["","¼","½","¾"];function ht(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return _t(n);let o=Math.round(n*4),i=Math.floor(o/4),r=Ja[o%4];return`${i||!r?i:""}${r} min`})}function Ro(s){let t=e=>e?{...e,text:ht(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,o])=>[n,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(ht),warn:i.warn==null?i.warn:ht(i.warn)}))}])),issues:e.issues.map(n=>({...n,title:ht(n.title),body:ht(n.body),note:n.note==null?n.note:ht(n.note),...n.suggestions?{suggestions:n.suggestions.map(o=>({...o,note:ht(o.note)}))}:{}}))}))}}var Un=7;function Hs(s){return s.slice(0,Un)}var Qa=2,el=48;function Oo(s,t,e=el){let n=[],o=new Set(Z(s)),i=ue(s).map(b=>pe(s,b)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,p=0,u=t.minutes+e*60;for(let b of s.outside?.feeds??[]){if(!b.waiting)continue;a++;let c=b.waiting_first;n.push({key:`outside-waiting|${b.id}`,tone:"unassigned",title:`${b.name} wants to add ${b.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${c?`. The first is ${c.title}, ${re(c.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${b.id}`,label:"Add them",note:`All ${b.waiting} go on your calendar`},{id:`outside|notnow|${b.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let b of s.days){let c=Se(t.date,b.date);if(c>=Un)break;let g=c===0?"":`${re(b.date)} · `,x=new Map(b.events.map(v=>[v.id,v])),$=v=>v&&x.has(v)?{day:b.date,event:v}:null,k=(v,A)=>c*1440+(v??x.get(A??"")?.start??0)<u;for(let v of b.issues)if(v.level==="problem"){if(!k(v.at,v.event)){d++,v.kind==="unassigned"&&p++;continue}a++,v.kind==="unassigned"&&l++,n.push({key:`${b.date}|${v.key}`,tone:v.kind==="unassigned"?"unassigned":"problem",title:g+v.title,body:v.body,target:$(v.event),suggestions:(v.suggestions??[]).map(A=>({id:A.id,label:A.label,note:A.note}))})}if(b.clashes.forEach((v,A)=>{if(!k(v.a.start,v.a.event)){d++;return}a++;let z=x.get(v.a.event??""),V=pe(s,v.kid),se=(K,Te)=>{let De=$(Te);return De?{text:K,target:De}:K},xe=[];if(v.b.type==="act"){let K=x.get(v.b.event??"");z&&K&&(xe=[se(z.title,z.id),` ${I(z.start)}–${I(z.end)} and `,se(K.title,K.id),` ${I(K.start)}–${I(K.end)} overlap.`])}else{let K=b.rides[v.b.ride??-1];z&&K&&(xe=[`${V} is in `,se(`${ae(s,K.driver)}’s car`,K.serves[0]),` ${I(ne(v.b.start))}–${I(ne(v.b.end))}, during `,se(z.title,z.id),"."])}n.push({key:`${b.date}|clash|${A}`,tone:"problem",title:`${g}${V} is double-booked`,body:xe.map(K=>typeof K=="string"?K:K.text).join(""),parts:xe,target:null,suggestions:[]})}),c>=0&&c<Qa)for(let v of b.issues)v.level!=="heads_up"||!k(v.at,v.event)||n.push({key:`${b.date}|${v.key}`,tone:"heads_up",title:g+v.title,body:v.body,target:$(v.event),suggestions:[]});for(let v of b.unplaced??[]){if(!k(v.at)){d++;continue}a++;let A=v.people.map(V=>o.has(V)?ae(s,V):pe(s,V)),z=v.from_notes?"The For line in its notes":"Its title";n.push({key:`${b.date}|unplaced|${v.id}`,tone:"problem",title:`${g}${I(v.at)} ${v.title}: ${Io(v).toLowerCase()}`,body:v.reason==="unknown"&&v.word?`${z} names “${v.word}”, who isn’t anyone in the family, so ${A.length?`it’s only in ${Mt(A)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:b.date,id:v.id}})}let m=new Set;for(let v of b.events){let A=en(s,v);if(!A||!A.gone&&!A.offer||m.has(v.event_id)||!k(v.start))continue;m.add(v.event_id),a++;let z=`${At(s,v)}’s ${v.title}`,V=se=>`outside|${se}|${v.event_id}`;if(A.gone)n.push({key:`${b.date}|outside-gone|${v.event_id}`,tone:"unassigned",title:`${g}${A.feed_name} dropped ${z}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:$(v.id),suggestions:[{id:V("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:V("keep"),label:"Keep it",note:"Stops asking"}]});else if(A.offer){let se=uo(A.offer);n.push({key:`${b.date}|outside-offer|${v.event_id}`,tone:"unassigned",title:`${g}${A.feed_name} changed ${z}`,body:`They have it ${se||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:$(v.id),suggestions:[{id:V("theirs"),label:"Use theirs",note:se?`Moves it to ${se}`:"Takes their change"},{id:V("ours"),label:"Keep ours",note:`Stays at ${I(v.start)}`}]})}}for(let v of b.events)!v.problems.length||!k(v.start)||n.push({key:`${b.date}|notes|${v.id}`,tone:"heads_up",title:`${g}Check the notes on ${At(s,v)}’s ${v.title}`,body:`These lines couldn’t be read: ${v.problems.join("; ")}`,target:$(v.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:d,laterUnassigned:p}}function Io(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function tl(s,t,e,n,o=0){let i=new Set(Z(s)),r=g=>{let x=g[0];return x==null?null:i.has(x)?Re:e.get(x)??null},a=[...(t.all_day??[]).map(g=>{let x=g.days>1?`Day ${g.day_number} of ${g.days}`:"";return{key:`${t.date}|allday|${g.id}`,title:g.stay?`🏨 ${g.title}`:g.title,note:g.stay?[Aa(s,g.people),x].filter(Boolean).join(" · "):x,color:r(g.people),cancelled:g.cancelled,warn:!1,pick:null,stay:g.stay&&!g.cancelled?g.id:null,canStay:!g.stay&&g.can_stay?g.id:null,notes:g.notes??""}}),...(t.unplaced??[]).map(g=>({key:`${t.date}|unplaced|${g.id}`,title:`${I(g.at)} ${g.title}`,note:Io(g),color:null,cancelled:!1,warn:!0,pick:g.id,stay:null,canStay:null,notes:g.notes??""})),...ho(s,t,ue(s)).map(g=>({key:`${t.date}|outside|${g.feed}|${g.key}`,title:g.all_day?g.title:`${I(g.start)} ${g.title}`,note:Pt(s,g.feed),color:r(g.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:g.feed,key:g.key}}))];if(!a.length)return null;let l=Math.max(120,n-St),d=(g,x=7)=>30+x*g.title.length+(g.note?Math.min(x,5.6)*(g.note.length+2):0)+(g.notes?16:0)+(g.stay?12:0),p=0,u=0;for(;p<a.length&&u+d(a[p],6.4)<=o;)u+=d(a[p++],6.4);let b=0;u=0;for(let g of a.slice(p)){let x=Math.min(l,d(g));(!b||u+x>l)&&(b++,u=0),u+=x}let c=b?b*Ca+(b-1)*_o:0;return{key:`${t.date}|allday`,h:c,chips:a,inline:p}}function jo(s,t){let e=fe(s),n=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Se(t.date,i.date);if(!(r<0))for(let a of Z(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ne(l.end,l.start)<=t.minutes)continue;let u=d-t.minutes,b={driver:a,name:ae(s,a),date:i.date,ahead:r,start:l.start,inMinutes:u,ongoing:u<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(c=>e.get(c)??te(0)),warn:l.warn,target:l.target&&i.events.some(c=>c.id===l.target)?{day:i.date,event:l.target}:null};(!n||o(b)<o(n)||o(b)===o(n)&&b.inMinutes<n.inMinutes)&&(n=b)}}return n}function Ws(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function No(s,t){let e=[s.done_at?Ko(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function ft(s){return s.state==="done"||s.state==="late"||Dt(s.state)}function Dt(s){return s==="skipped"||s==="excused"}var Bo=780;function Ks(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function nl(s,t,e){return s.state==="open"&&Ks(s,t)&&e<Bo}function Ho(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function Fo(s,t){return s.chores.map(e=>nl(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=Bo&&Ho(e,s.today)?{...e,state:"overdue"}:e)}function sl(s,t){return s.state==="overdue"&&s.for_day===t}function Uo(s){return s.state==="open"||s.state==="overdue"}function Wo(s,t){if(ft(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Wn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(ft(s)){let n=s.done_at?Ko(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Fs(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Fs(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let o=Se(t,s.due);return`By ${o===1?"tomorrow":o<7?re(s.due):Us(s.due)}`}if(Ks(s,t))return`Tonight · for ${Fs(s.for_day,t)}`;if(Ho(s,t))return"For school today";if(s.due&&s.due>t){let n=Se(t,s.due);return n===1?"By tomorrow":`By ${n<7?re(s.due):Us(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Fs(s,t){let e=Se(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?re(s):Us(s)}function Us(s){return ct(s)}function Ko(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let o=il(e),i=o.day.format(n),r=o.time.format(n);return i===t?r:`${re(i)} ${r}`}var zo=new Map;function il(s){let t=zo.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},zo.set(s,t),t}function Vo(s,t,e=1440){let n=Fo(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=n.filter(p=>p.kid===o.id),a=new Map;for(let p of r){if(p.state!=="upcoming")continue;let u=p.shows_from??p.due??s.today;a.set(u,[...a.get(u)??[],p])}let l=r.filter(p=>p.state==="overdue"),d=r.filter(p=>p.state==="open");return{kid:o.id,name:o.name,color:t?.get(o.id)??te(i),overdue:l,now:d,done:r.filter(ft),later:[...a.entries()].sort(([p],[u])=>p.localeCompare(u)).map(([p,u])=>({date:p,chores:u})),left:l.length+d.length}})}function Go(s,t=1440){return Fo(s,t).filter(e=>e.state==="overdue"&&!sl(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Ks(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Vs(s){return!s.chores.length&&!s.templates.length}var ut=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function rn(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[o,i]=n.split("-").map(r=>ut.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function Gs(s){let t=[...new Set(s)].sort((n,o)=>n-o);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let o=e.at(-1);o&&o.at(-1)===n-1?o.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${ut[n[0]]}-${ut[n.at(-1)]}`]:n.map(o=>ut[o])).join(", ")}var gt="none";function an(s){return s==="daily"||s==="school"?"":"Any"}function qo(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function Yo(s){let t=s.days??an(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function qs(s){return s.title.trim()?s.who.length?s.days===gt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function Xo(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function Ys(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function Xs(s,t,e=1,n=!1,o=!1){if(s==="school"){let p=t.trim().replace(/-/g,"–"),u=o?p?`${p} Bring lunch days`:"Bring lunch days":p?`${p} school days`:"Every school day";return n?`${u}, the night before`:u}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(p=>{let u=p.trim();return u.toLowerCase()==="last"?"the last day":/^\d+$/.test(u)?`the ${Ys(Number(u))}`:`the ${u}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function Zs(s,t,e=!1){let n=s.map(i=>t.find(r=>r.id===i)?.name??i);if(!n.length)return"Nobody yet";let o=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${o} take turns`:o}function Js(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function Ke(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function Qs(s,t){return!!s?.points?.leaders.includes(t)}function Zo(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function ol(s){let t=Math.max(1,s.every??1),e=(s.days??an(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?rn(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(rn(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function Jo(s,t,e=1){let n=Object.fromEntries(t.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*ol(o);for(let r of o.who)r in n&&(n[r]=n[r]+i)}for(let o of t)n[o]=Math.round(n[o]*2)/2;return n}function Kn(s,t){return`${s}|${t}`}function Lt(s,t){let[e,n,o]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,o+t)).toISOString().slice(0,10)}function Vn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function Qo(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function er(s,t){return Vn(t)<5&&!Qo(s,t)}function ln(s,t,e=new Map){if(!er(s,t))return null;let n=Kn(s.id,t);if(e.has(n)){let i=e.get(n);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[t];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Rt(s,t){return er(s,t)?s.menus?.[t]??null:null}var rl="From the school's menu feed.";function al(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==rl);return t.length?t.join(`
`):null}function Ce(s){return s.slice(0,7)}var ll=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function Gn(s){let[t,e]=s.split("-").map(Number);return ll.format(new Date(Date.UTC(t,e-1,1)))}function ei(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function tr(s){let t=[];for(let e=Ce(s.first);e<=Ce(s.last);e=ei(e))t.push(e);return t}function nr(s,t,e,n=new Map){let o=`${e}-01`,i=Lt(o,-Vn(o)),r=[];for(;Ce(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=Lt(i,l),p=Ce(d)!==e,u=p?null:Qo(t,d),b=p?null:ln(t,d,n);a.push({date:d,day:Number(d.slice(8)),outside:p,off:u?u.title:null,lunch:b?.lunch??null,picked:b?.picked??!1,menu:p?null:Rt(t,d)?.dish??null,sides:p?null:al(Rt(t,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Lt(i,7)}return r}function sr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function ir(s,t=!1){let e=0,n=0;for(let o of s.flat())o.outside||o.past&&!t||!o.lunch||(o.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function or(s,t,e,n=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Lt(t,i),a=ln(s,r,n);if(!a)continue;let l=Se(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":re(r),date:r,menu:Rt(s,r)?.dish??null}}return null}var dl={timeline:"timeline",full:"timeline",compact:"compact"};function dn(s){let t=new URLSearchParams(s),e={},n=dl[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(t.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}function ti(s,t=0){return s==null||!Number.isFinite(s)?t:s}function cl(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let o of n.segments)o.type==="home"||o.end==null||(o.serves===t.id||o.event===t.id)&&(e=Math.max(e,o.end));return e}function hl(s,t){let e=[],n=[],o=()=>{let i=n[n.length-1];i&&ti(i.end)>t&&e.push(...n),n=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>t&&e.push(i);continue}let r=n[n.length-1];r&&r.end!==i.start&&o(),n.push(i)}return o(),e}function pl(s,t){let e=new Set(s.events.filter(i=>cl(s,i)<=t).map(i=>i.id)),n=i=>ti(s.rides[i??-1]?.end,-1)<=t,o=i=>i.type==="act"?e.has(i.event??""):n(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:hl(r.segments,t),outings:r.outings.filter(a=>a.start==null||ti(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:t}}function rr(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?pl(e,t.minutes):e)}}var ar=it`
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
`;function ul(s,t,e,n,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=t.h<=i,l=t.h<=r,d=n?a||!l&&i>r:!l&&(a||i>r),p=d?s.top-o-t.h:s.bottom+o,u=Math.max(8,Math.min(p,e.h-8-t.h)),b=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(b),top:Math.round(u),above:d}}function cn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var qn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?cn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=cn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:o,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&cn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=cn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&cn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,o){let i=t.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=ul(e,a,l,n,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;Ao((e,n)=>{let o=`${n}|${e}`,i=t.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(o,i),i):null})})();var Kd=6e3,Vd=1800,Zr="mydashlight.rides.view",Gd=1100,qd=440,Yd=700,Xd=3*6e4,Zd=2e4,Fr=1200,Jd=450,Qd=110;function ec(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ss=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Ur=oe`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,tc=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Wr=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,nc=new URL("emoji.json",import.meta.url).href,Kr=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Vr=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,Gr=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,sc=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,ic=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,un={bring:"Bring",buy:"Buy"};function oc(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function be(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function wi(s){return ct(s)}function rc(s,t){return Bs(s,t)||Pe(s).split(",")[0]}function ac(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function lc(){try{return localStorage.getItem(Zr)==="timeline"?"timeline":"compact"}catch{return"compact"}}function dc(s){try{localStorage.setItem(Zr,s)}catch{}}function gn(s,t){return Z(s).includes(t)?ae(s,t):pe(s,t)}function qr(s,t,e){let n=t.map(i=>gn(s,i)),o=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function cc(s){let t=`${re(s.first)} ${ct(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${re(s.last)} ${ct(s.last)}`:`${t} · all day`:`${t} · ${I(s.start)}–${I(s.end)}`}function hc(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=Jr(s,t),n=l=>(l??[]).filter(d=>t.people.includes(d)&&d!==e),o=n(t.ownWay),i=n(t.ownBack),r=t.people.find(l=>Z(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function Jr(s,t){if(t.driver==="none")return null;let e=Z(s).filter(o=>t.people.includes(o)),n=t.people.filter(o=>e.includes(o));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function fn(s){return s.days.every(t=>!t.events.length)}var mn=class extends _e{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=dn(location.search).view;this.urlPage=dn(location.search).page;this.urlPast=dn(location.search).past;this.urlDayPicker=dn(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let o=e.clientX-n.x,i=e.clientY-n.y;if(!n.moved){if(Math.abs(o)+Math.abs(i)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-i,n.el.scrollLeft=n.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==Ae&&this.showDays(Ae),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Xd))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=Ae,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??lc(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Kd),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new qn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let n=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(n,{timeout:500}):setTimeout(n,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!ln(l,a))&&n.delete(o)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let o of e.chores){let i=n.get(o.id);i===void 0||!Yr(o,i)||(n.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of n.keys())e.chores.some(i=>i.id===o)||n.delete(o);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Ro(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Vd,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Gd)return!1;let e=this.plan;return!e||this.width-qd>=Is(ue(e).length,Z(e).length)}today(){return Xt(this.plan?.time_zone??ec())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),o=this.firstWeekOnly&&e.days.length>Un,i=`${n.date}|${n.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=rr(e,n);this.shownFor={plan:e,key:i,shown:o?{...r,days:Hs(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),o=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Lo(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,n,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(p=>p.date===this.pinDay)?.h??on,a=zs(e,i.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(p=>p.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,n);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,n){let o=this.board,i=o.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(i,So(o,e)-Eo(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),o=Math.max(0,this.dayIndexOf(n.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let p of d.outings)p.start!=null&&(l=Math.min(l,p.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,o=this.board.dayHeads[0];for(let b of this.board.dayHeads)b.y<=n+1&&(o=b);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-n-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,p=this.nowSpot(),u=this.today().date;if(p){let b=n-Math.min(this.topFor(p.t,p.date),e.scrollHeight-e.clientHeight),c=b>0?"up":"down";this.board.dayHeads.some(g=>g.date===u)&&o.date!==u?d=`${c}|Today`:this.mode==="timeline"&&Math.abs(b)>e.clientHeight*.6&&(d=`${c}|${o.date===u?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,n&&n!==e.kid?n:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof X?a:new X("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,n=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return y;let r=o.leaders.includes(e),a=Ke(i),l=n?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${Ke(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return h`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?h`<span class="out-of">/${Ke(l)}</span>`:y}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?ft(e):n!==!1}editMenu(e,n){let o=this.lunch?.kids??[],i=Rt(e,n),r=o.filter(a=>a.id===e.id||i&&Rt(a,n)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...n,busy:!1};let i=o instanceof X?o:new X("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,n,o){if(!this.backend||!n.length)return;let i=new Map(this.lunchDraft);for(let r of n)i.set(Kn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,n,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of n)a.delete(Kn(e,d));this.lunchDraft=a;let l=r instanceof X?r:new X("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?Yo(e):qo(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Hr(),Br))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||qs(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(Xo(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let o=n instanceof X?n:new X("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let o=n instanceof X?n:new X("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??on;this.keepAt=n&&this.board?zs(this.board,n.scrollTop+o+4):null,this.mode=e,this.urlView||dc(e)}findUnplaced(e,n){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===n)??null}openForPick(e,n){let o=this.findUnplaced(e,n),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ue(i),...Z(i)]);this.forPick={day:e,id:n,placed:!1,label:`${I(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ue(o),...Z(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||Z(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,n,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:n.date,id:o.id,placed:!0,label:`${I(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,o){let i=this.plan,r=zn(i,e,n,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...ue(i),...Z(i)]);this.outsideAdd={day:e,feed:n,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,o=this.backend,i=e&&zn(n,e.day,e.feed,e.key);if(!e||!n||!o||!i)return;let r=(e.name??qr(n,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof X?a:new X("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,o=this.plan;if(!n||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Pt(o,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,o=zn(n,e.day,e.feed,e.key),i=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=g=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...g})},l=g=>a({people:e.people.includes(g)?e.people.filter(x=>x!==g):[...e.people,g]}),d=fe(n),p=ue(n),u=Pt(n,o.feed),b=e.name??qr(n,e.people,o.title),c=(g,x,$,k)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${$.color};--rgb:${$.rgb}"
      aria-pressed=${e.people.includes(g)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(g)}
    >
      <span class="avatar ${k?"driver":""}" aria-hidden="true">${be(x)}</span>${x}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${cc(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${u} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?h`<p class="field-hint outside-notes">${o.notes}</p>`:y}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${p.map(g=>c(g,pe(n,g),d.get(g)??te(0),!1))}
          ${Z(n).map(g=>c(g,ae(n,g),Re,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${b}
          ?disabled=${r}
          @input=${g=>a({name:g.target.value})}
        />
      </div>
      ${o.alike>1?h`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.every?"false":"true"} ?disabled=${r} @click=${()=>a({every:!1})}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${e.every?"true":"false"} ?disabled=${r} @click=${()=>a({every:!0})}>
                All ${o.alike} like it
              </button>
            </div>
          </div>`:y}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(g=>p.includes(g))?", with rides planned":""}. If ${u} moves
        it, yours moves too. Its notes say <strong>From: ${u}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!b.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,o=this.plan,i=this.backend;if(!n||!o||!i||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await i.setPeople(n.id,null,"this",void 0,!1):await i.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?hc(o,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(p=>gn(o,p)),d=Z(o).filter(p=>r.includes(p));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${Mt(d.map(p=>ae(o,p)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Mt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(n.id,null,"this",void 0,null).catch(p=>this.showToast(`Couldn’t undo that. ${String(p)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof X?a:new X("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,o=e.stay?n?.days.some(v=>v.date===e.day&&v.all_day?.some(A=>A.id===e.id&&(A.stay||A.can_stay))):e.placed?n?.days.some(v=>v.date===e.day&&v.events.some(A=>A.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o&&!e.busy)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=v=>{this.forPick&&(this.forPick={...this.forPick,...v})},d=v=>l({people:e.people.includes(v)?e.people.filter(A=>A!==v):[...e.people,v]}),p=fe(n),u=ue(n),b=u.length>1&&u.every(v=>e.people.includes(v)),g=[...u,...Z(n)].filter(v=>e.people.includes(v)),x=g.map(v=>gn(n,v)),$=!!e.stay&&!g.some(v=>Z(n).includes(v)),k=x.length<2?x.join(""):`${x.slice(0,-1).join(", ")} & ${x[x.length-1]}`,m=(v,A,z,V)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${z.color};--rgb:${z.rgb}"
      aria-pressed=${e.people.includes(v)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(v)}
    >
      <span class="avatar ${V?"driver":""}" aria-hidden="true">${be(A)}</span>${A}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Pe(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?h`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?h`<p class="field-hint">Guessed from the names at the start of the title.</p>`:y}
      ${e.recurring?h`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${re(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:y}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${u.map(v=>m(v,pe(n,v),p.get(v)??te(0),!1))}
        </div>
        ${u.length>1?h`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${b?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:b?e.people.filter(v=>!u.includes(v)):[...u,...e.people.filter(v=>!u.includes(v))]})}
            >
              All the kids
            </button>`:y}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${Z(n).map(v=>m(v,ae(n,v),Re,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!$?this.renderStayDrive(n,e,l):y}
      <p class="field-hint">
        ${e.stay?h`${e.timed?h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${g.length?h` Saved in the event’s notes as <strong>For: ${k}</strong>.`:y}`:g.length?h`Saved in the event’s notes as <strong>For: ${k}</strong>, so its title stays as it is. It shows in ${g.length>1?"their lanes":`${x[0]}’s lane`}${g.some(v=>u.includes(v))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:y}
      ${e.stay&&!e.maybe?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!g.length||$} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":$?"Pick a parent too":g.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,o){let i=n.people.filter(u=>Z(e).includes(u)),r=Jr(e,n),a=n.people.filter(u=>u!==r),l=fe(e),d=ue(e),p=(u,b)=>{let c=n[b]??[],g=!d.includes(u),x=g?Re:l.get(u)??te(0),$=gn(e,u);return h`<button
        type="button"
        class="who-chip"
        style="--c:${x.color};--rgb:${x.rgb}"
        aria-pressed=${c.includes(u)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>o({[b]:c.includes(u)?c.filter(k=>k!==u):[...c,u]})}
      >
        <span class="avatar ${g?"driver":""}" aria-hidden="true">${be($)}</span>${$}
      </button>`};return h`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(u=>h`<button type="button" class="choice" aria-pressed=${r===u?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:u})}>
              ${ae(e,u)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?h`<div class="field">
              <span class="field-label">In the car there with ${ae(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(u=>p(u,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(u=>p(u,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:y}
      ${n.noAddress?h`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:y}`}renderForLine(e,n,o){let i=e.who?.[o.event_id];if(!i)return y;let r=fe(e);return h`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??Re,d=gn(e,a);return h`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${be(d)}</span>${d}</span
        >`})}${i.from_notes?"":h`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(i=>i.date===e.day),o=n?.events.find(i=>i.id===e.event);return n&&o?{day:n,event:o}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),o=this.dayIndexOf(e.day);!n||o<0||this.scrollToTime(o*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,o){if(!this.pending){this.pending={key:e,value:n};try{await o()}catch(i){let r=i instanceof X?i:new X("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope,!1));return}this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let o=this.backend,i=this.plan,r=!n&&i?Co(i,e):null;if(r&&i){let a=At(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",n,()=>o.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,o){if(!this.backend)return;let i=this.backend;if(n&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",n,()=>i.setStay(e.id,n,this.scope))}toggleAlong(e,n,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let o=this.backend;this.save("takes",n,()=>o.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Fr)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+n);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Fr)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Qd)},Jd)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),o=this.shownPlan(),i=o?Oo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?Go(this.chores,this.today().minutes).filter(b=>!this.choreDone(b)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",p=h`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,u=this.page==="rides";return h`
      <div class="app ${r?"wide":this.width<Yd?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${u?this.renderBanner(e):y}
          <main>
            ${""}
            ${ro(u?h`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?fn(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&o&&!fn(o)?this.renderDayRail(o):y}
                  ${n&&this.away?this.renderBackToToday(this.away):y}
                </section>`:this.page==="lunch"?h`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:h`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?h`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${p}`:y}
          </main>
        </div>
        ${r?p:y}
        ${this.toast?h`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?h`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:y}
            </div>`:y}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,o){let i=n.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let b=e.time_zone,c=`Plan from ${xs(new Date(e.updated),new Date,b)}`;if(this.error){let g=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Zi(this.error),detail:g?null:this.error.message,age:c}}else e.status&&!e.status.ok?l={...Ji(e.status.error),age:c}:this.backend?.live||(a=`Updated ${xs(new Date(e.updated),new Date,b)}`)}let d=(b,c,g)=>h`
      <button type="button" class="seg-btn" aria-pressed=${this.page===b?"true":"false"} @click=${()=>this.setPage(b)}>
        ${g}<span class="seg-label">${c}</span>
      </button>
    `,p=Ue(r.minutes),u=!!e&&fn(e);return h`
      <header>
        ${this.showMenu?h`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${oe`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:y}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Pe(r.date)}, ${p}`}>
            <span class="hm">${p.slice(0,-3)}</span><span class="ampm">${p.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Pe(r.date)}${a?h`<span class="status"> · ${a}</span>`:y}
          </p>
        </div>
        ${e&&!u?this.renderNext(e,jo(e,r),n):y}
        <div class="controls">
          ${this.wide||u&&!o?y:h`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?y:d("lunch","Lunch",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):y}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?oe`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:oe`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return h`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${oe`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${n}</span>
      </button>
    </div>`}renderProblem(e){let n=h`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return h`<p class="problem-row" role="status">${n}</p>`;let o=this.problemOpen;return h`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${n}${o?h`<span class="problem-detail">${e.detail}</span>`:h`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,n,o){if(!n){let d=this.today().date,p=o.unassigned,u=o.laterUnassigned;if(p){let c=h`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${p} ${p===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?h`<div class="next idle needs">${c}</div>`:h`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${c}</button>`}if(u)return h`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${u} ${u===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let b=e.days.some(c=>c.date>=d&&c.events.length);return h`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${b?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${b?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;n.ongoing?i="On the road now":n.ahead===0?i=n.inMinutes<180?`Next trip · in ${_t(n.inMinutes)}`:"Next trip · later today":n.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${ys(n.date,this.today().date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=h`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${be(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(d=>h`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${n.warn?h`<span class="next-stop warn">${n.warn}</span>`:n.stop?h`<span class="next-stop">${n.stop}</span>`:y}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?h`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:h`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return y;let n=this.today().date,o=fe(e),i=this.railShown;return h`<div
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
        ${e.days.map(r=>{let a=Ns(r),l=r.events.length,d=r.events.slice(0,4).map(u=>u.own?Re.color:o.get(u.kid)?.color??te(0).color),p=`${Pe(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return h`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${p}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":re(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(u=>h`<span class="rd-dot" style="background:${u}"></span>`):h`<span class="rd-free">free</span>`}
            </span>
            ${a?h`<span class="rd-badge" aria-hidden="true">${a}</span>`:y}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,n){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<Ln&&this.backend!==null;return h`<div class="board-end" style="top:${n+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?h`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+Qi)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:y}
    </div>`}showDays(e){let n=Math.min(Ln,Math.max(Ae,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=n,this.backend?.showDays(n),!((this.plan?.days.length??0)>=n)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(Ae,this.plan?.days.length??Ae)},Zd))}renderBackToToday(e){let[n,o]=e.split("|");return h`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${oe`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=ue(e),o=Z(e),i=fe(e),r=n.map(a=>pe(e,a));return h`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>oe`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${ac(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=i.get(a);return h`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${be(pe(e,a))}</span>
            <span class="qw-name">${pe(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>h`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${be(ae(e,a))}</span>
            <span class="qw-name">${ae(e,a)}</span>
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
    </div>`}renderBanner(e){if(e?.needs_setup==="events_calendar")return h`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;let n=e?.unavailable_calendars.length??0;return n?h`<div class="notice-bar" role="status">
      Couldn’t read ${n===1?"one calendar":`${n} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:y}renderEmpty(){return this.error?h`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:h`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,n=!1){return h`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${n?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?h`<span class="tag">${e.tag}</span>`:y}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?h`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,n))}</div>`:y}
      </div>
      ${e.allDay.length>e.inline?h`<div class="day-strip" style="padding-left:${St}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,n))}
          </div>`:y}`}renderStripChip(e,n,o){let i=h`<span class="strip-title">${n.title}</span>${n.note?h`<span class="strip-note">${n.note}</span>`:y}${n.notes?Ur:y}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?h`<button
        type="button"
        class="strip-chip outside ${n.color?"":"plain"}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${n.title}, from ${n.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${i}
      </button>`:a?h`<button
        type="button"
        class="strip-chip ${n.stay?"hotel":"maybe"} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${n.notes||y}
        aria-label=${`${n.title}: ${n.note}. ${n.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?h`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${n.notes||y}
          aria-label=${`${n.title}: ${n.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:h`<span
          class="strip-chip ${n.warn?"warn":""} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
          style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
          tabindex=${n.notes&&!o?0:y}
          data-note=${n.notes||y}
          >${i}</span
        >`}renderBoard(e){let n=this.sel,o=n?this.findEvent(n):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(c=>!c.own&&c.event_id===o.event.event_id).map(c=>c.id):[]),r=c=>!!c&&!!n&&c.day===n.day&&i.has(c.event),a=e.dayHeads.find(c=>c.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],p=Math.max(e.height+8,192),u=100,b=[...e.links.map(c=>({t:"link",x:c,z:c.layer??0})),...e.preps.map(c=>({t:"prep",x:c,z:c.layer??u-1})),...e.cards.map(c=>({t:"card",x:c,z:c.layer??u})),...e.rides.map(c=>({t:"ride",x:c,z:c.layer??u+1}))].sort((c,g)=>c.z-g.z);return h`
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
          ${e.columns.map(c=>h`<div class="col-head ${c.kind} ${Qs(this.chores,c.id)?"leader":""}" style="left:${c.x}px;width:${c.w}px;--c:${c.dot};--rgb:${c.rgb}">
              <span class="avatar ${c.kind}" aria-hidden="true">${be(c.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${c.name}</span>${this.renderScore(c.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${c.subWarn?"warn":""}">${c.sub}</span>${c.kind==="kid"?this.renderLunchChip(c.id,!0):y}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?h`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:y}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(c=>h`<div
                class="col-bg ${c.kind}"
                style="left:${c.x}px;width:${c.w}px;height:${p}px;--rgb:${c.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${p}px"></span>
          ${d?this.renderBoardEnd(d.label,p):y}
          ${e.dayHeads.map(c=>h`<div class="day-head" style="top:${c.y}px;width:${l}px;height:${c.h}px">${this.renderHead(c)}</div>`)}
          ${e.empties.map(c=>h`<span class="empty" style="top:${c.y}px">${c.text}</span>`)}
          ${e.grid.map(c=>h`<div class="grid ${c.strong?"strong":""}" style="top:${c.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(c=>h`<span class="hour" style="top:${c.y}px">${c.label}</span>`)}
          ${Me(e.bands,c=>c.key,c=>h`<div
                class="band"
                aria-hidden="true"
                style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;background:rgba(${c.color.rgb},0.10);border-color:rgba(${c.color.rgb},0.45)"
              ></div>`)}
          ${Me(e.busy,c=>c.key,c=>h`<div class="busy" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px">
                <span style="top:${c.labelY}px">${c.label}</span>
              </div>`)}
          ${Me(e.windows,c=>c.key,c=>h`<div class="window" aria-hidden="true" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px">
                <span>${c.label}</span>
              </div>`)}
          ${Me(b,c=>c.x.key,c=>{if(c.t==="link"){let m=c.x;return h`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface)"
                ></div>`}if(c.t==="prep"){let m=c.x;return h`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface);color:${m.color.ink}"
                >
                  ${m.label}
                </div>`}if(c.t==="ride"){let m=c.x;return h`<button
                  type="button"
                  class="ride ${m.dashed?"dashed":""} ${m.clash?"clash":""} ${m.h>=120?"tall":""}"
                  aria-label=${m.aria}
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;padding-top:${3+(m.tuckTop??0)}px;padding-bottom:${3+(m.tuckBottom??0)}px"
                  @click=${()=>this.open(m.target)}
                >
                  <span class="l1">${m.l1}</span>${m.show2?h`<span class="l2" style="-webkit-line-clamp:${m.lines2}">${m.l2}</span>`:y}
                </button>`}let g=c.x,x=g.color,$=g.skipped?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.10) 0px, rgba(${x.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:g.stayed?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.24) 0px, rgba(${x.rgb},0.24) 6px, rgba(${x.rgb},0.08) 6px, rgba(${x.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${x.rgb},0.15), rgba(${x.rgb},0.15)), var(--surface)`,k=g.outside?g.event.outside:void 0;return h`<button
                type="button"
                class="card ${g.wrap?"wrap":""} ${r(g.target)?"sel":""} ${g.clash?"clash":""} ${g.skipped?"skipped":""} ${g.cut?"cut":""} ${g.event.notes?"noted":""} ${k?"outside":""}"
                aria-label=${k?`${g.aria}. From ${k.name}, not on your calendar. Tap to add it`:g.aria}
                data-note=${g.event.notes||y}
                style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;${k?"":`background:${$};`}border-color:${g.clash?"var(--bad)":`rgba(${x.rgb},${k?.6:.45})`};--c:${x.color};--rgb:${x.rgb};--ring:${x.color}"
                @click=${()=>k?this.openOutside(g.target.day,k.feed,k.key):this.open(g.target)}
              >
                ${g.event.notes?Ur:y}
                <span class="top">
                  <span class="title">${g.title}</span>
                  <span class="time">${g.time}${g.inline&&g.drop?h`<span class="line tone-${g.drop.tone} inline"> · ${g.drop.text}</span>`:y}</span>
                  ${g.showDrop&&g.drop&&!g.inline?h`<span class="line tone-${g.drop.tone}">${g.drop.text}</span>`:y}
                </span>
                ${g.showPick&&g.pick?h`<span class="line tone-${g.pick.tone}">${g.pick.text}</span>`:y}
                ${g.flag?h`<span class="line flag tone-${g.flag.tone}">${g.flag.text}</span>`:y}
              </button>`})}
          ${Me(e.stays,c=>c.key,c=>h`<button
                type="button"
                class="stay ${c.cut?"cut":""}"
                style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;border-color:${c.color.color};background:repeating-linear-gradient(135deg, rgba(${c.color.rgb},0.28) 0px, rgba(${c.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(c.target)}
              >
                <span class="l1" style="color:${c.color.ink}">${c.l1}</span><span class="l2">${c.l2}</span>
              </button>`)}
          ${Me(e.trips,c=>c.key,c=>h`<button
                type="button"
                class="trip ${c.bad?"bad":""} ${c.stops?"list":""} ${c.h>=120?"tall":""}"
                aria-label=${c.aria}
                style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px"
                @click=${()=>this.open(c.target)}
              >
                <span class="l1">${c.l1}${c.kids.map(g=>h`<span class="kid-dot" style="background:${g}"></span>`)}</span>
                ${c.show2?h`<span class="l2">${c.l2}</span>`:y}
                ${c.stops?c.stops.map(g=>h`<span class="stop ${g.warn?"warn":""}">${g.text}</span>`):y}
                ${c.show3?h`<span class="l3">${c.l3}</span>`:y}
              </button>`)}
          ${Me(e.overlaps,c=>c.key,c=>h`<div class="overlap" aria-hidden="true" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px"></div>`)}
          ${Me(e.marks,c=>c.key,c=>h`<span class="mark" style="left:${c.x}px;top:${c.y}px;${c.right?"transform:translateX(-100%)":""}">${c.text}</span>`)}
          ${Me(e.folds,c=>c.key,c=>h`<div class="fold" style="top:${c.y}px;width:${l-60}px;height:${c.h}px" aria-hidden="true">
                ${pc(l-60,c.h)}
              </div>
              <span class="fold-label" style="top:${c.y+c.h/2-9}px" title="${Ue(c.from)} to ${Ue(c.to)}">${c.label}</span>`)}
          ${e.now?h`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:y}
        </div>
      </div>
    `}renderAttention(e,n){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+n.length,d=this.chores,p=!!d&&!Vs(d);return h`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?y:h`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${p?h`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?h`<div class="attn-chores">${n.map(u=>this.renderChoreRow(u,!0))}</div>`:h`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:h`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?h`<div class="all-clear">
            <span class="check" aria-hidden="true">${oe`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${fn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:y}
      ${o.map(u=>h`<div class="issue ${u.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${u.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${u.pick?h`<button type="button" class="issue-title" @click=${()=>u.pick&&this.openForPick(u.pick.day,u.pick.id)}>${u.title}</button>`:u.target?h`<button type="button" class="issue-title" @click=${()=>this.open(u.target,!0)}>${u.title}</button>`:h`<strong class="issue-title">${u.title}</strong>`}
              <span class="issue-body"
                >${u.parts?u.parts.map(b=>typeof b=="string"?b:h`<button type="button" class="issue-link" @click=${()=>this.open(b.target,!0)}>${b.text}</button>`):u.body}</span
              >
            </div>
          </div>
          ${u.suggestions.length?h`<div class="fixes">
                ${u.suggestions.map(b=>h`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(b.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${b.id}`?"Saving…":b.label}</span>
                    <span class="fix-note">${b.note}</span>
                  </button>`)}
              </div>`:y}
        </div>`)}
      ${this.wide&&a&&!fn(a)&&this.page==="rides"?this.renderLegend():y}
    `}kidColorOf(e){let n=this.plan?fe(this.plan).get(e):void 0;if(n)return n;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return te(Math.max(0,o))}renderLunchChip(e,n=!1){let o=this.lunch,i=o?.kids.find(p=>p.id===e);if(!o||!i)return y;this.tick;let r=this.today(),a=or(i,r.date,r.minutes,this.lunchDraft);if(!a)return y;let l=un[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return h`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${d}
      >${a.lunch==="bring"?Vr:Gr}<span class="lunch-chip-text"
        >${l}${n?y:` ${a.when}`}${!n&&a.menu?h`<span class="lunch-chip-menu"> · ${a.menu}</span>`:y}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return h`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=tr(e),o=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:Ce(e.today),i=n.indexOf(o),r=p=>{let u=n[i+p];u&&(this.lunchMonth=u)},a=e.kids.some(p=>p.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(p=>p.id===a):e.kids,d=e.status&&!e.status.ok?h`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:y;return h`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${oe`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Gn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=n.length-1} @click=${()=>r(1)}>
            ${oe`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<Ce(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":h`${Wr} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${Me(e.kids,p=>p.id,p=>this.renderLunchCard(e,p,o,p.id===a,a!==null&&p.id!==a))}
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
    </div>`}renderLunchCard(e,n,o,i,r=!1){let a=this.kidColorOf(n.id),l=nr(e,n,o,this.lunchDraft),d=o<Ce(e.today),p=ir(l,d),u=l.flat(),b=u.filter(k=>!k.outside&&!k.past&&k.lunch),c=n.days_off.filter(k=>Ce(k.first)<=o&&o<=Ce(k.last)),g=k=>b.filter(m=>Vn(m.date)===k),x=k=>{let m=g(k);if(!m.length)return;let v=m.every(A=>A.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,m.map(A=>A.date),v)},$=p.bring+p.buy?`${p.bring} Bring · ${p.buy} Buy${o===Ce(e.today)?" left this month":""}`:d?"No school days this month":"No school days left this month";return h`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${be(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${$}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${un[n.default]} unless picked</span>
          ${e.kids.length<2?y:h`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:n.id}
              >
                ${i?ic:sc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?h`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:y}
      <div class="lunch-grid ${d?"over":""}" role="grid" aria-label=${`${n.name}, ${Gn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((k,m)=>h`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!g(m).length}
            aria-label=${`${g(m).every(v=>v.lunch==="bring")?"Buy":"Bring"} every ${k} left in ${Gn(o)} for ${n.name}`}
            @click=${()=>x(m)}
          >
            ${k}
          </button>`)}
        ${u.map(k=>this.renderLunchCell(n,k,i))}
      </div>
      ${c.length?h`<p class="lunch-offs">
            No school:
            ${c.map(k=>{let m=k.first<`${o}-01`?`${o}-01`:k.first,v=Ce(k.last)>o?Lt(`${ei(o)}-01`,-1):k.last;return`${m===v?wi(m):`${wi(m)}–${wi(v)}`} ${sr(k.title)}`}).join(" · ")}
          </p>`:y}
    </section>`}renderLunchCell(e,n,o=!1){if(n.outside)return h`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return h`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=n.lunch,r=i==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),p=l?`${e.name}, ${Pe(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Pe(n.date)}: ${un[i]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${un[r]}.`;return h`<button
      type="button"
      class="lunch-day ${i} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${p}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${i==="bring"?Vr:Gr}${un[i]}</span>
      ${n.menu?h`<span class="lunch-menu">${n.menu}</span>${o&&n.sides?h`<span class="lunch-sides">${n.sides}</span>`:y}`:l?h`<span class="lunch-menu add">${ss} Menu</span>`:y}
    </button>`}renderChoreRow(e,n=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(A=>A.id===e.kid),a=(this.plan?fe(this.plan).get(e.kid):void 0)??te(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),p=d===void 0||Yr(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},u=i&&p.done_by&&p.done_by!==e.kid?o.people?.find(A=>A.id===p.done_by)?.name??p.done_by_name??null:null,b=`${Wn(p,o.today,o.time_zone)}${u?` · by ${u}`:""}`,c=i||Uo(e),g=i?this.pointsFlash.get(e.id):void 0,x=!i&&Wo(e,Date.now()),$=`${n?`${l}: `:""}${e.title}. ${b?`${b}. `:""}${x?"Up for grabs. ":""}${g?`Earned ${Ke(g)}. `:""}${i?"Done.":"Tap when it’s done."}`,k=h`<span class="box" aria-hidden="true"
        >${i?oe`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Dt(p.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:y}</span
      >
      ${e.icon?h`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:y}
      <span class="chore-text">
        <span class="chore-title">${n?h`<span class="chore-kid">${l}</span> · `:y}${e.title}</span>
        ${b||x?h`<span class="chore-note">${b}${x?h`<span class="grabs">${b?" · ":""}up for grabs</span>`:y}</span>`:y}
      </span>
      ${g?h`<span class="pts-flash" aria-hidden="true">+${Ke(g)}</span>`:y}`,m=`chore ${i?"done":""} ${Dt(p.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${c?"":"later"}`,v=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return c?h`<button type="button" class=${m} style=${v} aria-pressed=${i?"true":"false"} aria-label=${$} @click=${()=>this.tapChore(e)}>
          ${k}
        </button>`:h`<div class=${m} style=${v}>${k}</div>`}renderChores(){let e=this.chores;if(e===void 0)return h`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return h`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return h`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Vs(e))return h`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ss} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),o=n.length?h`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:y;this.tick;let i=Vo(e,this.plan?fe(this.plan):void 0,this.today().minutes);return h`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?h`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":h`${tc} Points this week`}</button>`:y}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ss} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${Wr} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return h`<section class="chore-col ${Qs(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${be(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?uc(Ws(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,n){return h`<div class="chore-list">
            ${n.overdue.length?h`<h3 class="chore-group overdue">Missed</h3>
                  ${n.overdue.map(o=>this.renderChoreRow(o))}`:y}
            ${n.now.length?h`<h3 class="chore-group">To do</h3>
                  ${n.now.map(o=>this.renderChoreRow(o))}`:y}
            ${n.done.length?h`<h3 class="chore-group">Done</h3>
                  ${n.done.map(o=>this.renderChoreRow(o))}`:y}
            ${n.later.map(o=>h`<h3 class="chore-group">${o.date===e.today?"Later today":rc(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?h`<p class="chore-none">No chores this week.</p>`:y}
          </div>`}renderPointsLog(e,n){let o=Ws(e,n);return h`<div class="points-log">
      ${o.length?o.map(i=>h`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?h`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:h`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${No(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${Ke(i.points)}`:"0"}</span>
            </div>`):h`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=Jo(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?fe(this.plan):void 0;return h`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??te(r);return h`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${be(i.name)}</span>${i.name} <strong>${Ke(n[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,o=n.kids,i=this.plan?fe(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?h`<span class="tmpl-note bad">${e.problems.map(Js).join(" · ")} · tap to set up</span>`:h`<span class="tmpl-note">${Zs(e.who,o,e.take_turns)} · ${Xs(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${Xr(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return h`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?h` <span class="tag-paused">Paused</span>`:y}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(u=>u.id===l),p=i?.get(l)??te(Math.max(0,d));return h`<span class="kid-dot" style="background:${p.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return h`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ss} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):y}
      ${e.templates.length?n.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?h`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:y}):h`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return h``;let o=n.kids,i=this.plan?fe(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(x=>x.id===e.template):void 0,l=qs(e),d=(a?.problems??[]).filter(x=>x!=="who:"),p=(x,$,k,m=!1)=>h`<button type="button" class="choice ${m?"wide":""}" aria-pressed=${x?"true":"false"} ?disabled=${r} @click=${k}>${$}</button>`,u=(x,$,k,m)=>h`<button type="button" class="chip" aria-pressed=${x?"true":"false"} aria-label=${m??y} ?disabled=${r} @click=${k}>${$}</button>`,b=x=>{x!==e.repeats&&this.changeDraft({repeats:x,days:a&&a.repeats===x?a.days??an(x):an(x)})},c=x=>{let $=e.who.includes(x)?e.who.filter(k=>k!==x):o.filter(k=>k.id===x||e.who.includes(k.id)).map(k=>k.id);this.changeDraft({who:$})},g;if(e.repeats==="school"){let x=e.days===gt?new Set:e.days===""?new Set([0,1,2,3,4]):rn(e.days)??new Set,$=k=>{let m=new Set(x);m.has(k)?m.delete(k):m.add(k),this.changeDraft({days:m.size===5?"":m.size?Gs(m):gt})};g=h`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${ut.slice(0,5).map((k,m)=>u(x.has(m),k.slice(0,2),()=>$(m),k))}
          </div>
          <p class="field-hint">Weekdays with no “No School” event for the kid on the family calendar.</p>
        </div>
        <div class="field">
          <span class="field-label">When</span>
          <div role="group" aria-label="When" class="choices" style="grid-template-columns:1fr 1fr">
            ${p(!e.night_before,"That morning",()=>this.changeDraft({night_before:!1}))}
            ${p(e.night_before,"The night before",()=>this.changeDraft({night_before:!0}))}
          </div>
          <p class="field-hint">${e.night_before?"Shows from the evening before each school day. Still on time that morning.":"Due on the school day itself."}</p>
        </div>
        <div class="field">
          ${p(e.bring_only,e.bring_only?"Only on Bring lunch days":"Every school day, Bring or Buy",()=>this.changeDraft({bring_only:!e.bring_only}),!0)}
          <p class="field-hint">${e.bring_only?"Made only when the kid brings lunch, like Pack lunch.":"Tap to make it only on Bring lunch days, like Pack lunch."}</p>
        </div>`}else if(e.repeats==="monthly"){let x=e.days.trim(),$=/^\d+$/.test(x)?Number(x):null,k=x&&x.toLowerCase()!=="any"&&x.toLowerCase()!=="last"&&$===null;g=h`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${k?4:3}, minmax(0, 1fr))">
          ${p(x===""||x.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${p($!==null,"On a date",()=>this.changeDraft({days:String($??1)}))}
          ${p(x.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${k?p(!0,x,()=>{}):y}
        </div>
        ${$!==null?h`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||$<=1} @click=${()=>this.changeDraft({days:String($-1)})}>−</button>
                <span class="arrive-value">${Ys($)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||$>=31} @click=${()=>this.changeDraft({days:String($+1)})}>+</button>
              </span>
            </div>`:h`<p class="field-hint">${x.toLowerCase()==="last"?"Due on the month’s last day.":k?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")g=h`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let x=e.days===""||e.days.toLowerCase()==="any",$=e.days===gt?new Set:x?new Set:rn(e.days)??new Set,k=m=>{let v=new Set($);v.has(m)?v.delete(m):v.add(m),this.changeDraft({days:v.size?Gs(v)||"Mon-Sun":gt})};g=h`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${p(x,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${p(!x,"On set days",()=>this.changeDraft({days:x?"Sat":e.days}))}
        </div>
        ${x?h`<p class="field-hint">Shows all week, due on Sunday.</p>`:h`<div role="group" aria-label="Days of the week" class="day-chips">
                ${ut.map((m,v)=>u($.has(v),m.slice(0,2),()=>k(v),m))}
              </div>
              <div class="chips">
                ${u(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${u(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?Zs(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===gt?"No days picked":Xs(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?h`<p class="field-hint bad">${d.map(Js).join(". ")}. Saving fixes it.</p>`:y}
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
          @input=${x=>this.changeDraft({title:x.target.value})}
        />
        <div role="group" aria-label="Picture" class="icon-chips">
          ${Kr.map(x=>u(e.icon===x,x,()=>this.changeDraft({icon:e.icon===x?null:x}),`Picture ${x}`))}
          ${e.icon&&!Kr.includes(e.icon)?u(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):y}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?h`<emoji-picker
              class="emoji-more"
              .dataSource=${nc}
              @emoji-click=${x=>{let $=x.detail.unicode;$&&this.changeDraft({icon:$}),this.iconMore=!1}}
            ></emoji-picker>`:y}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((x,$)=>{let k=i?.get(x.id)??te($),m=e.who.includes(x.id);return h`<button type="button" class="who-chip" style="--c:${k.color};--rgb:${k.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${r} @click=${()=>c(x.id)}>
              <span class="avatar" aria-hidden="true">${be(x.name)}</span>${x.name}
            </button>`})}
        </div>
        ${e.who.length>1?h`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${p(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${p(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:y}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${p(e.repeats==="daily","Every day",()=>b("daily"))}
          ${p(e.repeats==="weekly","Every week",()=>b("weekly"))}
          ${p(e.repeats==="monthly","Every month",()=>b("monthly"))}
          ${p(e.repeats==="school","School days",()=>b("school"))}
        </div>
      </div>
      ${g}
      ${e.repeats==="school"?y:h`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${oc(e.repeats,e.every)}</span>
      </div>`}
      <div class="field">
        <label class="field-label" for="chore-points">Points <span class="field-hint">For doing it on time</span></label>
        <input
          id="chore-points"
          class="text-input points-input"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          placeholder=${String(n.points?.default??1)}
          .value=${e.points===null?"":String(e.points)}
          ?disabled=${r}
          @input=${x=>{let $=x.target,k=Zo($.value);$.value=k===null?"":String(k),this.changeDraft({points:k})}}
        />
        <p class="field-hint">Blank uses the default from Configure › Chore points.</p>
      </div>
      <div class="field">
        ${p(!e.can_be_stolen,"Can’t be stolen",()=>this.changeDraft({can_be_stolen:!e.can_be_stolen}),!0)}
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
          @input=${x=>this.changeDraft({details:x.target.value})}
        ></textarea>
      </div>
      ${e.template?h`<div class="field">
              ${p(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return h``;let o=e.busy,i=p=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...p})},r=p=>i({kids:e.kids.includes(p)?e.kids.filter(u=>u!==p):[...e.kids,p]}),a=n.kids.filter(p=>ln(p,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Pe(e.date)}</span>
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
          @input=${p=>i({dish:p.target.value})}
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
          @input=${p=>i({details:p.target.value})}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${a.map(p=>{let u=this.kidColorOf(p.id),b=e.kids.includes(p.id);return h`<button type="button" class="who-chip" style="--c:${u.color};--rgb:${u.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${o} @click=${()=>r(p.id)}>
              <span class="avatar" aria-hidden="true">${be(p.name)}</span>${p.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?h`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!d} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return h``;if(this.choreDone(e))return this.renderDoneChore(e,n);let o=n.people?.length?n.people:n.kids.map(u=>({...u,role:"kid"})),i=n.kids.findIndex(u=>u.id===e.kid),r=n.kids[i],a=this.plan?fe(this.plan):void 0,l=a?.get(e.kid)??te(Math.max(0,i)),d=o.filter(u=>u.id!==e.kid),p=u=>{let b=n.kids.findIndex(c=>c.id===u.id);return b>=0?(a?.get(u.id)??te(b)).color:"var(--dark)"};return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Wn(e,n.today,n.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${be(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?h`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?h`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(u=>h`<button type="button" class="done-by" style="--c:${p(u)}" @click=${()=>void this.toggleChore(e,u.id)}>
                  <span class="avatar ${u.role==="parent"?"driver":""}" aria-hidden="true">${be(u.name)}</span>
                  <span>${u.name}</span>
                </button>`)}
            </div>`:h`<button type="button" class="choice wide" @click=${()=>this.whoOthers=!0}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `}renderDoneChore(e,n){let o=n.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Wn(e,n.today,n.time_zone)}${i?` · by ${i}`:""}`,a=!Dt(e.state)&&e.earned!=null?` · ${Xr(e.earned)}`:"";return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${o?.name??""} · ${r}${a}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${()=>void this.toggleChore(e)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${e.earned?", and takes off its points":""}.</p>
      </div>
    `}renderLegend(){return h`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`}ownHint(e,n){let o=At(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${I(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${I(n.start)} to ${I(n.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=n.along.map(r=>Z(e).includes(r)?ae(e,r):pe(e,r));return`${o} drives there and back${i.length?`, with ${Mt(i)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return h``;let{day:o,event:i}=n,r=Z(e),a=Po(e,i),l=At(e,i),d=!!this.pending,p=M=>this.pending?.key===M?this.pending.value:void 0,u=[...e.people?.carpools??[]];for(let M of e.days)for(let F of M.events)for(let f of[F.drop,F.pick])f&&f!=="none"&&!r.includes(f)&&!u.some(_=>_.toLowerCase()===f.toLowerCase())&&u.push(f);let b=new Set(e.days.flatMap(M=>M.events.filter(F=>F.title===i.title).flatMap(F=>[F.drop,F.pick].map(f=>(f??"").toLowerCase()))));u.sort((M,F)=>Number(b.has(F.toLowerCase()))-Number(b.has(M.toLowerCase())));let c=M=>{if(!i.sides.includes(M))return y;let F=p(M)??p("both"),f=M==="drop"?i.drop:i.pick,_=F!==void 0?String(F):i.no_ride_unless_named&&f==="none"?"":f,L=_===""&&!(F===void 0&&i.no_ride_unless_named),T=_&&_!=="none"&&!r.includes(_)?_:"",O=R=>{this.otherOpen=null,this.setRide(i,M,_===R?"":R,r)},E=[...r.map(R=>[R,js(e,R)]),["none","Not needed"]],H=`${i.id}|${M}`,W=this.otherOpen===H;return h`<div class="field ride-box">
        <span class="field-label">${M==="drop"?"Drop-off":"Pick-up"} ${L?h`<span class="nobody">· nobody yet</span>`:y}</span>
        <div role="group" aria-label=${M==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${E.length+1}, minmax(0, 1fr))">
          ${E.map(([R,ye])=>h`<button type="button" class="choice" aria-pressed=${_===R?"true":"false"} ?disabled=${d} @click=${()=>O(R)}>
                ${ye}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${T?"true":"false"}
            aria-expanded=${W?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=W?null:H}
          >
            ${T||"Other"}
          </button>
        </div>
        ${W?h`${u.length?h`<div role="group" aria-label=${M==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${u.map(R=>h`<button type="button" class="chip" aria-pressed=${_.toLowerCase()===R.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>O(R)}>
                    ${R}
                  </button>`)}
            </div>`:y}
        <input
          type="text"
          .value=${T&&!u.some(R=>R.toLowerCase()===T.toLowerCase())?T:""}
          ?disabled=${d}
          aria-label=${M==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${R=>{let ye=R.target.value.trim();ye&&ye!==_&&O(ye)}}
          @keydown=${R=>{R.key==="Enter"&&R.target.blur()}}
        />`:y}
        ${!m&&_!==""&&_!=="none"?g(M,_):y}
      </div>`},g=(M,F)=>{let f=p(`along-${M}`),_=f!==void 0?f:M==="pick"?i.pick_along??[]:i.along,L=new Set(o.events.filter(E=>E.event_id===i.event_id&&!E.own).map(E=>E.kid)),T=[...ue(e).filter(E=>E!==i.kid&&!L.has(E)),...r.filter(E=>E!==F)];return T.length?h`<div class="field-sub">
        <span class="field-label">${M==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${M==="pick"?"Coming home too. Anyone already there just gets in.":M==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${M==="drop"?"Riding along on the drop-off":M==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${T.map(E=>{let H=r.includes(E),W=H?ae(e,E):pe(e,E),R=H?Re:fe(e).get(E)??te(0);return h`<button
              type="button"
              class="who-chip"
              style="--c:${R.color};--rgb:${R.rgb}"
              aria-pressed=${_.includes(E)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,E,M)}
            >
              <span class="avatar ${H?"driver":""}" aria-hidden="true">${be(W)}</span>${W}
            </button>`})}
        </div>
      </div>`:y},x=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",$=i.drop===i.pick&&r.includes(i.drop),k=p("stay"),m=k!==void 0?!!k:i.stay&&$,v=p("along"),A=v!==void 0?v:i.along,z=i.own?[...ue(e),...r.filter(M=>M!==i.own)]:[],V=i.own!=null&&i.takes!=null,se=i.own!=null&&!V,xe=p("takes"),K=xe!==void 0?xe:i.takes??null,Te=p("arrive"),De=this.arriveDraft!==void 0?this.arriveDraft:Te!==void 0?Te:i.arrive_by,et=p("leave"),Ge=this.leaveDraft!==void 0?this.leaveDraft:et!==void 0?et:i.leave_by??null,Ee=(M,F)=>{let f=M==="arrive",_=f?i.start:i.end,L=O=>()=>f?this.nudgeArrive(i,O):this.nudgeLeave(i,O),T=(O,E,H,W)=>h`<button
          type="button"
          class="step"
          aria-label=${E}
          ?disabled=${d||W}
          @pointerdown=${()=>this.startHold(L(O))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(L(O))}
        >
          ${H}
        </button>`;return h`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${f?"Arrive":"Leave"}</span>
          <span class="field-hint">${An(F-_)}</span>
        </span>
        <span class="stepper">
          ${T(-5,"Five minutes earlier","−",!f&&F-5<=i.start)}
          <span class="arrive-value">${I(F)}</span>
          ${T(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${f?"Arrive on time":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>f?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},tt=i.sides.includes("pick")||i.own!=null,we=De!=null||this.timesOpen.arrive,qe=tt&&(Ge!=null||this.timesOpen.leave),nt=M=>()=>{this.timesOpen={...this.timesOpen,[M]:!0}},xt=()=>h`${we?Ee("arrive",De??i.start):y}
      ${qe?Ee("leave",Ge??i.end):y}
      ${!we||!qe&&tt?h`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${we?y:h`<button type="button" class="chip" ?disabled=${d} @click=${nt("arrive")}>Arrive early or late</button>`}
              ${!qe&&tt?h`<button type="button" class="chip" ?disabled=${d} @click=${nt("leave")}>Leave early or late</button>`:y}
            </div>
          </div>`:y}`,Ie=i.sides.includes("drop")&&i.sides.includes("pick"),je=Ie&&(m||this.stayDraft===i.id),wt=()=>{let M=Ie?h`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${je?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,x)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${je?"true":"false"}
              ?disabled=${d}
              @click=${()=>{x?this.toggleStay(i,!0,x):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:y;if(!je)return h`${M} ${c("drop")} ${c("pick")}`;let F=m&&$?i.drop:"";return h`${M}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${F?y:h`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(f=>h`<button
                type="button"
                class="choice"
                aria-pressed=${F===f?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(F===f||!this.backend)return;let _=this.backend;this.stayDraft=null,this.save("stay",!0,()=>_.setRide(i.id,"both",f,this.scope,!0))}}
              >
                ${ae(e,f)}
              </button>`)}
          </div>
          ${F?g("both",F):y}
        </div>`},ge=[],ze=M=>M==="none"?"Not needed":js(e,M),Ne=M=>r.includes(M)?ae(e,M):pe(e,M),$t=(M,F,f)=>{F===""&&!f.length||ge.push(`${M}: ${[F===""?"TBD":ze(F),...f.map(Ne)].join(", ")}`)},ce=M=>i.no_ride_unless_named&&M==="none"?"":M;i.own||$t("Drop-off",ce(i.drop),i.along),i.own||$t("Pick-up",ce(i.pick),i.pick_along??[]),!i.own&&i.stay&&ge.push("Stay: yes"),V&&ge.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&ge.push(`Take along: ${i.along.map(Ne).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&ge.push(`Arrive: ${An(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&ge.push(`Leave: ${An(i.leave_by-i.end)}`);let ve=p("attending"),$e=ve!==void 0?!!ve:i.attending!==!1;i.attending===!1&&ge.splice(0,ge.length,"Attending: no");let w=en(e,i);w&&ge.push(`From: ${w.feed_name}`);let P=this.renderAddedFrom(e,w),j=this.today().date,B=o.date===j?"":`${ys(o.date,j)} · `,J=Fn(i),Q=h`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${B}${V?"any time ":""}${J}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let M=i.place_name&&i.place_name!==i.title?i.place_name:"",F=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return h`${Q}
        ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
        ${M?h`<div class="field"><span class="field-label">Where</span><span class="field-hint">${M}</span></div>`:y}
        <p class="field-hint">
          ${$e?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${F}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!$e)}>
          ${$e?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...w?[`From: ${w.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${P}`}return i.where==="home"?h`${Q}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${P}`:h`
      ${Q}
      ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
      ${i.recurring?h`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${re(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:y}
      ${$e?h`${i.where==="anywhere"?h`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:y}
            ${i.own?h`<p class="field-hint">${this.ownHint(e,i)}</p>`:wt()}
      ${i.own?h`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${K!=null?`Takes ${K} min, any time ${I(i.start)}–${I(i.end)}`:"At its set time"}</span>
            </span>
            ${K!=null?h`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||K<=5} @click=${()=>this.setTakes(i,Math.max(5,K-5))}>−</button>
                  <span class="arrive-value">${K} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||K+5>i.end-i.start} @click=${()=>this.setTakes(i,K+5)}>+</button>
                </span>`:y}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,K!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${K!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:y}
      ${se&&z.length?h`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${z.map(M=>h`<button type="button" class="chip" aria-pressed=${A.includes(M)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,M)}>
                  ${r.includes(M)?ae(e,M):pe(e,M)}
                </button>`)}
            </div>
          </div>`:y}
      ${V?y:xt()}
`:h`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!$e)}>
        ${$e?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${ge.length?ge.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${$e&&!i.own?h`<p class="field-hint">Tap a selected driver again to clear it.</p>`:y}
      ${P}
    `}renderAddedFrom(e,n){if(!n)return y;let o=e.outside?.feeds.find(l=>l.id===n.feed),i=o?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return h`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?h`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${n.feed_name}`}
          </button>`:y}
    </div>`}};mn.styles=ar,mn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",mn);function pc(s,t){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let p=+(d*i).toFixed(1);r.push(`${p},${d%2?5:0}`),a.push(`${p},${t-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return h`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${oe`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function Yr(s,t){return t===!1?!ft(s):t===!0?ft(s)&&!Dt(s.state):s.state===t}function uc(s){return`${s} ${s===1?"chore":"chores"} done`}function Xr(s){return`${Ke(s)} ${s===1?"point":"points"}`}var bn=class extends _e{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=Vi(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(Gt);let n=e.toString();history.replaceState(history.state,"",`${location.pathname}${n?`?${n}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new Dn(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return h`<mydashlight-board .backend=${this.backend} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?h`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:y}`}};bn.styles=it`
    /* Home Assistant's panel container has no height of its own, so 100% would let the board grow
       as tall as its content and the whole page would scroll. Fill the screen instead, less the
       safe-area padding HA puts around the panel on phones. Then the board scrolls on its own,
       by finger, mouse drag and wheel, and the side panel scrolls separately. */
    :host {
      display: block;
      height: calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      overflow: hidden;
    }
    mydashlight-board {
      height: 100%;
    }
  `,bn.properties={hass:{attribute:!1},narrow:{type:Boolean},backend:{state:!0},pairing:{state:!0}};customElements.get("mydashlight-panel")||customElements.define("mydashlight-panel",bn);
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
