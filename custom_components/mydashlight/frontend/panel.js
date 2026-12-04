var Nr=Object.defineProperty;var Jn=(s,t)=>()=>(s&&(t=s(s=0)),t);var Br=(s,t)=>{for(var e in t)Nr(s,e,{get:t[e],enumerable:!0})};function Hn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function Us(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function dl(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function Yo(s){return dl(s,t=>t.unicode)}function cl(s){function t(e,n,o){let i=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}t(Lt),t(ut,sl,{[Zo]:[nl,!0],[Qo]:[[il,ol]],[er]:[rl,!0]}),t(Vs,void 0,{[Jo]:[""]})}function tr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function hl(s){let t=await new Promise((e,n)=>{let o=indexedDB.open(s,el);Ks[s]=o,o.onupgradeneeded=i=>{i.oldVersion<tl&&cl(o.result)},tr(e,n,o)});return t.onclose=()=>Ys(s),t}function pl(s){return Un[s]||(Un[s]=hl(s)),Un[s]}function Fe(s,t,e,n){return new Promise((o,i)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(c=>r.objectStore(c)),l;n(a,r,c=>{l=c}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function Ys(s){let t=Ks[s],e=t&&t.result;if(e){e.close();let n=Kn[s];if(n)for(let o of n)o()}delete Ks[s],delete Un[s],delete Kn[s]}function ul(s){return new Promise((t,e)=>{Ys(s);let n=indexedDB.deleteDatabase(s);tr(t,e,n)})}function fl(s,t){let e=Kn[s];e||(e=Kn[s]=[]),e.push(t)}function Dt(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||gl.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function nr(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=ml)}function bl(s){return s.map(({annotation:e,emoticon:n,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:c,version:p})=>{let u=[...new Set(nr([...(r||[]).map(Dt).flat(),...(l||[]).map(Dt).flat(),...Dt(e),n]))].sort(),g={annotation:e,group:o,order:i,tags:l,tokens:u,unicode:c,version:p};if(n&&(g.emoticon=n),r&&(g.shortcodes=r),a){g.skinTones=[],g.skinUnicodes=[],g.skinVersions=[];for(let{tone:d,emoji:m,version:y}of a)g.skinTones.push(d),g.skinUnicodes.push(m),g.skinVersions.push(y)}return g})}function sr(s,t,e,n){s[t](e).onsuccess=o=>n&&n(o.target.result)}function pt(s,t,e){sr(s,"get",t,e)}function ir(s,t,e){sr(s,"getAll",t,e)}function Xs(s){s.commit&&s.commit()}function vl(s,t){let e=s[0];for(let n=1;n<s.length;n++){let o=s[n];t(e)>t(o)&&(e=o)}return e}function or(s,t){let e=vl(s,o=>o.length),n=[];for(let o of e)s.some(i=>i.findIndex(r=>t(r)===t(o))===-1)||n.push(o);return n}async function yl(s){return!await Zs(s,Lt,Wn)}async function xl(s,t,e){let[n,o]=await Promise.all([Ws,Wn].map(i=>Zs(s,Lt,i)));return n===e&&o===t}async function wl(s,t){return Fe(s,ut,Ot,(n,o,i)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let c=l.target.result;for(let p of c)if(r=p.unicode,t(p))return i(p);if(c.length<50)return i();a()}};a()})}async function rr(s,t,e,n){try{let o=bl(t);await Fe(s,[ut,Lt],qs,([i,r],a)=>{let l,c,p=0;function u(){++p===2&&g()}function g(){if(!(l===n&&c===e)){i.clear();for(let d of o)i.put(d);r.put(n,Ws),r.put(e,Wn),Xs(a)}}pt(r,Ws,d=>{l=d,u()}),pt(r,Wn,d=>{c=d,u()})})}finally{}}async function $l(s,t){return Fe(s,ut,Ot,(e,n,o)=>{let i=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);ir(e.index(Qo),i,o)})}async function ar(s,t){let e=nr(Dt(t));return e.length?Fe(s,ut,Ot,(n,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let c=or(r,p=>p.unicode);i(c.sort((p,u)=>p.order<u.order?-1:1))};for(let c=0;c<e.length;c++){let p=e[c],u=c===e.length-1?IDBKeyRange.bound(p,p+"￿",!1,!0):IDBKeyRange.only(p);ir(n.index(Zo),u,g=>{r.push(g),a()})}}):[]}async function kl(s,t){let e=await ar(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(i=>i.toLowerCase()).includes(t.toLowerCase()))[0]||null:await wl(s,o=>(o.shortcodes||[]).includes(t.toLowerCase()))||null}async function Tl(s,t){return Fe(s,ut,Ot,(e,n,o)=>pt(e,t,i=>{if(i)return o(i);pt(e.index(er),t,r=>o(r||null))}))}function Zs(s,t,e){return Fe(s,t,Ot,(n,o,i)=>pt(n,e,i))}function El(s,t,e,n){return Fe(s,t,qs,(o,i)=>{o.put(n,e),Xs(i)})}function _l(s,t){return Fe(s,Vs,qs,(e,n)=>pt(e,t,o=>{e.put((o||0)+1,t),Xs(n)}))}function Cl(s,t,e){return e===0?[]:Fe(s,[Vs,ut],Ot,([n,o],i,r)=>{let a=[];n.index(Jo).openCursor(void 0,"prev").onsuccess=l=>{let c=l.target.result;if(!c)return r(a);function p(d){if(a.push(d),a.length===e)return r(a);c.continue()}let u=c.primaryKey,g=t.byName(u);if(g)return p(g);pt(o,u,d=>{if(d)return p(d);c.continue()})}})}function Pl(s,t){let e=new Map;for(let o of s){let i=t(o);for(let r of i){let a=e;for(let c=0;c<r.length;c++){let p=r.charAt(c),u=a.get(p);u||(u=new Map,a.set(p,u)),a=u}let l=a.get(Fn);l||(l=[],a.set(Fn,l)),l.push(o)}}return(o,i)=>{let r=e;for(let c=0;c<o.length;c++){let p=o.charAt(c),u=r.get(p);if(u)r=u;else return[]}if(i)return r.get(Fn)||[];let a=[],l=[r];for(;l.length;){let p=[...l.shift().entries()].sort((u,g)=>u[0]<g[0]?-1:1);for(let[u,g]of p)u===Fn?a.push(...g):l.push(g)}return a}}function Al(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Sl.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function Xo(s){Al(s);let t=(g,d)=>g.name.toLowerCase()<d.name.toLowerCase()?-1:1,e=s.sort(t),o=Pl(s,g=>{let d=new Set;if(g.shortcodes)for(let m of g.shortcodes)for(let y of Dt(m))d.add(y);return d}),i=g=>o(g,!0),r=g=>o(g,!1),a=g=>{let d=Dt(g),m=d.map((y,w)=>(w<d.length-1?i:r)(y));return or(m,y=>y.name).sort(t)},l=new Map,c=new Map;for(let g of s){c.set(g.name.toLowerCase(),g);for(let d of g.shortcodes||[])l.set(d.toLowerCase(),g)}return{all:e,search:a,byShortcode:g=>l.get(g.toLowerCase()),byName:g=>c.get(g.toLowerCase())}}function rn(s){if(!s)return s;if(Ml&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function lr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Ll(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Dl.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function dr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function Rl(s){let t=await fetch(s,{method:"HEAD"});dr(t,s);let e=t.headers.get("etag");return lr(e),e}async function Gs(s){let t=await fetch(s);dr(t,s);let e=t.headers.get("etag");lr(e);let n=await t.json();return Ll(n),[e,n]}function Ol(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,o=-1;++o<n;)t+=String.fromCharCode(e[o]);return t}function Il(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),o=-1;++o<t;)n[o]=s.charCodeAt(o);return e}async function cr(s){let t=JSON.stringify(s),e=Il(t),n=await crypto.subtle.digest("SHA-1",e),o=Ol(n);return btoa(o)}async function jl(s,t){let e,n=await Rl(t);if(!n){let o=await Gs(t);n=o[0],e=o[1],n||(n=await cr(e))}await xl(s,t,n)||(e||(e=(await Gs(t))[1]),await rr(s,e,t,n))}async function zl(s,t){let[e,n]=await Gs(t);e||(e=await cr(n)),await rr(s,n,t,e)}async function Nl(s,t){try{await jl(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var el,tl,ut,Lt,Vs,nl,Zo,sl,Jo,il,ol,Qo,Ws,Wn,qo,Ot,qs,er,rl,al,ll,Ks,Un,Kn,gl,ml,Fn,Sl,Ml,Dl,Rt,Js=Jn(()=>{el=1,tl=1,ut="emoji",Lt="keyvalue",Vs="favorites",nl="tokens",Zo="tokens",sl="unicode",Jo="count",il="group",ol="order",Qo="group-order",Ws="eTag",Wn="url",qo="skinTone",Ot="readonly",qs="readwrite",er="skinUnicodes",rl="skinUnicodes",al="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",ll="en";Ks={},Un={},Kn={};gl=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);ml=2;Fn="";Sl=["name","url"];Ml=typeof wrappedJSObject<"u";Dl=["annotation","emoji","group","order","version"];Rt=class{constructor({dataSource:t=al,locale:e=ll,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Xo(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await pl(this._dbName);fl(this._dbName,this._clear);let e=this.dataSource;await yl(t)?await zl(t,e):this._lazyUpdate=Nl(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return Us(t),await this.ready(),Yo(await $l(this._db,t)).map(rn)}async getEmojiBySearchQuery(t){Hn(t),await this.ready();let e=this._custom.search(t),n=Yo(await ar(this._db,t)).map(rn);return[...e,...n]}async getEmojiByShortcode(t){Hn(t),await this.ready();let e=this._custom.byShortcode(t);return e||rn(await kl(this._db,t))}async getEmojiByUnicodeOrName(t){Hn(t),await this.ready();let e=this._custom.byName(t);return e||rn(await Tl(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await Zs(this._db,Lt,qo)||0}async setPreferredSkinTone(t){return Us(t),await this.ready(),El(this._db,Lt,qo,t)}async incrementFavoriteEmojiCount(t){return Hn(t),await this.ready(),_l(this._db,t)}async getTopFavoriteEmoji(t){return Us(t),await this.ready(),(await Cl(this._db,this._custom,t)).map(rn)}set customEmoji(t){this._custom=Xo(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await Ys(this._dbName)}async delete(){await this._shutdown(),await ul(this._dbName)}}});function pr(s){return s.unicode.includes("‍")}function ql(s){let t=ur(s,"#000"),e=ur(s,"#fff");return t&&e&&Vl(t,e)}function Yl(){let s=Object.entries(Hl);try{for(let[t,e]of s)if(ql(t))return e}catch{}finally{}return s[0][1]}function td(s,t){if(t===0)return s;let e=s.indexOf(Jl);return e!==-1?s.substring(0,e)+String.fromCodePoint(Ql+t-1)+s.substring(e):(s.endsWith(Xl)&&(s=s.substring(0,s.length-1)),s+Zl+String.fromCodePoint(ed+t-1))}function Le(s){s.preventDefault(),s.stopPropagation()}function ni(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function $r(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function nd(s,t){let e=n=>{let o={};for(let i of n)typeof i.tone=="number"&&i.version<=t&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:n,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:c})=>({unicode:n,name:a,shortcodes:i,url:r,category:l,annotation:c,id:n||a,skins:o&&e(o)}))}function id(s,t,e){let n;sd?(n=new ResizeObserver(e),n.observe(s)):Vn(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function fr(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function gr(s,t,e){let n=fr(t);if(!n){if(!ft){ft=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ft.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(ft),ft.firstChild.nodeValue=s,fr(ft)}finally{ft.remove()}}return n}function rd(s,t,e){let n=!0;for(let o of s){let i=e(o);if(!i)continue;typeof si>"u"&&(si=gr(od,t,t));let a=gr(o.unicode,i,t)/1.8<si;ai.set(o.unicode,a),a||(n=!1)}return n}function ad(s){return $r(s,t=>t)}function ld(s){s&&(s.scrollTop=0)}function an(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function mr(s){return""+s}function dd(s){let t=document.createElement("template");return t.innerHTML=s,t}function fd(s,t){ud?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function gd(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function md(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,o=!1;n?o=gd(n,s):(o=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),o&&fd(n,s)}function bd(s,t){for(let e of t){let{targetNode:n,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,c=s[i];if(o!==c)if(e.currentExpression=c,r)if(c===null)n.removeAttribute(r);else{let p=a+mr(c)+l;n.setAttribute(r,p)}else{let p;Array.isArray(c)?md(c,e):c instanceof Element?(p=c,n.replaceWith(p)):n.nodeValue=mr(c),p&&(e.targetNode=p)}}}function vd(s){let t="",e=!1,n=!1,o=-1,i=new Map,r=[],a=0;for(let c=0,p=s.length;c<p;c++){let u=s[c];if(t+=u.slice(a),c===p-1)break;for(let b=0;b<u.length;b++)switch(u.charAt(b)){case"<":{u.charAt(b+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let g=r[r.length-1],d=an(i,g,()=>[]),m,y,w;if(n){let b=/(\S+)="?([^"=]*)$/.exec(u);m=b[1],y=b[2];let v=/^([^">]*)("?)/.exec(s[c+1]);w=v[1],t=t.slice(0,-1*b[0].length),a=v[0].length}else a=0;let k={attributeName:m,attributeValuePre:y,attributeValuePost:w,expressionIndex:c};d.push(k),!e&&!n&&(t+=" ")}return{template:dd(t),elementsToBindings:i}}function br(s,t,e){for(let n=0;n<s.length;n++){let o=s[n],i=o.attributeName?t:t.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function yd(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))br(n,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=t.get(++r);a&&br(a,i,e)}while(i=o.nextNode())}return e}function xd(s){let{template:t,elementsToBindings:e}=an(cd,s,()=>vd(s)),n=t.cloneNode(!0).content.firstElementChild,o=yd(n,e);return function(r){return bd(r,o),n}}function wd(s){let t=an(hd,s,()=>new Map),e=pd;function n(i,...r){let a=an(t,i,()=>new Map);return an(a,e,()=>xd(i))(r)}function o(i,r,a){return i.map((l,c)=>{let p=e;e=a(l);try{return r(l,c)}finally{e=p}})}return{map:o,html:n}}function $d(s,t,e,n,o,i,r,a,l){let{labelWithSkin:c,titleForEmoji:p,unicodeWithSkin:u}=e,{html:g,map:d}=wd(t);function m(b,v,D){return d(b,(F,G)=>g`<button role="${v?"option":"menuitem"}" aria-selected="${v?G===t.activeSearchItem:null}" aria-label="${c(F,t.currentSkinTone)}" title="${p(F)}" class="${"emoji"+(v&&G===t.activeSearchItem?" active":"")+(F.unicode?"":" custom-emoji")}" id="${`${D}-${F.id}`}" style="${F.unicode?null:`--custom-emoji-background: url(${JSON.stringify(F.url)})`}">${F.unicode?u(F,t.currentSkinTone):""}</button>`,F=>`${D}-${F.id}`)}let w=g`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${d(t.skinTones,(b,v)=>g`<div id="skintone-${v}" class="emoji ${v===t.activeSkinTone?"active":""}" aria-selected="${v===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[v]}" aria-label="${t.i18n.skinTones[v]}">${b}</div>`,b=>b)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${d(t.groups,b=>g`<button role="tab" class="nav-button" aria-controls="tab-${b.id}" aria-label="${t.i18n.categories[b.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===b.id}" title="${t.i18n.categories[b.name]}" data-group-id="${b.id}"><div class="nav-emoji emoji">${b.emoji}</div></button>`,b=>b.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${d(t.currentEmojisWithCategories,(b,v)=>g`<div><div id="menu-label-${v}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:b.category?b.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${v!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(b.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${v}" id="${t.searchMode?"search-results":null}">${m(b.emojis,t.searchMode,"emo")}</div></div>`,b=>b.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${m(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,k=(b,v)=>{for(let D of s.querySelectorAll(`[${b}]`))v(D,D.getAttribute(b))};if(l){s.appendChild(w);for(let b of["click","focusout","input","keydown","keyup"])k(`data-on-${b}`,(v,D)=>{v.addEventListener(b,n[D])});k("data-ref",(b,v)=>{i[v]=b}),r.addEventListener("abort",()=>{s.removeChild(w)})}k("data-action",(b,v)=>{let D=a.get(v);D||a.set(v,D=new WeakSet),D.has(b)||(D.add(b),o[v](b))})}function kd(s){let t=!1,e,n=new Map,o=new Set,i,r=()=>{if(t)return;let c=[...o];o.clear();try{for(let p of c)p()}finally{i=!1,o.size&&(i=!0,qn(r))}},a=new Proxy({},{get(c,p){if(e){let u=n.get(p);u||(u=new Set,n.set(p,u)),u.add(e)}return c[p]},set(c,p,u){if(c[p]!==u){c[p]=u;let g=n.get(p);if(g){for(let d of g)o.add(d);i||(i=!0,qn(r))}}return!0}}),l=c=>{let p=()=>{let u=e;e=p;try{return c()}finally{e=u}};return p()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function ii(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function Td(s,t,e){{let n=s.closest(".tabpanel"),o=vr.get(n);o||(o=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),vr.set(n,o),t.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Ed(s,t){let e={},n=new AbortController,o=n.signal,{state:i,createEffect:r}=kd(o),a=new Map;Gn(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Gn(i,t),Gn(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Wl,isRtl:!1,currentGroupIndex:0,groups:Qs,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=$=>{s.getElementById($).focus()},c=$=>s.getElementById(`emo-${$.id}`),p=($,P)=>{e.rootElement.dispatchEvent(new CustomEvent($,{detail:P,bubbles:!0,composed:!0}))},u=($,P)=>$.id===P.id,g=($,P)=>{let{category:j,emojis:H}=$,{category:Y,emojis:S}=P;return j!==Y?!1:ii(H,S,u)},d=$=>{ii(i.currentEmojis,$,u)||(i.currentEmojis=$)},m=$=>{i.searchMode!==$&&(i.searchMode=$)},y=$=>{ii(i.currentEmojisWithCategories,$,g)||(i.currentEmojisWithCategories=$)},w=($,P)=>P&&$.skins&&$.skins[P]||$.unicode,v={labelWithSkin:($,P)=>ad([$.name||w($,P),$.annotation,...$.shortcodes||oi].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||oi).join(", "),unicodeWithSkin:w},D={onClickSkinToneButton:je,onEmojiClick:bt,onNavClick:Qe,onNavKeydown:mt,onSearchKeydown:We,onSkinToneOptionsClick:Ie,onSkinToneOptionsFocusOut:be,onSkinToneOptionsKeydown:vt,onSkinToneOptionsKeyup:de,onSearchInput:xe},F={calculateEmojiGridStyle:ye,updateOnIntersection:K},G=!0;r(()=>{$d(s,i,v,D,F,e,o,a,G),G=!1}),i.emojiVersion||ti().then($=>{$||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function $(){let P=!1,j=setTimeout(()=>{P=!0,i.message=i.i18n.loadingMessage},Fl);try{await i.database.ready(),i.databaseLoaded=!0}catch(H){console.error(H),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(j),P&&(P=!1,i.message="")}}i.database&&$()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${hr};`}),r(()=>{i.customEmoji&&i.database&&ne()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==ri&&(i.groups=ri):i.groups!==Qs&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=Qs)}),r(()=>{async function $(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}$()}),r(()=>{i.skinTones=Array(hr).fill().map(($,P)=>td(i.skinToneEmoji,P))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function $(){let{database:P}=i,j=(await Promise.all(Kl.map(H=>P.getEmojiByUnicodeOrName(H)))).filter(Boolean);i.defaultFavoriteEmojis=j}i.databaseLoaded&&$()});function ne(){let{customEmoji:$,database:P}=i,j=$||oi;P.customEmoji!==j&&(P.customEmoji=j)}r(()=>{async function $(){ne();let{database:P,defaultFavoriteEmojis:j,numColumns:H}=i,Y=await P.getTopFavoriteEmoji(H),S=await Te($r([...Y,...j],z=>z.unicode||z.name).slice(0,H));i.currentFavorites=S}i.databaseLoaded&&i.defaultFavoriteEmojis&&$()});function ye($){id($,o,()=>{{let P=getComputedStyle(e.rootElement),j=parseInt(P.getPropertyValue("--num-columns"),10),H=P.getPropertyValue("direction")==="rtl";i.numColumns=j,i.isRtl=H}})}function K($){Td($,o,P=>{for(let{target:j,isIntersecting:H}of P)j.classList.toggle("onscreen",H)})}r(()=>{async function $(){let{searchText:P,currentGroup:j,databaseLoaded:H,customEmoji:Y}=i;if(!H)i.currentEmojis=[],i.searchMode=!1;else if(P.length>=Bl){let S=await we(P);i.searchText===P&&(d(S),m(!0))}else{let{id:S}=j;if(S!==-1||Y&&Y.length){let z=await Je(S);i.currentGroup.id===S&&(d(z),m(!1))}}}$()});let ke=()=>{Vn(()=>ld(e.tabpanelElement))};r(()=>{let{currentEmojis:$,emojiVersion:P}=i,j=$.filter(H=>H.unicode).filter(H=>pr(H)&&!ai.has(H.unicode));if(!P&&j.length)d($),Vn(()=>Pe(j));else{let H=P?$:$.filter(Ze);d(H),ke()}});function Pe($){rd($,e.baselineEmoji,c)?ke():i.currentEmojis=[...i.currentEmojis]}function Ze($){return!$.unicode||!pr($)||ai.get($.unicode)}async function Ue($){let P=i.emojiVersion||await ti();return $.filter(({version:j})=>!j||j<=P)}async function Te($){return nd($,i.emojiVersion||await ti())}async function Je($){let P=$===-1?i.customEmoji:await i.database.getEmojiByGroup($);return Te(await Ue(P))}async function we($){return Te(await Ue(await i.database.getEmojiBySearchQuery($)))}r(()=>{}),r(()=>{function $(){let{searchMode:j,currentEmojis:H}=i;if(j)return[{category:"",emojis:H}];let Y=new Map;for(let S of H){let z=S.category||"",f=Y.get(z);f||(f=[],Y.set(z,f)),f.push(S)}return[...Y.entries()].map(([S,z])=>({category:S,emojis:z})).sort((S,z)=>i.customCategorySorting(S.category,z.category))}let P=$();y(P)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:$}=i;xr(()=>{i.searchText=($||"").trim(),i.activeSearchItem=-1})});function We($){if(!i.searchMode||!i.currentEmojis.length)return;let P=j=>{Le($),i.activeSearchItem=ni(j,i.activeSearchItem,i.currentEmojis)};switch($.key){case"ArrowDown":return P(!1);case"ArrowUp":return P(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Le($),Oe(i.currentEmojis[i.activeSearchItem].id)}}function Qe($){let{target:P}=$,j=P.closest(".nav-button");if(!j)return;let H=parseInt(j.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(Y=>Y.id===H)}function mt($){let{target:P,key:j}=$,H=Y=>{Y&&(Le($),Y.focus())};switch(j){case"ArrowLeft":return H(P.previousElementSibling);case"ArrowRight":return H(P.nextElementSibling);case"Home":return H(P.parentElement.firstElementChild);case"End":return H(P.parentElement.lastElementChild)}}async function Re($){let P=await i.database.getEmojiByUnicodeOrName($),j=[...i.currentEmojis,...i.currentFavorites].find(Y=>Y.id===$),H=j.unicode&&w(j,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount($),{emoji:P,skinTone:i.currentSkinTone,...H&&{unicode:H},...j.name&&{name:j.name}}}async function Oe($){let P=Re($);p("emoji-click-sync",P),p("emoji-click",await P)}function bt($){let{target:P}=$;if(!P.classList.contains("emoji"))return;Le($);let j=P.id.substring(4);Oe(j)}function fe($){i.currentSkinTone=$,i.skinTonePickerExpanded=!1,l("skintone-button"),p("skin-tone-change",{skinTone:$}),i.database.setPreferredSkinTone($)}function Ie($){let{target:{id:P}}=$,j=P&&P.match(/^skintone-(\d)/);if(!j)return;Le($);let H=parseInt(j[1],10);fe(H)}function je($){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Le($),Vn(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function vt($){if(!i.skinTonePickerExpanded)return;let P=async j=>{Le($),i.activeSkinTone=j};switch($.key){case"ArrowUp":return P(ni(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return P(ni(!1,i.activeSkinTone,i.skinTones));case"Home":return P(0);case"End":return P(i.skinTones.length-1);case"Enter":return Le($),fe(i.activeSkinTone);case"Escape":return Le($),i.skinTonePickerExpanded=!1,l("skintone-button")}}function de($){if(i.skinTonePickerExpanded)switch($.key){case" ":return Le($),fe(i.activeSkinTone)}}async function be($){let{relatedTarget:P}=$;(!P||P.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function xe($){i.rawSearchText=$.target.value}return{$set($){Gn(i,$)},$destroy(){n.abort()}}}function yr(s){s instanceof gt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var ri,Qs,Bl,hr,xr,Hl,Fl,Ul,Wl,Kl,wr,Gl,ur,Vl,ei,ti,ai,Xl,Zl,Jl,Ql,ed,Vn,sd,od,si,ft,cd,hd,pd,ud,qn,vr,oi,Gn,_d,Cd,Pd,Sd,kr,Ad,gt,Tr,Er=Jn(()=>{Js();ri=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),Qs=ri.slice(1),Bl=2,hr=6,xr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;Hl={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},Fl=1e3,Ul="🖐️",Wl=8,Kl=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],wr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Gl=(s,t)=>s<t?-1:s>t?1:0,ur=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${wr}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},Vl=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};ti=()=>(ei||(ei=new Promise(s=>xr(()=>s(Yl())))),ei),ai=new Map,Xl="️",Zl="\uD83C",Jl="‍",Ql=127995,ed=57339;Vn=requestAnimationFrame,sd=typeof ResizeObserver=="function";od="😀";cd=new WeakMap,hd=new WeakMap,pd=Symbol("un-keyed"),ud="replaceChildren"in Element.prototype;qn=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);vr=new WeakMap;oi=[],{assign:Gn}=Object;_d="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Cd="en",Pd={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Sd=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',kr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Ad=`:host{--emoji-font-family:${wr}}`,gt=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Sd+Ad,this.shadowRoot.appendChild(e),this._ctx={locale:Cd,dataSource:_d,skinToneEmoji:Ul,customCategorySorting:Gl,customEmoji:null,i18n:Pd,emojiVersion:null,...t};for(let n of kr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){yr(this),this._cmp||(this._cmp=Ed(this.shadowRoot,this._ctx))}disconnectedCallback(){yr(this),qn(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new Rt({locale:t,dataSource:e}))}_dbFlush(){qn(()=>this._dbCreate())}},Tr={};for(let s of kr)Tr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties(gt.prototype,Tr);customElements.get("emoji-picker")||customElements.define("emoji-picker",gt)});var _r={};Br(_r,{Database:()=>Rt,Picker:()=>gt});var Cr=Jn(()=>{Er();Js()});var gn=globalThis,mn=gn.ShadowRoot&&(gn.ShadyCSS===void 0||gn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qn=Symbol(),fi=new WeakMap,zt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==Qn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(mn&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=fi.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&fi.set(e,t))}return t}toString(){return this.cssText}},gi=s=>new zt(typeof s=="string"?s:s+"",void 0,Qn),tt=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,o,i)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new zt(e,s,Qn)},mi=(s,t)=>{if(mn)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=gn.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,s.appendChild(n)}},es=mn?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return gi(e)})(s):s;var{is:Hr,defineProperty:Fr,getOwnPropertyDescriptor:Ur,getOwnPropertyNames:Wr,getOwnPropertySymbols:Kr,getPrototypeOf:Gr}=Object,bn=globalThis,bi=bn.trustedTypes,Vr=bi?bi.emptyScript:"",qr=bn.reactiveElementPolyfillSupport,Nt=(s,t)=>s,ts={toAttribute(s,t){switch(t){case Boolean:s=s?Vr:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},yi=(s,t)=>!Hr(s,t),vi={attribute:!0,type:String,converter:ts,reflect:!1,useDefault:!1,hasChanged:yi};Symbol.metadata??=Symbol("metadata"),bn.litPropertyMetadata??=new WeakMap;var ze=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=vi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&Fr(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:i}=Ur(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??vi}static _$Ei(){if(this.hasOwnProperty(Nt("elementProperties")))return;let t=Gr(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Nt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Nt("properties"))){let e=this.properties,n=[...Wr(e),...Kr(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(es(o))}else t!==void 0&&e.push(es(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mi(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:ts).toAttribute(e,n.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ts;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,n,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??yi)(i,e)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:i},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ze.elementStyles=[],ze.shadowRootOptions={mode:"open"},ze[Nt("elementProperties")]=new Map,ze[Nt("finalized")]=new Map,qr?.({ReactiveElement:ze}),(bn.reactiveElementVersions??=[]).push("2.1.2");var ss=globalThis,xi=s=>s,vn=ss.trustedTypes,wi=vn?vn.createPolicy("lit-html",{createHTML:s=>s}):void 0,is="$lit$",Ne=`lit$${Math.random().toFixed(9).slice(2)}$`,os="?"+Ne,Yr=`<${os}>`,it=document,Ht=()=>it.createComment(""),Ft=s=>s===null||typeof s!="object"&&typeof s!="function",rs=Array.isArray,Ci=s=>rs(s)||typeof s?.[Symbol.iterator]=="function",ns=`[ 	
\f\r]`,Bt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$i=/-->/g,ki=/>/g,nt=RegExp(`>|${ns}(?:([^\\s"'>=/]+)(${ns}*=${ns}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ti=/'/g,Ei=/"/g,Pi=/^(?:script|style|textarea|title)$/i,as=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),h=as(1),ie=as(2),ic=as(3),Be=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),_i=new WeakMap,st=it.createTreeWalker(it,129);function Si(s,t){if(!rs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return wi!==void 0?wi.createHTML(t):t}var Ai=(s,t)=>{let e=s.length-1,n=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Bt;for(let a=0;a<e;a++){let l=s[a],c,p,u=-1,g=0;for(;g<l.length&&(r.lastIndex=g,p=r.exec(l),p!==null);)g=r.lastIndex,r===Bt?p[1]==="!--"?r=$i:p[1]!==void 0?r=ki:p[2]!==void 0?(Pi.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=nt):p[3]!==void 0&&(r=nt):r===nt?p[0]===">"?(r=o??Bt,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?nt:p[3]==='"'?Ei:Ti):r===Ei||r===Ti?r=nt:r===$i||r===ki?r=Bt:(r=nt,o=void 0);let d=r===nt&&s[a+1].startsWith("/>")?" ":"";i+=r===Bt?l+Yr:u>=0?(n.push(c),l.slice(0,u)+is+l.slice(u)+Ne+d):l+Ne+(u===-2?a:d)}return[Si(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Ut=class s{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let i=0,r=0,a=t.length-1,l=this.parts,[c,p]=Ai(t,e);if(this.el=s.createElement(c,n),st.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=st.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(is)){let g=p[r++],d=o.getAttribute(u).split(Ne),m=/([.?@])?(.*)/.exec(g);l.push({type:1,index:i,name:m[2],strings:d,ctor:m[1]==="."?xn:m[1]==="?"?wn:m[1]==="@"?$n:rt}),o.removeAttribute(u)}else u.startsWith(Ne)&&(l.push({type:6,index:i}),o.removeAttribute(u));if(Pi.test(o.tagName)){let u=o.textContent.split(Ne),g=u.length-1;if(g>0){o.textContent=vn?vn.emptyScript:"";for(let d=0;d<g;d++)o.append(u[d],Ht()),st.nextNode(),l.push({type:2,index:++i});o.append(u[g],Ht())}}}else if(o.nodeType===8)if(o.data===os)l.push({type:2,index:i});else{let u=-1;for(;(u=o.data.indexOf(Ne,u+1))!==-1;)l.push({type:7,index:i}),u+=Ne.length-1}i++}}static createElement(t,e){let n=it.createElement("template");return n.innerHTML=t,n}};function ot(s,t,e=s,n){if(t===Be)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,i=Ft(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=ot(s,o._$AS(s,t.values),o,n)),t}var yn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??it).importNode(e,!0);st.currentNode=o;let i=st.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new xt(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new kn(i,this,t)),this._$AV.push(c),l=n[++a]}r!==l?.index&&(i=st.nextNode(),r++)}return st.currentNode=it,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},xt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ot(this,t,e),Ft(t)?t===x||t==null||t===""?(this._$AH!==x&&this._$AR(),this._$AH=x):t!==this._$AH&&t!==Be&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ci(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==x&&Ft(this._$AH)?this._$AA.nextSibling.data=t:this.T(it.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Ut.createElement(Si(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new yn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(t){let e=_i.get(t.strings);return e===void 0&&_i.set(t.strings,e=new Ut(t)),e}k(t){rs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let i of t)o===e.length?e.push(n=new s(this.O(Ht()),this.O(Ht()),this,this.options)):n=e[o],n._$AI(i),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=xi(t).nextSibling;xi(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},rt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(t,e=this,n,o){let i=this.strings,r=!1;if(i===void 0)t=ot(this,t,e,0),r=!Ft(t)||t!==this._$AH&&t!==Be,r&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=ot(this,a[n+l],e,l),c===Be&&(c=this._$AH[l]),r||=!Ft(c)||c!==this._$AH[l],c===x?t=x:t!==x&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}r&&!o&&this.j(t)}j(t){t===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},xn=class extends rt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===x?void 0:t}},wn=class extends rt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==x)}},$n=class extends rt{constructor(t,e,n,o,i){super(t,e,n,o,i),this.type=5}_$AI(t,e=this){if((t=ot(this,t,e,0)??x)===Be)return;let n=this._$AH,o=t===x&&n!==x||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==x&&(n===x||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},kn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ot(this,t)}},Mi={M:is,P:Ne,A:os,C:1,L:Ai,R:yn,D:Ci,V:ot,I:xt,H:rt,N:wn,U:$n,B:xn,F:kn},Xr=ss.litHtmlPolyfillSupport;Xr?.(Ut,xt),(ss.litHtmlVersions??=[]).push("3.3.3");var Di=(s,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let i=e?.renderBefore??null;n._$litPart$=o=new xt(t.insertBefore(Ht(),i),i,void 0,e??{})}return o._$AI(s),o};var ls=globalThis,Ee=class extends ze{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Di(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Be}};Ee._$litElement$=!0,Ee.finalized=!0,ls.litElementHydrateSupport?.({LitElement:Ee});var Zr=ls.litElementPolyfillSupport;Zr?.({LitElement:Ee});(ls.litElementVersions??=[]).push("4.2.2");var wt="mydashlight",bc=`/api/${wt}/pair`,vc=`/api/${wt}/pair/poll`,yc=`/${wt}`,Wt="pair";function Li(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function ds(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function Ri(s){let t=new URLSearchParams(s);return t.has(Wt)?ds(t.get(Wt)??""):null}function Jr(s){if(s<60)return"just now";let t=Math.round(s/60);return`${t} minute${t===1?"":"s"} ago`}var Kt=class extends Ee{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let n=await this.connection.sendMessagePromise({type:`${wt}/pair/check`,code:e});n.found?(this.waiting=n,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(n){this.error=this.message(n),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${wt}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let n=e?.code;return n==="unauthorized"?"Only a Home Assistant admin can pair a screen.":n==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":n==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return h`<form @submit=${o=>{o.preventDefault();let i=ds(this.typed);i&&this.check(i)}}>
      <h2>Pair a screen</h2>
      <p>Type the code the screen is showing.</p>
      ${this.error?h`<p class="error" role="alert">${this.error}</p>`:x}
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
      <p class="code">${Li(e.code??"")}</p>
      ${o?h`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:x}
      <p>
        A screen at ${e.address} asked ${Jr(e.age??0)}. Check the code matches the one on the screen. It will be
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
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,h`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};Kt.styles=tt`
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
  `,Kt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",Kt);function I(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function Ve(s){let t=Math.floor(Math.round(s)/60)%24;return`${I(s)} ${t<12?"AM":"PM"}`}function Ii(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function $t(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function Tn(s){return s?`${$t(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function cs(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var Qr=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),ea=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),ta=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),na=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Gt(s){return new Date(`${s}T12:00:00Z`)}function Ce(s){let t=Gt(s);return`${Qr.format(t)}, ${ta.format(t)}`}function kt(s){return na.format(Gt(s))}function oe(s){return ea.format(Gt(s))}function Se(s,t){return Math.round((Gt(t).getTime()-Gt(s).getTime())/864e5)}function Vt(s,t=new Date){let e=sa(s);if(!e)return Vt("UTC",t);let n=e.formatToParts(t),o=i=>n.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var Oi=new Map;function sa(s){let t=Oi.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return Oi.set(s,t),t}function hs(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let o=Vt(e,s),i=Vt(e,t).date;return o.date===i?`at ${Ve(o.minutes)}`:`on ${oe(o.date)} at ${Ve(o.minutes)}`}var Z=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function Ni(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Bi(s){let t=(s??"").trim(),e=o=>{let i=o.exec(t);return i?(t=t.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var qe="mydashlight",ia=7,ps=3e4,ji=3e4;function En(s){if(s instanceof Z)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new Z(String(t.code??"error"),t.message)}return typeof s=="number"?new Z("connection_lost","Lost the connection to Home Assistant."):new Z("error",String(s))}function zi(s,t){return new Promise((e,n)=>{let o=setTimeout(()=>n(new Z("timeout","Home Assistant didn’t answer.")),t);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),n(i)})})}var qt=class{constructor(t,e,n,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.type=e,this.onMessage=n,this.onFailed=o,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},_n=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new Z("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new qt(this.conn,`${qe}/rides/subscribe`,t=>{t.plan?this.emit(t.plan):this.fail(new Z("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},ps),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await zi(this.conn.sendMessagePromise({type:"call_service",domain:qe,service:"get_plan",service_data:{days:ia},return_response:!0}),ji);this.emit(t.response)}catch(t){this.fail(En(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:qe,service:t,service_data:e})}catch(n){throw En(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:qe,service:t,service_data:e,return_response:!0})}catch(o){throw En(o)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,o,i){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:o,alike:i}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,o,i){return this.call("set_ride",i===void 0?{event:t,side:e,driver:n,scope:o}:{event:t,side:e,driver:n,scope:o,stay:i})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:cs(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:cs(e),scope:n})}setTakeAlong(t,e,n,o="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:o})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,o,i){return this.call("set_people",{event:t,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:n,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(t){let e=!1,n=!1,o=async()=>{try{let a=await zi(this.conn.sendMessagePromise({type:"call_service",domain:qe,service:"get_chores",service_data:{},return_response:!0}),ji);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},i=new qt(this.conn,`${qe}/chores/subscribe`,a=>{e||(n=!0,t(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},ps);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(t){let e=!1,n=!1,o=new qt(this.conn,`${qe}/lunch/subscribe`,r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});o.open();let i=setInterval(()=>{o.live||o.open()},ps);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,o){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:o})}async setChoreDone(t,e,n,o){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:qe,service:t,service_data:e})}catch(n){throw En(n)}}};var Hi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Fi=s=>(...t)=>({_$litDirective$:s,values:t}),Cn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:oa}=Mi,Ui=s=>s;var Wi=()=>document.createComment(""),Tt=(s,t,e)=>{let n=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=n.insertBefore(Wi(),o),r=n.insertBefore(Wi(),o);e=new oa(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let c=Ui(l).nextSibling;Ui(n).insertBefore(l,o),l=c}}}return e},Ye=(s,t,e=s)=>(s._$AI(t,e),s),ra={},Ki=(s,t=ra)=>s._$AH=t,Gi=s=>s._$AH,Pn=s=>{s._$AR(),s._$AA.remove()};var Vi=(s,t,e)=>{let n=new Map;for(let o=t;o<=e;o++)n.set(s[o],o);return n},Ae=Fi(class extends Cn{constructor(s){if(super(s),s.type!==Hi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let o=[],i=[],r=0;for(let a of s)o[r]=n?n(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let o=Gi(s),{values:i,keys:r}=this.dt(t,e,n);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],c,p,u=0,g=o.length-1,d=0,m=i.length-1;for(;u<=g&&d<=m;)if(o[u]===null)u++;else if(o[g]===null)g--;else if(a[u]===r[d])l[d]=Ye(o[u],i[d]),u++,d++;else if(a[g]===r[m])l[m]=Ye(o[g],i[m]),g--,m--;else if(a[u]===r[m])l[m]=Ye(o[u],i[m]),Tt(s,l[m+1],o[u]),u++,m--;else if(a[g]===r[d])l[d]=Ye(o[g],i[d]),Tt(s,o[u],o[g]),g--,d++;else if(c===void 0&&(c=Vi(r,d,m),p=Vi(a,u,g)),c.has(a[u]))if(c.has(a[g])){let y=p.get(r[d]),w=y!==void 0?o[y]:null;if(w===null){let k=Tt(s,o[u]);Ye(k,i[d]),l[d]=k}else l[d]=Ye(w,i[d]),Tt(s,o[u],w),o[y]=null;d++}else Pn(o[g]),g--;else Pn(o[u]),u++;for(;d<=m;){let y=Tt(s,l[m+1]);Ye(y,i[d]),l[d++]=y}for(;u<=g;){let y=o[u++];y!==null&&Pn(y)}return this.ut=r,Ki(s,l),Be}});var Sn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function ee(s){return Sn[(s%Sn.length+Sn.length)%Sn.length]}var An="#23272E",us="35,39,46";function Et(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function Yi(s,t,e){let n=[],o={};for(let i of s.outside?.days[t.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||t.from!=null&&i.end<=t.from)continue;let a=Et(s,i.feed);for(let l of r){let c=`outside|${i.feed}|${i.key}|${l}`;n.push(aa(i,c,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:c})}}return{events:n,items:o}}function aa(s,t,e,n){let o={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function Xi(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(o=>e.includes(o)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function Mn(s,t,e,n){return s?.outside?.days[t]?.find(o=>o.feed===e&&o.key===n)??null}function Yt(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function qi(s,t,e){let n=t?s.was_date:s.date,o=t?s.was_start:s.start,i=e?`${oe(n)} `:"";return o==null?oe(n):`${i}${I(o)}`}function Zi(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${qi(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${qi(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function Ji(s){let t=[s.date!==s.was_date?`${oe(s.date)} ${s.start==null?"":I(s.start)}`.trim():s.start==null?"":I(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var fs=3,Qt=36,gs=12,ms=8,Qi=30,Me=16,Xt=100,_t=60,la=120,eo=44,to=20,da=45,ca=30,no=20,xs=10,Dn=30,ws=10,ha=150,pa=150,Rn=1;function ho(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??Qt}function ua(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var fa=26,po=4;function Ts(s,t){let e=Math.max(ha,pa/Rn);return Math.ceil(_t+Math.max(0,s-1)*xs+Dn+Math.max(0,t-1)*ws+e*(s+Rn*t))}function pe(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function J(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function uo(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let o=e.filter(r=>r!==n),i=pe(s);return o.length&&(t.own!=null||o.some(r=>i.includes(r)))?o:null}function ue(s){return new Map(pe(s).map((t,e)=>[t,ee(e)]))}function he(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function re(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function Es(s,t){return t==="none"?"Not needed":J(s).includes(t)?re(s,t):t}function ga(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${I(s.leave_by)}`:""}function On(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${I(s.end)}`;if(s.end>=1440)return`From ${I(s.start)}`}return`${I(s.start)}–${I(s.end)}`}function Ct(s,t){return t.own?re(s,t.own):he(s,t.kid)}var De={color:An,rgb:us,ink:An};function fo(s,t){return t.own?De:ue(s).get(t.kid)??ee(0)}function ma(s,t){let e=pe(s);return t.along.map(n=>e.includes(n)?he(s,n):re(s,n))}function Pt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function ba(s,t){let e=pe(s),n=J(s).filter(a=>t.includes(a)),o=e.filter(a=>t.includes(a)),i=e.length>1&&o.length===e.length;if(i&&n.length===J(s).length)return"Everyone";let r=[...n.map(a=>re(s,a)),...i?["the kids"]:o.map(a=>he(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function va(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function Ln(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function bs(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(Ln(t,n.from)),e.push(Ln(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(Ln(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function ya(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],o=-1/0,i=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=o&&(i(),o=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),t}function xa(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.t)return o.t===n.t?n.y:Math.round(n.y+(t-n.t)/(o.t-n.t)*(o.y-n.y))}return s[s.length-1].y}function wa(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.y)return o.y===n.y?n.t:n.t+(t-n.y)/(o.y-n.y)*(o.t-n.t)}return s[s.length-1].t}function go(s,t){return xa(s.anchors,t)}function _s(s,t){return wa(s.anchors,t)}function $a(s,t){let e=pe(s),n=J(s),o=Math.max(t,Ts(e.length,n.length)),r=(o-_t-Math.max(0,e.length-1)*xs-Dn-Math.max(0,n.length-1)*ws)/(e.length+Rn*n.length||1),a=Math.floor(r),l=Math.floor(r*Rn),c=s.whole_week??s.days,p=new Map;for(let y of c)for(let w of y.events)for(let k of w.own?w.along:[w.kid]){let b=p.get(k)??[];b.some(v=>v.event_id===w.event_id&&v.calendar_id===w.calendar_id)||b.push(w),p.set(k,b)}let u=ue(s),g=[],d=_t;e.forEach((y,w)=>{let k=p.get(y)??[],b=s.days.some(v=>v.events.some(D=>D.kid===y&&(D.sides.includes("drop")&&D.drop===""||D.sides.includes("pick")&&D.pick==="")));g.push({id:y,kind:"kid",x:d,w:a,name:he(s,y),dot:u.get(y).color,rgb:u.get(y).rgb,sub:b?"Needs a ride":`${k.length} this week`,subWarn:b}),d+=a+(w<e.length-1?xs:0)});let m=d+Dn/2;return d+=Dn,n.forEach((y,w)=>{let k=0,b=0;for(let v of c){let D=v.drivers[y];D&&(k+=D.outings.length,b+=D.drive??0)}g.push({id:y,kind:"driver",x:d,w:l,name:re(s,y),dot:An,rgb:us,sub:`${k} ${k===1?"trip":"trips"} this week · ${$t(b)} driving`,subWarn:!1}),d+=l+(w<n.length-1?ws:0)}),{columns:g,sepX:m,width:o}}function ka(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(t.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function so(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${I(s.start)}`:e||!t?`${s.title} until ${I(s.end)}`:`${s.title} ${I(s.start)}–${I(s.end)}`}function Cs(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Ps(s,t){let e=Se(t,s);return e===0?"Today":e===1?"Tomorrow":""}function te(s,t=0){return s==null||!Number.isFinite(s)?t:s}var $s=null;function mo(s){$s=s}var Zt='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',Xe={title:`800 14.5px ${Zt}`,time:`400 12px ${Zt}`,line:`600 12px ${Zt}`,stop:`400 12px ${Zt}`,lead:`700 13px ${Zt}`};function Ta(s,t,e){let n=Math.max(8,Math.floor(t/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=n?i+=1+a:(o++,i=a);i>n;)o++,i-=n}return o}function Ea(s,t,e,n){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,c=n(l,e);if(c==null)return null;if(c<=t){r=l;continue}r&&i++;let p=n(a,e);if(p==null)return null;p>t&&(i+=Math.ceil(p/t)-1),r=a}return i}function lt(s,t,e=7,n){if(n&&$s){let o=Ea(s,t-.5,n,$s);if(o!=null)return o}return Ta(s,t,e)}var bo=25,_a=15,vo=3;function io(s){return Math.max(0,Math.min(vo,Math.floor((s-bo)/_a)))}var Ca=bo+2,vs=5;function ks(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function oo(s){let t=s.home??"Home";if(!ks(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function ys(s,t,e,n){let o=t.drivers[e],i=o?.home;if(!i)return s;let r=n==null?void 0:o.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var Jt="🚗";function ro(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var ao={muted:0,normal:1,pending:2,problem:3};function Pa(s){let{drop:t,pick:e}=s,n=t?ro(t.text,"drop"):null,o=e?ro(e.text,"pick"):null;if(t&&!n||e&&!o||!n&&!o)return s;let i=[t,e].reduce((l,c)=>c&&(ao[c.tone]??1)>(ao[l]??1)?c.tone:l,(t??e).tone);if(n==="needed"&&o==="needed")return{drop:{text:`${Jt} No rides yet`,tone:i},pick:null};if(n&&o&&n!=="needed"&&o!=="needed"&&n.who===o.who&&!n.extra&&!o.extra){let l=`${Jt} ${n.who}${n.stays?" stays":""}`;return!n.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!n.at||!o.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,c)=>l==="needed"?`${c} needed`:`${c}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${Jt} ${a.join(" · ")}`,tone:i},pick:null}}function Sa(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Aa=5,Ma=13;function Da(s,t,e={}){let n=e.clash?4:2,o=t-n-13-9,i=n+2*Aa;i+=lt(s.title,o-(e.noted?Ma:0),9,Xe.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+lt(r,o,6.6,s.inline?Xe.line:Xe.time)*16,s.drop&&!s.inline&&(i+=1+lt(s.drop.text,o,7,Xe.line)*16),s.pick&&(i+=2+lt(s.pick.text,o,7,Xe.line)*16),s.flag&&(i+=2+lt(s.flag.text,o,7,Xe.line)*16),Math.ceil(i)+1}function lo(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function co(s,t,e="Home"){let n=o=>o.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var La=15;function Ra(s,t,e="",n=0){let o=s.reduce((r,a)=>r+lt(a,t-20,7,Xe.stop),0);return 12+(e?lt(e,t-20-n*La,7.5,Xe.lead):1)*16+s.length+o*16+1}function yo(s,t,e,n){let o=t==="compact",{columns:i,sepX:r,width:a}=$a(s,e),l=new Map(i.map(b=>[b.id,b])),c=pe(s),p=J(s),u=[...c,...p],g=ue(s),d=va(s),m=b=>he(s,b),y=b=>re(s,b),w={mode:t,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},k=0;return s.days.forEach((b,v)=>{let D=v*1440,F=Yi(s,b,c),G=F.events.length?{...b,events:[...b.events,...F.events],kids:Object.fromEntries([...new Set([...Object.keys(b.kids),...Object.keys(F.items)])].map(f=>[f,{name:b.kids[f]?.name??he(s,f),items:[...b.kids[f]?.items??[],...F.items[f]??[]]}]))}:b,ne=new Map(G.events.map(f=>[f.id,f])),ye=f=>f&&ne.has(f)?{day:b.date,event:f}:null,K=Cs(b),ke=b.events.length,Pe=Ps(b.date,n.date),Ze=Ce(b.date),Ue=(ke?`${ke} ${ke===1?"activity":"activities"}${b.done?" left":""}`:b.done?"All done for today":"Nothing scheduled")+(K?` · ${K} to sort out`:""),Te=Fa(s,b,g,a,a-ua(Ze,Pe,Ue));w.dayHeads.push({date:b.date,y:k,label:Ze,tag:Pe,sub:Ue,warn:K>0,h:Qt+(Te&&Te.h?Te.h+po+2:0),allDay:Te?.chips??[],inline:Te?.inline??0}),w.anchors.push({t:D,y:k});let Je=w.dayHeads[w.dayHeads.length-1],we=k+Je.h+gs,We=p.flatMap(f=>b.drivers[f]?.outings??[]);if(!ke&&!We.length&&!F.events.length){w.empties.push({key:b.date,y:we,text:b.done?"Nothing else today":"Nothing planned"}),k=we+40,w.anchors.push({t:D+1439,y:k});return}let Qe=(f,_,O=f.kid)=>{let T=!!f.own&&O===f.own,R=!!f.own&&O!==f.own,E=T?y(O):m(O),B=R?{drop:{text:`${_?`${Jt} `:""}With ${y(f.own)}`,tone:f.attending===!1?"muted":"normal"},pick:null}:_&&!f.own&&!f.outside?Pa(f.lines):f.lines,W=T?ma(s,f):[],L=(f.takes!=null?`${f.takes} min, any time ${I(f.start)}–${I(f.end)}`:On(f)+(f.arrive_by!=null?` · arrive ${I(f.arrive_by)}`:"")+ga(f))+(W.length?` · with ${Pt(W)}`:""),ve=Yt(s,f);return{who:E,mine:T,title:f.outside?f.title:ka(f.title,E),time:L,drop:B.drop,pick:B.pick,inline:_&&Sa(B,f.attending===!1),flag:ve?Zi(ve):null}},mt=(f,_,O,T)=>Da(Qe(f,!0,O),_,{noted:!!f.notes,clash:T}),Re=(f,_,O,T,R,E,B,W=f.kid)=>{let L=Qe(f,B,W),ve=L.mine?De:g.get(W)??ee(0),Ke=L.who,C={drop:L.drop,pick:L.pick};return{key:`${b.date}|card|${f.id}`+(f.own?`|${W}`:""),x:_,y:O,w:T,h:R,target:{day:b.date,event:f.id},event:f,color:ve,kidName:Ke,clash:E,stayed:!f.own&&f.stay&&p.includes(f.drop),skipped:f.attending===!1,title:L.title,time:L.time,drop:C.drop,pick:C.pick,showDrop:!!C.drop&&(B||R>=56),showPick:!!C.pick&&(B||R>=74),wrap:B,inline:L.inline,flag:L.flag??null,outside:!!f.outside,aria:`${Ke}, ${f.title} ${f.takes!=null?`any time from ${I(f.start)} to ${I(f.end)}`:On(f).replace("–"," to ")}. `+(f.attending===!1&&!C.drop?"Not attending. ":"")+[C.drop,C.pick].filter(V=>!!V).map(V=>V.text).join(". ")}},Oe=f=>{let _=b.rides[f];return _?(b.drivers[_.driver]?.segments??[]).filter(T=>T.type!=="home"&&T.kids.includes(_.kid)&&te(T.start)>=te(_.start)&&te(T.end)<=te(_.end)):[]},bt=f=>{let _=b.rides[f];if(!_)return null;let O=_.serves.find(T=>ne.get(T)?.kid===_.kid);return ye(O??_.serves[0])},fe=(f,_)=>{if(_.event)return _;let O=b.events.find(T=>T.own&&T.own!==f&&T.along.includes(f)&&T.title===_.title);return O?{..._,title:`${_.title} with ${y(O.own)}`}:_},Ie=f=>{if(f.takes==null)return[f.start,f.end];let _=f.planned??f.start;return[_,_+f.takes]},je=new Map;for(let f of b.issues)f.level!=="problem"||!f.event||(f.kind==="late"&&je.set(f.event,`${Math.round(te(f.minutes))} min late`),f.kind==="waiting"&&je.set(`${f.event}|pick`,`Waits ${Math.round(te(f.minutes))} min`));if(!o){let f=1/0,_=-1/0;for(let C of G.events)C.start<=0&&C.end>=1440||(C.start>0?f=Math.min(f,C.start-20,C.arrive_by!=null?C.arrive_by-10:1/0):f=Math.min(f,C.end-30),C.end<1440?_=Math.max(_,C.end+20):_=Math.max(_,C.start+30));for(let C of We)C.start!=null&&(f=Math.min(f,C.start)),C.end!=null&&(_=Math.max(_,C.end));let O=b.from;O!=null&&Number.isFinite(f)&&f<O+60?f=O-15:b.date===n.date&&Number.isFinite(f)&&n.minutes>f-60&&n.minutes<_&&(f=Math.min(f,n.minutes-15));let T=Number.isFinite(f)?Math.floor((f-5)/30)*30:900,R=Math.max(Number.isFinite(_)?Math.ceil((_+5)/30)*30:960,T+60),E=C=>O!=null&&te(C)<=T,B=C=>O!=null&&te(C)<T,W=Ia(Oa(G,p,Ie,b.date===n.date?n.minutes:null),T,R),L=C=>Math.round(we+ja(Math.max(T,Math.min(R,C))-T,W,T));w.anchors.push({t:D+T,y:L(T)});for(let C of W)w.anchors.push({t:D+C.from,y:L(C.from)},{t:D+C.to,y:L(C.to)}),w.folds.push({key:`${b.date}|fold|${C.from}`,y:L(C.from),h:L(C.to)-L(C.from),from:C.from,to:C.to,label:za(C.to-C.from)});w.anchors.push({t:D+R,y:L(R)});let ve=(C,V)=>W.some(Q=>V?C>=Q.from&&C<=Q.to:C>Q.from&&C<Q.to);for(let C of c){let V=l.get(C),Q=g.get(C),Ge=(G.kids[C]?.items??[]).filter(A=>A.start!=null&&A.end!=null&&!E(A.end)).map(A=>({item:A,s:te(A.start),en:te(A.end)})),ge=[];for(let A of ya(Ge)){let N=V.w/A.cols,U=Math.round(V.x+A.col*N),q=Math.round(N-(A.cols>1?4:0)),ae=L(A.s),X=A.item;if(X.type==="act"){let $e=ne.get(X.event??"");if(!$e)continue;let fn=Math.max(30,L(A.en)-ae),yt=Re($e,U,ae,q,fn,X.clash,!1,C);if(yt.layer=Xt,yt.cut=B(A.s),w.cards.push(yt),$e.arrive_by!=null&&$e.start-$e.arrive_by>=5&&!yt.cut){let Zn=L($e.arrive_by),ui={key:`${b.date}|prep|${$e.id}`,x:U,y:Zn,w:q,h:ae-Zn+Me,color:Q,label:`Arrive by ${I($e.arrive_by)}`,layer:Xt-1};w.preps.push(ui),ge.push({s:$e.arrive_by,en:A.en,top:Zn,bottom:ae+fn,x:U,w:q,prep:ui,card:yt})}else ge.push({s:A.s,en:A.en,top:ae,bottom:ae+fn,x:U,w:q,card:yt});let hi=je.get($e.id);hi&&w.marks.push({key:`${b.date}|late|${$e.id}`,x:U+q-4,y:ae+4,text:hi,right:!0});let pi=je.get(`${$e.id}|pick`);pi&&w.marks.push({key:`${b.date}|wait|${$e.id}`,x:U+4,y:ae+fn+2,text:pi,right:!1});continue}let se=b.rides[X.ride??-1];if(!se)continue;let le=Math.max(22,L(A.en)-ae),et=bs(Oe(se.index),ys(d,b,se.driver,se.start??void 0)),jt=y(se.driver),di={key:`${b.date}|ride|${se.index}`,x:U,y:ae,w:q,h:le,target:bt(se.index),l1:`${se.own?"In":"Along in"} ${jt}’s car`,l2:et.join(" → "),show2:io(le)>0,lines2:io(le),dashed:!se.own,clash:X.clash,aria:`${m(C)} ${se.own?"in":"riding along in"} ${jt}’s car, ${I(te(se.start))} to ${I(te(se.end))}: ${et.join(" to ")}`};w.rides.push(di);let ci=l.get(se.driver),Xn=null;ci&&(Xn={key:`${b.date}|band|${se.index}`,x:U+q,y:ae,w:Math.max(0,ci.x+8-(U+q)),h:le,color:Q},w.bands.push(Xn)),ge.push({s:A.s,en:A.en,top:ae,bottom:ae+le,x:U,w:q,ride:di,band:Xn})}let un=A=>A.ride?.layer??(A.prep?Xt-1:Xt),It=(A,N,U,q)=>{U>Me&&w.links.push({key:`${A.key}|link`,x:A.x,y:N,w:A.w,h:U,color:Q,layer:q})},M=(A,N)=>{if(!(N.x<A.x||N.x+N.w>A.x+A.w)&&(A.x=N.x,A.w=N.w,A.ride.x=N.x,A.ride.w=N.w,A.band)){let U=A.band.x+A.band.w;A.band.x=N.x+N.w,A.band.w=Math.max(0,U-A.band.x)}},ce=new Set;for(let A of[...ge].sort((N,U)=>U.s-N.s)){let N=A.ride;if(!N)continue;let U=ge.filter(X=>X!==A&&X.s>=A.en&&X.s-A.en<=Qi&&X.top>=A.bottom).sort((X,se)=>X.s-se.s||X.top-se.top)[0];if(!U)continue;ce.add(A),M(A,U);let q=un(U),ae=U.top-A.bottom;It(N,A.bottom,ae+Me,q-1),N.layer=q-(ae>0?2:1),N.h+=Me,N.tuckBottom=Me}for(let A of[...ge].sort((N,U)=>N.s-U.s)){let N=A.ride;if(!N||ce.has(A))continue;let U=ge.filter(X=>X!==A&&X.en<=A.s&&A.s-X.en<=Qi&&X.bottom<=A.top&&(X.card||X.ride?.layer!=null)).sort((X,se)=>se.en-X.en||se.bottom-X.bottom)[0];if(!U)continue;M(A,U);let q=U.ride?.layer??Xt,ae=A.top-U.bottom;It(N,U.bottom-Me,ae+Me,q-1),N.layer=q-(ae>0?2:1),N.y-=Me,N.h+=Me,N.tuckTop=Me}}for(let C of p){let V=l.get(C),Q=b.drivers[C];if(!Q)continue;let Ge=[],ge=null;for(let M of Q.segments)if(!(M.start==null||M.end==null)){if(M.type==="home"){ge=null;continue}if(M.type==="stay"){ge=null,Ge.push({type:"stay",g:M,s:M.start,en:M.end});continue}ge&&ge.en===M.start?(ge.en=M.end,ge.legs.push(M)):(ge={type:"trip",s:M.start,en:M.end,legs:[M]},Ge.push(ge))}let un=new Set,It=(M,ce,A,N)=>{un.add(M.id);let U=L(ce),q=Re(M,V.x+8,U,V.w-16,Math.max(30,L(A)-U),!1,!1,C);q.cut=B(ce),N&&q.drop?.tone==="normal"&&(q.drop=null,q.showDrop=!1),w.cards.push(q)};for(let M of Ge){if(E(M.en))continue;let ce=L(M.s),A=Math.max(24,L(M.en)-ce);if(M.type==="stay"){let le=ne.get(M.g.event??M.g.serves??"");if(le?.own===C){It(le,M.s,M.en,!0);continue}let et=le?g.get(le.kid)??ee(0):ee(0),jt=M.g.kids.map(m);w.stays.push({cut:B(M.s),key:`${b.date}|stay|${C}|${M.s}`,x:V.x+8,y:ce,w:V.w-16,h:A,target:ye(le?.id),color:et,l1:le?`At ${le.title} with ${m(le.kid)}`:"Staying",l2:`until ${I(M.en)}`+(jt.length?` · ${jt.join(" and ")} too`:"")});continue}let N=M.legs[0],U=M.legs[M.legs.length-1],q=[];for(let le of M.legs)for(let et of le.kids)q.includes(et)||q.push(et);let ae=U.type==="drive"&&U.to==="home",X=ys(d,b,C,M.s),se=bs(M.legs,X);w.trips.push({key:`${b.date}|trip|${C}|${M.s}`,x:V.x+8,y:ce,w:V.w-16,h:A,target:ye(M.legs.find(le=>le.serves)?.serves),l1:N.type==="drive"&&N.from==="home"?`Leave ${I(M.s)}`:`From ${Ln(d,N.from??N.place)} ${I(M.s)}`,l2:se.join(" → "),show2:A>=36,l3:ae?`${X.get("home")??"Home"} ${I(M.en)}`:"",show3:ae&&A>=62,stops:null,kids:q.map(le=>(g.get(le)??ee(0)).color),bad:M.legs.some(le=>le.overlaps_busy),aria:`${y(C)} drives ${se.join(" to ")}, ${I(M.s)} to ${I(M.en)}`})}for(let M of Q.segments)if(!(!M.overlaps_busy||M.start==null||M.end==null))for(let ce of Q.busy){let A=Math.max(M.start,ce.start),N=Math.min(M.end,ce.end);N<=A||E(N)||w.overlaps.push({key:`${b.date}|overlap|${C}|${A}`,x:V.x+6,y:L(A)-2,w:V.w-12,h:Math.max(8,L(N)-L(A)+4)})}for(let M of b.events)if(M.own===C&&(!un.has(M.id)&&!E(Ie(M)[1])&&It(M,...Ie(M),!1),M.takes!=null&&M.attending!==!1&&!E(M.end))){let ce=L(M.start);w.windows.push({key:`${b.date}|window|${M.id}`,x:V.x+4,y:ce,w:V.w-8,h:Math.max(24,L(M.end)-ce),label:`${M.title} · any time ${I(M.start)}–${I(M.end)}`})}for(let M of Q.busy){if(M.event||M.end<=T||M.start>=R)continue;let ce=fe(C,M),A=L(ce.start),N=L(ce.end);w.busy.push({key:`${b.date}|busy|${C}|${ce.start}`,x:V.x+1,y:A,w:V.w-2,h:N-A,labelY:8,label:so(ce,!1)})}}let Ke=-1/0;for(let C=T;C<=R;C+=30)ve(C,!0)||w.grid.push({key:`${b.date}|grid|${C}`,y:L(C),strong:C%60===0}),(W.some(Q=>Q.from===C||Q.to===C)||C%60===0&&!ve(C,!1))&&L(C)-Ke>=22&&(w.hours.push({key:`${b.date}|hour|${C}`,y:L(C)-8,label:C%60===0?Ii(C):Ve(C)}),Ke=L(C));b.date===n.date&&n.minutes>T&&n.minutes<R&&(w.now={y:L(n.minutes),label:`Now ${I(n.minutes)}`}),k=L(R)+gs;return}let vt=(f,_,O)=>{let T=b.rides.find(E=>E.kid===f&&E.serves.includes(_)&&te(E.start)<=O),R=T?b.drivers[T.driver]?.outings.find(E=>E.start!=null&&E.start<=te(T.start)&&te(T.start)<=te(E.end,E.start)):void 0;return Math.min(O,R?.start??O)},de=[];for(let f of c){let _=l.get(f);for(let O of G.kids[f]?.items??[])if(O.start!=null){if(O.type==="act"){let T=ne.get(O.event??"");if(!T)continue;de.push({col:f,s:vt(f,T.id,O.start),h:mt(T,_.w,f,O.clash),kind:"act",item:O})}else if(!b.rides[O.ride??-1]?.own){let T=b.rides[O.ride??-1],R=T?b.drivers[T.driver]?.outings.find(E=>E.start!=null&&E.start<=te(T.start)&&te(T.start)<=te(E.end,E.start)):void 0;de.push({col:f,s:R?.start??O.start,h:Ca,kind:"along",item:O})}}}for(let f of p){let _=b.drivers[f];if(!_)continue;for(let T of _.busy)T.event||de.push({col:f,s:T.start,h:32,kind:"busy",busy:fe(f,T)});let O=l.get(f).w;for(let T of b.events)T.own!==f||!T.busy_only&&T.attending!==!1&&(T.takes==null||T.planned!=null)||de.push({col:f,s:Ie(T)[0],h:mt(T,O-16,f,!1),kind:"own",event:T});for(let T of _.outings){if(T.start==null)continue;let R=oo(T).map(E=>lo(E,T.home));de.push({col:f,s:T.start,h:Ra([...R,...T.warn?[T.warn]:[]],O-16,co(T.lead,ks(T.lines,T.home),T.home),T.kids.length),kind:"out",out:T})}}de.sort((f,_)=>f.s-_.s||u.indexOf(f.col)-u.indexOf(_.col));let be=new Map,xe=f=>{be.clear();let _=[],O=new Map,T=we-vs;for(let R=0;R<de.length;){let E=R,B=T+vs,W=-1/0;for(;E<de.length&&de[E].s===de[R].s;E++){let V=be.get(de[E].col);V!=null&&(W=Math.max(W,V+ms))}let L=f?.get(de[R].s);L&&(B=Math.max(B,O.get(L.anchor)+L.at));let ve=W>B||!_.length;B=Math.max(B,W);let Ke=new Set,C=0;for(let V=R;V<E;V++){let Q=de[V],Ge=Ke.has(Q.col)?be.get(Q.col)+ms:B;Ke.add(Q.col),be.set(Q.col,Ge+Q.h),C=Math.max(C,Ge+Q.h-B)}_.push({s:de[R].s,pushed:ve,tall:C}),O.set(de[R].s,B),T=B,R=E}return{rows:_,tops:O,end:Math.max(we,...be.values())}},{rows:$,end:P}=xe(null),j=new Map;for(let f=0;f<$.length;){let _=f+1;for(;_<$.length&&!$[_].pushed;)_++;let O=_-f-1,T=R=>{for(let E=1;E<=O;E++)j.set($[f+E].s,{anchor:$[f].s,at:Math.max(vs*E,R*$[f].tall*E/(O+1))})};if(T(1),O&&xe(j).end>P+.01){let R=0,E=1;for(let B=0;B<8;B++){let W=(R+E)/2;T(W),xe(j).end>P+.01?E=W:R=W}T(R)}f=_}let H=xe(j).tops;be.clear();let Y=[],S=f=>(f.kind==="busy"?f.busy.end:f.kind==="own"?Ie(f.event)[1]:f.kind==="act"?ne.get(f.item.event??"")?.end??0:0)>=1439;de.forEach((f,_)=>{let O=be.get(f.col),T=Math.max(O!=null?O+ms:we,H.get(f.s));be.set(f.col,T+f.h),w.anchors.push({t:D+f.s,y:H.get(f.s)});let R=l.get(f.col);if(f.kind==="busy"){let E={key:`${b.date}|busy|${f.col}|${_}`,x:R.x+1,y:T,w:R.w-2,h:f.h,labelY:8,label:so(f.busy,!0)};w.busy.push(E),S(f)&&Y.push({col:f.col,box:E})}else if(f.kind==="out"){let E=f.out,B=ks(E.lines,E.home),W=oo(E);w.trips.push({key:`${b.date}|trip|${f.col}|${_}`,x:R.x+8,y:T,w:R.w-16,h:f.h,target:ye(E.target),l1:co(E.lead,B,E.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...W.map(L=>({text:lo(L,E.home),warn:!1})),...E.warn?[{text:E.warn,warn:!0}]:[]],kids:E.kids.map(L=>(g.get(L)??ee(0)).color),bad:!!E.warn,aria:`${y(f.col)}: ${E.lead}. ${E.lines.join(". ")}${E.warn?`. ${E.warn}`:""}`})}else if(f.kind==="own"){let E=Re(f.event,R.x+8,T,R.w-16,f.h,!1,!0,f.col);w.cards.push(E),S(f)&&Y.push({col:f.col,box:E})}else if(f.kind==="act"){let E=ne.get(f.item.event??""),B=Re(E,R.x,T,R.w,f.h,f.item.clash,!0,f.col);w.cards.push(B),S(f)&&Y.push({col:f.col,box:B})}else{let E=b.rides[f.item.ride??-1],B=bs(Oe(E.index),ys(d,b,E.driver,E.start??void 0)),W=y(E.driver);w.rides.push({key:`${b.date}|ride|${E.index}`,x:R.x,y:T,w:R.w,h:f.h,target:bt(E.index),l1:`${Jt} with ${W}`,l2:B.join(" → "),show2:!1,lines2:vo,dashed:!0,clash:f.item.clash,aria:`${m(f.col)} riding along with ${W}, ${I(te(E.start))} to ${I(te(E.end))}: ${B.join(" to ")}`})}});let z=we;for(let f of be.values())z=Math.max(z,f);for(let{col:f,box:_}of Y)be.get(f)===_.y+_.h&&(_.h=Math.max(_.h,z-_.y));k=z+gs+6,w.anchors.push({t:D+1439,y:k})}),w.height=k,w}function Oa(s,t,e,n){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-to,Math.min(a,r+da)+no],[Math.max(r,a-ca)-to,a+no])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return n!=null&&o.push([n-30,n+30]),o}function Ia(s,t,e){let n=s.map(([l,c])=>[Math.max(t,l),Math.min(e,c)]).filter(([l,c])=>c>l).sort((l,c)=>l[0]-c[0]),o=[],i=t,r=(l,c)=>{let p=Math.ceil(l/30)*30,u=Math.floor(c/30)*30;u-p>=la&&o.push({from:p,to:u})},a=!1;for(let[l,c]of n)a&&l>i&&r(i,l),i=a?Math.max(i,c):c,a=!0;return o}function ja(s,t,e){let n=s*fs,o=e+s;for(let i of t){let r=i.to-i.from;o>=i.to?n-=r*fs-eo:o>i.from&&(n-=(o-i.from)*fs-(o-i.from)/r*eo)}return n}function za(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var Na=["","¼","½","¾"];function at(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return $t(n);let o=Math.round(n*4),i=Math.floor(o/4),r=Na[o%4];return`${i||!r?i:""}${r} min`})}function xo(s){let t=e=>e?{...e,text:at(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,o])=>[n,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(at),warn:i.warn==null?i.warn:at(i.warn)}))}])),issues:e.issues.map(n=>({...n,title:at(n.title),body:at(n.body),note:n.note==null?n.note:at(n.note),...n.suggestions?{suggestions:n.suggestions.map(o=>({...o,note:at(o.note)}))}:{}}))}))}}var Ba=2,Ha=48;function wo(s,t,e=Ha){let n=[],o=new Set(J(s)),i=pe(s).map(g=>he(s,g)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,c=0,p=0,u=t.minutes+e*60;for(let g of s.outside?.feeds??[]){if(!g.waiting)continue;a++;let d=g.waiting_first;n.push({key:`outside-waiting|${g.id}`,tone:"unassigned",title:`${g.name} wants to add ${g.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${d?`. The first is ${d.title}, ${oe(d.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${g.id}`,label:"Add them",note:`All ${g.waiting} go on your calendar`},{id:`outside|notnow|${g.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let g of s.days){let d=Se(t.date,g.date),m=d===0?"":`${oe(g.date)} · `,y=new Map(g.events.map(v=>[v.id,v])),w=v=>v&&y.has(v)?{day:g.date,event:v}:null,k=(v,D)=>d*1440+(v??y.get(D??"")?.start??0)<u;for(let v of g.issues)if(v.level==="problem"){if(!k(v.at,v.event)){c++,v.kind==="unassigned"&&p++;continue}a++,v.kind==="unassigned"&&l++,n.push({key:`${g.date}|${v.key}`,tone:v.kind==="unassigned"?"unassigned":"problem",title:m+v.title,body:v.body,target:w(v.event),suggestions:(v.suggestions??[]).map(D=>({id:D.id,label:D.label,note:D.note}))})}if(g.clashes.forEach((v,D)=>{if(!k(v.a.start,v.a.event)){c++;return}a++;let F=y.get(v.a.event??""),G=he(s,v.kid),ne=(K,ke)=>{let Pe=w(ke);return Pe?{text:K,target:Pe}:K},ye=[];if(v.b.type==="act"){let K=y.get(v.b.event??"");F&&K&&(ye=[ne(F.title,F.id),` ${I(F.start)}–${I(F.end)} and `,ne(K.title,K.id),` ${I(K.start)}–${I(K.end)} overlap.`])}else{let K=g.rides[v.b.ride??-1];F&&K&&(ye=[`${G} is in `,ne(`${re(s,K.driver)}’s car`,K.serves[0]),` ${I(te(v.b.start))}–${I(te(v.b.end))}, during `,ne(F.title,F.id),"."])}n.push({key:`${g.date}|clash|${D}`,tone:"problem",title:`${m}${G} is double-booked`,body:ye.map(K=>typeof K=="string"?K:K.text).join(""),parts:ye,target:null,suggestions:[]})}),d>=0&&d<Ba)for(let v of g.issues)v.level!=="heads_up"||!k(v.at,v.event)||n.push({key:`${g.date}|${v.key}`,tone:"heads_up",title:m+v.title,body:v.body,target:w(v.event),suggestions:[]});for(let v of g.unplaced??[]){if(!k(v.at)){c++;continue}a++;let D=v.people.map(G=>o.has(G)?re(s,G):he(s,G)),F=v.from_notes?"The For line in its notes":"Its title";n.push({key:`${g.date}|unplaced|${v.id}`,tone:"problem",title:`${m}${I(v.at)} ${v.title}: ${$o(v).toLowerCase()}`,body:v.reason==="unknown"&&v.word?`${F} names “${v.word}”, who isn’t anyone in the family, so ${D.length?`it’s only in ${Pt(D)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:g.date,id:v.id}})}let b=new Set;for(let v of g.events){let D=Yt(s,v);if(!D||!D.gone&&!D.offer||b.has(v.event_id)||!k(v.start))continue;b.add(v.event_id),a++;let F=`${Ct(s,v)}’s ${v.title}`,G=ne=>`outside|${ne}|${v.event_id}`;if(D.gone)n.push({key:`${g.date}|outside-gone|${v.event_id}`,tone:"unassigned",title:`${m}${D.feed_name} dropped ${F}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:w(v.id),suggestions:[{id:G("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:G("keep"),label:"Keep it",note:"Stops asking"}]});else if(D.offer){let ne=Ji(D.offer);n.push({key:`${g.date}|outside-offer|${v.event_id}`,tone:"unassigned",title:`${m}${D.feed_name} changed ${F}`,body:`They have it ${ne||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:w(v.id),suggestions:[{id:G("theirs"),label:"Use theirs",note:ne?`Moves it to ${ne}`:"Takes their change"},{id:G("ours"),label:"Keep ours",note:`Stays at ${I(v.start)}`}]})}}for(let v of g.events)!v.problems.length||!k(v.start)||n.push({key:`${g.date}|notes|${v.id}`,tone:"heads_up",title:`${m}Check the notes on ${Ct(s,v)}’s ${v.title}`,body:`These lines couldn’t be read: ${v.problems.join("; ")}`,target:w(v.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:c,laterUnassigned:p}}function $o(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function Fa(s,t,e,n,o=0){let i=new Set(J(s)),r=m=>{let y=m[0];return y==null?null:i.has(y)?De:e.get(y)??null},a=[...(t.all_day??[]).map(m=>{let y=m.days>1?`Day ${m.day_number} of ${m.days}`:"";return{key:`${t.date}|allday|${m.id}`,title:m.stay?`🏨 ${m.title}`:m.title,note:m.stay?[ba(s,m.people),y].filter(Boolean).join(" · "):y,color:r(m.people),cancelled:m.cancelled,warn:!1,pick:null,stay:m.stay&&!m.cancelled?m.id:null,canStay:!m.stay&&m.can_stay?m.id:null,notes:m.notes??""}}),...(t.unplaced??[]).map(m=>({key:`${t.date}|unplaced|${m.id}`,title:`${I(m.at)} ${m.title}`,note:$o(m),color:null,cancelled:!1,warn:!0,pick:m.id,stay:null,canStay:null,notes:m.notes??""})),...Xi(s,t,pe(s)).map(m=>({key:`${t.date}|outside|${m.feed}|${m.key}`,title:m.all_day?m.title:`${I(m.start)} ${m.title}`,note:Et(s,m.feed),color:r(m.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:m.feed,key:m.key}}))];if(!a.length)return null;let l=Math.max(120,n-_t),c=(m,y=7)=>30+y*m.title.length+(m.note?Math.min(y,5.6)*(m.note.length+2):0)+(m.notes?16:0)+(m.stay?12:0),p=0,u=0;for(;p<a.length&&u+c(a[p],6.4)<=o;)u+=c(a[p++],6.4);let g=0;u=0;for(let m of a.slice(p)){let y=Math.min(l,c(m));(!g||u+y>l)&&(g++,u=0),u+=y}let d=g?g*fa+(g-1)*po:0;return{key:`${t.date}|allday`,h:d,chips:a,inline:p}}function ko(s,t){let e=ue(s),n=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Se(t.date,i.date);if(!(r<0))for(let a of J(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let c=r*1440+l.start;if(r*1440+te(l.end,l.start)<=t.minutes)continue;let u=c-t.minutes,g={driver:a,name:re(s,a),date:i.date,ahead:r,start:l.start,inMinutes:u,ongoing:u<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(d=>e.get(d)??ee(0)),warn:l.warn,target:l.target&&i.events.some(d=>d.id===l.target)?{day:i.date,event:l.target}:null};(!n||o(g)<o(n)||o(g)===o(n)&&g.inMinutes<n.inMinutes)&&(n=g)}}return n}function Ms(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function Eo(s,t){let e=[s.done_at?Mo(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function ct(s){return s.state==="done"||s.state==="late"||St(s.state)}function St(s){return s==="skipped"||s==="excused"}var _o=780;function Ds(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function Ua(s,t,e){return s.state==="open"&&Ds(s,t)&&e<_o}function Co(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function Po(s,t){return s.chores.map(e=>Ua(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=_o&&Co(e,s.today)?{...e,state:"overdue"}:e)}function Wa(s,t){return s.state==="overdue"&&s.for_day===t}function So(s){return s.state==="open"||s.state==="overdue"}function Ao(s,t){if(ct(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function In(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(ct(s)){let n=s.done_at?Mo(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Ss(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Ss(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let o=Se(t,s.due);return`By ${o===1?"tomorrow":o<7?oe(s.due):As(s.due)}`}if(Ds(s,t))return`Tonight · for ${Ss(s.for_day,t)}`;if(Co(s,t))return"For school today";if(s.due&&s.due>t){let n=Se(t,s.due);return n===1?"By tomorrow":`By ${n<7?oe(s.due):As(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Ss(s,t){let e=Se(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?oe(s):As(s)}function As(s){return kt(s)}function Mo(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let o=Ka(e),i=o.day.format(n),r=o.time.format(n);return i===t?r:`${oe(i)} ${r}`}var To=new Map;function Ka(s){let t=To.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},To.set(s,t),t}function Do(s,t,e=1440){let n=Po(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=n.filter(p=>p.kid===o.id),a=new Map;for(let p of r){if(p.state!=="upcoming")continue;let u=p.shows_from??p.due??s.today;a.set(u,[...a.get(u)??[],p])}let l=r.filter(p=>p.state==="overdue"),c=r.filter(p=>p.state==="open");return{kid:o.id,name:o.name,color:t?.get(o.id)??ee(i),overdue:l,now:c,done:r.filter(ct),later:[...a.entries()].sort(([p],[u])=>p.localeCompare(u)).map(([p,u])=>({date:p,chores:u})),left:l.length+c.length}})}function Lo(s,t=1440){return Po(s,t).filter(e=>e.state==="overdue"&&!Wa(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Ds(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Ls(s){return!s.chores.length&&!s.templates.length}var dt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function en(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[o,i]=n.split("-").map(r=>dt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function Rs(s){let t=[...new Set(s)].sort((n,o)=>n-o);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let o=e.at(-1);o&&o.at(-1)===n-1?o.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${dt[n[0]]}-${dt[n.at(-1)]}`]:n.map(o=>dt[o])).join(", ")}var ht="none";function tn(s){return s==="daily"||s==="school"?"":"Any"}function Ro(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function Oo(s){let t=s.days??tn(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function Os(s){return s.title.trim()?s.who.length?s.days===ht?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function Io(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function Is(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function js(s,t,e=1,n=!1,o=!1){if(s==="school"){let p=t.trim().replace(/-/g,"–"),u=o?p?`${p} Bring lunch days`:"Bring lunch days":p?`${p} school days`:"Every school day";return n?`${u}, the night before`:u}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let c=`${a.split(",").map(p=>{let u=p.trim();return u.toLowerCase()==="last"?"the last day":/^\d+$/.test(u)?`the ${Is(Number(u))}`:`the ${u}`}).join(" and ")} ${r}`;return c[0].toUpperCase()+c.slice(1)}function zs(s,t,e=!1){let n=s.map(i=>t.find(r=>r.id===i)?.name??i);if(!n.length)return"Nobody yet";let o=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${o} take turns`:o}function Ns(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function He(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function Bs(s,t){return!!s?.points?.leaders.includes(t)}function jo(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function Ga(s){let t=Math.max(1,s.every??1),e=(s.days??tn(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?en(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(en(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function zo(s,t,e=1){let n=Object.fromEntries(t.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*Ga(o);for(let r of o.who)r in n&&(n[r]=n[r]+i)}for(let o of t)n[o]=Math.round(n[o]*2)/2;return n}function jn(s,t){return`${s}|${t}`}function At(s,t){let[e,n,o]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,o+t)).toISOString().slice(0,10)}function zn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function No(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function Bo(s,t){return zn(t)<5&&!No(s,t)}function nn(s,t,e=new Map){if(!Bo(s,t))return null;let n=jn(s.id,t);if(e.has(n)){let i=e.get(n);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[t];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Mt(s,t){return Bo(s,t)?s.menus?.[t]??null:null}var Va="From the school's menu feed.";function qa(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Va);return t.length?t.join(`
`):null}function _e(s){return s.slice(0,7)}function Nn(s){let[t,e]=s.split("-").map(Number);return new Date(Date.UTC(t,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function Hs(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function Ho(s){let t=[];for(let e=_e(s.first);e<=_e(s.last);e=Hs(e))t.push(e);return t}function Fo(s,t,e,n=new Map){let o=`${e}-01`,i=At(o,-zn(o)),r=[];for(;_e(i)<=e;){let a=[];for(let l=0;l<5;l++){let c=At(i,l),p=_e(c)!==e,u=p?null:No(t,c),g=p?null:nn(t,c,n);a.push({date:c,day:Number(c.slice(8)),outside:p,off:u?u.title:null,lunch:g?.lunch??null,picked:g?.picked??!1,menu:p?null:Mt(t,c)?.dish??null,sides:p?null:qa(Mt(t,c)?.details??""),past:c<s.today,today:c===s.today})}a.some(l=>!l.outside)&&r.push(a),i=At(i,7)}return r}function Uo(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function Wo(s,t=!1){let e=0,n=0;for(let o of s.flat())o.outside||o.past&&!t||!o.lunch||(o.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function Ko(s,t,e,n=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=At(t,i),a=nn(s,r,n);if(!a)continue;let l=Se(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":oe(r),date:r,menu:Mt(s,r)?.dish??null}}return null}var Ya={timeline:"timeline",full:"timeline",compact:"compact"};function sn(s){let t=new URLSearchParams(s),e={},n=Ya[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(t.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}function Fs(s,t=0){return s==null||!Number.isFinite(s)?t:s}function Xa(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let o of n.segments)o.type==="home"||o.end==null||(o.serves===t.id||o.event===t.id)&&(e=Math.max(e,o.end));return e}function Za(s,t){let e=[],n=[],o=()=>{let i=n[n.length-1];i&&Fs(i.end)>t&&e.push(...n),n=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>t&&e.push(i);continue}let r=n[n.length-1];r&&r.end!==i.start&&o(),n.push(i)}return o(),e}function Ja(s,t){let e=new Set(s.events.filter(i=>Xa(s,i)<=t).map(i=>i.id)),n=i=>Fs(s.rides[i??-1]?.end,-1)<=t,o=i=>i.type==="act"?e.has(i.event??""):n(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:Za(r.segments,t),outings:r.outings.filter(a=>a.start==null||Fs(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:t}}function Go(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?Ja(e,t.minutes):e)}}var Vo=tt`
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
`;function Qa(s,t,e,n,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=t.h<=i,l=t.h<=r,c=n?a||!l&&i>r:!l&&(a||i>r),p=c?s.top-o-t.h:s.bottom+o,u=Math.max(8,Math.min(p,e.h-8-t.h)),g=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(g),top:Math.round(u),above:c}}function on(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Bn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?on(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=on(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:o,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&on(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=on(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&on(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,o){let i=t.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},c=Qa(e,a,l,n,o);r.style.left=`${c.left}px`,r.style.top=`${c.top}px`,r.classList.toggle("above",c.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;mo((e,n)=>{let o=`${n}|${e}`,i=t.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(o,i),i):null})})();var Md=6e3,Dd=1800,jr="mydashlight.rides.view",Ld=1100,Rd=440,Od=700,Id=3*6e4,Pr=1200,jd=450,zd=110;function Nd(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var Yn=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Sr=ie`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,Bd=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Ar=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Hd=new URL("emoji.json",import.meta.url).href,Mr=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Dr=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,Lr=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Fd=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,Ud=ie`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,ln={bring:"Bring",buy:"Buy"};function Wd(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function me(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function li(s){return kt(s)}function Kd(s,t){return Ps(s,t)||Ce(s).split(",")[0]}function Gd(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function Vd(){try{return localStorage.getItem(jr)==="timeline"?"timeline":"compact"}catch{return"compact"}}function qd(s){try{localStorage.setItem(jr,s)}catch{}}function cn(s,t){return J(s).includes(t)?re(s,t):he(s,t)}function Rr(s,t,e){let n=t.map(i=>cn(s,i)),o=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function Yd(s){let t=`${oe(s.first)} ${kt(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${oe(s.last)} ${kt(s.last)}`:`${t} · all day`:`${t} · ${I(s.start)}–${I(s.end)}`}function Xd(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=zr(s,t),n=l=>(l??[]).filter(c=>t.people.includes(c)&&c!==e),o=n(t.ownWay),i=n(t.ownBack),r=t.people.find(l=>J(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(c=>c!==e&&!l.includes(c));return{driver:e,riders:a(o),backRiders:a(i)}}function zr(s,t){if(t.driver==="none")return null;let e=J(s).filter(o=>t.people.includes(o)),n=t.people.filter(o=>e.includes(o));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function dn(s){return s.days.every(t=>!t.events.length)}var hn=class extends Ee{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=sn(location.search).view;this.urlPage=sn(location.search).page;this.urlPast=sn(location.search).past;this.urlDayPicker=sn(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let o=e.clientX-n.x,i=e.clientY-n.y;if(!n.moved){if(Math.abs(o)+Math.abs(i)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-i,n.el.scrollLeft=n.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Id))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Vd(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Md),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Bn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(c=>c.id===r);(!l||(l.picks[a]??null)===i||!nn(l,a))&&n.delete(o)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let o of e.chores){let i=n.get(o.id);i===void 0||!Or(o,i)||(n.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of n.keys())e.chores.some(i=>i.id===o)||n.delete(o);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=xo(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Dd,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Ld)return!1;let e=this.plan;return!e||this.width-Rd>=Ts(pe(e).length,J(e).length)}today(){return Vt(this.plan?.time_zone??Nd())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),o=`${n.date}|${n.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==o)&&(this.shownFor={plan:e,key:o,shown:Go(e,n)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),o=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=yo(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,n,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(p=>p.date===this.pinDay)?.h??Qt,a=_s(e,i.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,c=l?o.days.findIndex(p=>p.date===l):-1;c>=0&&(this.keepAt=c*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,n);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,n){let o=this.board,i=o.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(i,go(o,e)-ho(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),o=Math.max(0,this.dayIndexOf(n.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let c of a.events)l=Math.min(l,c.arrive_by??c.start);for(let c of Object.values(a.drivers))for(let p of c.outings)p.start!=null&&(l=Math.min(l,p.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,o=this.board.dayHeads[0];for(let g of this.board.dayHeads)g.y<=n+1&&(o=g);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-n-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let c=null,p=this.nowSpot(),u=this.today().date;if(p){let g=n-Math.min(this.topFor(p.t,p.date),e.scrollHeight-e.clientHeight),d=g>0?"up":"down";this.board.dayHeads.some(m=>m.date===u)&&o.date!==u?c=`${d}|Today`:this.mode==="timeline"&&Math.abs(g)>e.clientHeight*.6&&(c=`${d}|${o.date===u?"Now":"Today"}`)}this.away!==c&&(this.away=c)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,n&&n!==e.kid?n:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let c=a instanceof Z?a:new Z("error",String(a));this.showToast(c.code==="preview"?c.message:`Couldn’t save that. ${c.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,n=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return x;let r=o.leaders.includes(e),a=He(i),l=n?o.possible?.[e]:void 0,c=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${He(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return h`<span class="score ${r?"lead":""}" role="img" aria-label=${c} title=${c}
      >${r?"★ ":""}${a}${l!==void 0?h`<span class="out-of">/${He(l)}</span>`:x}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?ct(e):n!==!1}editMenu(e,n){let o=this.lunch?.kids??[],i=Mt(e,n),r=o.filter(a=>a.id===e.id||i&&Mt(a,n)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...n,busy:!1};let i=o instanceof Z?o:new Z("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,n,o){if(!this.backend||!n.length)return;let i=new Map(this.lunchDraft);for(let r of n)i.set(jn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,n,o)}catch(r){let a=new Map(this.lunchDraft);for(let c of n)a.delete(jn(e,c));this.lunchDraft=a;let l=r instanceof Z?r:new Z("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?Oo(e):Ro(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Cr(),_r))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||Os(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(Io(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let o=n instanceof Z?n:new Z("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let o=n instanceof Z?n:new Z("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??Qt;this.keepAt=n&&this.board?_s(this.board,n.scrollTop+o+4):null,this.mode=e,this.urlView||qd(e)}findUnplaced(e,n){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===n)??null}openForPick(e,n){let o=this.findUnplaced(e,n),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...pe(i),...J(i)]);this.forPick={day:e,id:n,placed:!1,label:`${I(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...pe(o),...J(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(c=>r.has(c)&&c!==i.driver&&!(l??[]).includes(c)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||J(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,n,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:n.date,id:o.id,placed:!0,label:`${I(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,o){let i=this.plan,r=Mn(i,e,n,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...pe(i),...J(i)]);this.outsideAdd={day:e,feed:n,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,o=this.backend,i=e&&Mn(n,e.day,e.feed,e.key);if(!e||!n||!o||!i)return;let r=(e.name??Rr(n,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof Z?a:new Z("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,o=this.plan;if(!n||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Et(o,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,o=Mn(n,e.day,e.feed,e.key),i=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=m=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...m})},l=m=>a({people:e.people.includes(m)?e.people.filter(y=>y!==m):[...e.people,m]}),c=ue(n),p=pe(n),u=Et(n,o.feed),g=e.name??Rr(n,e.people,o.title),d=(m,y,w,k)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${w.color};--rgb:${w.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(m)}
    >
      <span class="avatar ${k?"driver":""}" aria-hidden="true">${me(y)}</span>${y}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${Yd(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${u} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?h`<p class="field-hint outside-notes">${o.notes}</p>`:x}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${p.map(m=>d(m,he(n,m),c.get(m)??ee(0),!1))}
          ${J(n).map(m=>d(m,re(n,m),De,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${g}
          ?disabled=${r}
          @input=${m=>a({name:m.target.value})}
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
          </div>`:x}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(m=>p.includes(m))?", with rides planned":""}. If ${u} moves
        it, yours moves too. Its notes say <strong>From: ${u}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!g.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,o=this.plan,i=this.backend;if(!n||!o||!i||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await i.setPeople(n.id,null,"this",void 0,!1):await i.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?Xd(o,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(p=>cn(o,p)),c=J(o).filter(p=>r.includes(p));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${Pt(c.map(p=>re(o,p)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Pt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(n.id,null,"this",void 0,null).catch(p=>this.showToast(`Couldn’t undo that. ${String(p)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof Z?a:new Z("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,o=e.stay?n?.days.some(v=>v.date===e.day&&v.all_day?.some(D=>D.id===e.id&&(D.stay||D.can_stay))):e.placed?n?.days.some(v=>v.date===e.day&&v.events.some(D=>D.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o&&!e.busy)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=v=>{this.forPick&&(this.forPick={...this.forPick,...v})},c=v=>l({people:e.people.includes(v)?e.people.filter(D=>D!==v):[...e.people,v]}),p=ue(n),u=pe(n),g=u.length>1&&u.every(v=>e.people.includes(v)),m=[...u,...J(n)].filter(v=>e.people.includes(v)),y=m.map(v=>cn(n,v)),w=!!e.stay&&!m.some(v=>J(n).includes(v)),k=y.length<2?y.join(""):`${y.slice(0,-1).join(", ")} & ${y[y.length-1]}`,b=(v,D,F,G)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${F.color};--rgb:${F.rgb}"
      aria-pressed=${e.people.includes(v)?"true":"false"}
      ?disabled=${a}
      @click=${()=>c(v)}
    >
      <span class="avatar ${G?"driver":""}" aria-hidden="true">${me(D)}</span>${D}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Ce(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?h`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?h`<p class="field-hint">Guessed from the names at the start of the title.</p>`:x}
      ${e.recurring?h`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${oe(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:x}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${u.map(v=>b(v,he(n,v),p.get(v)??ee(0),!1))}
        </div>
        ${u.length>1?h`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${g?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:g?e.people.filter(v=>!u.includes(v)):[...u,...e.people.filter(v=>!u.includes(v))]})}
            >
              All the kids
            </button>`:x}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${J(n).map(v=>b(v,re(n,v),De,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!w?this.renderStayDrive(n,e,l):x}
      <p class="field-hint">
        ${e.stay?h`${e.timed?h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${m.length?h` Saved in the event’s notes as <strong>For: ${k}</strong>.`:x}`:m.length?h`Saved in the event’s notes as <strong>For: ${k}</strong>, so its title stays as it is. It shows in ${m.length>1?"their lanes":`${y[0]}’s lane`}${m.some(v=>u.includes(v))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:x}
      ${e.stay&&!e.maybe?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:x}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!m.length||w} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":w?"Pick a parent too":m.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,o){let i=n.people.filter(u=>J(e).includes(u)),r=zr(e,n),a=n.people.filter(u=>u!==r),l=ue(e),c=pe(e),p=(u,g)=>{let d=n[g]??[],m=!c.includes(u),y=m?De:l.get(u)??ee(0),w=cn(e,u);return h`<button
        type="button"
        class="who-chip"
        style="--c:${y.color};--rgb:${y.rgb}"
        aria-pressed=${d.includes(u)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>o({[g]:d.includes(u)?d.filter(k=>k!==u):[...d,u]})}
      >
        <span class="avatar ${m?"driver":""}" aria-hidden="true">${me(w)}</span>${w}
      </button>`};return h`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(u=>h`<button type="button" class="choice" aria-pressed=${r===u?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:u})}>
              ${re(e,u)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?h`<div class="field">
              <span class="field-label">In the car there with ${re(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(u=>p(u,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(u=>p(u,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:x}
      ${n.noAddress?h`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:x}`}renderForLine(e,n,o){let i=e.who?.[o.event_id];if(!i)return x;let r=ue(e);return h`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??De,c=cn(e,a);return h`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${me(c)}</span>${c}</span
        >`})}${i.from_notes?"":h`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(i=>i.date===e.day),o=n?.events.find(i=>i.id===e.event);return n&&o?{day:n,event:o}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),o=this.dayIndexOf(e.day);!n||o<0||this.scrollToTime(o*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,o){if(!this.pending){this.pending={key:e,value:n};try{await o()}catch(i){let r=i instanceof Z?i:new Z("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope,!1));return}this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let o=this.backend,i=this.plan,r=!n&&i?uo(i,e):null;if(r&&i){let a=Ct(i,e),l=i.who?.[e.event_id]?.people??[],c=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,c?()=>void this.save("attending",!0,()=>o.setPeople(c,l,"this")):null)});return}this.save("attending",n,()=>o.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,o){if(!this.backend)return;let i=this.backend;if(n&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",n,()=>i.setStay(e.id,n,this.scope))}toggleAlong(e,n,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let o=this.backend;this.save("takes",n,()=>o.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Pr)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+n);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Pr)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,zd)},jd)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),o=this.shownPlan(),i=o?wo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?Lo(this.chores,this.today().minutes).filter(g=>!this.choreDone(g)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,c=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",p=h`<aside class="panel" aria-label=${c}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,u=this.page==="rides";return h`
      <div class="app ${r?"wide":this.width<Od?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${u?this.renderBanner(e):x}
          <main>
            ${u?h`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?dn(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&o&&!dn(o)?this.renderDayRail(o):x}
                  ${n&&this.away?this.renderBackToToday(this.away):x}
                </section>`:this.page==="lunch"?h`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:h`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?h`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${p}`:x}
          </main>
        </div>
        ${r?p:x}
        ${this.toast?h`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?h`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:x}
            </div>`:x}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,o){let i=n.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let g=e.time_zone,d=`Plan from ${hs(new Date(e.updated),new Date,g)}`;if(this.error){let m=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Ni(this.error),detail:m?null:this.error.message,age:d}}else e.status&&!e.status.ok?l={...Bi(e.status.error),age:d}:this.backend?.live||(a=`Updated ${hs(new Date(e.updated),new Date,g)}`)}let c=(g,d,m)=>h`
      <button type="button" class="seg-btn" aria-pressed=${this.page===g?"true":"false"} @click=${()=>this.setPage(g)}>
        ${m}<span class="seg-label">${d}</span>
      </button>
    `,p=Ve(r.minutes),u=!!e&&dn(e);return h`
      <header>
        ${this.showMenu?h`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${ie`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:x}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ce(r.date)}, ${p}`}>
            <span class="hm">${p.slice(0,-3)}</span><span class="ampm">${p.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ce(r.date)}${a?h`<span class="status"> · ${a}</span>`:x}
          </p>
        </div>
        ${e&&!u?this.renderNext(e,ko(e,r),n):x}
        <div class="controls">
          ${this.wide||u&&!o?x:h`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${c("rides","Rides",ie`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${c("chores","Chores",ie`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?x:c("lunch","Lunch",ie`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):x}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?ie`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:ie`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return h`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${ie`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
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
    </button>`}renderNext(e,n,o){if(!n){let c=this.today().date,p=o.unassigned,u=o.laterUnassigned;if(p){let d=h`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${p} ${p===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?h`<div class="next idle needs">${d}</div>`:h`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${d}</button>`}if(u)return h`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${u} ${u===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let g=e.days.some(d=>d.date>=c&&d.events.length);return h`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${g?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${g?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;n.ongoing?i="On the road now":n.ahead===0?i=n.inMinutes<180?`Next trip · in ${$t(n.inMinutes)}`:"Next trip · later today":n.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${oe(n.date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=h`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${me(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(c=>h`<span class="kid-dot" style="background:${c.color}"></span>`)}</span>
        ${n.warn?h`<span class="next-stop warn">${n.warn}</span>`:n.stop?h`<span class="next-stop">${n.stop}</span>`:x}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?h`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:h`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return x;let n=this.today().date,o=ue(e),i=this.railShown;return h`<div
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
        ${e.days.map(r=>{let a=Cs(r),l=r.events.length,c=r.events.slice(0,4).map(u=>u.own?De.color:o.get(u.kid)?.color??ee(0).color),p=`${Ce(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return h`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${p}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":oe(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${c.length?c.map(u=>h`<span class="rd-dot" style="background:${u}"></span>`):h`<span class="rd-free">free</span>`}
            </span>
            ${a?h`<span class="rd-badge" aria-hidden="true">${a}</span>`:x}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[n,o]=e.split("|");return h`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${ie`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=pe(e),o=J(e),i=ue(e),r=n.map(a=>he(e,a));return h`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>ie`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Gd(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=i.get(a);return h`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${me(he(e,a))}</span>
            <span class="qw-name">${he(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>h`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${me(re(e,a))}</span>
            <span class="qw-name">${re(e,a)}</span>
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
    </div>`:x}renderEmpty(){return this.error?h`<div class="empty-state">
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
          <span class="label">${e.label}</span>${e.tag?h`<span class="tag">${e.tag}</span>`:x}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?h`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,n))}</div>`:x}
      </div>
      ${e.allDay.length>e.inline?h`<div class="day-strip" style="padding-left:${_t}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,n))}
          </div>`:x}`}renderStripChip(e,n,o){let i=h`<span class="strip-title">${n.title}</span>${n.note?h`<span class="strip-note">${n.note}</span>`:x}${n.notes?Sr:x}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?h`<button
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
        data-note=${n.notes||x}
        aria-label=${`${n.title}: ${n.note}. ${n.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?h`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${n.notes||x}
          aria-label=${`${n.title}: ${n.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:h`<span
          class="strip-chip ${n.warn?"warn":""} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
          style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
          tabindex=${n.notes&&!o?0:x}
          data-note=${n.notes||x}
          >${i}</span
        >`}renderBoard(e){let n=this.sel,o=n?this.findEvent(n):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(d=>!d.own&&d.event_id===o.event.event_id).map(d=>d.id):[]),r=d=>!!d&&!!n&&d.day===n.day&&i.has(d.event),a=e.dayHeads.find(d=>d.date===this.pinDay)??e.dayHeads[0],l=e.width,c=e.dayHeads[e.dayHeads.length-1],p=Math.max(e.height+8,192),u=100,g=[...e.links.map(d=>({t:"link",x:d,z:d.layer??0})),...e.preps.map(d=>({t:"prep",x:d,z:d.layer??u-1})),...e.cards.map(d=>({t:"card",x:d,z:d.layer??u})),...e.rides.map(d=>({t:"ride",x:d,z:d.layer??u+1}))].sort((d,m)=>d.z-m.z);return h`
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
          ${e.columns.map(d=>h`<div class="col-head ${d.kind} ${Bs(this.chores,d.id)?"leader":""}" style="left:${d.x}px;width:${d.w}px;--c:${d.dot};--rgb:${d.rgb}">
              <span class="avatar ${d.kind}" aria-hidden="true">${me(d.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${d.name}</span>${this.renderScore(d.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${d.subWarn?"warn":""}">${d.sub}</span>${d.kind==="kid"?this.renderLunchChip(d.id,!0):x}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?h`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:x}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(d=>h`<div
                class="col-bg ${d.kind}"
                style="left:${d.x}px;width:${d.w}px;height:${p}px;--rgb:${d.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${p}px"></span>
          ${c?h`<span class="empty board-end" style="top:${p+14}px">That’s everything through ${c.label}.</span>`:x}
          ${e.dayHeads.map(d=>h`<div class="day-head" style="top:${d.y}px;width:${l}px;height:${d.h}px">${this.renderHead(d)}</div>`)}
          ${e.empties.map(d=>h`<span class="empty" style="top:${d.y}px">${d.text}</span>`)}
          ${e.grid.map(d=>h`<div class="grid ${d.strong?"strong":""}" style="top:${d.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(d=>h`<span class="hour" style="top:${d.y}px">${d.label}</span>`)}
          ${Ae(e.bands,d=>d.key,d=>h`<div
                class="band"
                aria-hidden="true"
                style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;background:rgba(${d.color.rgb},0.10);border-color:rgba(${d.color.rgb},0.45)"
              ></div>`)}
          ${Ae(e.busy,d=>d.key,d=>h`<div class="busy" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px">
                <span style="top:${d.labelY}px">${d.label}</span>
              </div>`)}
          ${Ae(e.windows,d=>d.key,d=>h`<div class="window" aria-hidden="true" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px">
                <span>${d.label}</span>
              </div>`)}
          ${Ae(g,d=>d.x.key,d=>{if(d.t==="link"){let b=d.x;return h`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface)"
                ></div>`}if(d.t==="prep"){let b=d.x;return h`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface);color:${b.color.ink}"
                >
                  ${b.label}
                </div>`}if(d.t==="ride"){let b=d.x;return h`<button
                  type="button"
                  class="ride ${b.dashed?"dashed":""} ${b.clash?"clash":""} ${b.h>=120?"tall":""}"
                  aria-label=${b.aria}
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;padding-top:${3+(b.tuckTop??0)}px;padding-bottom:${3+(b.tuckBottom??0)}px"
                  @click=${()=>this.open(b.target)}
                >
                  <span class="l1">${b.l1}</span>${b.show2?h`<span class="l2" style="-webkit-line-clamp:${b.lines2}">${b.l2}</span>`:x}
                </button>`}let m=d.x,y=m.color,w=m.skipped?`repeating-linear-gradient(135deg, rgba(${y.rgb},0.10) 0px, rgba(${y.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:m.stayed?`repeating-linear-gradient(135deg, rgba(${y.rgb},0.24) 0px, rgba(${y.rgb},0.24) 6px, rgba(${y.rgb},0.08) 6px, rgba(${y.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${y.rgb},0.15), rgba(${y.rgb},0.15)), var(--surface)`,k=m.outside?m.event.outside:void 0;return h`<button
                type="button"
                class="card ${m.wrap?"wrap":""} ${r(m.target)?"sel":""} ${m.clash?"clash":""} ${m.skipped?"skipped":""} ${m.cut?"cut":""} ${m.event.notes?"noted":""} ${k?"outside":""}"
                aria-label=${k?`${m.aria}. From ${k.name}, not on your calendar. Tap to add it`:m.aria}
                data-note=${m.event.notes||x}
                style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;${k?"":`background:${w};`}border-color:${m.clash?"var(--bad)":`rgba(${y.rgb},${k?.6:.45})`};--c:${y.color};--rgb:${y.rgb};--ring:${y.color}"
                @click=${()=>k?this.openOutside(m.target.day,k.feed,k.key):this.open(m.target)}
              >
                ${m.event.notes?Sr:x}
                <span class="top">
                  <span class="title">${m.title}</span>
                  <span class="time">${m.time}${m.inline&&m.drop?h`<span class="line tone-${m.drop.tone} inline"> · ${m.drop.text}</span>`:x}</span>
                  ${m.showDrop&&m.drop&&!m.inline?h`<span class="line tone-${m.drop.tone}">${m.drop.text}</span>`:x}
                </span>
                ${m.showPick&&m.pick?h`<span class="line tone-${m.pick.tone}">${m.pick.text}</span>`:x}
                ${m.flag?h`<span class="line flag tone-${m.flag.tone}">${m.flag.text}</span>`:x}
              </button>`})}
          ${Ae(e.stays,d=>d.key,d=>h`<button
                type="button"
                class="stay ${d.cut?"cut":""}"
                style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;border-color:${d.color.color};background:repeating-linear-gradient(135deg, rgba(${d.color.rgb},0.28) 0px, rgba(${d.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(d.target)}
              >
                <span class="l1" style="color:${d.color.ink}">${d.l1}</span><span class="l2">${d.l2}</span>
              </button>`)}
          ${Ae(e.trips,d=>d.key,d=>h`<button
                type="button"
                class="trip ${d.bad?"bad":""} ${d.stops?"list":""} ${d.h>=120?"tall":""}"
                aria-label=${d.aria}
                style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px"
                @click=${()=>this.open(d.target)}
              >
                <span class="l1">${d.l1}${d.kids.map(m=>h`<span class="kid-dot" style="background:${m}"></span>`)}</span>
                ${d.show2?h`<span class="l2">${d.l2}</span>`:x}
                ${d.stops?d.stops.map(m=>h`<span class="stop ${m.warn?"warn":""}">${m.text}</span>`):x}
                ${d.show3?h`<span class="l3">${d.l3}</span>`:x}
              </button>`)}
          ${Ae(e.overlaps,d=>d.key,d=>h`<div class="overlap" aria-hidden="true" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px"></div>`)}
          ${Ae(e.marks,d=>d.key,d=>h`<span class="mark" style="left:${d.x}px;top:${d.y}px;${d.right?"transform:translateX(-100%)":""}">${d.text}</span>`)}
          ${Ae(e.folds,d=>d.key,d=>h`<div class="fold" style="top:${d.y}px;width:${l-60}px;height:${d.h}px" aria-hidden="true">
                ${Zd(l-60,d.h)}
              </div>
              <span class="fold-label" style="top:${d.y+d.h/2-9}px" title="${Ve(d.from)} to ${Ve(d.to)}">${d.label}</span>`)}
          ${e.now?h`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:x}
        </div>
      </div>
    `}renderAttention(e,n){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+n.length,c=this.chores,p=!!c&&!Ls(c);return h`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?x:h`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${p?h`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?h`<div class="attn-chores">${n.map(u=>this.renderChoreRow(u,!0))}</div>`:h`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:h`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?h`<div class="all-clear">
            <span class="check" aria-hidden="true">${ie`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${dn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:x}
      ${o.map(u=>h`<div class="issue ${u.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${u.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${u.pick?h`<button type="button" class="issue-title" @click=${()=>u.pick&&this.openForPick(u.pick.day,u.pick.id)}>${u.title}</button>`:u.target?h`<button type="button" class="issue-title" @click=${()=>this.open(u.target,!0)}>${u.title}</button>`:h`<strong class="issue-title">${u.title}</strong>`}
              <span class="issue-body"
                >${u.parts?u.parts.map(g=>typeof g=="string"?g:h`<button type="button" class="issue-link" @click=${()=>this.open(g.target,!0)}>${g.text}</button>`):u.body}</span
              >
            </div>
          </div>
          ${u.suggestions.length?h`<div class="fixes">
                ${u.suggestions.map(g=>h`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(g.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${g.id}`?"Saving…":g.label}</span>
                    <span class="fix-note">${g.note}</span>
                  </button>`)}
              </div>`:x}
        </div>`)}
      ${this.wide&&a&&!dn(a)&&this.page==="rides"?this.renderLegend():x}
    `}kidColorOf(e){let n=this.plan?ue(this.plan).get(e):void 0;if(n)return n;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return ee(Math.max(0,o))}renderLunchChip(e,n=!1){let o=this.lunch,i=o?.kids.find(p=>p.id===e);if(!o||!i)return x;this.tick;let r=this.today(),a=Ko(i,r.date,r.minutes,this.lunchDraft);if(!a)return x;let l=ln[a.lunch],c=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return h`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${c}
      >${a.lunch==="bring"?Dr:Lr}<span class="lunch-chip-text"
        >${l}${n?x:` ${a.when}`}${!n&&a.menu?h`<span class="lunch-chip-menu"> · ${a.menu}</span>`:x}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return h`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=Ho(e),o=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:_e(e.today),i=n.indexOf(o),r=p=>{let u=n[i+p];u&&(this.lunchMonth=u)},a=e.kids.some(p=>p.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(p=>p.id===a):e.kids,c=e.status&&!e.status.ok?h`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:x;return h`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${ie`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Nn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=n.length-1} @click=${()=>r(1)}>
            ${ie`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<_e(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":h`${Ar} Edit menus`}
        </button>
      </div>
      ${c}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${l.map(p=>this.renderLunchCard(e,p,o,a!==null))}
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
    </div>`}renderLunchCard(e,n,o,i){let r=this.kidColorOf(n.id),a=Fo(e,n,o,this.lunchDraft),l=o<_e(e.today),c=Wo(a,l),p=a.flat(),u=p.filter(w=>!w.outside&&!w.past&&w.lunch),g=n.days_off.filter(w=>_e(w.first)<=o&&o<=_e(w.last)),d=w=>u.filter(k=>zn(k.date)===w),m=w=>{let k=d(w);if(!k.length)return;let b=k.every(v=>v.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,k.map(v=>v.date),b)},y=c.bring+c.buy?`${c.bring} Bring · ${c.buy} Buy${o===_e(e.today)?" left this month":""}`:l?"No school days this month":"No school days left this month";return h`<section class="chore-col lunch-card ${i?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${me(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${y}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${ln[n.default]} unless picked</span>
          ${e.kids.length<2?x:h`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:n.id}
              >
                ${i?Ud:Fd}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?h`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:x}
      <div class="lunch-grid ${l?"over":""}" role="grid" aria-label=${`${n.name}, ${Nn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((w,k)=>h`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!d(k).length}
            aria-label=${`${d(k).every(b=>b.lunch==="bring")?"Buy":"Bring"} every ${w} left in ${Nn(o)} for ${n.name}`}
            @click=${()=>m(k)}
          >
            ${w}
          </button>`)}
        ${p.map(w=>this.renderLunchCell(n,w,i))}
      </div>
      ${g.length?h`<p class="lunch-offs">
            No school:
            ${g.map(w=>{let k=w.first<`${o}-01`?`${o}-01`:w.first,b=_e(w.last)>o?At(`${Hs(o)}-01`,-1):w.last;return`${k===b?li(k):`${li(k)}–${li(b)}`} ${Uo(w.title)}`}).join(" · ")}
          </p>`:x}
    </section>`}renderLunchCell(e,n,o=!1){if(n.outside)return h`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return h`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=n.lunch,r=i==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,c=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),p=l?`${e.name}, ${Ce(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Ce(n.date)}: ${ln[i]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${ln[r]}.`;return h`<button
      type="button"
      class="lunch-day ${i} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${c?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${p}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${i==="bring"?Dr:Lr}${ln[i]}</span>
      ${n.menu?h`<span class="lunch-menu">${n.menu}</span>${o&&n.sides?h`<span class="lunch-sides">${n.sides}</span>`:x}`:l?h`<span class="lunch-menu add">${Yn} Menu</span>`:x}
    </button>`}renderChoreRow(e,n=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(D=>D.id===e.kid),a=(this.plan?ue(this.plan).get(e.kid):void 0)??ee(Math.max(0,r)),l=o.kids[r]?.name??"",c=this.choreDraft.get(e.id),p=c===void 0||Or(e,c)?e:{...e,state:c===!1?"open":c===!0?"done":c,done_at:c===!1?null:new Date().toISOString()},u=i&&p.done_by&&p.done_by!==e.kid?o.people?.find(D=>D.id===p.done_by)?.name??p.done_by_name??null:null,g=`${In(p,o.today,o.time_zone)}${u?` · by ${u}`:""}`,d=i||So(e),m=i?this.pointsFlash.get(e.id):void 0,y=!i&&Ao(e,Date.now()),w=`${n?`${l}: `:""}${e.title}. ${g?`${g}. `:""}${y?"Up for grabs. ":""}${m?`Earned ${He(m)}. `:""}${i?"Done.":"Tap when it’s done."}`,k=h`<span class="box" aria-hidden="true"
        >${i?ie`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${St(p.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:x}</span
      >
      ${e.icon?h`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:x}
      <span class="chore-text">
        <span class="chore-title">${n?h`<span class="chore-kid">${l}</span> · `:x}${e.title}</span>
        ${g||y?h`<span class="chore-note">${g}${y?h`<span class="grabs">${g?" · ":""}up for grabs</span>`:x}</span>`:x}
      </span>
      ${m?h`<span class="pts-flash" aria-hidden="true">+${He(m)}</span>`:x}`,b=`chore ${i?"done":""} ${St(p.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${d?"":"later"}`,v=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return d?h`<button type="button" class=${b} style=${v} aria-pressed=${i?"true":"false"} aria-label=${w} @click=${()=>this.tapChore(e)}>
          ${k}
        </button>`:h`<div class=${b} style=${v}>${k}</div>`}renderChores(){let e=this.chores;if(e===void 0)return h`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return h`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return h`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Ls(e))return h`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${Yn} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),o=n.length?h`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:x;this.tick;let i=Do(e,this.plan?ue(this.plan):void 0,this.today().minutes);return h`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?h`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":h`${Bd} Points this week`}</button>`:x}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${Yn} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${Ar} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return h`<section class="chore-col ${Bs(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${me(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?Jd(Ms(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,n){return h`<div class="chore-list">
            ${n.overdue.length?h`<h3 class="chore-group overdue">Missed</h3>
                  ${n.overdue.map(o=>this.renderChoreRow(o))}`:x}
            ${n.now.length?h`<h3 class="chore-group">To do</h3>
                  ${n.now.map(o=>this.renderChoreRow(o))}`:x}
            ${n.done.length?h`<h3 class="chore-group">Done</h3>
                  ${n.done.map(o=>this.renderChoreRow(o))}`:x}
            ${n.later.map(o=>h`<h3 class="chore-group">${o.date===e.today?"Later today":Kd(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?h`<p class="chore-none">No chores this week.</p>`:x}
          </div>`}renderPointsLog(e,n){let o=Ms(e,n);return h`<div class="points-log">
      ${o.length?o.map(i=>h`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?h`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:h`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${Eo(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${He(i.points)}`:"0"}</span>
            </div>`):h`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=zo(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?ue(this.plan):void 0;return h`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??ee(r);return h`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${me(i.name)}</span>${i.name} <strong>${He(n[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,o=n.kids,i=this.plan?ue(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?h`<span class="tmpl-note bad">${e.problems.map(Ns).join(" · ")} · tap to set up</span>`:h`<span class="tmpl-note">${zs(e.who,o,e.take_turns)} · ${js(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${Ir(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return h`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?h` <span class="tag-paused">Paused</span>`:x}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let c=o.findIndex(u=>u.id===l),p=i?.get(l)??ee(Math.max(0,c));return h`<span class="kid-dot" style="background:${p.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return h`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${Yn} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):x}
      ${e.templates.length?n.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?h`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:x}):h`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return h``;let o=n.kids,i=this.plan?ue(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(y=>y.id===e.template):void 0,l=Os(e),c=(a?.problems??[]).filter(y=>y!=="who:"),p=(y,w,k,b=!1)=>h`<button type="button" class="choice ${b?"wide":""}" aria-pressed=${y?"true":"false"} ?disabled=${r} @click=${k}>${w}</button>`,u=(y,w,k,b)=>h`<button type="button" class="chip" aria-pressed=${y?"true":"false"} aria-label=${b??x} ?disabled=${r} @click=${k}>${w}</button>`,g=y=>{y!==e.repeats&&this.changeDraft({repeats:y,days:a&&a.repeats===y?a.days??tn(y):tn(y)})},d=y=>{let w=e.who.includes(y)?e.who.filter(k=>k!==y):o.filter(k=>k.id===y||e.who.includes(k.id)).map(k=>k.id);this.changeDraft({who:w})},m;if(e.repeats==="school"){let y=e.days===ht?new Set:e.days===""?new Set([0,1,2,3,4]):en(e.days)??new Set,w=k=>{let b=new Set(y);b.has(k)?b.delete(k):b.add(k),this.changeDraft({days:b.size===5?"":b.size?Rs(b):ht})};m=h`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${dt.slice(0,5).map((k,b)=>u(y.has(b),k.slice(0,2),()=>w(b),k))}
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
        </div>`}else if(e.repeats==="monthly"){let y=e.days.trim(),w=/^\d+$/.test(y)?Number(y):null,k=y&&y.toLowerCase()!=="any"&&y.toLowerCase()!=="last"&&w===null;m=h`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${k?4:3}, minmax(0, 1fr))">
          ${p(y===""||y.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${p(w!==null,"On a date",()=>this.changeDraft({days:String(w??1)}))}
          ${p(y.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${k?p(!0,y,()=>{}):x}
        </div>
        ${w!==null?h`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||w<=1} @click=${()=>this.changeDraft({days:String(w-1)})}>−</button>
                <span class="arrive-value">${Is(w)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||w>=31} @click=${()=>this.changeDraft({days:String(w+1)})}>+</button>
              </span>
            </div>`:h`<p class="field-hint">${y.toLowerCase()==="last"?"Due on the month’s last day.":k?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")m=h`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let y=e.days===""||e.days.toLowerCase()==="any",w=e.days===ht?new Set:y?new Set:en(e.days)??new Set,k=b=>{let v=new Set(w);v.has(b)?v.delete(b):v.add(b),this.changeDraft({days:v.size?Rs(v)||"Mon-Sun":ht})};m=h`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${p(y,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${p(!y,"On set days",()=>this.changeDraft({days:y?"Sat":e.days}))}
        </div>
        ${y?h`<p class="field-hint">Shows all week, due on Sunday.</p>`:h`<div role="group" aria-label="Days of the week" class="day-chips">
                ${dt.map((b,v)=>u(w.has(v),b.slice(0,2),()=>k(v),b))}
              </div>
              <div class="chips">
                ${u(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${u(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:x}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?zs(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===ht?"No days picked":js(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${c.length?h`<p class="field-hint bad">${c.map(Ns).join(". ")}. Saving fixes it.</p>`:x}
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
          @input=${y=>this.changeDraft({title:y.target.value})}
        />
        <div role="group" aria-label="Picture" class="icon-chips">
          ${Mr.map(y=>u(e.icon===y,y,()=>this.changeDraft({icon:e.icon===y?null:y}),`Picture ${y}`))}
          ${e.icon&&!Mr.includes(e.icon)?u(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):x}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?h`<emoji-picker
              class="emoji-more"
              .dataSource=${Hd}
              @emoji-click=${y=>{let w=y.detail.unicode;w&&this.changeDraft({icon:w}),this.iconMore=!1}}
            ></emoji-picker>`:x}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((y,w)=>{let k=i?.get(y.id)??ee(w),b=e.who.includes(y.id);return h`<button type="button" class="who-chip" style="--c:${k.color};--rgb:${k.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${r} @click=${()=>d(y.id)}>
              <span class="avatar" aria-hidden="true">${me(y.name)}</span>${y.name}
            </button>`})}
        </div>
        ${e.who.length>1?h`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${p(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${p(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:x}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${p(e.repeats==="daily","Every day",()=>g("daily"))}
          ${p(e.repeats==="weekly","Every week",()=>g("weekly"))}
          ${p(e.repeats==="monthly","Every month",()=>g("monthly"))}
          ${p(e.repeats==="school","School days",()=>g("school"))}
        </div>
      </div>
      ${m}
      ${e.repeats==="school"?x:h`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${Wd(e.repeats,e.every)}</span>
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
          @input=${y=>{let w=y.target,k=jo(w.value);w.value=k===null?"":String(k),this.changeDraft({points:k})}}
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
          @input=${y=>this.changeDraft({details:y.target.value})}
        ></textarea>
      </div>
      ${e.template?h`<div class="field">
              ${p(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:x}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return h``;let o=e.busy,i=p=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...p})},r=p=>i({kids:e.kids.includes(p)?e.kids.filter(u=>u!==p):[...e.kids,p]}),a=n.kids.filter(p=>nn(p,e.date)),l=e.dish.trim(),c=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Ce(e.date)}</span>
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
          ${a.map(p=>{let u=this.kidColorOf(p.id),g=e.kids.includes(p.id);return h`<button type="button" class="who-chip" style="--c:${u.color};--rgb:${u.rgb}" aria-pressed=${g?"true":"false"} ?disabled=${o} @click=${()=>r(p.id)}>
              <span class="avatar" aria-hidden="true">${me(p.name)}</span>${p.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?h`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:x}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!c} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":c??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return h``;if(this.choreDone(e))return this.renderDoneChore(e,n);let o=n.people?.length?n.people:n.kids.map(u=>({...u,role:"kid"})),i=n.kids.findIndex(u=>u.id===e.kid),r=n.kids[i],a=this.plan?ue(this.plan):void 0,l=a?.get(e.kid)??ee(Math.max(0,i)),c=o.filter(u=>u.id!==e.kid),p=u=>{let g=n.kids.findIndex(d=>d.id===u.id);return g>=0?(a?.get(u.id)??ee(g)).color:"var(--dark)"};return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:x}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${In(e,n.today,n.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${me(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?h`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?h`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${c.map(u=>h`<button type="button" class="done-by" style="--c:${p(u)}" @click=${()=>void this.toggleChore(e,u.id)}>
                  <span class="avatar ${u.role==="parent"?"driver":""}" aria-hidden="true">${me(u.name)}</span>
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
    `}renderDoneChore(e,n){let o=n.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${In(e,n.today,n.time_zone)}${i?` · by ${i}`:""}`,a=!St(e.state)&&e.earned!=null?` · ${Ir(e.earned)}`:"";return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:x}${e.title}</span>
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
    </div>`}ownHint(e,n){let o=Ct(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${I(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${I(n.start)} to ${I(n.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=n.along.map(r=>J(e).includes(r)?re(e,r):he(e,r));return`${o} drives there and back${i.length?`, with ${Pt(i)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return h``;let{day:o,event:i}=n,r=J(e),a=fo(e,i),l=Ct(e,i),c=!!this.pending,p=S=>this.pending?.key===S?this.pending.value:void 0,u=[...e.people?.carpools??[]];for(let S of e.days)for(let z of S.events)for(let f of[z.drop,z.pick])f&&f!=="none"&&!r.includes(f)&&!u.some(_=>_.toLowerCase()===f.toLowerCase())&&u.push(f);let g=new Set(e.days.flatMap(S=>S.events.filter(z=>z.title===i.title).flatMap(z=>[z.drop,z.pick].map(f=>(f??"").toLowerCase()))));u.sort((S,z)=>Number(g.has(z.toLowerCase()))-Number(g.has(S.toLowerCase())));let d=S=>{if(!i.sides.includes(S))return x;let z=p(S)??p("both"),f=S==="drop"?i.drop:i.pick,_=z!==void 0?String(z):i.no_ride_unless_named&&f==="none"?"":f,O=_===""&&!(z===void 0&&i.no_ride_unless_named),T=_&&_!=="none"&&!r.includes(_)?_:"",R=L=>{this.otherOpen=null,this.setRide(i,S,_===L?"":L,r)},E=[...r.map(L=>[L,Es(e,L)]),["none","Not needed"]],B=`${i.id}|${S}`,W=this.otherOpen===B;return h`<div class="field ride-box">
        <span class="field-label">${S==="drop"?"Drop-off":"Pick-up"} ${O?h`<span class="nobody">· nobody yet</span>`:x}</span>
        <div role="group" aria-label=${S==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${E.length+1}, minmax(0, 1fr))">
          ${E.map(([L,ve])=>h`<button type="button" class="choice" aria-pressed=${_===L?"true":"false"} ?disabled=${c} @click=${()=>R(L)}>
                ${ve}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${T?"true":"false"}
            aria-expanded=${W?"true":"false"}
            ?disabled=${c}
            @click=${()=>this.otherOpen=W?null:B}
          >
            ${T||"Other"}
          </button>
        </div>
        ${W?h`${u.length?h`<div role="group" aria-label=${S==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${u.map(L=>h`<button type="button" class="chip" aria-pressed=${_.toLowerCase()===L.toLowerCase()?"true":"false"} ?disabled=${c} @click=${()=>R(L)}>
                    ${L}
                  </button>`)}
            </div>`:x}
        <input
          type="text"
          .value=${T&&!u.some(L=>L.toLowerCase()===T.toLowerCase())?T:""}
          ?disabled=${c}
          aria-label=${S==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${L=>{let ve=L.target.value.trim();ve&&ve!==_&&R(ve)}}
          @keydown=${L=>{L.key==="Enter"&&L.target.blur()}}
        />`:x}
        ${!b&&_!==""&&_!=="none"?m(S,_):x}
      </div>`},m=(S,z)=>{let f=p(`along-${S}`),_=f!==void 0?f:S==="pick"?i.pick_along??[]:i.along,O=new Set(o.events.filter(E=>E.event_id===i.event_id&&!E.own).map(E=>E.kid)),T=[...pe(e).filter(E=>E!==i.kid&&!O.has(E)),...r.filter(E=>E!==z)];return T.length?h`<div class="field-sub">
        <span class="field-label">${S==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${S==="pick"?"Coming home too. Anyone already there just gets in.":S==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${S==="drop"?"Riding along on the drop-off":S==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${T.map(E=>{let B=r.includes(E),W=B?re(e,E):he(e,E),L=B?De:ue(e).get(E)??ee(0);return h`<button
              type="button"
              class="who-chip"
              style="--c:${L.color};--rgb:${L.rgb}"
              aria-pressed=${_.includes(E)?"true":"false"}
              ?disabled=${c}
              @click=${()=>this.toggleAlong(i,E,S)}
            >
              <span class="avatar ${B?"driver":""}" aria-hidden="true">${me(W)}</span>${W}
            </button>`})}
        </div>
      </div>`:x},y=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",w=i.drop===i.pick&&r.includes(i.drop),k=p("stay"),b=k!==void 0?!!k:i.stay&&w,v=p("along"),D=v!==void 0?v:i.along,F=i.own?[...pe(e),...r.filter(S=>S!==i.own)]:[],G=i.own!=null&&i.takes!=null,ne=i.own!=null&&!G,ye=p("takes"),K=ye!==void 0?ye:i.takes??null,ke=p("arrive"),Pe=this.arriveDraft!==void 0?this.arriveDraft:ke!==void 0?ke:i.arrive_by,Ze=p("leave"),Ue=this.leaveDraft!==void 0?this.leaveDraft:Ze!==void 0?Ze:i.leave_by??null,Te=(S,z)=>{let f=S==="arrive",_=f?i.start:i.end,O=R=>()=>f?this.nudgeArrive(i,R):this.nudgeLeave(i,R),T=(R,E,B,W)=>h`<button
          type="button"
          class="step"
          aria-label=${E}
          ?disabled=${c||W}
          @pointerdown=${()=>this.startHold(O(R))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(O(R))}
        >
          ${B}
        </button>`;return h`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${f?"Arrive":"Leave"}</span>
          <span class="field-hint">${Tn(z-_)}</span>
        </span>
        <span class="stepper">
          ${T(-5,"Five minutes earlier","−",!f&&z-5<=i.start)}
          <span class="arrive-value">${I(z)}</span>
          ${T(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${f?"Arrive on time":"Leave at the end"}
            ?disabled=${c}
            @click=${()=>f?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},Je=i.sides.includes("pick")||i.own!=null,we=Pe!=null||this.timesOpen.arrive,We=Je&&(Ue!=null||this.timesOpen.leave),Qe=S=>()=>{this.timesOpen={...this.timesOpen,[S]:!0}},mt=()=>h`${we?Te("arrive",Pe??i.start):x}
      ${We?Te("leave",Ue??i.end):x}
      ${!we||!We&&Je?h`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${we?x:h`<button type="button" class="chip" ?disabled=${c} @click=${Qe("arrive")}>Arrive early or late</button>`}
              ${!We&&Je?h`<button type="button" class="chip" ?disabled=${c} @click=${Qe("leave")}>Leave early or late</button>`:x}
            </div>
          </div>`:x}`,Re=i.sides.includes("drop")&&i.sides.includes("pick"),Oe=Re&&(b||this.stayDraft===i.id),bt=()=>{let S=Re?h`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Oe?"false":"true"}
              ?disabled=${c}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,y)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Oe?"true":"false"}
              ?disabled=${c}
              @click=${()=>{y?this.toggleStay(i,!0,y):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:x;if(!Oe)return h`${S} ${d("drop")} ${d("pick")}`;let z=b&&w?i.drop:"";return h`${S}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${z?x:h`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(f=>h`<button
                type="button"
                class="choice"
                aria-pressed=${z===f?"true":"false"}
                ?disabled=${c}
                @click=${()=>{if(z===f||!this.backend)return;let _=this.backend;this.stayDraft=null,this.save("stay",!0,()=>_.setRide(i.id,"both",f,this.scope,!0))}}
              >
                ${re(e,f)}
              </button>`)}
          </div>
          ${z?m("both",z):x}
        </div>`},fe=[],Ie=S=>S==="none"?"Not needed":Es(e,S),je=S=>r.includes(S)?re(e,S):he(e,S),vt=(S,z,f)=>{z===""&&!f.length||fe.push(`${S}: ${[z===""?"TBD":Ie(z),...f.map(je)].join(", ")}`)},de=S=>i.no_ride_unless_named&&S==="none"?"":S;i.own||vt("Drop-off",de(i.drop),i.along),i.own||vt("Pick-up",de(i.pick),i.pick_along??[]),!i.own&&i.stay&&fe.push("Stay: yes"),G&&fe.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&fe.push(`Take along: ${i.along.map(je).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&fe.push(`Arrive: ${Tn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&fe.push(`Leave: ${Tn(i.leave_by-i.end)}`);let be=p("attending"),xe=be!==void 0?!!be:i.attending!==!1;i.attending===!1&&fe.splice(0,fe.length,"Attending: no");let $=Yt(e,i);$&&fe.push(`From: ${$.feed_name}`);let P=this.renderAddedFrom(e,$),j=o.date===this.today().date?"":`${oe(o.date)} · `,H=On(i),Y=h`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${j}${G?"any time ":""}${H}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let S=i.place_name&&i.place_name!==i.title?i.place_name:"",z=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return h`${Y}
        ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:x}
        ${S?h`<div class="field"><span class="field-label">Where</span><span class="field-hint">${S}</span></div>`:x}
        <p class="field-hint">
          ${xe?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${z}
        </p>
        <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!xe)}>
          ${xe?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:x}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...$?[`From: ${$.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${P}`}return i.where==="home"?h`${Y}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${P}`:h`
      ${Y}
      ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:x}
      ${i.recurring?h`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${oe(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:x}
      ${xe?h`${i.where==="anywhere"?h`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:x}
            ${i.own?h`<p class="field-hint">${this.ownHint(e,i)}</p>`:bt()}
      ${i.own?h`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${K!=null?`Takes ${K} min, any time ${I(i.start)}–${I(i.end)}`:"At its set time"}</span>
            </span>
            ${K!=null?h`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${c||K<=5} @click=${()=>this.setTakes(i,Math.max(5,K-5))}>−</button>
                  <span class="arrive-value">${K} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${c||K+5>i.end-i.start} @click=${()=>this.setTakes(i,K+5)}>+</button>
                </span>`:x}
          </div>
          <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setTakes(i,K!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${K!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:x}
      ${ne&&F.length?h`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${F.map(S=>h`<button type="button" class="chip" aria-pressed=${D.includes(S)?"true":"false"} ?disabled=${c} @click=${()=>this.toggleAlong(i,S)}>
                  ${r.includes(S)?re(e,S):he(e,S)}
                </button>`)}
            </div>
          </div>`:x}
      ${G?x:mt()}
`:h`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!xe)}>
        ${xe?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:x}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${fe.length?fe.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${xe&&!i.own?h`<p class="field-hint">Tap a selected driver again to clear it.</p>`:x}
      ${P}
    `}renderAddedFrom(e,n){if(!n)return x;let o=e.outside?.feeds.find(l=>l.id===n.feed),i=o?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return h`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?h`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${n.feed_name}`}
          </button>`:x}
    </div>`}};hn.styles=Vo,hn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",hn);function Zd(s,t){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let c=0;c<=o;c++){let p=+(c*i).toFixed(1);r.push(`${p},${c%2?5:0}`),a.push(`${p},${t-(c%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return h`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${ie`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function Or(s,t){return t===!1?!ct(s):t===!0?ct(s)&&!St(s.state):s.state===t}function Jd(s){return`${s} ${s===1?"chore":"chores"} done`}function Ir(s){return`${He(s)} ${s===1?"point":"points"}`}var pn=class extends Ee{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=Ri(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(Wt);let n=e.toString();history.replaceState(history.state,"",`${location.pathname}${n?`?${n}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new _n(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return h`<mydashlight-board .backend=${this.backend} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?h`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:x}`}};pn.styles=tt`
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
  `,pn.properties={hass:{attribute:!1},narrow:{type:Boolean},backend:{state:!0},pairing:{state:!0}};customElements.get("mydashlight-panel")||customElements.define("mydashlight-panel",pn);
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
