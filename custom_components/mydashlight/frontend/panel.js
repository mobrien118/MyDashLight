var Gr=Object.defineProperty;var ss=(s,t)=>()=>(s&&(t=s(s=0)),t);var qr=(s,t)=>{for(var e in t)Gr(s,e,{get:t[e],enumerable:!0})};function Vn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function Zs(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function vl(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function sr(s){return vl(s,t=>t.unicode)}function yl(s){function t(e,n,o){let i=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}t(Ot),t(gt,pl,{[or]:[hl,!0],[ar]:[[ul,fl]],[lr]:[gl,!0]}),t(ti,void 0,{[rr]:[""]})}function dr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function xl(s){let t=await new Promise((e,n)=>{let o=indexedDB.open(s,dl);Qs[s]=o,o.onupgradeneeded=i=>{i.oldVersion<cl&&yl(o.result)},dr(e,n,o)});return t.onclose=()=>si(s),t}function wl(s){return qn[s]||(qn[s]=xl(s)),qn[s]}function Ke(s,t,e,n){return new Promise((o,i)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(c=>r.objectStore(c)),l;n(a,r,c=>{l=c}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function si(s){let t=Qs[s],e=t&&t.result;if(e){e.close();let n=Xn[s];if(n)for(let o of n)o()}delete Qs[s],delete qn[s],delete Xn[s]}function $l(s){return new Promise((t,e)=>{si(s);let n=indexedDB.deleteDatabase(s);dr(t,e,n)})}function kl(s,t){let e=Xn[s];e||(e=Xn[s]=[]),e.push(t)}function Rt(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||Tl.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function cr(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=El)}function _l(s){return s.map(({annotation:e,emoticon:n,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:c,version:p})=>{let u=[...new Set(cr([...(r||[]).map(Rt).flat(),...(l||[]).map(Rt).flat(),...Rt(e),n]))].sort(),b={annotation:e,group:o,order:i,tags:l,tokens:u,unicode:c,version:p};if(n&&(b.emoticon=n),r&&(b.shortcodes=r),a){b.skinTones=[],b.skinUnicodes=[],b.skinVersions=[];for(let{tone:d,emoji:m,version:y}of a)b.skinTones.push(d),b.skinUnicodes.push(m),b.skinVersions.push(y)}return b})}function hr(s,t,e,n){s[t](e).onsuccess=o=>n&&n(o.target.result)}function ft(s,t,e){hr(s,"get",t,e)}function pr(s,t,e){hr(s,"getAll",t,e)}function ii(s){s.commit&&s.commit()}function Cl(s,t){let e=s[0];for(let n=1;n<s.length;n++){let o=s[n];t(e)>t(o)&&(e=o)}return e}function ur(s,t){let e=Cl(s,o=>o.length),n=[];for(let o of e)s.some(i=>i.findIndex(r=>t(r)===t(o))===-1)||n.push(o);return n}async function Pl(s){return!await oi(s,Ot,Yn)}async function Sl(s,t,e){let[n,o]=await Promise.all([Js,Yn].map(i=>oi(s,Ot,i)));return n===e&&o===t}async function Al(s,t){return Ke(s,gt,jt,(n,o,i)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let c=l.target.result;for(let p of c)if(r=p.unicode,t(p))return i(p);if(c.length<50)return i();a()}};a()})}async function fr(s,t,e,n){try{let o=_l(t);await Ke(s,[gt,Ot],ni,([i,r],a)=>{let l,c,p=0;function u(){++p===2&&b()}function b(){if(!(l===n&&c===e)){i.clear();for(let d of o)i.put(d);r.put(n,Js),r.put(e,Yn),ii(a)}}ft(r,Js,d=>{l=d,u()}),ft(r,Yn,d=>{c=d,u()})})}finally{}}async function Ml(s,t){return Ke(s,gt,jt,(e,n,o)=>{let i=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);pr(e.index(ar),i,o)})}async function gr(s,t){let e=cr(Rt(t));return e.length?Ke(s,gt,jt,(n,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let c=ur(r,p=>p.unicode);i(c.sort((p,u)=>p.order<u.order?-1:1))};for(let c=0;c<e.length;c++){let p=e[c],u=c===e.length-1?IDBKeyRange.bound(p,p+"￿",!1,!0):IDBKeyRange.only(p);pr(n.index(or),u,b=>{r.push(b),a()})}}):[]}async function Dl(s,t){let e=await gr(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(i=>i.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Al(s,o=>(o.shortcodes||[]).includes(t.toLowerCase()))||null}async function Ll(s,t){return Ke(s,gt,jt,(e,n,o)=>ft(e,t,i=>{if(i)return o(i);ft(e.index(lr),t,r=>o(r||null))}))}function oi(s,t,e){return Ke(s,t,jt,(n,o,i)=>ft(n,e,i))}function Rl(s,t,e,n){return Ke(s,t,ni,(o,i)=>{o.put(n,e),ii(i)})}function Ol(s,t){return Ke(s,ti,ni,(e,n)=>ft(e,t,o=>{e.put((o||0)+1,t),ii(n)}))}function Il(s,t,e){return e===0?[]:Ke(s,[ti,gt],jt,([n,o],i,r)=>{let a=[];n.index(rr).openCursor(void 0,"prev").onsuccess=l=>{let c=l.target.result;if(!c)return r(a);function p(d){if(a.push(d),a.length===e)return r(a);c.continue()}let u=c.primaryKey,b=t.byName(u);if(b)return p(b);ft(o,u,d=>{if(d)return p(d);c.continue()})}})}function jl(s,t){let e=new Map;for(let o of s){let i=t(o);for(let r of i){let a=e;for(let c=0;c<r.length;c++){let p=r.charAt(c),u=a.get(p);u||(u=new Map,a.set(p,u)),a=u}let l=a.get(Gn);l||(l=[],a.set(Gn,l)),l.push(o)}}return(o,i)=>{let r=e;for(let c=0;c<o.length;c++){let p=o.charAt(c),u=r.get(p);if(u)r=u;else return[]}if(i)return r.get(Gn)||[];let a=[],l=[r];for(;l.length;){let p=[...l.shift().entries()].sort((u,b)=>u[0]<b[0]?-1:1);for(let[u,b]of p)u===Gn?a.push(...b):l.push(b)}return a}}function Nl(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||zl.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function ir(s){Nl(s);let t=(b,d)=>b.name.toLowerCase()<d.name.toLowerCase()?-1:1,e=s.sort(t),o=jl(s,b=>{let d=new Set;if(b.shortcodes)for(let m of b.shortcodes)for(let y of Rt(m))d.add(y);return d}),i=b=>o(b,!0),r=b=>o(b,!1),a=b=>{let d=Rt(b),m=d.map((y,$)=>($<d.length-1?i:r)(y));return ur(m,y=>y.name).sort(t)},l=new Map,c=new Map;for(let b of s){c.set(b.name.toLowerCase(),b);for(let d of b.shortcodes||[])l.set(d.toLowerCase(),b)}return{all:e,search:a,byShortcode:b=>l.get(b.toLowerCase()),byName:b=>c.get(b.toLowerCase())}}function cn(s){if(!s)return s;if(Bl&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function mr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Fl(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Hl.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function br(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function Ul(s){let t=await fetch(s,{method:"HEAD"});br(t,s);let e=t.headers.get("etag");return mr(e),e}async function ei(s){let t=await fetch(s);br(t,s);let e=t.headers.get("etag");mr(e);let n=await t.json();return Fl(n),[e,n]}function Wl(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,o=-1;++o<n;)t+=String.fromCharCode(e[o]);return t}function Kl(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),o=-1;++o<t;)n[o]=s.charCodeAt(o);return e}async function vr(s){let t=JSON.stringify(s),e=Kl(t),n=await crypto.subtle.digest("SHA-1",e),o=Wl(n);return btoa(o)}async function Vl(s,t){let e,n=await Ul(t);if(!n){let o=await ei(t);n=o[0],e=o[1],n||(n=await vr(e))}await Sl(s,t,n)||(e||(e=(await ei(t))[1]),await fr(s,e,t,n))}async function Gl(s,t){let[e,n]=await ei(t);e||(e=await vr(n)),await fr(s,n,t,e)}async function ql(s,t){try{await Vl(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var dl,cl,gt,Ot,ti,hl,or,pl,rr,ul,fl,ar,Js,Yn,nr,jt,ni,lr,gl,ml,bl,Qs,qn,Xn,Tl,El,Gn,zl,Bl,Hl,It,ri=ss(()=>{dl=1,cl=1,gt="emoji",Ot="keyvalue",ti="favorites",hl="tokens",or="tokens",pl="unicode",rr="count",ul="group",fl="order",ar="group-order",Js="eTag",Yn="url",nr="skinTone",jt="readonly",ni="readwrite",lr="skinUnicodes",gl="skinUnicodes",ml="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",bl="en";Qs={},qn={},Xn={};Tl=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);El=2;Gn="";zl=["name","url"];Bl=typeof wrappedJSObject<"u";Hl=["annotation","emoji","group","order","version"];It=class{constructor({dataSource:t=ml,locale:e=bl,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=ir(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await wl(this._dbName);kl(this._dbName,this._clear);let e=this.dataSource;await Pl(t)?await Gl(t,e):this._lazyUpdate=ql(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return Zs(t),await this.ready(),sr(await Ml(this._db,t)).map(cn)}async getEmojiBySearchQuery(t){Vn(t),await this.ready();let e=this._custom.search(t),n=sr(await gr(this._db,t)).map(cn);return[...e,...n]}async getEmojiByShortcode(t){Vn(t),await this.ready();let e=this._custom.byShortcode(t);return e||cn(await Dl(this._db,t))}async getEmojiByUnicodeOrName(t){Vn(t),await this.ready();let e=this._custom.byName(t);return e||cn(await Ll(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await oi(this._db,Ot,nr)||0}async setPreferredSkinTone(t){return Zs(t),await this.ready(),Rl(this._db,Ot,nr,t)}async incrementFavoriteEmojiCount(t){return Vn(t),await this.ready(),Ol(this._db,t)}async getTopFavoriteEmoji(t){return Zs(t),await this.ready(),(await Il(this._db,this._custom,t)).map(cn)}set customEmoji(t){this._custom=ir(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await si(this._dbName)}async delete(){await this._shutdown(),await $l(this._dbName)}}});function xr(s){return s.unicode.includes("‍")}function sd(s){let t=wr(s,"#000"),e=wr(s,"#fff");return t&&e&&nd(t,e)}function id(){let s=Object.entries(Xl);try{for(let[t,e]of s)if(sd(t))return e}catch{}finally{}return s[0][1]}function cd(s,t){if(t===0)return s;let e=s.indexOf(ad);return e!==-1?s.substring(0,e)+String.fromCodePoint(ld+t-1)+s.substring(e):(s.endsWith(od)&&(s=s.substring(0,s.length-1)),s+rd+String.fromCodePoint(dd+t-1))}function Le(s){s.preventDefault(),s.stopPropagation()}function ci(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function Ar(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function hd(s,t){let e=n=>{let o={};for(let i of n)typeof i.tone=="number"&&i.version<=t&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:n,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:c})=>({unicode:n,name:a,shortcodes:i,url:r,category:l,annotation:c,id:n||a,skins:o&&e(o)}))}function ud(s,t,e){let n;pd?(n=new ResizeObserver(e),n.observe(s)):Jn(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function $r(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function kr(s,t,e){let n=$r(t);if(!n){if(!mt){mt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])mt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(mt),mt.firstChild.nodeValue=s,$r(mt)}finally{mt.remove()}}return n}function gd(s,t,e){let n=!0;for(let o of s){let i=e(o);if(!i)continue;typeof hi>"u"&&(hi=kr(fd,t,t));let a=kr(o.unicode,i,t)/1.8<hi;gi.set(o.unicode,a),a||(n=!1)}return n}function md(s){return Ar(s,t=>t)}function bd(s){s&&(s.scrollTop=0)}function hn(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function Tr(s){return""+s}function vd(s){let t=document.createElement("template");return t.innerHTML=s,t}function kd(s,t){$d?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function Td(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function Ed(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,o=!1;n?o=Td(n,s):(o=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),o&&kd(n,s)}function _d(s,t){for(let e of t){let{targetNode:n,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,c=s[i];if(o!==c)if(e.currentExpression=c,r)if(c===null)n.removeAttribute(r);else{let p=a+Tr(c)+l;n.setAttribute(r,p)}else{let p;Array.isArray(c)?Ed(c,e):c instanceof Element?(p=c,n.replaceWith(p)):n.nodeValue=Tr(c),p&&(e.targetNode=p)}}}function Cd(s){let t="",e=!1,n=!1,o=-1,i=new Map,r=[],a=0;for(let c=0,p=s.length;c<p;c++){let u=s[c];if(t+=u.slice(a),c===p-1)break;for(let f=0;f<u.length;f++)switch(u.charAt(f)){case"<":{u.charAt(f+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let b=r[r.length-1],d=hn(i,b,()=>[]),m,y,$;if(n){let f=/(\S+)="?([^"=]*)$/.exec(u);m=f[1],y=f[2];let v=/^([^">]*)("?)/.exec(s[c+1]);$=v[1],t=t.slice(0,-1*f[0].length),a=v[0].length}else a=0;let k={attributeName:m,attributeValuePre:y,attributeValuePost:$,expressionIndex:c};d.push(k),!e&&!n&&(t+=" ")}return{template:vd(t),elementsToBindings:i}}function Er(s,t,e){for(let n=0;n<s.length;n++){let o=s[n],i=o.attributeName?t:t.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Pd(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))Er(n,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=t.get(++r);a&&Er(a,i,e)}while(i=o.nextNode())}return e}function Sd(s){let{template:t,elementsToBindings:e}=hn(yd,s,()=>Cd(s)),n=t.cloneNode(!0).content.firstElementChild,o=Pd(n,e);return function(r){return _d(r,o),n}}function Ad(s){let t=hn(xd,s,()=>new Map),e=wd;function n(i,...r){let a=hn(t,i,()=>new Map);return hn(a,e,()=>Sd(i))(r)}function o(i,r,a){return i.map((l,c)=>{let p=e;e=a(l);try{return r(l,c)}finally{e=p}})}return{map:o,html:n}}function Md(s,t,e,n,o,i,r,a,l){let{labelWithSkin:c,titleForEmoji:p,unicodeWithSkin:u}=e,{html:b,map:d}=Ad(t);function m(f,v,A){return d(f,(U,G)=>b`<button role="${v?"option":"menuitem"}" aria-selected="${v?G===t.activeSearchItem:null}" aria-label="${c(U,t.currentSkinTone)}" title="${p(U)}" class="${"emoji"+(v&&G===t.activeSearchItem?" active":"")+(U.unicode?"":" custom-emoji")}" id="${`${A}-${U.id}`}" style="${U.unicode?null:`--custom-emoji-background: url(${JSON.stringify(U.url)})`}">${U.unicode?u(U,t.currentSkinTone):""}</button>`,U=>`${A}-${U.id}`)}let $=b`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${d(t.skinTones,(f,v)=>b`<div id="skintone-${v}" class="emoji ${v===t.activeSkinTone?"active":""}" aria-selected="${v===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[v]}" aria-label="${t.i18n.skinTones[v]}">${f}</div>`,f=>f)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${d(t.groups,f=>b`<button role="tab" class="nav-button" aria-controls="tab-${f.id}" aria-label="${t.i18n.categories[f.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===f.id}" title="${t.i18n.categories[f.name]}" data-group-id="${f.id}"><div class="nav-emoji emoji">${f.emoji}</div></button>`,f=>f.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${d(t.currentEmojisWithCategories,(f,v)=>b`<div><div id="menu-label-${v}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:f.category?f.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${v!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(f.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${v}" id="${t.searchMode?"search-results":null}">${m(f.emojis,t.searchMode,"emo")}</div></div>`,f=>f.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${m(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,k=(f,v)=>{for(let A of s.querySelectorAll(`[${f}]`))v(A,A.getAttribute(f))};if(l){s.appendChild($);for(let f of["click","focusout","input","keydown","keyup"])k(`data-on-${f}`,(v,A)=>{v.addEventListener(f,n[A])});k("data-ref",(f,v)=>{i[v]=f}),r.addEventListener("abort",()=>{s.removeChild($)})}k("data-action",(f,v)=>{let A=a.get(v);A||a.set(v,A=new WeakSet),A.has(f)||(A.add(f),o[v](f))})}function Dd(s){let t=!1,e,n=new Map,o=new Set,i,r=()=>{if(t)return;let c=[...o];o.clear();try{for(let p of c)p()}finally{i=!1,o.size&&(i=!0,Qn(r))}},a=new Proxy({},{get(c,p){if(e){let u=n.get(p);u||(u=new Set,n.set(p,u)),u.add(e)}return c[p]},set(c,p,u){if(c[p]!==u){c[p]=u;let b=n.get(p);if(b){for(let d of b)o.add(d);i||(i=!0,Qn(r))}}return!0}}),l=c=>{let p=()=>{let u=e;e=p;try{return c()}finally{e=u}};return p()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function pi(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function Ld(s,t,e){{let n=s.closest(".tabpanel"),o=_r.get(n);o||(o=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),_r.set(n,o),t.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Rd(s,t){let e={},n=new AbortController,o=n.signal,{state:i,createEffect:r}=Dd(o),a=new Map;Zn(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Zn(i,t),Zn(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Ql,isRtl:!1,currentGroupIndex:0,groups:ai,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=w=>{s.getElementById(w).focus()},c=w=>s.getElementById(`emo-${w.id}`),p=(w,S)=>{e.rootElement.dispatchEvent(new CustomEvent(w,{detail:S,bubbles:!0,composed:!0}))},u=(w,S)=>w.id===S.id,b=(w,S)=>{let{category:j,emojis:H}=w,{category:Y,emojis:P}=S;return j!==Y?!1:pi(H,P,u)},d=w=>{pi(i.currentEmojis,w,u)||(i.currentEmojis=w)},m=w=>{i.searchMode!==w&&(i.searchMode=w)},y=w=>{pi(i.currentEmojisWithCategories,w,b)||(i.currentEmojisWithCategories=w)},$=(w,S)=>S&&w.skins&&w.skins[S]||w.unicode,v={labelWithSkin:(w,S)=>md([w.name||$(w,S),w.annotation,...w.shortcodes||ui].filter(Boolean)).join(", "),titleForEmoji:w=>w.annotation||(w.shortcodes||ui).join(", "),unicodeWithSkin:$},A={onClickSkinToneButton:je,onEmojiClick:yt,onNavClick:tt,onNavKeydown:vt,onSearchKeydown:Ge,onSkinToneOptionsClick:Ie,onSkinToneOptionsFocusOut:ve,onSkinToneOptionsKeydown:xt,onSkinToneOptionsKeyup:ce,onSearchInput:we},U={calculateEmojiGridStyle:ye,updateOnIntersection:V},G=!0;r(()=>{Md(s,i,v,A,U,e,o,a,G),G=!1}),i.emojiVersion||di().then(w=>{w||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function w(){let S=!1,j=setTimeout(()=>{S=!0,i.message=i.i18n.loadingMessage},Zl);try{await i.database.ready(),i.databaseLoaded=!0}catch(H){console.error(H),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(j),S&&(S=!1,i.message="")}}i.database&&w()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${yr};`}),r(()=>{i.customEmoji&&i.database&&se()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==fi&&(i.groups=fi):i.groups!==ai&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=ai)}),r(()=>{async function w(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}w()}),r(()=>{i.skinTones=Array(yr).fill().map((w,S)=>cd(i.skinToneEmoji,S))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function w(){let{database:S}=i,j=(await Promise.all(ed.map(H=>S.getEmojiByUnicodeOrName(H)))).filter(Boolean);i.defaultFavoriteEmojis=j}i.databaseLoaded&&w()});function se(){let{customEmoji:w,database:S}=i,j=w||ui;S.customEmoji!==j&&(S.customEmoji=j)}r(()=>{async function w(){se();let{database:S,defaultFavoriteEmojis:j,numColumns:H}=i,Y=await S.getTopFavoriteEmoji(H),P=await Te(Ar([...Y,...j],N=>N.unicode||N.name).slice(0,H));i.currentFavorites=P}i.databaseLoaded&&i.defaultFavoriteEmojis&&w()});function ye(w){ud(w,o,()=>{{let S=getComputedStyle(e.rootElement),j=parseInt(S.getPropertyValue("--num-columns"),10),H=S.getPropertyValue("direction")==="rtl";i.numColumns=j,i.isRtl=H}})}function V(w){Ld(w,o,S=>{for(let{target:j,isIntersecting:H}of S)j.classList.toggle("onscreen",H)})}r(()=>{async function w(){let{searchText:S,currentGroup:j,databaseLoaded:H,customEmoji:Y}=i;if(!H)i.currentEmojis=[],i.searchMode=!1;else if(S.length>=Yl){let P=await xe(S);i.searchText===S&&(d(P),m(!0))}else{let{id:P}=j;if(P!==-1||Y&&Y.length){let N=await et(P);i.currentGroup.id===P&&(d(N),m(!1))}}}w()});let ke=()=>{Jn(()=>bd(e.tabpanelElement))};r(()=>{let{currentEmojis:w,emojiVersion:S}=i,j=w.filter(H=>H.unicode).filter(H=>xr(H)&&!gi.has(H.unicode));if(!S&&j.length)d(w),Jn(()=>Se(j));else{let H=S?w:w.filter(Qe);d(H),ke()}});function Se(w){gd(w,e.baselineEmoji,c)?ke():i.currentEmojis=[...i.currentEmojis]}function Qe(w){return!w.unicode||!xr(w)||gi.get(w.unicode)}async function Ve(w){let S=i.emojiVersion||await di();return w.filter(({version:j})=>!j||j<=S)}async function Te(w){return hd(w,i.emojiVersion||await di())}async function et(w){let S=w===-1?i.customEmoji:await i.database.getEmojiByGroup(w);return Te(await Ve(S))}async function xe(w){return Te(await Ve(await i.database.getEmojiBySearchQuery(w)))}r(()=>{}),r(()=>{function w(){let{searchMode:j,currentEmojis:H}=i;if(j)return[{category:"",emojis:H}];let Y=new Map;for(let P of H){let N=P.category||"",W=Y.get(N);W||(W=[],Y.set(N,W)),W.push(P)}return[...Y.entries()].map(([P,N])=>({category:P,emojis:N})).sort((P,N)=>i.customCategorySorting(P.category,N.category))}let S=w();y(S)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:w}=i;Pr(()=>{i.searchText=(w||"").trim(),i.activeSearchItem=-1})});function Ge(w){if(!i.searchMode||!i.currentEmojis.length)return;let S=j=>{Le(w),i.activeSearchItem=ci(j,i.activeSearchItem,i.currentEmojis)};switch(w.key){case"ArrowDown":return S(!1);case"ArrowUp":return S(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Le(w),Oe(i.currentEmojis[i.activeSearchItem].id)}}function tt(w){let{target:S}=w,j=S.closest(".nav-button");if(!j)return;let H=parseInt(j.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(Y=>Y.id===H)}function vt(w){let{target:S,key:j}=w,H=Y=>{Y&&(Le(w),Y.focus())};switch(j){case"ArrowLeft":return H(S.previousElementSibling);case"ArrowRight":return H(S.nextElementSibling);case"Home":return H(S.parentElement.firstElementChild);case"End":return H(S.parentElement.lastElementChild)}}async function Re(w){let S=await i.database.getEmojiByUnicodeOrName(w),j=[...i.currentEmojis,...i.currentFavorites].find(Y=>Y.id===w),H=j.unicode&&$(j,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(w),{emoji:S,skinTone:i.currentSkinTone,...H&&{unicode:H},...j.name&&{name:j.name}}}async function Oe(w){let S=Re(w);p("emoji-click-sync",S),p("emoji-click",await S)}function yt(w){let{target:S}=w;if(!S.classList.contains("emoji"))return;Le(w);let j=S.id.substring(4);Oe(j)}function ge(w){i.currentSkinTone=w,i.skinTonePickerExpanded=!1,l("skintone-button"),p("skin-tone-change",{skinTone:w}),i.database.setPreferredSkinTone(w)}function Ie(w){let{target:{id:S}}=w,j=S&&S.match(/^skintone-(\d)/);if(!j)return;Le(w);let H=parseInt(j[1],10);ge(H)}function je(w){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Le(w),Jn(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function xt(w){if(!i.skinTonePickerExpanded)return;let S=async j=>{Le(w),i.activeSkinTone=j};switch(w.key){case"ArrowUp":return S(ci(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return S(ci(!1,i.activeSkinTone,i.skinTones));case"Home":return S(0);case"End":return S(i.skinTones.length-1);case"Enter":return Le(w),ge(i.activeSkinTone);case"Escape":return Le(w),i.skinTonePickerExpanded=!1,l("skintone-button")}}function ce(w){if(i.skinTonePickerExpanded)switch(w.key){case" ":return Le(w),ge(i.activeSkinTone)}}async function ve(w){let{relatedTarget:S}=w;(!S||S.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function we(w){i.rawSearchText=w.target.value}return{$set(w){Zn(i,w)},$destroy(){n.abort()}}}function Cr(s){s instanceof bt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var fi,ai,Yl,yr,Pr,Xl,Zl,Jl,Ql,ed,Sr,td,wr,nd,li,di,gi,od,rd,ad,ld,dd,Jn,pd,fd,hi,mt,yd,xd,wd,$d,Qn,_r,ui,Zn,Od,Id,jd,zd,Mr,Nd,bt,Dr,Lr=ss(()=>{ri();fi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),ai=fi.slice(1),Yl=2,yr=6,Pr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;Xl={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},Zl=1e3,Jl="🖐️",Ql=8,ed=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Sr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',td=(s,t)=>s<t?-1:s>t?1:0,wr=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${Sr}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},nd=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};di=()=>(li||(li=new Promise(s=>Pr(()=>s(id())))),li),gi=new Map,od="️",rd="\uD83C",ad="‍",ld=127995,dd=57339;Jn=requestAnimationFrame,pd=typeof ResizeObserver=="function";fd="😀";yd=new WeakMap,xd=new WeakMap,wd=Symbol("un-keyed"),$d="replaceChildren"in Element.prototype;Qn=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);_r=new WeakMap;ui=[],{assign:Zn}=Object;Od="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Id="en",jd={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},zd=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Mr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Nd=`:host{--emoji-font-family:${Sr}}`,bt=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=zd+Nd,this.shadowRoot.appendChild(e),this._ctx={locale:Id,dataSource:Od,skinToneEmoji:Jl,customCategorySorting:td,customEmoji:null,i18n:jd,emojiVersion:null,...t};for(let n of Mr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Cr(this),this._cmp||(this._cmp=Rd(this.shadowRoot,this._ctx))}disconnectedCallback(){Cr(this),Qn(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new It({locale:t,dataSource:e}))}_dbFlush(){Qn(()=>this._dbCreate())}},Dr={};for(let s of Mr)Dr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties(bt.prototype,Dr);customElements.get("emoji-picker")||customElements.define("emoji-picker",bt)});var Rr={};qr(Rr,{Database:()=>It,Picker:()=>bt});var Or=ss(()=>{Lr();ri()});var yn=globalThis,xn=yn.ShadowRoot&&(yn.ShadyCSS===void 0||yn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,is=Symbol(),$i=new WeakMap,Bt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==is)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(xn&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=$i.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&$i.set(e,t))}return t}toString(){return this.cssText}},ki=s=>new Bt(typeof s=="string"?s:s+"",void 0,is),st=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,o,i)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Bt(e,s,is)},Ti=(s,t)=>{if(xn)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=yn.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,s.appendChild(n)}},os=xn?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return ki(e)})(s):s;var{is:Yr,defineProperty:Xr,getOwnPropertyDescriptor:Zr,getOwnPropertyNames:Jr,getOwnPropertySymbols:Qr,getPrototypeOf:ea}=Object,wn=globalThis,Ei=wn.trustedTypes,ta=Ei?Ei.emptyScript:"",na=wn.reactiveElementPolyfillSupport,Ht=(s,t)=>s,rs={toAttribute(s,t){switch(t){case Boolean:s=s?ta:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ci=(s,t)=>!Yr(s,t),_i={attribute:!0,type:String,converter:rs,reflect:!1,useDefault:!1,hasChanged:Ci};Symbol.metadata??=Symbol("metadata"),wn.litPropertyMetadata??=new WeakMap;var Ne=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_i){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&Xr(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:i}=Zr(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_i}static _$Ei(){if(this.hasOwnProperty(Ht("elementProperties")))return;let t=ea(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ht("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ht("properties"))){let e=this.properties,n=[...Jr(e),...Qr(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(os(o))}else t!==void 0&&e.push(os(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ti(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:rs).toAttribute(e,n.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:rs;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,n,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??Ci)(i,e)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:i},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ne.elementStyles=[],Ne.shadowRootOptions={mode:"open"},Ne[Ht("elementProperties")]=new Map,Ne[Ht("finalized")]=new Map,na?.({ReactiveElement:Ne}),(wn.reactiveElementVersions??=[]).push("2.1.2");var ls=globalThis,Pi=s=>s,$n=ls.trustedTypes,Si=$n?$n.createPolicy("lit-html",{createHTML:s=>s}):void 0,ds="$lit$",Be=`lit$${Math.random().toFixed(9).slice(2)}$`,cs="?"+Be,sa=`<${cs}>`,rt=document,Ut=()=>rt.createComment(""),Wt=s=>s===null||typeof s!="object"&&typeof s!="function",hs=Array.isArray,Oi=s=>hs(s)||typeof s?.[Symbol.iterator]=="function",as=`[ 	
\f\r]`,Ft=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ai=/-->/g,Mi=/>/g,it=RegExp(`>|${as}(?:([^\\s"'>=/]+)(${as}*=${as}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Di=/'/g,Li=/"/g,Ii=/^(?:script|style|textarea|title)$/i,ps=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),h=ps(1),oe=ps(2),uc=ps(3),He=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),Ri=new WeakMap,ot=rt.createTreeWalker(rt,129);function ji(s,t){if(!hs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Si!==void 0?Si.createHTML(t):t}var zi=(s,t)=>{let e=s.length-1,n=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Ft;for(let a=0;a<e;a++){let l=s[a],c,p,u=-1,b=0;for(;b<l.length&&(r.lastIndex=b,p=r.exec(l),p!==null);)b=r.lastIndex,r===Ft?p[1]==="!--"?r=Ai:p[1]!==void 0?r=Mi:p[2]!==void 0?(Ii.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=it):p[3]!==void 0&&(r=it):r===it?p[0]===">"?(r=o??Ft,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?it:p[3]==='"'?Li:Di):r===Li||r===Di?r=it:r===Ai||r===Mi?r=Ft:(r=it,o=void 0);let d=r===it&&s[a+1].startsWith("/>")?" ":"";i+=r===Ft?l+sa:u>=0?(n.push(c),l.slice(0,u)+ds+l.slice(u)+Be+d):l+Be+(u===-2?a:d)}return[ji(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Kt=class s{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let i=0,r=0,a=t.length-1,l=this.parts,[c,p]=zi(t,e);if(this.el=s.createElement(c,n),ot.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=ot.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(ds)){let b=p[r++],d=o.getAttribute(u).split(Be),m=/([.?@])?(.*)/.exec(b);l.push({type:1,index:i,name:m[2],strings:d,ctor:m[1]==="."?Tn:m[1]==="?"?En:m[1]==="@"?_n:lt}),o.removeAttribute(u)}else u.startsWith(Be)&&(l.push({type:6,index:i}),o.removeAttribute(u));if(Ii.test(o.tagName)){let u=o.textContent.split(Be),b=u.length-1;if(b>0){o.textContent=$n?$n.emptyScript:"";for(let d=0;d<b;d++)o.append(u[d],Ut()),ot.nextNode(),l.push({type:2,index:++i});o.append(u[b],Ut())}}}else if(o.nodeType===8)if(o.data===cs)l.push({type:2,index:i});else{let u=-1;for(;(u=o.data.indexOf(Be,u+1))!==-1;)l.push({type:7,index:i}),u+=Be.length-1}i++}}static createElement(t,e){let n=rt.createElement("template");return n.innerHTML=t,n}};function at(s,t,e=s,n){if(t===He)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,i=Wt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=at(s,o._$AS(s,t.values),o,n)),t}var kn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??rt).importNode(e,!0);ot.currentNode=o;let i=ot.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new $t(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Cn(i,this,t)),this._$AV.push(c),l=n[++a]}r!==l?.index&&(i=ot.nextNode(),r++)}return ot.currentNode=rt,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},$t=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=at(this,t,e),Wt(t)?t===x||t==null||t===""?(this._$AH!==x&&this._$AR(),this._$AH=x):t!==this._$AH&&t!==He&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Oi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==x&&Wt(this._$AH)?this._$AA.nextSibling.data=t:this.T(rt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Kt.createElement(ji(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new kn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(t){let e=Ri.get(t.strings);return e===void 0&&Ri.set(t.strings,e=new Kt(t)),e}k(t){hs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let i of t)o===e.length?e.push(n=new s(this.O(Ut()),this.O(Ut()),this,this.options)):n=e[o],n._$AI(i),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=Pi(t).nextSibling;Pi(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},lt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(t,e=this,n,o){let i=this.strings,r=!1;if(i===void 0)t=at(this,t,e,0),r=!Wt(t)||t!==this._$AH&&t!==He,r&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=at(this,a[n+l],e,l),c===He&&(c=this._$AH[l]),r||=!Wt(c)||c!==this._$AH[l],c===x?t=x:t!==x&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}r&&!o&&this.j(t)}j(t){t===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Tn=class extends lt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===x?void 0:t}},En=class extends lt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==x)}},_n=class extends lt{constructor(t,e,n,o,i){super(t,e,n,o,i),this.type=5}_$AI(t,e=this){if((t=at(this,t,e,0)??x)===He)return;let n=this._$AH,o=t===x&&n!==x||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==x&&(n===x||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Cn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){at(this,t)}},Ni={M:ds,P:Be,A:cs,C:1,L:zi,R:kn,D:Oi,V:at,I:$t,H:lt,N:En,U:_n,B:Tn,F:Cn},ia=ls.litHtmlPolyfillSupport;ia?.(Kt,$t),(ls.litHtmlVersions??=[]).push("3.3.3");var Pn=(s,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let i=e?.renderBefore??null;n._$litPart$=o=new $t(t.insertBefore(Ut(),i),i,void 0,e??{})}return o._$AI(s),o};var us=globalThis,Ee=class extends Ne{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return He}};Ee._$litElement$=!0,Ee.finalized=!0,us.litElementHydrateSupport?.({LitElement:Ee});var oa=us.litElementPolyfillSupport;oa?.({LitElement:Ee});(us.litElementVersions??=[]).push("4.2.2");var kt="mydashlight",_c=`/api/${kt}/pair`,Cc=`/api/${kt}/pair/poll`,Pc=`/${kt}`,Vt="pair";function Bi(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function fs(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function Hi(s){let t=new URLSearchParams(s);return t.has(Vt)?fs(t.get(Vt)??""):null}function ra(s){if(s<60)return"just now";let t=Math.round(s/60);return`${t} minute${t===1?"":"s"} ago`}var Gt=class extends Ee{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let n=await this.connection.sendMessagePromise({type:`${kt}/pair/check`,code:e});n.found?(this.waiting=n,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(n){this.error=this.message(n),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${kt}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let n=e?.code;return n==="unauthorized"?"Only a Home Assistant admin can pair a screen.":n==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":n==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return h`<form @submit=${o=>{o.preventDefault();let i=fs(this.typed);i&&this.check(i)}}>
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
      <p class="code">${Bi(e.code??"")}</p>
      ${o?h`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:x}
      <p>
        A screen at ${e.address} asked ${ra(e.age??0)}. Check the code matches the one on the screen. It will be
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
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,h`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};Gt.styles=st`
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
  `,Gt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",Gt);function O(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function Fe(s){let t=Math.floor(Math.round(s)/60)%24;return`${O(s)} ${t<12?"AM":"PM"}`}function Ui(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function Tt(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function Sn(s){return s?`${Tt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function gs(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var aa=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),la=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),da=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),ca=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function qt(s){return new Date(`${s}T12:00:00Z`)}function Ce(s){let t=qt(s);return`${aa.format(t)}, ${da.format(t)}`}function Et(s){return ca.format(qt(s))}function re(s){return la.format(qt(s))}function Ae(s,t){return Math.round((qt(t).getTime()-qt(s).getTime())/864e5)}function Yt(s,t=new Date){let e=ha(s);if(!e)return Yt("UTC",t);let n=e.formatToParts(t),o=i=>n.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var Fi=new Map;function ha(s){let t=Fi.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return Fi.set(s,t),t}function ms(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let o=Yt(e,s),i=Yt(e,t).date;return o.date===i?`at ${Fe(o.minutes)}`:`on ${re(o.date)} at ${Fe(o.minutes)}`}var J=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function Vi(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Gi(s){let t=(s??"").trim(),e=o=>{let i=o.exec(t);return i?(t=t.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var Xe="mydashlight",pa=7,bs=3e4,Wi=3e4;function An(s){if(s instanceof J)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new J(String(t.code??"error"),t.message)}return typeof s=="number"?new J("connection_lost","Lost the connection to Home Assistant."):new J("error",String(s))}function Ki(s,t){return new Promise((e,n)=>{let o=setTimeout(()=>n(new J("timeout","Home Assistant didn’t answer.")),t);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),n(i)})})}var Xt=class{constructor(t,e,n,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.type=e,this.onMessage=n,this.onFailed=o,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},Mn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new J("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new Xt(this.conn,`${Xe}/rides/subscribe`,t=>{t.plan?this.emit(t.plan):this.fail(new J("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},bs),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await Ki(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_plan",service_data:{days:pa},return_response:!0}),Wi);this.emit(t.response)}catch(t){this.fail(An(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e})}catch(n){throw An(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e,return_response:!0})}catch(o){throw An(o)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,o,i){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:o,alike:i}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,o,i){return this.call("set_ride",i===void 0?{event:t,side:e,driver:n,scope:o}:{event:t,side:e,driver:n,scope:o,stay:i})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:gs(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:gs(e),scope:n})}setTakeAlong(t,e,n,o="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:o})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,o,i){return this.call("set_people",{event:t,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:n,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(t){let e=!1,n=!1,o=async()=>{try{let a=await Ki(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_chores",service_data:{},return_response:!0}),Wi);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},i=new Xt(this.conn,`${Xe}/chores/subscribe`,a=>{e||(n=!0,t(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},bs);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(t){let e=!1,n=!1,o=new Xt(this.conn,`${Xe}/lunch/subscribe`,r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});o.open();let i=setInterval(()=>{o.live||o.open()},bs);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,o){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:o})}async setChoreDone(t,e,n,o){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e})}catch(n){throw An(n)}}};var qi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Dn=s=>(...t)=>({_$litDirective$:s,values:t}),_t=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:ua}=Ni,Yi=s=>s;var vs=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t,Zi=s=>s?._$litType$?.h!=null;var Xi=()=>document.createComment(""),Ue=(s,t,e)=>{let n=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=n.insertBefore(Xi(),o),r=n.insertBefore(Xi(),o);e=new ua(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let c=Yi(l).nextSibling;Yi(n).insertBefore(l,o),l=c}}}return e},Ze=(s,t,e=s)=>(s._$AI(t,e),s),fa={},Zt=(s,t=fa)=>s._$AH=t,Jt=s=>s._$AH,Ln=s=>{s._$AR(),s._$AA.remove()},Ji=s=>{s._$AR()};var Qi=s=>Zi(s)?s._$litType$.h:s.strings,eo=Dn(class extends _t{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[t]){let e=vs(this.it)?Qi(this.it):null,n=vs(t)?Qi(t):null;if(e!==null&&(n===null||e!==n)){let o=Jt(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=Pn(x,r),i.setConnected(!1),this.et.set(e,i)}Zt(i,[o]),Ue(i,void 0,o)}if(n!==null){if(e===null||e!==n){let o=this.et.get(n);if(o!==void 0){let i=Jt(o).pop();Ji(s),Ue(s,void 0,i),Zt(s,[i])}}this.it=t}else this.it=void 0;return this.render(t)}});var to=(s,t,e)=>{let n=new Map;for(let o=t;o<=e;o++)n.set(s[o],o);return n},Pe=Dn(class extends _t{constructor(s){if(super(s),s.type!==qi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let o=[],i=[],r=0;for(let a of s)o[r]=n?n(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let o=Jt(s),{values:i,keys:r}=this.dt(t,e,n);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],c,p,u=0,b=o.length-1,d=0,m=i.length-1;for(;u<=b&&d<=m;)if(o[u]===null)u++;else if(o[b]===null)b--;else if(a[u]===r[d])l[d]=Ze(o[u],i[d]),u++,d++;else if(a[b]===r[m])l[m]=Ze(o[b],i[m]),b--,m--;else if(a[u]===r[m])l[m]=Ze(o[u],i[m]),Ue(s,l[m+1],o[u]),u++,m--;else if(a[b]===r[d])l[d]=Ze(o[b],i[d]),Ue(s,o[u],o[b]),b--,d++;else if(c===void 0&&(c=to(r,d,m),p=to(a,u,b)),c.has(a[u]))if(c.has(a[b])){let y=p.get(r[d]),$=y!==void 0?o[y]:null;if($===null){let k=Ue(s,o[u]);Ze(k,i[d]),l[d]=k}else l[d]=Ze($,i[d]),Ue(s,o[u],$),o[y]=null;d++}else Ln(o[b]),b--;else Ln(o[u]),u++;for(;d<=m;){let y=Ue(s,l[m+1]);Ze(y,i[d]),l[d++]=y}for(;u<=b;){let y=o[u++];y!==null&&Ln(y)}return this.ut=r,Zt(s,l),He}});var Rn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function te(s){return Rn[(s%Rn.length+Rn.length)%Rn.length]}var On="#23272E",ys="35,39,46";function Ct(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function so(s,t,e){let n=[],o={};for(let i of s.outside?.days[t.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||t.from!=null&&i.end<=t.from)continue;let a=Ct(s,i.feed);for(let l of r){let c=`outside|${i.feed}|${i.key}|${l}`;n.push(ga(i,c,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:c})}}return{events:n,items:o}}function ga(s,t,e,n){let o={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function io(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(o=>e.includes(o)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function In(s,t,e,n){return s?.outside?.days[t]?.find(o=>o.feed===e&&o.key===n)??null}function Qt(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function no(s,t,e){let n=t?s.was_date:s.date,o=t?s.was_start:s.start,i=e?`${re(n)} `:"";return o==null?re(n):`${i}${O(o)}`}function oo(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${no(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${no(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function ro(s){let t=[s.date!==s.was_date?`${re(s.date)} ${s.start==null?"":O(s.start)}`.trim():s.start==null?"":O(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var xs=3,sn=36,ws=12,$s=8,ao=30,Me=16,en=100,Pt=60,ma=120,lo=44,co=20,ba=45,va=30,ho=20,Ps=10,jn=30,Ss=10,ya=150,xa=150,Nn=1;function yo(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??sn}function wa(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var $a=26,xo=4;function Ds(s,t){let e=Math.max(ya,xa/Nn);return Math.ceil(Pt+Math.max(0,s-1)*Ps+jn+Math.max(0,t-1)*Ss+e*(s+Nn*t))}function ue(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function Q(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function wo(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let o=e.filter(r=>r!==n),i=ue(s);return o.length&&(t.own!=null||o.some(r=>i.includes(r)))?o:null}function fe(s){return new Map(ue(s).map((t,e)=>[t,te(e)]))}function pe(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function ae(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function Ls(s,t){return t==="none"?"Not needed":Q(s).includes(t)?ae(s,t):t}function ka(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${O(s.leave_by)}`:""}function Bn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${O(s.end)}`;if(s.end>=1440)return`From ${O(s.start)}`}return`${O(s.start)}–${O(s.end)}`}function St(s,t){return t.own?ae(s,t.own):pe(s,t.kid)}var De={color:On,rgb:ys,ink:On};function $o(s,t){return t.own?De:fe(s).get(t.kid)??te(0)}function Ta(s,t){let e=ue(s);return t.along.map(n=>e.includes(n)?pe(s,n):ae(s,n))}function At(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Ea(s,t){let e=ue(s),n=Q(s).filter(a=>t.includes(a)),o=e.filter(a=>t.includes(a)),i=e.length>1&&o.length===e.length;if(i&&n.length===Q(s).length)return"Everyone";let r=[...n.map(a=>ae(s,a)),...i?["the kids"]:o.map(a=>pe(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function _a(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function zn(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function ks(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(zn(t,n.from)),e.push(zn(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(zn(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Ca(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],o=-1/0,i=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=o&&(i(),o=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),t}function Pa(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.t)return o.t===n.t?n.y:Math.round(n.y+(t-n.t)/(o.t-n.t)*(o.y-n.y))}return s[s.length-1].y}function Sa(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.y)return o.y===n.y?n.t:n.t+(t-n.y)/(o.y-n.y)*(o.t-n.t)}return s[s.length-1].t}function ko(s,t){return Pa(s.anchors,t)}function Rs(s,t){return Sa(s.anchors,t)}function Aa(s,t){let e=ue(s),n=Q(s),o=Math.max(t,Ds(e.length,n.length)),r=(o-Pt-Math.max(0,e.length-1)*Ps-jn-Math.max(0,n.length-1)*Ss)/(e.length+Nn*n.length||1),a=Math.floor(r),l=Math.floor(r*Nn),c=s.whole_week??s.days,p=new Map;for(let y of c)for(let $ of y.events)for(let k of $.own?$.along:[$.kid]){let f=p.get(k)??[];f.some(v=>v.event_id===$.event_id&&v.calendar_id===$.calendar_id)||f.push($),p.set(k,f)}let u=fe(s),b=[],d=Pt;e.forEach((y,$)=>{let k=p.get(y)??[],f=s.days.some(v=>v.events.some(A=>A.kid===y&&(A.sides.includes("drop")&&A.drop===""||A.sides.includes("pick")&&A.pick==="")));b.push({id:y,kind:"kid",x:d,w:a,name:pe(s,y),dot:u.get(y).color,rgb:u.get(y).rgb,sub:f?"Needs a ride":`${k.length} this week`,subWarn:f}),d+=a+($<e.length-1?Ps:0)});let m=d+jn/2;return d+=jn,n.forEach((y,$)=>{let k=0,f=0;for(let v of c){let A=v.drivers[y];A&&(k+=A.outings.length,f+=A.drive??0)}b.push({id:y,kind:"driver",x:d,w:l,name:ae(s,y),dot:On,rgb:ys,sub:`${k} ${k===1?"trip":"trips"} this week · ${Tt(f)} driving`,subWarn:!1}),d+=l+($<n.length-1?Ss:0)}),{columns:b,sepX:m,width:o}}function Ma(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(t.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function po(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${O(s.start)}`:e||!t?`${s.title} until ${O(s.end)}`:`${s.title} ${O(s.start)}–${O(s.end)}`}function Os(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Is(s,t){let e=Ae(t,s);return e===0?"Today":e===1?"Tomorrow":""}function ne(s,t=0){return s==null||!Number.isFinite(s)?t:s}var As=null;function To(s){As=s}var tn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',Je={title:`800 14.5px ${tn}`,time:`400 12px ${tn}`,line:`600 12px ${tn}`,stop:`400 12px ${tn}`,lead:`700 13px ${tn}`};function Da(s,t,e){let n=Math.max(8,Math.floor(t/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=n?i+=1+a:(o++,i=a);i>n;)o++,i-=n}return o}function La(s,t,e,n){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,c=n(l,e);if(c==null)return null;if(c<=t){r=l;continue}r&&i++;let p=n(a,e);if(p==null)return null;p>t&&(i+=Math.ceil(p/t)-1),r=a}return i}function ct(s,t,e=7,n){if(n&&As){let o=La(s,t-.5,n,As);if(o!=null)return o}return Da(s,t,e)}var Eo=25,Ra=15,_o=3;function uo(s){return Math.max(0,Math.min(_o,Math.floor((s-Eo)/Ra)))}var Oa=Eo+2,Ts=5,Es=6,_s=14;function Ms(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function fo(s){let t=s.home??"Home";if(!Ms(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Cs(s,t,e,n){let o=t.drivers[e],i=o?.home;if(!i)return s;let r=n==null?void 0:o.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var nn="🚗";function go(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var mo={muted:0,normal:1,pending:2,problem:3};function Ia(s){let{drop:t,pick:e}=s,n=t?go(t.text,"drop"):null,o=e?go(e.text,"pick"):null;if(t&&!n||e&&!o||!n&&!o)return s;let i=[t,e].reduce((l,c)=>c&&(mo[c.tone]??1)>(mo[l]??1)?c.tone:l,(t??e).tone);if(n==="needed"&&o==="needed")return{drop:{text:`${nn} No rides yet`,tone:i},pick:null};if(n&&o&&n!=="needed"&&o!=="needed"&&n.who===o.who&&!n.extra&&!o.extra){let l=`${nn} ${n.who}${n.stays?" stays":""}`;return!n.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!n.at||!o.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,c)=>l==="needed"?`${c} needed`:`${c}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${nn} ${a.join(" · ")}`,tone:i},pick:null}}function ja(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var za=5,Na=13;function Ba(s,t,e={}){let n=e.clash?4:2,o=t-n-13-9,i=n+2*za;i+=ct(s.title,o-(e.noted?Na:0),9,Je.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+ct(r,o,6.6,s.inline?Je.line:Je.time)*16,s.drop&&!s.inline&&(i+=1+ct(s.drop.text,o,7,Je.line)*16),s.pick&&(i+=2+ct(s.pick.text,o,7,Je.line)*16),s.flag&&(i+=2+ct(s.flag.text,o,7,Je.line)*16),Math.ceil(i)+1}function bo(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function vo(s,t,e="Home"){let n=o=>o.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var Ha=15;function Fa(s,t,e="",n=0){let o=s.reduce((r,a)=>r+ct(a,t-20,7,Je.stop),0);return 12+(e?ct(e,t-20-n*Ha,7.5,Je.lead):1)*16+s.length+o*16+1}function Co(s,t,e,n){let o=t==="compact",{columns:i,sepX:r,width:a}=Aa(s,e),l=new Map(i.map(f=>[f.id,f])),c=ue(s),p=Q(s),u=[...c,...p],b=fe(s),d=_a(s),m=f=>pe(s,f),y=f=>ae(s,f),$={mode:t,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},k=0;return s.days.forEach((f,v)=>{let A=v*1440,U=so(s,f,c),G=U.events.length?{...f,events:[...f.events,...U.events],kids:Object.fromEntries([...new Set([...Object.keys(f.kids),...Object.keys(U.items)])].map(g=>[g,{name:f.kids[g]?.name??pe(s,g),items:[...f.kids[g]?.items??[],...U.items[g]??[]]}]))}:f,se=new Map(G.events.map(g=>[g.id,g])),ye=g=>g&&se.has(g)?{day:f.date,event:g}:null,V=Os(f),ke=f.events.length,Se=Is(f.date,n.date),Qe=Ce(f.date),Ve=(ke?`${ke} ${ke===1?"activity":"activities"}${f.done?" left":""}`:f.done?"All done for today":"Nothing scheduled")+(V?` · ${V} to sort out`:""),Te=Xa(s,f,b,a,a-wa(Qe,Se,Ve));$.dayHeads.push({date:f.date,y:k,label:Qe,tag:Se,sub:Ve,warn:V>0,h:sn+(Te&&Te.h?Te.h+xo+2:0),allDay:Te?.chips??[],inline:Te?.inline??0}),$.anchors.push({t:A,y:k});let et=$.dayHeads[$.dayHeads.length-1],xe=k+et.h+ws,Ge=p.flatMap(g=>f.drivers[g]?.outings??[]);if(!ke&&!Ge.length&&!U.events.length){$.empties.push({key:f.date,y:xe,text:f.done?"Nothing else today":"Nothing planned"}),k=xe+40,$.anchors.push({t:A+1439,y:k});return}let tt=(g,C,D=g.kid)=>{let T=!!g.own&&D===g.own,R=!!g.own&&D!==g.own,_=T?y(D):m(D),F=R?{drop:{text:`${C?`${nn} `:""}With ${y(g.own)}`,tone:g.attending===!1?"muted":"normal"},pick:null}:C&&!g.own&&!g.outside?Ia(g.lines):g.lines,z=T?Ta(s,g):[],I=(g.takes!=null?`${g.takes} min, any time ${O(g.start)}–${O(g.end)}`:Bn(g)+(g.arrive_by!=null?` · arrive ${O(g.arrive_by)}`:"")+ka(g))+(z.length?` · with ${At(z)}`:""),ze=Qt(s,g);return{who:_,mine:T,title:g.outside?g.title:Ma(g.title,_),time:I,drop:F.drop,pick:F.pick,inline:C&&ja(F,g.attending===!1),flag:ze?oo(ze):null}},vt=(g,C,D,T)=>Ba(tt(g,!0,D),C,{noted:!!g.notes,clash:T}),Re=(g,C,D,T,R,_,F,z=g.kid)=>{let I=tt(g,F,z),ze=I.mine?De:b.get(z)??te(0),qe=I.who,E={drop:I.drop,pick:I.pick};return{key:`${f.date}|card|${g.id}`+(g.own?`|${z}`:""),x:C,y:D,w:T,h:R,target:{day:f.date,event:g.id},event:g,color:ze,kidName:qe,clash:_,stayed:!g.own&&g.stay&&p.includes(g.drop),skipped:g.attending===!1,title:I.title,time:I.time,drop:E.drop,pick:E.pick,showDrop:!!E.drop&&(F||R>=56),showPick:!!E.pick&&(F||R>=74),wrap:F,inline:I.inline,flag:I.flag??null,outside:!!g.outside,aria:`${qe}, ${g.title} ${g.takes!=null?`any time from ${O(g.start)} to ${O(g.end)}`:Bn(g).replace("–"," to ")}. `+(g.attending===!1&&!E.drop?"Not attending. ":"")+[E.drop,E.pick].filter(q=>!!q).map(q=>q.text).join(". ")}},Oe=g=>{let C=f.rides[g];return C?(f.drivers[C.driver]?.segments??[]).filter(T=>T.type!=="home"&&T.kids.includes(C.kid)&&ne(T.start)>=ne(C.start)&&ne(T.end)<=ne(C.end)):[]},yt=g=>{let C=f.rides[g];if(!C)return null;let D=C.serves.find(T=>se.get(T)?.kid===C.kid);return ye(D??C.serves[0])},ge=(g,C)=>{if(C.event)return C;let D=f.events.find(T=>T.own&&T.own!==g&&T.along.includes(g)&&T.title===C.title);return D?{...C,title:`${C.title} with ${y(D.own)}`}:C},Ie=g=>{if(g.takes==null)return[g.start,g.end];let C=g.planned??g.start;return[C,C+g.takes]},je=new Map;for(let g of f.issues)g.level!=="problem"||!g.event||(g.kind==="late"&&je.set(g.event,`${Math.round(ne(g.minutes))} min late`),g.kind==="waiting"&&je.set(`${g.event}|pick`,`Waits ${Math.round(ne(g.minutes))} min`));if(!o){let g=1/0,C=-1/0;for(let E of G.events)E.start<=0&&E.end>=1440||(E.start>0?g=Math.min(g,E.start-20,E.arrive_by!=null?E.arrive_by-10:1/0):g=Math.min(g,E.end-30),E.end<1440?C=Math.max(C,E.end+20):C=Math.max(C,E.start+30));for(let E of Ge)E.start!=null&&(g=Math.min(g,E.start)),E.end!=null&&(C=Math.max(C,E.end));let D=f.from;D!=null&&Number.isFinite(g)&&g<D+60?g=D-15:f.date===n.date&&Number.isFinite(g)&&n.minutes>g-60&&n.minutes<C&&(g=Math.min(g,n.minutes-15));let T=Number.isFinite(g)?Math.floor((g-5)/30)*30:900,R=Math.max(Number.isFinite(C)?Math.ceil((C+5)/30)*30:960,T+60),_=E=>D!=null&&ne(E)<=T,F=E=>D!=null&&ne(E)<T,z=Wa(Ua(G,p,Ie,f.date===n.date?n.minutes:null),T,R),I=E=>Math.round(xe+Ka(Math.max(T,Math.min(R,E))-T,z,T));$.anchors.push({t:A+T,y:I(T)});for(let E of z)$.anchors.push({t:A+E.from,y:I(E.from)},{t:A+E.to,y:I(E.to)}),$.folds.push({key:`${f.date}|fold|${E.from}`,y:I(E.from),h:I(E.to)-I(E.from),from:E.from,to:E.to,label:Va(E.to-E.from)});$.anchors.push({t:A+R,y:I(R)});let ze=(E,q)=>z.some(ee=>q?E>=ee.from&&E<=ee.to:E>ee.from&&E<ee.to);for(let E of c){let q=l.get(E),ee=b.get(E),Ye=(G.kids[E]?.items??[]).filter(M=>M.start!=null&&M.end!=null&&!_(M.end)).map(M=>({item:M,s:ne(M.start),en:ne(M.end)})),me=[];for(let M of Ca(Ye)){let B=q.w/M.cols,K=Math.round(q.x+M.col*B),X=Math.round(B-(M.cols>1?4:0)),le=I(M.s),Z=M.item;if(Z.type==="act"){let $e=se.get(Z.event??"");if(!$e)continue;let vn=Math.max(30,I(M.en)-le),wt=Re($e,K,le,X,vn,Z.clash,!1,E);if(wt.layer=en,wt.cut=F(M.s),$.cards.push(wt),$e.arrive_by!=null&&$e.start-$e.arrive_by>=5&&!wt.cut){let ns=I($e.arrive_by),wi={key:`${f.date}|prep|${$e.id}`,x:K,y:ns,w:X,h:le-ns+Me,color:ee,label:`Arrive by ${O($e.arrive_by)}`,layer:en-1};$.preps.push(wi),me.push({s:$e.arrive_by,en:M.en,top:ns,bottom:le+vn,x:K,w:X,prep:wi,card:wt})}else me.push({s:M.s,en:M.en,top:le,bottom:le+vn,x:K,w:X,card:wt});let yi=je.get($e.id);yi&&$.marks.push({key:`${f.date}|late|${$e.id}`,x:K+X-4,y:le+4,text:yi,right:!0});let xi=je.get(`${$e.id}|pick`);xi&&$.marks.push({key:`${f.date}|wait|${$e.id}`,x:K+4,y:le+vn+2,text:xi,right:!1});continue}let ie=f.rides[Z.ride??-1];if(!ie)continue;let de=Math.max(22,I(M.en)-le),nt=ks(Oe(ie.index),Cs(d,f,ie.driver,ie.start??void 0)),Nt=y(ie.driver),bi={key:`${f.date}|ride|${ie.index}`,x:K,y:le,w:X,h:de,target:yt(ie.index),l1:`${ie.own?"In":"Along in"} ${Nt}’s car`,l2:nt.join(" → "),show2:uo(de)>0,lines2:uo(de),dashed:!ie.own,clash:Z.clash,aria:`${m(E)} ${ie.own?"in":"riding along in"} ${Nt}’s car, ${O(ne(ie.start))} to ${O(ne(ie.end))}: ${nt.join(" to ")}`};$.rides.push(bi);let vi=l.get(ie.driver),ts=null;vi&&(ts={key:`${f.date}|band|${ie.index}`,x:K+X,y:le,w:Math.max(0,vi.x+8-(K+X)),h:de,color:ee},$.bands.push(ts)),me.push({s:M.s,en:M.en,top:le,bottom:le+de,x:K,w:X,ride:bi,band:ts})}let bn=M=>M.ride?.layer??(M.prep?en-1:en),zt=(M,B,K,X)=>{K>Me&&$.links.push({key:`${M.key}|link`,x:M.x,y:B,w:M.w,h:K,color:ee,layer:X})},L=(M,B)=>{if(!(B.x<M.x||B.x+B.w>M.x+M.w)&&(M.x=B.x,M.w=B.w,M.ride.x=B.x,M.ride.w=B.w,M.band)){let K=M.band.x+M.band.w;M.band.x=B.x+B.w,M.band.w=Math.max(0,K-M.band.x)}},he=new Set;for(let M of[...me].sort((B,K)=>K.s-B.s)){let B=M.ride;if(!B)continue;let K=me.filter(Z=>Z!==M&&Z.s>=M.en&&Z.s-M.en<=ao&&Z.top>=M.bottom).sort((Z,ie)=>Z.s-ie.s||Z.top-ie.top)[0];if(!K)continue;he.add(M),L(M,K);let X=bn(K),le=K.top-M.bottom;zt(B,M.bottom,le+Me,X-1),B.layer=X-(le>0?2:1),B.h+=Me,B.tuckBottom=Me}for(let M of[...me].sort((B,K)=>B.s-K.s)){let B=M.ride;if(!B||he.has(M))continue;let K=me.filter(Z=>Z!==M&&Z.en<=M.s&&M.s-Z.en<=ao&&Z.bottom<=M.top&&(Z.card||Z.ride?.layer!=null)).sort((Z,ie)=>ie.en-Z.en||ie.bottom-Z.bottom)[0];if(!K)continue;L(M,K);let X=K.ride?.layer??en,le=M.top-K.bottom;zt(B,K.bottom-Me,le+Me,X-1),B.layer=X-(le>0?2:1),B.y-=Me,B.h+=Me,B.tuckTop=Me}}for(let E of p){let q=l.get(E),ee=f.drivers[E];if(!ee)continue;let Ye=[],me=null;for(let L of ee.segments)if(!(L.start==null||L.end==null)){if(L.type==="home"){me=null;continue}if(L.type==="stay"){me=null,Ye.push({type:"stay",g:L,s:L.start,en:L.end});continue}me&&me.en===L.start?(me.en=L.end,me.legs.push(L)):(me={type:"trip",s:L.start,en:L.end,legs:[L]},Ye.push(me))}let bn=new Set,zt=(L,he,M,B)=>{bn.add(L.id);let K=I(he),X=Re(L,q.x+8,K,q.w-16,Math.max(30,I(M)-K),!1,!1,E);X.cut=F(he),B&&X.drop?.tone==="normal"&&(X.drop=null,X.showDrop=!1),$.cards.push(X)};for(let L of Ye){if(_(L.en))continue;let he=I(L.s),M=Math.max(24,I(L.en)-he);if(L.type==="stay"){let de=se.get(L.g.event??L.g.serves??"");if(de?.own===E){zt(de,L.s,L.en,!0);continue}let nt=de?b.get(de.kid)??te(0):te(0),Nt=L.g.kids.map(m);$.stays.push({cut:F(L.s),key:`${f.date}|stay|${E}|${L.s}`,x:q.x+8,y:he,w:q.w-16,h:M,target:ye(de?.id),color:nt,l1:de?`At ${de.title} with ${m(de.kid)}`:"Staying",l2:`until ${O(L.en)}`+(Nt.length?` · ${Nt.join(" and ")} too`:"")});continue}let B=L.legs[0],K=L.legs[L.legs.length-1],X=[];for(let de of L.legs)for(let nt of de.kids)X.includes(nt)||X.push(nt);let le=K.type==="drive"&&K.to==="home",Z=Cs(d,f,E,L.s),ie=ks(L.legs,Z);$.trips.push({key:`${f.date}|trip|${E}|${L.s}`,x:q.x+8,y:he,w:q.w-16,h:M,target:ye(L.legs.find(de=>de.serves)?.serves),l1:B.type==="drive"&&B.from==="home"?`Leave ${O(L.s)}`:`From ${zn(d,B.from??B.place)} ${O(L.s)}`,l2:ie.join(" → "),show2:M>=36,l3:le?`${Z.get("home")??"Home"} ${O(L.en)}`:"",show3:le&&M>=62,stops:null,kids:X.map(de=>(b.get(de)??te(0)).color),bad:L.legs.some(de=>de.overlaps_busy),aria:`${y(E)} drives ${ie.join(" to ")}, ${O(L.s)} to ${O(L.en)}`})}for(let L of ee.segments)if(!(!L.overlaps_busy||L.start==null||L.end==null))for(let he of ee.busy){let M=Math.max(L.start,he.start),B=Math.min(L.end,he.end);B<=M||_(B)||$.overlaps.push({key:`${f.date}|overlap|${E}|${M}`,x:q.x+6,y:I(M)-2,w:q.w-12,h:Math.max(8,I(B)-I(M)+4)})}for(let L of f.events)if(L.own===E&&(!bn.has(L.id)&&!_(Ie(L)[1])&&zt(L,...Ie(L),!1),L.takes!=null&&L.attending!==!1&&!_(L.end))){let he=I(L.start);$.windows.push({key:`${f.date}|window|${L.id}`,x:q.x+4,y:he,w:q.w-8,h:Math.max(24,I(L.end)-he),label:`${L.title} · any time ${O(L.start)}–${O(L.end)}`})}for(let L of ee.busy){if(L.event||L.end<=T||L.start>=R)continue;let he=ge(E,L),M=I(he.start),B=I(he.end);$.busy.push({key:`${f.date}|busy|${E}|${he.start}`,x:q.x+1,y:M,w:q.w-2,h:B-M,labelY:8,label:po(he,!1)})}}let qe=-1/0;for(let E=T;E<=R;E+=30)ze(E,!0)||$.grid.push({key:`${f.date}|grid|${E}`,y:I(E),strong:E%60===0}),(z.some(ee=>ee.from===E||ee.to===E)||E%60===0&&!ze(E,!1))&&I(E)-qe>=22&&($.hours.push({key:`${f.date}|hour|${E}`,y:I(E)-8,label:E%60===0?Ui(E):Fe(E)}),qe=I(E));f.date===n.date&&n.minutes>T&&n.minutes<R&&($.now={y:I(n.minutes),label:`Now ${O(n.minutes)}`}),k=I(R)+ws;return}let xt=(g,C,D)=>{let T=f.rides.find(_=>_.kid===g&&_.serves.includes(C)&&ne(_.start)<=D),R=T?f.drivers[T.driver]?.outings.find(_=>_.start!=null&&_.start<=ne(T.start)&&ne(T.start)<=ne(_.end,_.start)):void 0;return Math.min(D,R?.start??D)},ce=[];for(let g of c){let C=l.get(g);for(let D of G.kids[g]?.items??[])if(D.start!=null){if(D.type==="act"){let T=se.get(D.event??"");if(!T)continue;ce.push({col:g,s:xt(g,T.id,D.start),h:vt(T,C.w,g,D.clash),kind:"act",item:D})}else if(!f.rides[D.ride??-1]?.own){let T=f.rides[D.ride??-1],R=T?f.drivers[T.driver]?.outings.find(_=>_.start!=null&&_.start<=ne(T.start)&&ne(T.start)<=ne(_.end,_.start)):void 0;ce.push({col:g,s:R?.start??D.start,h:Oa,kind:"along",item:D})}}}for(let g of p){let C=f.drivers[g];if(!C)continue;for(let T of C.busy)T.event||ce.push({col:g,s:T.start,h:32,kind:"busy",busy:ge(g,T)});let D=l.get(g).w;for(let T of f.events)T.own!==g||!T.busy_only&&T.attending!==!1&&(T.takes==null||T.planned!=null)||ce.push({col:g,s:Ie(T)[0],h:vt(T,D-16,g,!1),kind:"own",event:T});for(let T of C.outings){if(T.start==null)continue;let R=fo(T).map(_=>bo(_,T.home));ce.push({col:g,s:T.start,h:Fa([...R,...T.warn?[T.warn]:[]],D-16,vo(T.lead,Ms(T.lines,T.home),T.home),T.kids.length),kind:"out",out:T})}}ce.sort((g,C)=>g.s-C.s||u.indexOf(g.col)-u.indexOf(C.col));let ve=new Map,we=g=>{ve.clear();let C=[],D=new Map,T=xe-Ts;for(let R=0;R<ce.length;){let _=R,F=T+Ts,z=-1/0;for(;_<ce.length&&ce[_].s===ce[R].s;_++){let q=ve.get(ce[_].col);q!=null&&(z=Math.max(z,q+$s))}let I=g?.get(ce[R].s);I&&(F=Math.max(F,D.get(I.anchor)+I.at));let ze=z>F||!C.length;F=Math.max(F,z);let qe=new Set,E=0;for(let q=R;q<_;q++){let ee=ce[q],Ye=qe.has(ee.col)?ve.get(ee.col)+$s:F;qe.add(ee.col),ve.set(ee.col,Ye+ee.h),E=Math.max(E,Ye+ee.h-F)}C.push({s:ce[R].s,pushed:ze,tall:E}),D.set(ce[R].s,F),T=F,R=_}return{rows:C,tops:D,end:Math.max(xe,...ve.values())}},{rows:w,end:S}=we(null),j=new Map;for(let g=0;g<w.length;){let C=g+1;for(;C<w.length&&!w[C].pushed;)C++;let D=C-g-1,T=R=>{for(let _=1;_<=D;_++)j.set(w[g+_].s,{anchor:w[g].s,at:Math.max(Ts*_,R*w[g].tall*_/(D+1))})};if(T(1),D&&we(j).end>S+.01){let R=0,_=1;for(let F=0;F<8;F++){let z=(R+_)/2;T(z),we(j).end>S+.01?_=z:R=z}T(R)}g=C}let H=we(j).tops,Y=[];for(let[g,C]of[...H].sort((D,T)=>D[1]-T[1])){let D={s:[g],want:C+Es,y:C+Es};for(let T=Y.at(-1);T&&T.y+T.s.length*_s>D.y;T=Y.at(-1)){Y.pop();let R=T.s.length,_=(T.want*R+D.want*D.s.length)/(R+D.s.length);D={s:[...T.s,...D.s],want:_,y:0},D.y=Math.max(xe+Es,_-(D.s.length-1)*_s/2)}Y.push(D)}for(let g of Y)g.s.forEach((C,D)=>$.hours.push({key:`${f.date}|start|${C}`,y:g.y+D*_s,label:Fe(C)}));ve.clear();let P=[],N=g=>(g.kind==="busy"?g.busy.end:g.kind==="own"?Ie(g.event)[1]:g.kind==="act"?se.get(g.item.event??"")?.end??0:0)>=1439;ce.forEach((g,C)=>{let D=ve.get(g.col),T=Math.max(D!=null?D+$s:xe,H.get(g.s));ve.set(g.col,T+g.h),$.anchors.push({t:A+g.s,y:H.get(g.s)});let R=l.get(g.col);if(g.kind==="busy"){let _={key:`${f.date}|busy|${g.col}|${C}`,x:R.x+1,y:T,w:R.w-2,h:g.h,labelY:8,label:po(g.busy,!0)};$.busy.push(_),N(g)&&P.push({col:g.col,box:_})}else if(g.kind==="out"){let _=g.out,F=Ms(_.lines,_.home),z=fo(_);$.trips.push({key:`${f.date}|trip|${g.col}|${C}`,x:R.x+8,y:T,w:R.w-16,h:g.h,target:ye(_.target),l1:vo(_.lead,F,_.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...z.map(I=>({text:bo(I,_.home),warn:!1})),..._.warn?[{text:_.warn,warn:!0}]:[]],kids:_.kids.map(I=>(b.get(I)??te(0)).color),bad:!!_.warn,aria:`${y(g.col)}: ${_.lead}. ${_.lines.join(". ")}${_.warn?`. ${_.warn}`:""}`})}else if(g.kind==="own"){let _=Re(g.event,R.x+8,T,R.w-16,g.h,!1,!0,g.col);$.cards.push(_),N(g)&&P.push({col:g.col,box:_})}else if(g.kind==="act"){let _=se.get(g.item.event??""),F=Re(_,R.x,T,R.w,g.h,g.item.clash,!0,g.col);$.cards.push(F),N(g)&&P.push({col:g.col,box:F})}else{let _=f.rides[g.item.ride??-1],F=ks(Oe(_.index),Cs(d,f,_.driver,_.start??void 0)),z=y(_.driver);$.rides.push({key:`${f.date}|ride|${_.index}`,x:R.x,y:T,w:R.w,h:g.h,target:yt(_.index),l1:`${nn} with ${z}`,l2:F.join(" → "),show2:!1,lines2:_o,dashed:!0,clash:g.item.clash,aria:`${m(g.col)} riding along with ${z}, ${O(ne(_.start))} to ${O(ne(_.end))}: ${F.join(" to ")}`})}});let W=xe;for(let g of ve.values())W=Math.max(W,g);for(let{col:g,box:C}of P)ve.get(g)===C.y+C.h&&(C.h=Math.max(C.h,W-C.y));k=W+ws+6,$.anchors.push({t:A+1439,y:k})}),$.height=k,$}function Ua(s,t,e,n){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-co,Math.min(a,r+ba)+ho],[Math.max(r,a-va)-co,a+ho])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return n!=null&&o.push([n-30,n+30]),o}function Wa(s,t,e){let n=s.map(([l,c])=>[Math.max(t,l),Math.min(e,c)]).filter(([l,c])=>c>l).sort((l,c)=>l[0]-c[0]),o=[],i=t,r=(l,c)=>{let p=Math.ceil(l/30)*30,u=Math.floor(c/30)*30;u-p>=ma&&o.push({from:p,to:u})},a=!1;for(let[l,c]of n)a&&l>i&&r(i,l),i=a?Math.max(i,c):c,a=!0;return o}function Ka(s,t,e){let n=s*xs,o=e+s;for(let i of t){let r=i.to-i.from;o>=i.to?n-=r*xs-lo:o>i.from&&(n-=(o-i.from)*xs-(o-i.from)/r*lo)}return n}function Va(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var Ga=["","¼","½","¾"];function dt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return Tt(n);let o=Math.round(n*4),i=Math.floor(o/4),r=Ga[o%4];return`${i||!r?i:""}${r} min`})}function Po(s){let t=e=>e?{...e,text:dt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,o])=>[n,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(dt),warn:i.warn==null?i.warn:dt(i.warn)}))}])),issues:e.issues.map(n=>({...n,title:dt(n.title),body:dt(n.body),note:n.note==null?n.note:dt(n.note),...n.suggestions?{suggestions:n.suggestions.map(o=>({...o,note:dt(o.note)}))}:{}}))}))}}var qa=2,Ya=48;function So(s,t,e=Ya){let n=[],o=new Set(Q(s)),i=ue(s).map(b=>pe(s,b)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,c=0,p=0,u=t.minutes+e*60;for(let b of s.outside?.feeds??[]){if(!b.waiting)continue;a++;let d=b.waiting_first;n.push({key:`outside-waiting|${b.id}`,tone:"unassigned",title:`${b.name} wants to add ${b.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${d?`. The first is ${d.title}, ${re(d.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${b.id}`,label:"Add them",note:`All ${b.waiting} go on your calendar`},{id:`outside|notnow|${b.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let b of s.days){let d=Ae(t.date,b.date),m=d===0?"":`${re(b.date)} · `,y=new Map(b.events.map(v=>[v.id,v])),$=v=>v&&y.has(v)?{day:b.date,event:v}:null,k=(v,A)=>d*1440+(v??y.get(A??"")?.start??0)<u;for(let v of b.issues)if(v.level==="problem"){if(!k(v.at,v.event)){c++,v.kind==="unassigned"&&p++;continue}a++,v.kind==="unassigned"&&l++,n.push({key:`${b.date}|${v.key}`,tone:v.kind==="unassigned"?"unassigned":"problem",title:m+v.title,body:v.body,target:$(v.event),suggestions:(v.suggestions??[]).map(A=>({id:A.id,label:A.label,note:A.note}))})}if(b.clashes.forEach((v,A)=>{if(!k(v.a.start,v.a.event)){c++;return}a++;let U=y.get(v.a.event??""),G=pe(s,v.kid),se=(V,ke)=>{let Se=$(ke);return Se?{text:V,target:Se}:V},ye=[];if(v.b.type==="act"){let V=y.get(v.b.event??"");U&&V&&(ye=[se(U.title,U.id),` ${O(U.start)}–${O(U.end)} and `,se(V.title,V.id),` ${O(V.start)}–${O(V.end)} overlap.`])}else{let V=b.rides[v.b.ride??-1];U&&V&&(ye=[`${G} is in `,se(`${ae(s,V.driver)}’s car`,V.serves[0]),` ${O(ne(v.b.start))}–${O(ne(v.b.end))}, during `,se(U.title,U.id),"."])}n.push({key:`${b.date}|clash|${A}`,tone:"problem",title:`${m}${G} is double-booked`,body:ye.map(V=>typeof V=="string"?V:V.text).join(""),parts:ye,target:null,suggestions:[]})}),d>=0&&d<qa)for(let v of b.issues)v.level!=="heads_up"||!k(v.at,v.event)||n.push({key:`${b.date}|${v.key}`,tone:"heads_up",title:m+v.title,body:v.body,target:$(v.event),suggestions:[]});for(let v of b.unplaced??[]){if(!k(v.at)){c++;continue}a++;let A=v.people.map(G=>o.has(G)?ae(s,G):pe(s,G)),U=v.from_notes?"The For line in its notes":"Its title";n.push({key:`${b.date}|unplaced|${v.id}`,tone:"problem",title:`${m}${O(v.at)} ${v.title}: ${Ao(v).toLowerCase()}`,body:v.reason==="unknown"&&v.word?`${U} names “${v.word}”, who isn’t anyone in the family, so ${A.length?`it’s only in ${At(A)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:b.date,id:v.id}})}let f=new Set;for(let v of b.events){let A=Qt(s,v);if(!A||!A.gone&&!A.offer||f.has(v.event_id)||!k(v.start))continue;f.add(v.event_id),a++;let U=`${St(s,v)}’s ${v.title}`,G=se=>`outside|${se}|${v.event_id}`;if(A.gone)n.push({key:`${b.date}|outside-gone|${v.event_id}`,tone:"unassigned",title:`${m}${A.feed_name} dropped ${U}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:$(v.id),suggestions:[{id:G("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:G("keep"),label:"Keep it",note:"Stops asking"}]});else if(A.offer){let se=ro(A.offer);n.push({key:`${b.date}|outside-offer|${v.event_id}`,tone:"unassigned",title:`${m}${A.feed_name} changed ${U}`,body:`They have it ${se||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:$(v.id),suggestions:[{id:G("theirs"),label:"Use theirs",note:se?`Moves it to ${se}`:"Takes their change"},{id:G("ours"),label:"Keep ours",note:`Stays at ${O(v.start)}`}]})}}for(let v of b.events)!v.problems.length||!k(v.start)||n.push({key:`${b.date}|notes|${v.id}`,tone:"heads_up",title:`${m}Check the notes on ${St(s,v)}’s ${v.title}`,body:`These lines couldn’t be read: ${v.problems.join("; ")}`,target:$(v.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:c,laterUnassigned:p}}function Ao(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function Xa(s,t,e,n,o=0){let i=new Set(Q(s)),r=m=>{let y=m[0];return y==null?null:i.has(y)?De:e.get(y)??null},a=[...(t.all_day??[]).map(m=>{let y=m.days>1?`Day ${m.day_number} of ${m.days}`:"";return{key:`${t.date}|allday|${m.id}`,title:m.stay?`🏨 ${m.title}`:m.title,note:m.stay?[Ea(s,m.people),y].filter(Boolean).join(" · "):y,color:r(m.people),cancelled:m.cancelled,warn:!1,pick:null,stay:m.stay&&!m.cancelled?m.id:null,canStay:!m.stay&&m.can_stay?m.id:null,notes:m.notes??""}}),...(t.unplaced??[]).map(m=>({key:`${t.date}|unplaced|${m.id}`,title:`${O(m.at)} ${m.title}`,note:Ao(m),color:null,cancelled:!1,warn:!0,pick:m.id,stay:null,canStay:null,notes:m.notes??""})),...io(s,t,ue(s)).map(m=>({key:`${t.date}|outside|${m.feed}|${m.key}`,title:m.all_day?m.title:`${O(m.start)} ${m.title}`,note:Ct(s,m.feed),color:r(m.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:m.feed,key:m.key}}))];if(!a.length)return null;let l=Math.max(120,n-Pt),c=(m,y=7)=>30+y*m.title.length+(m.note?Math.min(y,5.6)*(m.note.length+2):0)+(m.notes?16:0)+(m.stay?12:0),p=0,u=0;for(;p<a.length&&u+c(a[p],6.4)<=o;)u+=c(a[p++],6.4);let b=0;u=0;for(let m of a.slice(p)){let y=Math.min(l,c(m));(!b||u+y>l)&&(b++,u=0),u+=y}let d=b?b*$a+(b-1)*xo:0;return{key:`${t.date}|allday`,h:d,chips:a,inline:p}}function Mo(s,t){let e=fe(s),n=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Ae(t.date,i.date);if(!(r<0))for(let a of Q(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let c=r*1440+l.start;if(r*1440+ne(l.end,l.start)<=t.minutes)continue;let u=c-t.minutes,b={driver:a,name:ae(s,a),date:i.date,ahead:r,start:l.start,inMinutes:u,ongoing:u<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(d=>e.get(d)??te(0)),warn:l.warn,target:l.target&&i.events.some(d=>d.id===l.target)?{day:i.date,event:l.target}:null};(!n||o(b)<o(n)||o(b)===o(n)&&b.inMinutes<n.inMinutes)&&(n=b)}}return n}function Ns(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function Lo(s,t){let e=[s.done_at?No(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function pt(s){return s.state==="done"||s.state==="late"||Mt(s.state)}function Mt(s){return s==="skipped"||s==="excused"}var Ro=780;function Bs(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function Za(s,t,e){return s.state==="open"&&Bs(s,t)&&e<Ro}function Oo(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function Io(s,t){return s.chores.map(e=>Za(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=Ro&&Oo(e,s.today)?{...e,state:"overdue"}:e)}function Ja(s,t){return s.state==="overdue"&&s.for_day===t}function jo(s){return s.state==="open"||s.state==="overdue"}function zo(s,t){if(pt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Hn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(pt(s)){let n=s.done_at?No(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${js(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${js(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let o=Ae(t,s.due);return`By ${o===1?"tomorrow":o<7?re(s.due):zs(s.due)}`}if(Bs(s,t))return`Tonight · for ${js(s.for_day,t)}`;if(Oo(s,t))return"For school today";if(s.due&&s.due>t){let n=Ae(t,s.due);return n===1?"By tomorrow":`By ${n<7?re(s.due):zs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function js(s,t){let e=Ae(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?re(s):zs(s)}function zs(s){return Et(s)}function No(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let o=Qa(e),i=o.day.format(n),r=o.time.format(n);return i===t?r:`${re(i)} ${r}`}var Do=new Map;function Qa(s){let t=Do.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Do.set(s,t),t}function Bo(s,t,e=1440){let n=Io(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=n.filter(p=>p.kid===o.id),a=new Map;for(let p of r){if(p.state!=="upcoming")continue;let u=p.shows_from??p.due??s.today;a.set(u,[...a.get(u)??[],p])}let l=r.filter(p=>p.state==="overdue"),c=r.filter(p=>p.state==="open");return{kid:o.id,name:o.name,color:t?.get(o.id)??te(i),overdue:l,now:c,done:r.filter(pt),later:[...a.entries()].sort(([p],[u])=>p.localeCompare(u)).map(([p,u])=>({date:p,chores:u})),left:l.length+c.length}})}function Ho(s,t=1440){return Io(s,t).filter(e=>e.state==="overdue"&&!Ja(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Bs(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Hs(s){return!s.chores.length&&!s.templates.length}var ht=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function on(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[o,i]=n.split("-").map(r=>ht.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function Fs(s){let t=[...new Set(s)].sort((n,o)=>n-o);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let o=e.at(-1);o&&o.at(-1)===n-1?o.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${ht[n[0]]}-${ht[n.at(-1)]}`]:n.map(o=>ht[o])).join(", ")}var ut="none";function rn(s){return s==="daily"||s==="school"?"":"Any"}function Fo(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function Uo(s){let t=s.days??rn(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function Us(s){return s.title.trim()?s.who.length?s.days===ut?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function Wo(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function Ws(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function Ks(s,t,e=1,n=!1,o=!1){if(s==="school"){let p=t.trim().replace(/-/g,"–"),u=o?p?`${p} Bring lunch days`:"Bring lunch days":p?`${p} school days`:"Every school day";return n?`${u}, the night before`:u}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let c=`${a.split(",").map(p=>{let u=p.trim();return u.toLowerCase()==="last"?"the last day":/^\d+$/.test(u)?`the ${Ws(Number(u))}`:`the ${u}`}).join(" and ")} ${r}`;return c[0].toUpperCase()+c.slice(1)}function Vs(s,t,e=!1){let n=s.map(i=>t.find(r=>r.id===i)?.name??i);if(!n.length)return"Nobody yet";let o=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${o} take turns`:o}function Gs(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function We(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function qs(s,t){return!!s?.points?.leaders.includes(t)}function Ko(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function el(s){let t=Math.max(1,s.every??1),e=(s.days??rn(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?on(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(on(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function Vo(s,t,e=1){let n=Object.fromEntries(t.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*el(o);for(let r of o.who)r in n&&(n[r]=n[r]+i)}for(let o of t)n[o]=Math.round(n[o]*2)/2;return n}function Fn(s,t){return`${s}|${t}`}function Dt(s,t){let[e,n,o]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,o+t)).toISOString().slice(0,10)}function Un(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function Go(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function qo(s,t){return Un(t)<5&&!Go(s,t)}function an(s,t,e=new Map){if(!qo(s,t))return null;let n=Fn(s.id,t);if(e.has(n)){let i=e.get(n);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[t];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Lt(s,t){return qo(s,t)?s.menus?.[t]??null:null}var tl="From the school's menu feed.";function nl(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==tl);return t.length?t.join(`
`):null}function _e(s){return s.slice(0,7)}var sl=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function Wn(s){let[t,e]=s.split("-").map(Number);return sl.format(new Date(Date.UTC(t,e-1,1)))}function Ys(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function Yo(s){let t=[];for(let e=_e(s.first);e<=_e(s.last);e=Ys(e))t.push(e);return t}function Xo(s,t,e,n=new Map){let o=`${e}-01`,i=Dt(o,-Un(o)),r=[];for(;_e(i)<=e;){let a=[];for(let l=0;l<5;l++){let c=Dt(i,l),p=_e(c)!==e,u=p?null:Go(t,c),b=p?null:an(t,c,n);a.push({date:c,day:Number(c.slice(8)),outside:p,off:u?u.title:null,lunch:b?.lunch??null,picked:b?.picked??!1,menu:p?null:Lt(t,c)?.dish??null,sides:p?null:nl(Lt(t,c)?.details??""),past:c<s.today,today:c===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Dt(i,7)}return r}function Zo(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function Jo(s,t=!1){let e=0,n=0;for(let o of s.flat())o.outside||o.past&&!t||!o.lunch||(o.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function Qo(s,t,e,n=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Dt(t,i),a=an(s,r,n);if(!a)continue;let l=Ae(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":re(r),date:r,menu:Lt(s,r)?.dish??null}}return null}var il={timeline:"timeline",full:"timeline",compact:"compact"};function ln(s){let t=new URLSearchParams(s),e={},n=il[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(t.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}function Xs(s,t=0){return s==null||!Number.isFinite(s)?t:s}function ol(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let o of n.segments)o.type==="home"||o.end==null||(o.serves===t.id||o.event===t.id)&&(e=Math.max(e,o.end));return e}function rl(s,t){let e=[],n=[],o=()=>{let i=n[n.length-1];i&&Xs(i.end)>t&&e.push(...n),n=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>t&&e.push(i);continue}let r=n[n.length-1];r&&r.end!==i.start&&o(),n.push(i)}return o(),e}function al(s,t){let e=new Set(s.events.filter(i=>ol(s,i)<=t).map(i=>i.id)),n=i=>Xs(s.rides[i??-1]?.end,-1)<=t,o=i=>i.type==="act"?e.has(i.event??""):n(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:rl(r.segments,t),outings:r.outings.filter(a=>a.start==null||Xs(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:t}}function er(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?al(e,t.minutes):e)}}var tr=st`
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
`;function ll(s,t,e,n,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=t.h<=i,l=t.h<=r,c=n?a||!l&&i>r:!l&&(a||i>r),p=c?s.top-o-t.h:s.bottom+o,u=Math.max(8,Math.min(p,e.h-8-t.h)),b=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(b),top:Math.round(u),above:c}}function dn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Kn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?dn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=dn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:o,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&dn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=dn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&dn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,o){let i=t.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},c=ll(e,a,l,n,o);r.style.left=`${c.left}px`,r.style.top=`${c.top}px`,r.classList.toggle("above",c.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;To((e,n)=>{let o=`${n}|${e}`,i=t.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(o,i),i):null})})();var Bd=6e3,Hd=1800,Kr="mydashlight.rides.view",Fd=1100,Ud=440,Wd=700,Kd=3*6e4,Ir=1200,Vd=450,Gd=110;function qd(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var es=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,jr=oe`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,Yd=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,zr=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Xd=new URL("emoji.json",import.meta.url).href,Nr=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Br=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,Hr=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Zd=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,Jd=oe`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,pn={bring:"Bring",buy:"Buy"};function Qd(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function be(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function mi(s){return Et(s)}function ec(s,t){return Is(s,t)||Ce(s).split(",")[0]}function tc(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function nc(){try{return localStorage.getItem(Kr)==="timeline"?"timeline":"compact"}catch{return"compact"}}function sc(s){try{localStorage.setItem(Kr,s)}catch{}}function fn(s,t){return Q(s).includes(t)?ae(s,t):pe(s,t)}function Fr(s,t,e){let n=t.map(i=>fn(s,i)),o=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function ic(s){let t=`${re(s.first)} ${Et(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${re(s.last)} ${Et(s.last)}`:`${t} · all day`:`${t} · ${O(s.start)}–${O(s.end)}`}function oc(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=Vr(s,t),n=l=>(l??[]).filter(c=>t.people.includes(c)&&c!==e),o=n(t.ownWay),i=n(t.ownBack),r=t.people.find(l=>Q(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(c=>c!==e&&!l.includes(c));return{driver:e,riders:a(o),backRiders:a(i)}}function Vr(s,t){if(t.driver==="none")return null;let e=Q(s).filter(o=>t.people.includes(o)),n=t.people.filter(o=>e.includes(o));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function un(s){return s.days.every(t=>!t.events.length)}var gn=class extends Ee{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=ln(location.search).view;this.urlPage=ln(location.search).page;this.urlPast=ln(location.search).past;this.urlDayPicker=ln(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let o=e.clientX-n.x,i=e.clientY-n.y;if(!n.moved){if(Math.abs(o)+Math.abs(i)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-i,n.el.scrollLeft=n.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Kd))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??nc(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Bd),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Kn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(c=>c.id===r);(!l||(l.picks[a]??null)===i||!an(l,a))&&n.delete(o)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let o of e.chores){let i=n.get(o.id);i===void 0||!Ur(o,i)||(n.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of n.keys())e.chores.some(i=>i.id===o)||n.delete(o);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Po(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Hd,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Fd)return!1;let e=this.plan;return!e||this.width-Ud>=Ds(ue(e).length,Q(e).length)}today(){return Yt(this.plan?.time_zone??qd())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),o=`${n.date}|${n.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==o)&&(this.shownFor={plan:e,key:o,shown:er(e,n)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),o=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Co(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,n,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(p=>p.date===this.pinDay)?.h??sn,a=Rs(e,i.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,c=l?o.days.findIndex(p=>p.date===l):-1;c>=0&&(this.keepAt=c*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,n);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,n){let o=this.board,i=o.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(i,ko(o,e)-yo(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),o=Math.max(0,this.dayIndexOf(n.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let c of a.events)l=Math.min(l,c.arrive_by??c.start);for(let c of Object.values(a.drivers))for(let p of c.outings)p.start!=null&&(l=Math.min(l,p.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,o=this.board.dayHeads[0];for(let b of this.board.dayHeads)b.y<=n+1&&(o=b);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-n-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let c=null,p=this.nowSpot(),u=this.today().date;if(p){let b=n-Math.min(this.topFor(p.t,p.date),e.scrollHeight-e.clientHeight),d=b>0?"up":"down";this.board.dayHeads.some(m=>m.date===u)&&o.date!==u?c=`${d}|Today`:this.mode==="timeline"&&Math.abs(b)>e.clientHeight*.6&&(c=`${d}|${o.date===u?"Now":"Today"}`)}this.away!==c&&(this.away=c)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,n&&n!==e.kid?n:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let c=a instanceof J?a:new J("error",String(a));this.showToast(c.code==="preview"?c.message:`Couldn’t save that. ${c.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,n=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return x;let r=o.leaders.includes(e),a=We(i),l=n?o.possible?.[e]:void 0,c=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${We(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return h`<span class="score ${r?"lead":""}" role="img" aria-label=${c} title=${c}
      >${r?"★ ":""}${a}${l!==void 0?h`<span class="out-of">/${We(l)}</span>`:x}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?pt(e):n!==!1}editMenu(e,n){let o=this.lunch?.kids??[],i=Lt(e,n),r=o.filter(a=>a.id===e.id||i&&Lt(a,n)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...n,busy:!1};let i=o instanceof J?o:new J("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,n,o){if(!this.backend||!n.length)return;let i=new Map(this.lunchDraft);for(let r of n)i.set(Fn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,n,o)}catch(r){let a=new Map(this.lunchDraft);for(let c of n)a.delete(Fn(e,c));this.lunchDraft=a;let l=r instanceof J?r:new J("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?Uo(e):Fo(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Or(),Rr))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||Us(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(Wo(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let o=n instanceof J?n:new J("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let o=n instanceof J?n:new J("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??sn;this.keepAt=n&&this.board?Rs(this.board,n.scrollTop+o+4):null,this.mode=e,this.urlView||sc(e)}findUnplaced(e,n){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===n)??null}openForPick(e,n){let o=this.findUnplaced(e,n),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ue(i),...Q(i)]);this.forPick={day:e,id:n,placed:!1,label:`${O(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ue(o),...Q(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(c=>r.has(c)&&c!==i.driver&&!(l??[]).includes(c)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||Q(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,n,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:n.date,id:o.id,placed:!0,label:`${O(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,o){let i=this.plan,r=In(i,e,n,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...ue(i),...Q(i)]);this.outsideAdd={day:e,feed:n,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,o=this.backend,i=e&&In(n,e.day,e.feed,e.key);if(!e||!n||!o||!i)return;let r=(e.name??Fr(n,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof J?a:new J("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,o=this.plan;if(!n||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Ct(o,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,o=In(n,e.day,e.feed,e.key),i=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=m=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...m})},l=m=>a({people:e.people.includes(m)?e.people.filter(y=>y!==m):[...e.people,m]}),c=fe(n),p=ue(n),u=Ct(n,o.feed),b=e.name??Fr(n,e.people,o.title),d=(m,y,$,k)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${$.color};--rgb:${$.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(m)}
    >
      <span class="avatar ${k?"driver":""}" aria-hidden="true">${be(y)}</span>${y}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${ic(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${u} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?h`<p class="field-hint outside-notes">${o.notes}</p>`:x}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${p.map(m=>d(m,pe(n,m),c.get(m)??te(0),!1))}
          ${Q(n).map(m=>d(m,ae(n,m),De,!0))}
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
        <button type="button" class="btn dark save" ?disabled=${r||!b.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,o=this.plan,i=this.backend;if(!n||!o||!i||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await i.setPeople(n.id,null,"this",void 0,!1):await i.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?oc(o,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(p=>fn(o,p)),c=Q(o).filter(p=>r.includes(p));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${At(c.map(p=>ae(o,p)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${At(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(n.id,null,"this",void 0,null).catch(p=>this.showToast(`Couldn’t undo that. ${String(p)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof J?a:new J("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,o=e.stay?n?.days.some(v=>v.date===e.day&&v.all_day?.some(A=>A.id===e.id&&(A.stay||A.can_stay))):e.placed?n?.days.some(v=>v.date===e.day&&v.events.some(A=>A.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o&&!e.busy)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=v=>{this.forPick&&(this.forPick={...this.forPick,...v})},c=v=>l({people:e.people.includes(v)?e.people.filter(A=>A!==v):[...e.people,v]}),p=fe(n),u=ue(n),b=u.length>1&&u.every(v=>e.people.includes(v)),m=[...u,...Q(n)].filter(v=>e.people.includes(v)),y=m.map(v=>fn(n,v)),$=!!e.stay&&!m.some(v=>Q(n).includes(v)),k=y.length<2?y.join(""):`${y.slice(0,-1).join(", ")} & ${y[y.length-1]}`,f=(v,A,U,G)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${U.color};--rgb:${U.rgb}"
      aria-pressed=${e.people.includes(v)?"true":"false"}
      ?disabled=${a}
      @click=${()=>c(v)}
    >
      <span class="avatar ${G?"driver":""}" aria-hidden="true">${be(A)}</span>${A}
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
                Just ${re(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:x}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${u.map(v=>f(v,pe(n,v),p.get(v)??te(0),!1))}
        </div>
        ${u.length>1?h`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${b?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:b?e.people.filter(v=>!u.includes(v)):[...u,...e.people.filter(v=>!u.includes(v))]})}
            >
              All the kids
            </button>`:x}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${Q(n).map(v=>f(v,ae(n,v),De,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!$?this.renderStayDrive(n,e,l):x}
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
        <button type="button" class="btn dark save" ?disabled=${a||!m.length||$} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":$?"Pick a parent too":m.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,o){let i=n.people.filter(u=>Q(e).includes(u)),r=Vr(e,n),a=n.people.filter(u=>u!==r),l=fe(e),c=ue(e),p=(u,b)=>{let d=n[b]??[],m=!c.includes(u),y=m?De:l.get(u)??te(0),$=fn(e,u);return h`<button
        type="button"
        class="who-chip"
        style="--c:${y.color};--rgb:${y.rgb}"
        aria-pressed=${d.includes(u)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>o({[b]:d.includes(u)?d.filter(k=>k!==u):[...d,u]})}
      >
        <span class="avatar ${m?"driver":""}" aria-hidden="true">${be($)}</span>${$}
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
            </div>`:x}
      ${n.noAddress?h`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:x}`}renderForLine(e,n,o){let i=e.who?.[o.event_id];if(!i)return x;let r=fe(e);return h`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??De,c=fn(e,a);return h`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${be(c)}</span>${c}</span
        >`})}${i.from_notes?"":h`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(i=>i.date===e.day),o=n?.events.find(i=>i.id===e.event);return n&&o?{day:n,event:o}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),o=this.dayIndexOf(e.day);!n||o<0||this.scrollToTime(o*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,o){if(!this.pending){this.pending={key:e,value:n};try{await o()}catch(i){let r=i instanceof J?i:new J("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope,!1));return}this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let o=this.backend,i=this.plan,r=!n&&i?wo(i,e):null;if(r&&i){let a=St(i,e),l=i.who?.[e.event_id]?.people??[],c=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,c?()=>void this.save("attending",!0,()=>o.setPeople(c,l,"this")):null)});return}this.save("attending",n,()=>o.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,o){if(!this.backend)return;let i=this.backend;if(n&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",n,()=>i.setStay(e.id,n,this.scope))}toggleAlong(e,n,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let o=this.backend;this.save("takes",n,()=>o.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Ir)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+n);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Ir)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Gd)},Vd)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),o=this.shownPlan(),i=o?So(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?Ho(this.chores,this.today().minutes).filter(b=>!this.choreDone(b)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,c=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",p=h`<aside class="panel" aria-label=${c}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,u=this.page==="rides";return h`
      <div class="app ${r?"wide":this.width<Wd?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${u?this.renderBanner(e):x}
          <main>
            ${""}
            ${eo(u?h`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?un(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&o&&!un(o)?this.renderDayRail(o):x}
                  ${n&&this.away?this.renderBackToToday(this.away):x}
                </section>`:this.page==="lunch"?h`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:h`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?h`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${p}`:x}
          </main>
        </div>
        ${r?p:x}
        ${this.toast?h`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?h`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:x}
            </div>`:x}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,o){let i=n.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let b=e.time_zone,d=`Plan from ${ms(new Date(e.updated),new Date,b)}`;if(this.error){let m=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Vi(this.error),detail:m?null:this.error.message,age:d}}else e.status&&!e.status.ok?l={...Gi(e.status.error),age:d}:this.backend?.live||(a=`Updated ${ms(new Date(e.updated),new Date,b)}`)}let c=(b,d,m)=>h`
      <button type="button" class="seg-btn" aria-pressed=${this.page===b?"true":"false"} @click=${()=>this.setPage(b)}>
        ${m}<span class="seg-label">${d}</span>
      </button>
    `,p=Fe(r.minutes),u=!!e&&un(e);return h`
      <header>
        ${this.showMenu?h`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${oe`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:x}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ce(r.date)}, ${p}`}>
            <span class="hm">${p.slice(0,-3)}</span><span class="ampm">${p.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ce(r.date)}${a?h`<span class="status"> · ${a}</span>`:x}
          </p>
        </div>
        ${e&&!u?this.renderNext(e,Mo(e,r),n):x}
        <div class="controls">
          ${this.wide||u&&!o?x:h`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${c("rides","Rides",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${c("chores","Chores",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?x:c("lunch","Lunch",oe`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):x}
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
        </div>`;let b=e.days.some(d=>d.date>=c&&d.events.length);return h`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${b?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${b?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;n.ongoing?i="On the road now":n.ahead===0?i=n.inMinutes<180?`Next trip · in ${Tt(n.inMinutes)}`:"Next trip · later today":n.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${re(n.date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=h`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${be(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(c=>h`<span class="kid-dot" style="background:${c.color}"></span>`)}</span>
        ${n.warn?h`<span class="next-stop warn">${n.warn}</span>`:n.stop?h`<span class="next-stop">${n.stop}</span>`:x}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?h`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:h`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return x;let n=this.today().date,o=fe(e),i=this.railShown;return h`<div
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
        ${e.days.map(r=>{let a=Os(r),l=r.events.length,c=r.events.slice(0,4).map(u=>u.own?De.color:o.get(u.kid)?.color??te(0).color),p=`${Ce(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return h`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${p}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":re(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${c.length?c.map(u=>h`<span class="rd-dot" style="background:${u}"></span>`):h`<span class="rd-free">free</span>`}
            </span>
            ${a?h`<span class="rd-badge" aria-hidden="true">${a}</span>`:x}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[n,o]=e.split("|");return h`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${oe`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=ue(e),o=Q(e),i=fe(e),r=n.map(a=>pe(e,a));return h`<div class="quiet-week">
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
          When something lands on ${tc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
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
      ${e.allDay.length>e.inline?h`<div class="day-strip" style="padding-left:${Pt}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,n))}
          </div>`:x}`}renderStripChip(e,n,o){let i=h`<span class="strip-title">${n.title}</span>${n.note?h`<span class="strip-note">${n.note}</span>`:x}${n.notes?jr:x}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?h`<button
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
        >`}renderBoard(e){let n=this.sel,o=n?this.findEvent(n):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(d=>!d.own&&d.event_id===o.event.event_id).map(d=>d.id):[]),r=d=>!!d&&!!n&&d.day===n.day&&i.has(d.event),a=e.dayHeads.find(d=>d.date===this.pinDay)??e.dayHeads[0],l=e.width,c=e.dayHeads[e.dayHeads.length-1],p=Math.max(e.height+8,192),u=100,b=[...e.links.map(d=>({t:"link",x:d,z:d.layer??0})),...e.preps.map(d=>({t:"prep",x:d,z:d.layer??u-1})),...e.cards.map(d=>({t:"card",x:d,z:d.layer??u})),...e.rides.map(d=>({t:"ride",x:d,z:d.layer??u+1}))].sort((d,m)=>d.z-m.z);return h`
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
          ${e.columns.map(d=>h`<div class="col-head ${d.kind} ${qs(this.chores,d.id)?"leader":""}" style="left:${d.x}px;width:${d.w}px;--c:${d.dot};--rgb:${d.rgb}">
              <span class="avatar ${d.kind}" aria-hidden="true">${be(d.name)}</span>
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
          ${Pe(e.bands,d=>d.key,d=>h`<div
                class="band"
                aria-hidden="true"
                style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;background:rgba(${d.color.rgb},0.10);border-color:rgba(${d.color.rgb},0.45)"
              ></div>`)}
          ${Pe(e.busy,d=>d.key,d=>h`<div class="busy" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px">
                <span style="top:${d.labelY}px">${d.label}</span>
              </div>`)}
          ${Pe(e.windows,d=>d.key,d=>h`<div class="window" aria-hidden="true" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px">
                <span>${d.label}</span>
              </div>`)}
          ${Pe(b,d=>d.x.key,d=>{if(d.t==="link"){let f=d.x;return h`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;border-color:${f.color.color};background:linear-gradient(rgba(${f.color.rgb},0.11), rgba(${f.color.rgb},0.11)), var(--surface)"
                ></div>`}if(d.t==="prep"){let f=d.x;return h`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;border-color:${f.color.color};background:linear-gradient(rgba(${f.color.rgb},0.11), rgba(${f.color.rgb},0.11)), var(--surface);color:${f.color.ink}"
                >
                  ${f.label}
                </div>`}if(d.t==="ride"){let f=d.x;return h`<button
                  type="button"
                  class="ride ${f.dashed?"dashed":""} ${f.clash?"clash":""} ${f.h>=120?"tall":""}"
                  aria-label=${f.aria}
                  style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;padding-top:${3+(f.tuckTop??0)}px;padding-bottom:${3+(f.tuckBottom??0)}px"
                  @click=${()=>this.open(f.target)}
                >
                  <span class="l1">${f.l1}</span>${f.show2?h`<span class="l2" style="-webkit-line-clamp:${f.lines2}">${f.l2}</span>`:x}
                </button>`}let m=d.x,y=m.color,$=m.skipped?`repeating-linear-gradient(135deg, rgba(${y.rgb},0.10) 0px, rgba(${y.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:m.stayed?`repeating-linear-gradient(135deg, rgba(${y.rgb},0.24) 0px, rgba(${y.rgb},0.24) 6px, rgba(${y.rgb},0.08) 6px, rgba(${y.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${y.rgb},0.15), rgba(${y.rgb},0.15)), var(--surface)`,k=m.outside?m.event.outside:void 0;return h`<button
                type="button"
                class="card ${m.wrap?"wrap":""} ${r(m.target)?"sel":""} ${m.clash?"clash":""} ${m.skipped?"skipped":""} ${m.cut?"cut":""} ${m.event.notes?"noted":""} ${k?"outside":""}"
                aria-label=${k?`${m.aria}. From ${k.name}, not on your calendar. Tap to add it`:m.aria}
                data-note=${m.event.notes||x}
                style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;${k?"":`background:${$};`}border-color:${m.clash?"var(--bad)":`rgba(${y.rgb},${k?.6:.45})`};--c:${y.color};--rgb:${y.rgb};--ring:${y.color}"
                @click=${()=>k?this.openOutside(m.target.day,k.feed,k.key):this.open(m.target)}
              >
                ${m.event.notes?jr:x}
                <span class="top">
                  <span class="title">${m.title}</span>
                  <span class="time">${m.time}${m.inline&&m.drop?h`<span class="line tone-${m.drop.tone} inline"> · ${m.drop.text}</span>`:x}</span>
                  ${m.showDrop&&m.drop&&!m.inline?h`<span class="line tone-${m.drop.tone}">${m.drop.text}</span>`:x}
                </span>
                ${m.showPick&&m.pick?h`<span class="line tone-${m.pick.tone}">${m.pick.text}</span>`:x}
                ${m.flag?h`<span class="line flag tone-${m.flag.tone}">${m.flag.text}</span>`:x}
              </button>`})}
          ${Pe(e.stays,d=>d.key,d=>h`<button
                type="button"
                class="stay ${d.cut?"cut":""}"
                style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;border-color:${d.color.color};background:repeating-linear-gradient(135deg, rgba(${d.color.rgb},0.28) 0px, rgba(${d.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(d.target)}
              >
                <span class="l1" style="color:${d.color.ink}">${d.l1}</span><span class="l2">${d.l2}</span>
              </button>`)}
          ${Pe(e.trips,d=>d.key,d=>h`<button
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
          ${Pe(e.overlaps,d=>d.key,d=>h`<div class="overlap" aria-hidden="true" style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px"></div>`)}
          ${Pe(e.marks,d=>d.key,d=>h`<span class="mark" style="left:${d.x}px;top:${d.y}px;${d.right?"transform:translateX(-100%)":""}">${d.text}</span>`)}
          ${Pe(e.folds,d=>d.key,d=>h`<div class="fold" style="top:${d.y}px;width:${l-60}px;height:${d.h}px" aria-hidden="true">
                ${rc(l-60,d.h)}
              </div>
              <span class="fold-label" style="top:${d.y+d.h/2-9}px" title="${Fe(d.from)} to ${Fe(d.to)}">${d.label}</span>`)}
          ${e.now?h`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:x}
        </div>
      </div>
    `}renderAttention(e,n){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+n.length,c=this.chores,p=!!c&&!Hs(c);return h`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?x:h`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${p?h`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?h`<div class="attn-chores">${n.map(u=>this.renderChoreRow(u,!0))}</div>`:h`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:h`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?h`<div class="all-clear">
            <span class="check" aria-hidden="true">${oe`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${un(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:x}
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
              </div>`:x}
        </div>`)}
      ${this.wide&&a&&!un(a)&&this.page==="rides"?this.renderLegend():x}
    `}kidColorOf(e){let n=this.plan?fe(this.plan).get(e):void 0;if(n)return n;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return te(Math.max(0,o))}renderLunchChip(e,n=!1){let o=this.lunch,i=o?.kids.find(p=>p.id===e);if(!o||!i)return x;this.tick;let r=this.today(),a=Qo(i,r.date,r.minutes,this.lunchDraft);if(!a)return x;let l=pn[a.lunch],c=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return h`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${c}
      >${a.lunch==="bring"?Br:Hr}<span class="lunch-chip-text"
        >${l}${n?x:` ${a.when}`}${!n&&a.menu?h`<span class="lunch-chip-menu"> · ${a.menu}</span>`:x}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return h`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=Yo(e),o=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:_e(e.today),i=n.indexOf(o),r=p=>{let u=n[i+p];u&&(this.lunchMonth=u)},a=e.kids.some(p=>p.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(p=>p.id===a):e.kids,c=e.status&&!e.status.ok?h`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:x;return h`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${oe`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Wn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=n.length-1} @click=${()=>r(1)}>
            ${oe`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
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
          ${this.menuMode?"Done":h`${zr} Edit menus`}
        </button>
      </div>
      ${c}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${Pe(e.kids,p=>p.id,p=>this.renderLunchCard(e,p,o,p.id===a,a!==null&&p.id!==a))}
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
    </div>`}renderLunchCard(e,n,o,i,r=!1){let a=this.kidColorOf(n.id),l=Xo(e,n,o,this.lunchDraft),c=o<_e(e.today),p=Jo(l,c),u=l.flat(),b=u.filter(k=>!k.outside&&!k.past&&k.lunch),d=n.days_off.filter(k=>_e(k.first)<=o&&o<=_e(k.last)),m=k=>b.filter(f=>Un(f.date)===k),y=k=>{let f=m(k);if(!f.length)return;let v=f.every(A=>A.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,f.map(A=>A.date),v)},$=p.bring+p.buy?`${p.bring} Bring · ${p.buy} Buy${o===_e(e.today)?" left this month":""}`:c?"No school days this month":"No school days left this month";return h`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${be(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${$}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${pn[n.default]} unless picked</span>
          ${e.kids.length<2?x:h`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:n.id}
              >
                ${i?Jd:Zd}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?h`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:x}
      <div class="lunch-grid ${c?"over":""}" role="grid" aria-label=${`${n.name}, ${Wn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((k,f)=>h`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!m(f).length}
            aria-label=${`${m(f).every(v=>v.lunch==="bring")?"Buy":"Bring"} every ${k} left in ${Wn(o)} for ${n.name}`}
            @click=${()=>y(f)}
          >
            ${k}
          </button>`)}
        ${u.map(k=>this.renderLunchCell(n,k,i))}
      </div>
      ${d.length?h`<p class="lunch-offs">
            No school:
            ${d.map(k=>{let f=k.first<`${o}-01`?`${o}-01`:k.first,v=_e(k.last)>o?Dt(`${Ys(o)}-01`,-1):k.last;return`${f===v?mi(f):`${mi(f)}–${mi(v)}`} ${Zo(k.title)}`}).join(" · ")}
          </p>`:x}
    </section>`}renderLunchCell(e,n,o=!1){if(n.outside)return h`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return h`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=n.lunch,r=i==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,c=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),p=l?`${e.name}, ${Ce(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Ce(n.date)}: ${pn[i]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${pn[r]}.`;return h`<button
      type="button"
      class="lunch-day ${i} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${c?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${p}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${i==="bring"?Br:Hr}${pn[i]}</span>
      ${n.menu?h`<span class="lunch-menu">${n.menu}</span>${o&&n.sides?h`<span class="lunch-sides">${n.sides}</span>`:x}`:l?h`<span class="lunch-menu add">${es} Menu</span>`:x}
    </button>`}renderChoreRow(e,n=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(A=>A.id===e.kid),a=(this.plan?fe(this.plan).get(e.kid):void 0)??te(Math.max(0,r)),l=o.kids[r]?.name??"",c=this.choreDraft.get(e.id),p=c===void 0||Ur(e,c)?e:{...e,state:c===!1?"open":c===!0?"done":c,done_at:c===!1?null:new Date().toISOString()},u=i&&p.done_by&&p.done_by!==e.kid?o.people?.find(A=>A.id===p.done_by)?.name??p.done_by_name??null:null,b=`${Hn(p,o.today,o.time_zone)}${u?` · by ${u}`:""}`,d=i||jo(e),m=i?this.pointsFlash.get(e.id):void 0,y=!i&&zo(e,Date.now()),$=`${n?`${l}: `:""}${e.title}. ${b?`${b}. `:""}${y?"Up for grabs. ":""}${m?`Earned ${We(m)}. `:""}${i?"Done.":"Tap when it’s done."}`,k=h`<span class="box" aria-hidden="true"
        >${i?oe`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Mt(p.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:x}</span
      >
      ${e.icon?h`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:x}
      <span class="chore-text">
        <span class="chore-title">${n?h`<span class="chore-kid">${l}</span> · `:x}${e.title}</span>
        ${b||y?h`<span class="chore-note">${b}${y?h`<span class="grabs">${b?" · ":""}up for grabs</span>`:x}</span>`:x}
      </span>
      ${m?h`<span class="pts-flash" aria-hidden="true">+${We(m)}</span>`:x}`,f=`chore ${i?"done":""} ${Mt(p.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${d?"":"later"}`,v=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return d?h`<button type="button" class=${f} style=${v} aria-pressed=${i?"true":"false"} aria-label=${$} @click=${()=>this.tapChore(e)}>
          ${k}
        </button>`:h`<div class=${f} style=${v}>${k}</div>`}renderChores(){let e=this.chores;if(e===void 0)return h`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return h`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return h`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Hs(e))return h`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${es} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),o=n.length?h`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:x;this.tick;let i=Bo(e,this.plan?fe(this.plan):void 0,this.today().minutes);return h`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?h`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":h`${Yd} Points this week`}</button>`:x}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${es} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${zr} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return h`<section class="chore-col ${qs(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${be(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?ac(Ns(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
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
            ${n.later.map(o=>h`<h3 class="chore-group">${o.date===e.today?"Later today":ec(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?h`<p class="chore-none">No chores this week.</p>`:x}
          </div>`}renderPointsLog(e,n){let o=Ns(e,n);return h`<div class="points-log">
      ${o.length?o.map(i=>h`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?h`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:h`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${Lo(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${We(i.points)}`:"0"}</span>
            </div>`):h`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=Vo(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?fe(this.plan):void 0;return h`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??te(r);return h`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${be(i.name)}</span>${i.name} <strong>${We(n[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,o=n.kids,i=this.plan?fe(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?h`<span class="tmpl-note bad">${e.problems.map(Gs).join(" · ")} · tap to set up</span>`:h`<span class="tmpl-note">${Vs(e.who,o,e.take_turns)} · ${Ks(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${Wr(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return h`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?h` <span class="tag-paused">Paused</span>`:x}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let c=o.findIndex(u=>u.id===l),p=i?.get(l)??te(Math.max(0,c));return h`<span class="kid-dot" style="background:${p.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return h`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${es} Add a chore</button>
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
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return h``;let o=n.kids,i=this.plan?fe(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(y=>y.id===e.template):void 0,l=Us(e),c=(a?.problems??[]).filter(y=>y!=="who:"),p=(y,$,k,f=!1)=>h`<button type="button" class="choice ${f?"wide":""}" aria-pressed=${y?"true":"false"} ?disabled=${r} @click=${k}>${$}</button>`,u=(y,$,k,f)=>h`<button type="button" class="chip" aria-pressed=${y?"true":"false"} aria-label=${f??x} ?disabled=${r} @click=${k}>${$}</button>`,b=y=>{y!==e.repeats&&this.changeDraft({repeats:y,days:a&&a.repeats===y?a.days??rn(y):rn(y)})},d=y=>{let $=e.who.includes(y)?e.who.filter(k=>k!==y):o.filter(k=>k.id===y||e.who.includes(k.id)).map(k=>k.id);this.changeDraft({who:$})},m;if(e.repeats==="school"){let y=e.days===ut?new Set:e.days===""?new Set([0,1,2,3,4]):on(e.days)??new Set,$=k=>{let f=new Set(y);f.has(k)?f.delete(k):f.add(k),this.changeDraft({days:f.size===5?"":f.size?Fs(f):ut})};m=h`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${ht.slice(0,5).map((k,f)=>u(y.has(f),k.slice(0,2),()=>$(f),k))}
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
        </div>`}else if(e.repeats==="monthly"){let y=e.days.trim(),$=/^\d+$/.test(y)?Number(y):null,k=y&&y.toLowerCase()!=="any"&&y.toLowerCase()!=="last"&&$===null;m=h`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${k?4:3}, minmax(0, 1fr))">
          ${p(y===""||y.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${p($!==null,"On a date",()=>this.changeDraft({days:String($??1)}))}
          ${p(y.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${k?p(!0,y,()=>{}):x}
        </div>
        ${$!==null?h`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||$<=1} @click=${()=>this.changeDraft({days:String($-1)})}>−</button>
                <span class="arrive-value">${Ws($)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||$>=31} @click=${()=>this.changeDraft({days:String($+1)})}>+</button>
              </span>
            </div>`:h`<p class="field-hint">${y.toLowerCase()==="last"?"Due on the month’s last day.":k?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")m=h`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let y=e.days===""||e.days.toLowerCase()==="any",$=e.days===ut?new Set:y?new Set:on(e.days)??new Set,k=f=>{let v=new Set($);v.has(f)?v.delete(f):v.add(f),this.changeDraft({days:v.size?Fs(v)||"Mon-Sun":ut})};m=h`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${p(y,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${p(!y,"On set days",()=>this.changeDraft({days:y?"Sat":e.days}))}
        </div>
        ${y?h`<p class="field-hint">Shows all week, due on Sunday.</p>`:h`<div role="group" aria-label="Days of the week" class="day-chips">
                ${ht.map((f,v)=>u($.has(v),f.slice(0,2),()=>k(v),f))}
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
          <span class="ed-meta">${e.who.length?Vs(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===ut?"No days picked":Ks(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${c.length?h`<p class="field-hint bad">${c.map(Gs).join(". ")}. Saving fixes it.</p>`:x}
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
          ${Nr.map(y=>u(e.icon===y,y,()=>this.changeDraft({icon:e.icon===y?null:y}),`Picture ${y}`))}
          ${e.icon&&!Nr.includes(e.icon)?u(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):x}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?h`<emoji-picker
              class="emoji-more"
              .dataSource=${Xd}
              @emoji-click=${y=>{let $=y.detail.unicode;$&&this.changeDraft({icon:$}),this.iconMore=!1}}
            ></emoji-picker>`:x}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((y,$)=>{let k=i?.get(y.id)??te($),f=e.who.includes(y.id);return h`<button type="button" class="who-chip" style="--c:${k.color};--rgb:${k.rgb}" aria-pressed=${f?"true":"false"} ?disabled=${r} @click=${()=>d(y.id)}>
              <span class="avatar" aria-hidden="true">${be(y.name)}</span>${y.name}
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
          ${p(e.repeats==="daily","Every day",()=>b("daily"))}
          ${p(e.repeats==="weekly","Every week",()=>b("weekly"))}
          ${p(e.repeats==="monthly","Every month",()=>b("monthly"))}
          ${p(e.repeats==="school","School days",()=>b("school"))}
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
        <span class="field-label every-unit">${Qd(e.repeats,e.every)}</span>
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
          @input=${y=>{let $=y.target,k=Ko($.value);$.value=k===null?"":String(k),this.changeDraft({points:k})}}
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
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return h``;let o=e.busy,i=p=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...p})},r=p=>i({kids:e.kids.includes(p)?e.kids.filter(u=>u!==p):[...e.kids,p]}),a=n.kids.filter(p=>an(p,e.date)),l=e.dish.trim(),c=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return h`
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
          ${a.map(p=>{let u=this.kidColorOf(p.id),b=e.kids.includes(p.id);return h`<button type="button" class="who-chip" style="--c:${u.color};--rgb:${u.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${o} @click=${()=>r(p.id)}>
              <span class="avatar" aria-hidden="true">${be(p.name)}</span>${p.name}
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
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return h``;if(this.choreDone(e))return this.renderDoneChore(e,n);let o=n.people?.length?n.people:n.kids.map(u=>({...u,role:"kid"})),i=n.kids.findIndex(u=>u.id===e.kid),r=n.kids[i],a=this.plan?fe(this.plan):void 0,l=a?.get(e.kid)??te(Math.max(0,i)),c=o.filter(u=>u.id!==e.kid),p=u=>{let b=n.kids.findIndex(d=>d.id===u.id);return b>=0?(a?.get(u.id)??te(b)).color:"var(--dark)"};return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:x}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Hn(e,n.today,n.time_zone)}</span>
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
              ${c.map(u=>h`<button type="button" class="done-by" style="--c:${p(u)}" @click=${()=>void this.toggleChore(e,u.id)}>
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
    `}renderDoneChore(e,n){let o=n.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Hn(e,n.today,n.time_zone)}${i?` · by ${i}`:""}`,a=!Mt(e.state)&&e.earned!=null?` · ${Wr(e.earned)}`:"";return h`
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
    </div>`}ownHint(e,n){let o=St(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${O(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${O(n.start)} to ${O(n.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=n.along.map(r=>Q(e).includes(r)?ae(e,r):pe(e,r));return`${o} drives there and back${i.length?`, with ${At(i)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return h``;let{day:o,event:i}=n,r=Q(e),a=$o(e,i),l=St(e,i),c=!!this.pending,p=P=>this.pending?.key===P?this.pending.value:void 0,u=[...e.people?.carpools??[]];for(let P of e.days)for(let N of P.events)for(let W of[N.drop,N.pick])W&&W!=="none"&&!r.includes(W)&&!u.some(g=>g.toLowerCase()===W.toLowerCase())&&u.push(W);let b=new Set(e.days.flatMap(P=>P.events.filter(N=>N.title===i.title).flatMap(N=>[N.drop,N.pick].map(W=>(W??"").toLowerCase()))));u.sort((P,N)=>Number(b.has(N.toLowerCase()))-Number(b.has(P.toLowerCase())));let d=P=>{if(!i.sides.includes(P))return x;let N=p(P)??p("both"),W=P==="drop"?i.drop:i.pick,g=N!==void 0?String(N):i.no_ride_unless_named&&W==="none"?"":W,C=g===""&&!(N===void 0&&i.no_ride_unless_named),D=g&&g!=="none"&&!r.includes(g)?g:"",T=z=>{this.otherOpen=null,this.setRide(i,P,g===z?"":z,r)},R=[...r.map(z=>[z,Ls(e,z)]),["none","Not needed"]],_=`${i.id}|${P}`,F=this.otherOpen===_;return h`<div class="field ride-box">
        <span class="field-label">${P==="drop"?"Drop-off":"Pick-up"} ${C?h`<span class="nobody">· nobody yet</span>`:x}</span>
        <div role="group" aria-label=${P==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${R.length+1}, minmax(0, 1fr))">
          ${R.map(([z,I])=>h`<button type="button" class="choice" aria-pressed=${g===z?"true":"false"} ?disabled=${c} @click=${()=>T(z)}>
                ${I}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${D?"true":"false"}
            aria-expanded=${F?"true":"false"}
            ?disabled=${c}
            @click=${()=>this.otherOpen=F?null:_}
          >
            ${D||"Other"}
          </button>
        </div>
        ${F?h`${u.length?h`<div role="group" aria-label=${P==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${u.map(z=>h`<button type="button" class="chip" aria-pressed=${g.toLowerCase()===z.toLowerCase()?"true":"false"} ?disabled=${c} @click=${()=>T(z)}>
                    ${z}
                  </button>`)}
            </div>`:x}
        <input
          type="text"
          .value=${D&&!u.some(z=>z.toLowerCase()===D.toLowerCase())?D:""}
          ?disabled=${c}
          aria-label=${P==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${z=>{let I=z.target.value.trim();I&&I!==g&&T(I)}}
          @keydown=${z=>{z.key==="Enter"&&z.target.blur()}}
        />`:x}
        ${!f&&g!==""&&g!=="none"?m(P,g):x}
      </div>`},m=(P,N)=>{let W=p(`along-${P}`),g=W!==void 0?W:P==="pick"?i.pick_along??[]:i.along,C=new Set(o.events.filter(R=>R.event_id===i.event_id&&!R.own).map(R=>R.kid)),D=[...ue(e).filter(R=>R!==i.kid&&!C.has(R)),...r.filter(R=>R!==N)];return D.length?h`<div class="field-sub">
        <span class="field-label">${P==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${P==="pick"?"Coming home too. Anyone already there just gets in.":P==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${P==="drop"?"Riding along on the drop-off":P==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${D.map(R=>{let _=r.includes(R),F=_?ae(e,R):pe(e,R),z=_?De:fe(e).get(R)??te(0);return h`<button
              type="button"
              class="who-chip"
              style="--c:${z.color};--rgb:${z.rgb}"
              aria-pressed=${g.includes(R)?"true":"false"}
              ?disabled=${c}
              @click=${()=>this.toggleAlong(i,R,P)}
            >
              <span class="avatar ${_?"driver":""}" aria-hidden="true">${be(F)}</span>${F}
            </button>`})}
        </div>
      </div>`:x},y=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",$=i.drop===i.pick&&r.includes(i.drop),k=p("stay"),f=k!==void 0?!!k:i.stay&&$,v=p("along"),A=v!==void 0?v:i.along,U=i.own?[...ue(e),...r.filter(P=>P!==i.own)]:[],G=i.own!=null&&i.takes!=null,se=i.own!=null&&!G,ye=p("takes"),V=ye!==void 0?ye:i.takes??null,ke=p("arrive"),Se=this.arriveDraft!==void 0?this.arriveDraft:ke!==void 0?ke:i.arrive_by,Qe=p("leave"),Ve=this.leaveDraft!==void 0?this.leaveDraft:Qe!==void 0?Qe:i.leave_by??null,Te=(P,N)=>{let W=P==="arrive",g=W?i.start:i.end,C=T=>()=>W?this.nudgeArrive(i,T):this.nudgeLeave(i,T),D=(T,R,_,F)=>h`<button
          type="button"
          class="step"
          aria-label=${R}
          ?disabled=${c||F}
          @pointerdown=${()=>this.startHold(C(T))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(C(T))}
        >
          ${_}
        </button>`;return h`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${W?"Arrive":"Leave"}</span>
          <span class="field-hint">${Sn(N-g)}</span>
        </span>
        <span class="stepper">
          ${D(-5,"Five minutes earlier","−",!W&&N-5<=i.start)}
          <span class="arrive-value">${O(N)}</span>
          ${D(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${W?"Arrive on time":"Leave at the end"}
            ?disabled=${c}
            @click=${()=>W?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},et=i.sides.includes("pick")||i.own!=null,xe=Se!=null||this.timesOpen.arrive,Ge=et&&(Ve!=null||this.timesOpen.leave),tt=P=>()=>{this.timesOpen={...this.timesOpen,[P]:!0}},vt=()=>h`${xe?Te("arrive",Se??i.start):x}
      ${Ge?Te("leave",Ve??i.end):x}
      ${!xe||!Ge&&et?h`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${xe?x:h`<button type="button" class="chip" ?disabled=${c} @click=${tt("arrive")}>Arrive early or late</button>`}
              ${!Ge&&et?h`<button type="button" class="chip" ?disabled=${c} @click=${tt("leave")}>Leave early or late</button>`:x}
            </div>
          </div>`:x}`,Re=i.sides.includes("drop")&&i.sides.includes("pick"),Oe=Re&&(f||this.stayDraft===i.id),yt=()=>{let P=Re?h`<div class="field">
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
          </div>`:x;if(!Oe)return h`${P} ${d("drop")} ${d("pick")}`;let N=f&&$?i.drop:"";return h`${P}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${N?x:h`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(W=>h`<button
                type="button"
                class="choice"
                aria-pressed=${N===W?"true":"false"}
                ?disabled=${c}
                @click=${()=>{if(N===W||!this.backend)return;let g=this.backend;this.stayDraft=null,this.save("stay",!0,()=>g.setRide(i.id,"both",W,this.scope,!0))}}
              >
                ${ae(e,W)}
              </button>`)}
          </div>
          ${N?m("both",N):x}
        </div>`},ge=[],Ie=P=>P==="none"?"Not needed":Ls(e,P),je=P=>r.includes(P)?ae(e,P):pe(e,P),xt=(P,N,W)=>{N===""&&!W.length||ge.push(`${P}: ${[N===""?"TBD":Ie(N),...W.map(je)].join(", ")}`)},ce=P=>i.no_ride_unless_named&&P==="none"?"":P;i.own||xt("Drop-off",ce(i.drop),i.along),i.own||xt("Pick-up",ce(i.pick),i.pick_along??[]),!i.own&&i.stay&&ge.push("Stay: yes"),G&&ge.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&ge.push(`Take along: ${i.along.map(je).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&ge.push(`Arrive: ${Sn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&ge.push(`Leave: ${Sn(i.leave_by-i.end)}`);let ve=p("attending"),we=ve!==void 0?!!ve:i.attending!==!1;i.attending===!1&&ge.splice(0,ge.length,"Attending: no");let w=Qt(e,i);w&&ge.push(`From: ${w.feed_name}`);let S=this.renderAddedFrom(e,w),j=o.date===this.today().date?"":`${re(o.date)} · `,H=Bn(i),Y=h`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${j}${G?"any time ":""}${H}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let P=i.place_name&&i.place_name!==i.title?i.place_name:"",N=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return h`${Y}
        ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:x}
        ${P?h`<div class="field"><span class="field-label">Where</span><span class="field-hint">${P}</span></div>`:x}
        <p class="field-hint">
          ${we?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${N}
        </p>
        <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!we)}>
          ${we?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:x}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...w?[`From: ${w.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${S}`}return i.where==="home"?h`${Y}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${S}`:h`
      ${Y}
      ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:x}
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
          </div>`:x}
      ${we?h`${i.where==="anywhere"?h`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:x}
            ${i.own?h`<p class="field-hint">${this.ownHint(e,i)}</p>`:yt()}
      ${i.own?h`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${V!=null?`Takes ${V} min, any time ${O(i.start)}–${O(i.end)}`:"At its set time"}</span>
            </span>
            ${V!=null?h`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${c||V<=5} @click=${()=>this.setTakes(i,Math.max(5,V-5))}>−</button>
                  <span class="arrive-value">${V} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${c||V+5>i.end-i.start} @click=${()=>this.setTakes(i,V+5)}>+</button>
                </span>`:x}
          </div>
          <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setTakes(i,V!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${V!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:x}
      ${se&&U.length?h`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${U.map(P=>h`<button type="button" class="chip" aria-pressed=${A.includes(P)?"true":"false"} ?disabled=${c} @click=${()=>this.toggleAlong(i,P)}>
                  ${r.includes(P)?ae(e,P):pe(e,P)}
                </button>`)}
            </div>
          </div>`:x}
      ${G?x:vt()}
`:h`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!we)}>
        ${we?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:x}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${ge.length?ge.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${we&&!i.own?h`<p class="field-hint">Tap a selected driver again to clear it.</p>`:x}
      ${S}
    `}renderAddedFrom(e,n){if(!n)return x;let o=e.outside?.feeds.find(l=>l.id===n.feed),i=o?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return h`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?h`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${n.feed_name}`}
          </button>`:x}
    </div>`}};gn.styles=tr,gn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",gn);function rc(s,t){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let c=0;c<=o;c++){let p=+(c*i).toFixed(1);r.push(`${p},${c%2?5:0}`),a.push(`${p},${t-(c%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return h`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${oe`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function Ur(s,t){return t===!1?!pt(s):t===!0?pt(s)&&!Mt(s.state):s.state===t}function ac(s){return`${s} ${s===1?"chore":"chores"} done`}function Wr(s){return`${We(s)} ${s===1?"point":"points"}`}var mn=class extends Ee{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=Hi(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(Vt);let n=e.toString();history.replaceState(history.state,"",`${location.pathname}${n?`?${n}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new Mn(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return h`<mydashlight-board .backend=${this.backend} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?h`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:x}`}};mn.styles=st`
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
  `,mn.properties={hass:{attribute:!1},narrow:{type:Boolean},backend:{state:!0},pairing:{state:!0}};customElements.get("mydashlight-panel")||customElements.define("mydashlight-panel",mn);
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
