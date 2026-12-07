var aa=Object.defineProperty;var us=(s,t)=>()=>(s&&(t=s(s=0)),t);var la=(s,t)=>{for(var e in t)aa(s,e,{get:t[e],enumerable:!0})};function ts(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function di(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function Ml(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function br(s){return Ml(s,t=>t.unicode)}function Dl(s){function t(e,n,o){let i=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}t(jt),t(xt,_l,{[yr]:[Tl,!0],[wr]:[[El,Cl]],[$r]:[Pl,!0]}),t(ui,void 0,{[xr]:[""]})}function kr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function Ll(s){let t=await new Promise((e,n)=>{let o=indexedDB.open(s,$l);hi[s]=o,o.onupgradeneeded=i=>{i.oldVersion<kl&&Dl(o.result)},kr(e,n,o)});return t.onclose=()=>gi(s),t}function Rl(s){return ss[s]||(ss[s]=Ll(s)),ss[s]}function Ge(s,t,e,n){return new Promise((o,i)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(d=>r.objectStore(d)),l;n(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function gi(s){let t=hi[s],e=t&&t.result;if(e){e.close();let n=os[s];if(n)for(let o of n)o()}delete hi[s],delete ss[s],delete os[s]}function Ol(s){return new Promise((t,e)=>{gi(s);let n=indexedDB.deleteDatabase(s);kr(t,e,n)})}function Il(s,t){let e=os[s];e||(e=os[s]=[]),e.push(t)}function It(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||jl.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Tr(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=zl)}function Nl(s){return s.map(({annotation:e,emoticon:n,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:p})=>{let u=[...new Set(Tr([...(r||[]).map(It).flat(),...(l||[]).map(It).flat(),...It(e),n]))].sort(),m={annotation:e,group:o,order:i,tags:l,tokens:u,unicode:d,version:p};if(n&&(m.emoticon=n),r&&(m.shortcodes=r),a){m.skinTones=[],m.skinUnicodes=[],m.skinVersions=[];for(let{tone:c,emoji:f,version:x}of a)m.skinTones.push(c),m.skinUnicodes.push(f),m.skinVersions.push(x)}return m})}function _r(s,t,e,n){s[t](e).onsuccess=o=>n&&n(o.target.result)}function yt(s,t,e){_r(s,"get",t,e)}function Er(s,t,e){_r(s,"getAll",t,e)}function mi(s){s.commit&&s.commit()}function Bl(s,t){let e=s[0];for(let n=1;n<s.length;n++){let o=s[n];t(e)>t(o)&&(e=o)}return e}function Cr(s,t){let e=Bl(s,o=>o.length),n=[];for(let o of e)s.some(i=>i.findIndex(r=>t(r)===t(o))===-1)||n.push(o);return n}async function Hl(s){return!await bi(s,jt,is)}async function Fl(s,t,e){let[n,o]=await Promise.all([ci,is].map(i=>bi(s,jt,i)));return n===e&&o===t}async function Ul(s,t){return Ge(s,xt,Nt,(n,o,i)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let p of d)if(r=p.unicode,t(p))return i(p);if(d.length<50)return i();a()}};a()})}async function Pr(s,t,e,n){try{let o=Nl(t);await Ge(s,[xt,jt],fi,([i,r],a)=>{let l,d,p=0;function u(){++p===2&&m()}function m(){if(!(l===n&&d===e)){i.clear();for(let c of o)i.put(c);r.put(n,ci),r.put(e,is),mi(a)}}yt(r,ci,c=>{l=c,u()}),yt(r,is,c=>{d=c,u()})})}finally{}}async function Wl(s,t){return Ge(s,xt,Nt,(e,n,o)=>{let i=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);Er(e.index(wr),i,o)})}async function Sr(s,t){let e=Tr(It(t));return e.length?Ge(s,xt,Nt,(n,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Cr(r,p=>p.unicode);i(d.sort((p,u)=>p.order<u.order?-1:1))};for(let d=0;d<e.length;d++){let p=e[d],u=d===e.length-1?IDBKeyRange.bound(p,p+"￿",!1,!0):IDBKeyRange.only(p);Er(n.index(yr),u,m=>{r.push(m),a()})}}):[]}async function Kl(s,t){let e=await Sr(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(i=>i.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Ul(s,o=>(o.shortcodes||[]).includes(t.toLowerCase()))||null}async function Vl(s,t){return Ge(s,xt,Nt,(e,n,o)=>yt(e,t,i=>{if(i)return o(i);yt(e.index($r),t,r=>o(r||null))}))}function bi(s,t,e){return Ge(s,t,Nt,(n,o,i)=>yt(n,e,i))}function Gl(s,t,e,n){return Ge(s,t,fi,(o,i)=>{o.put(n,e),mi(i)})}function ql(s,t){return Ge(s,ui,fi,(e,n)=>yt(e,t,o=>{e.put((o||0)+1,t),mi(n)}))}function Yl(s,t,e){return e===0?[]:Ge(s,[ui,xt],Nt,([n,o],i,r)=>{let a=[];n.index(xr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function p(c){if(a.push(c),a.length===e)return r(a);d.continue()}let u=d.primaryKey,m=t.byName(u);if(m)return p(m);yt(o,u,c=>{if(c)return p(c);d.continue()})}})}function Xl(s,t){let e=new Map;for(let o of s){let i=t(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let p=r.charAt(d),u=a.get(p);u||(u=new Map,a.set(p,u)),a=u}let l=a.get(ns);l||(l=[],a.set(ns,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let p=o.charAt(d),u=r.get(p);if(u)r=u;else return[]}if(i)return r.get(ns)||[];let a=[],l=[r];for(;l.length;){let p=[...l.shift().entries()].sort((u,m)=>u[0]<m[0]?-1:1);for(let[u,m]of p)u===ns?a.push(...m):l.push(m)}return a}}function Jl(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Zl.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function vr(s){Jl(s);let t=(m,c)=>m.name.toLowerCase()<c.name.toLowerCase()?-1:1,e=s.sort(t),o=Xl(s,m=>{let c=new Set;if(m.shortcodes)for(let f of m.shortcodes)for(let x of It(f))c.add(x);return c}),i=m=>o(m,!0),r=m=>o(m,!1),a=m=>{let c=It(m),f=c.map((x,k)=>(k<c.length-1?i:r)(x));return Cr(f,x=>x.name).sort(t)},l=new Map,d=new Map;for(let m of s){d.set(m.name.toLowerCase(),m);for(let c of m.shortcodes||[])l.set(c.toLowerCase(),m)}return{all:e,search:a,byShortcode:m=>l.get(m.toLowerCase()),byName:m=>d.get(m.toLowerCase())}}function un(s){if(!s)return s;if(Ql&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Ar(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function td(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||ed.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function Mr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function nd(s){let t=await fetch(s,{method:"HEAD"});Mr(t,s);let e=t.headers.get("etag");return Ar(e),e}async function pi(s){let t=await fetch(s);Mr(t,s);let e=t.headers.get("etag");Ar(e);let n=await t.json();return td(n),[e,n]}function sd(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,o=-1;++o<n;)t+=String.fromCharCode(e[o]);return t}function id(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),o=-1;++o<t;)n[o]=s.charCodeAt(o);return e}async function Dr(s){let t=JSON.stringify(s),e=id(t),n=await crypto.subtle.digest("SHA-1",e),o=sd(n);return btoa(o)}async function od(s,t){let e,n=await nd(t);if(!n){let o=await pi(t);n=o[0],e=o[1],n||(n=await Dr(e))}await Fl(s,t,n)||(e||(e=(await pi(t))[1]),await Pr(s,e,t,n))}async function rd(s,t){let[e,n]=await pi(t);e||(e=await Dr(n)),await Pr(s,n,t,e)}async function ad(s,t){try{await od(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var $l,kl,xt,jt,ui,Tl,yr,_l,xr,El,Cl,wr,ci,is,mr,Nt,fi,$r,Pl,Sl,Al,hi,ss,os,jl,zl,ns,Zl,Ql,ed,zt,vi=us(()=>{$l=1,kl=1,xt="emoji",jt="keyvalue",ui="favorites",Tl="tokens",yr="tokens",_l="unicode",xr="count",El="group",Cl="order",wr="group-order",ci="eTag",is="url",mr="skinTone",Nt="readonly",fi="readwrite",$r="skinUnicodes",Pl="skinUnicodes",Sl="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Al="en";hi={},ss={},os={};jl=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);zl=2;ns="";Zl=["name","url"];Ql=typeof wrappedJSObject<"u";ed=["annotation","emoji","group","order","version"];zt=class{constructor({dataSource:t=Sl,locale:e=Al,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=vr(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await Rl(this._dbName);Il(this._dbName,this._clear);let e=this.dataSource;await Hl(t)?await rd(t,e):this._lazyUpdate=ad(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return di(t),await this.ready(),br(await Wl(this._db,t)).map(un)}async getEmojiBySearchQuery(t){ts(t),await this.ready();let e=this._custom.search(t),n=br(await Sr(this._db,t)).map(un);return[...e,...n]}async getEmojiByShortcode(t){ts(t),await this.ready();let e=this._custom.byShortcode(t);return e||un(await Kl(this._db,t))}async getEmojiByUnicodeOrName(t){ts(t),await this.ready();let e=this._custom.byName(t);return e||un(await Vl(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await bi(this._db,jt,mr)||0}async setPreferredSkinTone(t){return di(t),await this.ready(),Gl(this._db,jt,mr,t)}async incrementFavoriteEmojiCount(t){return ts(t),await this.ready(),ql(this._db,t)}async getTopFavoriteEmoji(t){return di(t),await this.ready(),(await Yl(this._db,this._custom,t)).map(un)}set customEmoji(t){this._custom=vr(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await gi(this._dbName)}async delete(){await this._shutdown(),await Ol(this._dbName)}}});function Rr(s){return s.unicode.includes("‍")}function md(s){let t=Or(s,"#000"),e=Or(s,"#fff");return t&&e&&gd(t,e)}function bd(){let s=Object.entries(dd);try{for(let[t,e]of s)if(md(t))return e}catch{}finally{}return s[0][1]}function kd(s,t){if(t===0)return s;let e=s.indexOf(xd);return e!==-1?s.substring(0,e)+String.fromCodePoint(wd+t-1)+s.substring(e):(s.endsWith(vd)&&(s=s.substring(0,s.length-1)),s+yd+String.fromCodePoint($d+t-1))}function je(s){s.preventDefault(),s.stopPropagation()}function $i(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function Wr(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function Td(s,t){let e=n=>{let o={};for(let i of n)typeof i.tone=="number"&&i.version<=t&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:n,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:n,name:a,shortcodes:i,url:r,category:l,annotation:d,id:n||a,skins:o&&e(o)}))}function Ed(s,t,e){let n;_d?(n=new ResizeObserver(e),n.observe(s)):as(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function Ir(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function jr(s,t,e){let n=Ir(t);if(!n){if(!wt){wt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])wt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(wt),wt.firstChild.nodeValue=s,Ir(wt)}finally{wt.remove()}}return n}function Pd(s,t,e){let n=!0;for(let o of s){let i=e(o);if(!i)continue;typeof ki>"u"&&(ki=jr(Cd,t,t));let a=jr(o.unicode,i,t)/1.8<ki;Ci.set(o.unicode,a),a||(n=!1)}return n}function Sd(s){return Wr(s,t=>t)}function Ad(s){s&&(s.scrollTop=0)}function fn(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function zr(s){return""+s}function Md(s){let t=document.createElement("template");return t.innerHTML=s,t}function Id(s,t){Od?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function jd(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function zd(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,o=!1;n?o=jd(n,s):(o=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),o&&Id(n,s)}function Nd(s,t){for(let e of t){let{targetNode:n,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)n.removeAttribute(r);else{let p=a+zr(d)+l;n.setAttribute(r,p)}else{let p;Array.isArray(d)?zd(d,e):d instanceof Element?(p=d,n.replaceWith(p)):n.nodeValue=zr(d),p&&(e.targetNode=p)}}}function Bd(s){let t="",e=!1,n=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,p=s.length;d<p;d++){let u=s[d];if(t+=u.slice(a),d===p-1)break;for(let g=0;g<u.length;g++)switch(u.charAt(g)){case"<":{u.charAt(g+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let m=r[r.length-1],c=fn(i,m,()=>[]),f,x,k;if(n){let g=/(\S+)="?([^"=]*)$/.exec(u);f=g[1],x=g[2];let v=/^([^">]*)("?)/.exec(s[d+1]);k=v[1],t=t.slice(0,-1*g[0].length),a=v[0].length}else a=0;let _={attributeName:f,attributeValuePre:x,attributeValuePost:k,expressionIndex:d};c.push(_),!e&&!n&&(t+=" ")}return{template:Md(t),elementsToBindings:i}}function Nr(s,t,e){for(let n=0;n<s.length;n++){let o=s[n],i=o.attributeName?t:t.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Hd(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))Nr(n,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=t.get(++r);a&&Nr(a,i,e)}while(i=o.nextNode())}return e}function Fd(s){let{template:t,elementsToBindings:e}=fn(Dd,s,()=>Bd(s)),n=t.cloneNode(!0).content.firstElementChild,o=Hd(n,e);return function(r){return Nd(r,o),n}}function Ud(s){let t=fn(Ld,s,()=>new Map),e=Rd;function n(i,...r){let a=fn(t,i,()=>new Map);return fn(a,e,()=>Fd(i))(r)}function o(i,r,a){return i.map((l,d)=>{let p=e;e=a(l);try{return r(l,d)}finally{e=p}})}return{map:o,html:n}}function Wd(s,t,e,n,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:p,unicodeWithSkin:u}=e,{html:m,map:c}=Ud(t);function f(g,v,M){return c(g,(j,K)=>m`<button role="${v?"option":"menuitem"}" aria-selected="${v?K===t.activeSearchItem:null}" aria-label="${d(j,t.currentSkinTone)}" title="${p(j)}" class="${"emoji"+(v&&K===t.activeSearchItem?" active":"")+(j.unicode?"":" custom-emoji")}" id="${`${M}-${j.id}`}" style="${j.unicode?null:`--custom-emoji-background: url(${JSON.stringify(j.url)})`}">${j.unicode?u(j,t.currentSkinTone):""}</button>`,j=>`${M}-${j.id}`)}let k=m`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${c(t.skinTones,(g,v)=>m`<div id="skintone-${v}" class="emoji ${v===t.activeSkinTone?"active":""}" aria-selected="${v===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[v]}" aria-label="${t.i18n.skinTones[v]}">${g}</div>`,g=>g)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${c(t.groups,g=>m`<button role="tab" class="nav-button" aria-controls="tab-${g.id}" aria-label="${t.i18n.categories[g.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===g.id}" title="${t.i18n.categories[g.name]}" data-group-id="${g.id}"><div class="nav-emoji emoji">${g.emoji}</div></button>`,g=>g.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${c(t.currentEmojisWithCategories,(g,v)=>m`<div><div id="menu-label-${v}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:g.category?g.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${v!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(g.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${v}" id="${t.searchMode?"search-results":null}">${f(g.emojis,t.searchMode,"emo")}</div></div>`,g=>g.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${f(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,_=(g,v)=>{for(let M of s.querySelectorAll(`[${g}]`))v(M,M.getAttribute(g))};if(l){s.appendChild(k);for(let g of["click","focusout","input","keydown","keyup"])_(`data-on-${g}`,(v,M)=>{v.addEventListener(g,n[M])});_("data-ref",(g,v)=>{i[v]=g}),r.addEventListener("abort",()=>{s.removeChild(k)})}_("data-action",(g,v)=>{let M=a.get(v);M||a.set(v,M=new WeakSet),M.has(g)||(M.add(g),o[v](g))})}function Kd(s){let t=!1,e,n=new Map,o=new Set,i,r=()=>{if(t)return;let d=[...o];o.clear();try{for(let p of d)p()}finally{i=!1,o.size&&(i=!0,ls(r))}},a=new Proxy({},{get(d,p){if(e){let u=n.get(p);u||(u=new Set,n.set(p,u)),u.add(e)}return d[p]},set(d,p,u){if(d[p]!==u){d[p]=u;let m=n.get(p);if(m){for(let c of m)o.add(c);i||(i=!0,ls(r))}}return!0}}),l=d=>{let p=()=>{let u=e;e=p;try{return d()}finally{e=u}};return p()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function Ti(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function Vd(s,t,e){{let n=s.closest(".tabpanel"),o=Br.get(n);o||(o=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),Br.set(n,o),t.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Gd(s,t){let e={},n=new AbortController,o=n.signal,{state:i,createEffect:r}=Kd(o),a=new Map;rs(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),rs(i,t),rs(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:pd,isRtl:!1,currentGroupIndex:0,groups:yi,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=$=>{s.getElementById($).focus()},d=$=>s.getElementById(`emo-${$.id}`),p=($,A)=>{e.rootElement.dispatchEvent(new CustomEvent($,{detail:A,bubbles:!0,composed:!0}))},u=($,A)=>$.id===A.id,m=($,A)=>{let{category:O,emojis:z}=$,{category:V,emojis:Z}=A;return O!==V?!1:Ti(z,Z,u)},c=$=>{Ti(i.currentEmojis,$,u)||(i.currentEmojis=$)},f=$=>{i.searchMode!==$&&(i.searchMode=$)},x=$=>{Ti(i.currentEmojisWithCategories,$,m)||(i.currentEmojisWithCategories=$)},k=($,A)=>A&&$.skins&&$.skins[A]||$.unicode,v={labelWithSkin:($,A)=>Sd([$.name||k($,A),$.annotation,...$.shortcodes||_i].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||_i).join(", "),unicodeWithSkin:k},M={onClickSkinToneButton:Je,onEmojiClick:Tt,onNavClick:Xe,onNavKeydown:Ze,onSearchKeydown:Ye,onSkinToneOptionsClick:Ee,onSkinToneOptionsFocusOut:ve,onSkinToneOptionsKeydown:ue,onSkinToneOptionsKeyup:ae,onSearchInput:Be},j={calculateEmojiGridStyle:ye,updateOnIntersection:W},K=!0;r(()=>{Wd(s,i,v,M,j,e,o,a,K),K=!1}),i.emojiVersion||wi().then($=>{$||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function $(){let A=!1,O=setTimeout(()=>{A=!0,i.message=i.i18n.loadingMessage},cd);try{await i.database.ready(),i.databaseLoaded=!0}catch(z){console.error(z),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(O),A&&(A=!1,i.message="")}}i.database&&$()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Lr};`}),r(()=>{i.customEmoji&&i.database&&te()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Ei&&(i.groups=Ei):i.groups!==yi&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=yi)}),r(()=>{async function $(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}$()}),r(()=>{i.skinTones=Array(Lr).fill().map(($,A)=>kd(i.skinToneEmoji,A))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function $(){let{database:A}=i,O=(await Promise.all(ud.map(z=>A.getEmojiByUnicodeOrName(z)))).filter(Boolean);i.defaultFavoriteEmojis=O}i.databaseLoaded&&$()});function te(){let{customEmoji:$,database:A}=i,O=$||_i;A.customEmoji!==O&&(A.customEmoji=O)}r(()=>{async function $(){te();let{database:A,defaultFavoriteEmojis:O,numColumns:z}=i,V=await A.getTopFavoriteEmoji(z),Z=await ke(Wr([...V,...O],fe=>fe.unicode||fe.name).slice(0,z));i.currentFavorites=Z}i.databaseLoaded&&i.defaultFavoriteEmojis&&$()});function ye($){Ed($,o,()=>{{let A=getComputedStyle(e.rootElement),O=parseInt(A.getPropertyValue("--num-columns"),10),z=A.getPropertyValue("direction")==="rtl";i.numColumns=O,i.isRtl=z}})}function W($){Vd($,o,A=>{for(let{target:O,isIntersecting:z}of A)O.classList.toggle("onscreen",z)})}r(()=>{async function $(){let{searchText:A,currentGroup:O,databaseLoaded:z,customEmoji:V}=i;if(!z)i.currentEmojis=[],i.searchMode=!1;else if(A.length>=ld){let Z=await xe(A);i.searchText===A&&(c(Z),f(!0))}else{let{id:Z}=O;if(Z!==-1||V&&V.length){let fe=await kt(Z);i.currentGroup.id===Z&&(c(fe),f(!1))}}}$()});let $e=()=>{as(()=>Ad(e.tabpanelElement))};r(()=>{let{currentEmojis:$,emojiVersion:A}=i,O=$.filter(z=>z.unicode).filter(z=>Rr(z)&&!Ci.has(z.unicode));if(!A&&O.length)c($),as(()=>De(O));else{let z=A?$:$.filter(it);c(z),$e()}});function De($){Pd($,e.baselineEmoji,d)?$e():i.currentEmojis=[...i.currentEmojis]}function it($){return!$.unicode||!Rr($)||Ci.get($.unicode)}async function qe($){let A=i.emojiVersion||await wi();return $.filter(({version:O})=>!O||O<=A)}async function ke($){return Td($,i.emojiVersion||await wi())}async function kt($){let A=$===-1?i.customEmoji:await i.database.getEmojiByGroup($);return ke(await qe(A))}async function xe($){return ke(await qe(await i.database.getEmojiBySearchQuery($)))}r(()=>{}),r(()=>{function $(){let{searchMode:O,currentEmojis:z}=i;if(O)return[{category:"",emojis:z}];let V=new Map;for(let Z of z){let fe=Z.category||"",Ce=V.get(fe);Ce||(Ce=[],V.set(fe,Ce)),Ce.push(Z)}return[...V.entries()].map(([Z,fe])=>({category:Z,emojis:fe})).sort((Z,fe)=>i.customCategorySorting(Z.category,fe.category))}let A=$();x(A)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:$}=i;Fr(()=>{i.searchText=($||"").trim(),i.activeSearchItem=-1})});function Ye($){if(!i.searchMode||!i.currentEmojis.length)return;let A=O=>{je($),i.activeSearchItem=$i(O,i.activeSearchItem,i.currentEmojis)};switch($.key){case"ArrowDown":return A(!1);case"ArrowUp":return A(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return je($),ze(i.currentEmojis[i.activeSearchItem].id)}}function Xe($){let{target:A}=$,O=A.closest(".nav-button");if(!O)return;let z=parseInt(O.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(V=>V.id===z)}function Ze($){let{target:A,key:O}=$,z=V=>{V&&(je($),V.focus())};switch(O){case"ArrowLeft":return z(A.previousElementSibling);case"ArrowRight":return z(A.nextElementSibling);case"Home":return z(A.parentElement.firstElementChild);case"End":return z(A.parentElement.lastElementChild)}}async function Le($){let A=await i.database.getEmojiByUnicodeOrName($),O=[...i.currentEmojis,...i.currentFavorites].find(V=>V.id===$),z=O.unicode&&k(O,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount($),{emoji:A,skinTone:i.currentSkinTone,...z&&{unicode:z},...O.name&&{name:O.name}}}async function ze($){let A=Le($);p("emoji-click-sync",A),p("emoji-click",await A)}function Tt($){let{target:A}=$;if(!A.classList.contains("emoji"))return;je($);let O=A.id.substring(4);ze(O)}function Ne($){i.currentSkinTone=$,i.skinTonePickerExpanded=!1,l("skintone-button"),p("skin-tone-change",{skinTone:$}),i.database.setPreferredSkinTone($)}function Ee($){let{target:{id:A}}=$,O=A&&A.match(/^skintone-(\d)/);if(!O)return;je($);let z=parseInt(O[1],10);Ne(z)}function Je($){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(je($),as(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function ue($){if(!i.skinTonePickerExpanded)return;let A=async O=>{je($),i.activeSkinTone=O};switch($.key){case"ArrowUp":return A($i(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return A($i(!1,i.activeSkinTone,i.skinTones));case"Home":return A(0);case"End":return A(i.skinTones.length-1);case"Enter":return je($),Ne(i.activeSkinTone);case"Escape":return je($),i.skinTonePickerExpanded=!1,l("skintone-button")}}function ae($){if(i.skinTonePickerExpanded)switch($.key){case" ":return je($),Ne(i.activeSkinTone)}}async function ve($){let{relatedTarget:A}=$;(!A||A.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Be($){i.rawSearchText=$.target.value}return{$set($){rs(i,$)},$destroy(){n.abort()}}}function Hr(s){s instanceof $t||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Ei,yi,ld,Lr,Fr,dd,cd,hd,pd,ud,Ur,fd,Or,gd,xi,wi,Ci,vd,yd,xd,wd,$d,as,_d,Cd,ki,wt,Dd,Ld,Rd,Od,ls,Br,_i,rs,qd,Yd,Xd,Zd,Kr,Jd,$t,Vr,Gr=us(()=>{vi();Ei=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),yi=Ei.slice(1),ld=2,Lr=6,Fr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;dd={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},cd=1e3,hd="🖐️",pd=8,ud=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Ur='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',fd=(s,t)=>s<t?-1:s>t?1:0,Or=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${Ur}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},gd=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};wi=()=>(xi||(xi=new Promise(s=>Fr(()=>s(bd())))),xi),Ci=new Map,vd="️",yd="\uD83C",xd="‍",wd=127995,$d=57339;as=requestAnimationFrame,_d=typeof ResizeObserver=="function";Cd="😀";Dd=new WeakMap,Ld=new WeakMap,Rd=Symbol("un-keyed"),Od="replaceChildren"in Element.prototype;ls=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Br=new WeakMap;_i=[],{assign:rs}=Object;qd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Yd="en",Xd={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Zd=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Kr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Jd=`:host{--emoji-font-family:${Ur}}`,$t=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Zd+Jd,this.shadowRoot.appendChild(e),this._ctx={locale:Yd,dataSource:qd,skinToneEmoji:hd,customCategorySorting:fd,customEmoji:null,i18n:Xd,emojiVersion:null,...t};for(let n of Kr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Hr(this),this._cmp||(this._cmp=Gd(this.shadowRoot,this._ctx))}disconnectedCallback(){Hr(this),ls(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new zt({locale:t,dataSource:e}))}_dbFlush(){ls(()=>this._dbCreate())}},Vr={};for(let s of Kr)Vr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties($t.prototype,Vr);customElements.get("emoji-picker")||customElements.define("emoji-picker",$t)});var qr={};la(qr,{Database:()=>zt,Picker:()=>$t});var Yr=us(()=>{Gr();vi()});var Tn=globalThis,_n=Tn.ShadowRoot&&(Tn.ShadyCSS===void 0||Tn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fs=Symbol(),Oi=new WeakMap,Ft=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==fs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(_n&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=Oi.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Oi.set(e,t))}return t}toString(){return this.cssText}},Ii=s=>new Ft(typeof s=="string"?s:s+"",void 0,fs),rt=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,o,i)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Ft(e,s,fs)},ji=(s,t)=>{if(_n)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=Tn.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,s.appendChild(n)}},gs=_n?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return Ii(e)})(s):s;var{is:da,defineProperty:ca,getOwnPropertyDescriptor:ha,getOwnPropertyNames:pa,getOwnPropertySymbols:ua,getPrototypeOf:fa}=Object,En=globalThis,zi=En.trustedTypes,ga=zi?zi.emptyScript:"",ma=En.reactiveElementPolyfillSupport,Ut=(s,t)=>s,ms={toAttribute(s,t){switch(t){case Boolean:s=s?ga:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Bi=(s,t)=>!da(s,t),Ni={attribute:!0,type:String,converter:ms,reflect:!1,useDefault:!1,hasChanged:Bi};Symbol.metadata??=Symbol("metadata"),En.litPropertyMetadata??=new WeakMap;var He=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ni){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&ca(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:i}=ha(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ni}static _$Ei(){if(this.hasOwnProperty(Ut("elementProperties")))return;let t=fa(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ut("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ut("properties"))){let e=this.properties,n=[...pa(e),...ua(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(gs(o))}else t!==void 0&&e.push(gs(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ji(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:ms).toAttribute(e,n.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ms;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,n,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??Bi)(i,e)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:i},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};He.elementStyles=[],He.shadowRootOptions={mode:"open"},He[Ut("elementProperties")]=new Map,He[Ut("finalized")]=new Map,ma?.({ReactiveElement:He}),(En.reactiveElementVersions??=[]).push("2.1.2");var vs=globalThis,Hi=s=>s,Cn=vs.trustedTypes,Fi=Cn?Cn.createPolicy("lit-html",{createHTML:s=>s}):void 0,ys="$lit$",Fe=`lit$${Math.random().toFixed(9).slice(2)}$`,xs="?"+Fe,ba=`<${xs}>`,dt=document,Kt=()=>dt.createComment(""),Vt=s=>s===null||typeof s!="object"&&typeof s!="function",ws=Array.isArray,qi=s=>ws(s)||typeof s?.[Symbol.iterator]=="function",bs=`[ 	
\f\r]`,Wt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ui=/-->/g,Wi=/>/g,at=RegExp(`>|${bs}(?:([^\\s"'>=/]+)(${bs}*=${bs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ki=/'/g,Vi=/"/g,Yi=/^(?:script|style|textarea|title)$/i,$s=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),h=$s(1),se=$s(2),Cc=$s(3),Ue=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Gi=new WeakMap,lt=dt.createTreeWalker(dt,129);function Xi(s,t){if(!ws(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Fi!==void 0?Fi.createHTML(t):t}var Zi=(s,t)=>{let e=s.length-1,n=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Wt;for(let a=0;a<e;a++){let l=s[a],d,p,u=-1,m=0;for(;m<l.length&&(r.lastIndex=m,p=r.exec(l),p!==null);)m=r.lastIndex,r===Wt?p[1]==="!--"?r=Ui:p[1]!==void 0?r=Wi:p[2]!==void 0?(Yi.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=at):p[3]!==void 0&&(r=at):r===at?p[0]===">"?(r=o??Wt,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,d=p[1],r=p[3]===void 0?at:p[3]==='"'?Vi:Ki):r===Vi||r===Ki?r=at:r===Ui||r===Wi?r=Wt:(r=at,o=void 0);let c=r===at&&s[a+1].startsWith("/>")?" ":"";i+=r===Wt?l+ba:u>=0?(n.push(d),l.slice(0,u)+ys+l.slice(u)+Fe+c):l+Fe+(u===-2?a:c)}return[Xi(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Gt=class s{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let i=0,r=0,a=t.length-1,l=this.parts,[d,p]=Zi(t,e);if(this.el=s.createElement(d,n),lt.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=lt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(ys)){let m=p[r++],c=o.getAttribute(u).split(Fe),f=/([.?@])?(.*)/.exec(m);l.push({type:1,index:i,name:f[2],strings:c,ctor:f[1]==="."?Sn:f[1]==="?"?An:f[1]==="@"?Mn:ht}),o.removeAttribute(u)}else u.startsWith(Fe)&&(l.push({type:6,index:i}),o.removeAttribute(u));if(Yi.test(o.tagName)){let u=o.textContent.split(Fe),m=u.length-1;if(m>0){o.textContent=Cn?Cn.emptyScript:"";for(let c=0;c<m;c++)o.append(u[c],Kt()),lt.nextNode(),l.push({type:2,index:++i});o.append(u[m],Kt())}}}else if(o.nodeType===8)if(o.data===xs)l.push({type:2,index:i});else{let u=-1;for(;(u=o.data.indexOf(Fe,u+1))!==-1;)l.push({type:7,index:i}),u+=Fe.length-1}i++}}static createElement(t,e){let n=dt.createElement("template");return n.innerHTML=t,n}};function ct(s,t,e=s,n){if(t===Ue)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,i=Vt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=ct(s,o._$AS(s,t.values),o,n)),t}var Pn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??dt).importNode(e,!0);lt.currentNode=o;let i=lt.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Et(i,i.nextSibling,this,t):l.type===1?d=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(d=new Dn(i,this,t)),this._$AV.push(d),l=n[++a]}r!==l?.index&&(i=lt.nextNode(),r++)}return lt.currentNode=dt,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},Et=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ct(this,t,e),Vt(t)?t===y||t==null||t===""?(this._$AH!==y&&this._$AR(),this._$AH=y):t!==this._$AH&&t!==Ue&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):qi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==y&&Vt(this._$AH)?this._$AA.nextSibling.data=t:this.T(dt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Gt.createElement(Xi(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Pn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(t){let e=Gi.get(t.strings);return e===void 0&&Gi.set(t.strings,e=new Gt(t)),e}k(t){ws(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let i of t)o===e.length?e.push(n=new s(this.O(Kt()),this.O(Kt()),this,this.options)):n=e[o],n._$AI(i),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=Hi(t).nextSibling;Hi(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=y}_$AI(t,e=this,n,o){let i=this.strings,r=!1;if(i===void 0)t=ct(this,t,e,0),r=!Vt(t)||t!==this._$AH&&t!==Ue,r&&(this._$AH=t);else{let a=t,l,d;for(t=i[0],l=0;l<i.length-1;l++)d=ct(this,a[n+l],e,l),d===Ue&&(d=this._$AH[l]),r||=!Vt(d)||d!==this._$AH[l],d===y?t=y:t!==y&&(t+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(t)}j(t){t===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Sn=class extends ht{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===y?void 0:t}},An=class extends ht{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==y)}},Mn=class extends ht{constructor(t,e,n,o,i){super(t,e,n,o,i),this.type=5}_$AI(t,e=this){if((t=ct(this,t,e,0)??y)===Ue)return;let n=this._$AH,o=t===y&&n!==y||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==y&&(n===y||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Dn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ct(this,t)}},Ji={M:ys,P:Fe,A:xs,C:1,L:Zi,R:Pn,D:qi,V:ct,I:Et,H:ht,N:An,U:Mn,B:Sn,F:Dn},va=vs.litHtmlPolyfillSupport;va?.(Gt,Et),(vs.litHtmlVersions??=[]).push("3.3.3");var Ln=(s,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let i=e?.renderBefore??null;n._$litPart$=o=new Et(t.insertBefore(Kt(),i),i,void 0,e??{})}return o._$AI(s),o};var ks=globalThis,Te=class extends He{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ln(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ue}};Te._$litElement$=!0,Te.finalized=!0,ks.litElementHydrateSupport?.({LitElement:Te});var ya=ks.litElementPolyfillSupport;ya?.({LitElement:Te});(ks.litElementVersions??=[]).push("4.2.2");var Ct="mydashlight",Bc=`/api/${Ct}/pair`,Hc=`/api/${Ct}/pair/poll`,Fc=`/${Ct}`,qt="pair";function Qi(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Ts(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function eo(s){let t=new URLSearchParams(s);return t.has(qt)?Ts(t.get(qt)??""):null}function xa(s){if(s<60)return"just now";let t=Math.round(s/60);return`${t} minute${t===1?"":"s"} ago`}var Yt=class extends Te{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let n=await this.connection.sendMessagePromise({type:`${Ct}/pair/check`,code:e});n.found?(this.waiting=n,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(n){this.error=this.message(n),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${Ct}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let n=e?.code;return n==="unauthorized"?"Only a Home Assistant admin can pair a screen.":n==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":n==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return h`<form @submit=${o=>{o.preventDefault();let i=Ts(this.typed);i&&this.check(i)}}>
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
      <p class="code">${Qi(e.code??"")}</p>
      ${o?h`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:y}
      <p>
        A screen at ${e.address} asked ${xa(e.age??0)}. Check the code matches the one on the screen. It will be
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
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,h`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};Yt.styles=rt`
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
  `,Yt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",Yt);function I(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function We(s){let t=Math.floor(Math.round(s)/60)%24;return`${I(s)} ${t<12?"AM":"PM"}`}function no(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function pt(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function Rn(s){return s?`${pt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Jt(s){return s?`${pt(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function On(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var wa=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),$a=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),ka=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),Ta=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Xt(s){return new Date(`${s}T12:00:00Z`)}function Pe(s){let t=Xt(s);return`${wa.format(t)}, ${ka.format(t)}`}function ut(s){return Ta.format(Xt(s))}function ie(s){return $a.format(Xt(s))}function _s(s,t){let e=Se(t,s);return e>=0&&e<7?ie(s):`${ie(s)} ${ut(s)}`}function Se(s,t){return Math.round((Xt(t).getTime()-Xt(s).getTime())/864e5)}function Zt(s,t=new Date){let e=_a(s);if(!e)return Zt("UTC",t);let n=e.formatToParts(t),o=i=>n.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var to=new Map;function _a(s){let t=to.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return to.set(s,t),t}function Es(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let o=Zt(e,s),i=Zt(e,t).date;return o.date===i?`at ${We(o.minutes)}`:`on ${ie(o.date)} at ${We(o.minutes)}`}var Y=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function oo(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function ro(s){let t=(s??"").trim(),e=o=>{let i=o.exec(t);return i?(t=t.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var tt="mydashlight",Ae=14,ao=7,zn=28,Cs=3e4,so=3e4;function In(s){if(s instanceof Y)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new Y(String(t.code??"error"),t.message)}return typeof s=="number"?new Y("connection_lost","Lost the connection to Home Assistant."):new Y("error",String(s))}function io(s,t){return new Promise((e,n)=>{let o=setTimeout(()=>n(new Y("timeout","Home Assistant didn’t answer.")),t);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),n(i)})})}var Qt=class{constructor(t,e,n,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.message=e,this.onMessage=n,this.onFailed=o,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},jn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=Ae;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new Y("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},Cs),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let t={type:`${tt}/rides/subscribe`};this.days!==Ae&&(t.days=this.days),this.rides=new Qt(this.conn,t,e=>{e.plan?this.emit(e.plan):this.fail(new Y("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(t){let e=Math.min(zn,Math.max(Ae,Math.round(t)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await io(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_plan",service_data:{days:Ae},return_response:!0}),so);this.emit(t.response)}catch(t){this.fail(In(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e})}catch(n){throw In(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e,return_response:!0})}catch(o){throw In(o)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,o,i,r,a){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:o,alike:i,...r!=null?{arrive_early:r}:{},...a!=null?{built_in:a}:{}}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,o,i){return this.call("set_ride",i===void 0?{event:t,side:e,driver:n,scope:o}:{event:t,side:e,driver:n,scope:o,stay:i})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:On(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:On(e),scope:n})}setActualStart(t,e,n){return this.call("set_actual_start",e==null?{event:t,scope:n}:{event:t,time:On(e),scope:n})}setTakeAlong(t,e,n,o="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:o})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,o,i){return this.call("set_people",{event:t,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:n,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(t){let e=!1,n=!1,o=async()=>{try{let a=await io(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_chores",service_data:{},return_response:!0}),so);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},i=new Qt(this.conn,{type:`${tt}/chores/subscribe`},a=>{e||(n=!0,t(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},Cs);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(t){let e=!1,n=!1,o=new Qt(this.conn,{type:`${tt}/lunch/subscribe`},r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});o.open();let i=setInterval(()=>{o.live||o.open()},Cs);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,o){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:o})}async setChoreDone(t,e,n,o){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e})}catch(n){throw In(n)}}};var lo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Nn=s=>(...t)=>({_$litDirective$:s,values:t}),Pt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:Ea}=Ji,co=s=>s;var Ps=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t,po=s=>s?._$litType$?.h!=null;var ho=()=>document.createComment(""),Ke=(s,t,e)=>{let n=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=n.insertBefore(ho(),o),r=n.insertBefore(ho(),o);e=new Ea(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=co(l).nextSibling;co(n).insertBefore(l,o),l=d}}}return e},nt=(s,t,e=s)=>(s._$AI(t,e),s),Ca={},en=(s,t=Ca)=>s._$AH=t,tn=s=>s._$AH,Bn=s=>{s._$AR(),s._$AA.remove()},uo=s=>{s._$AR()};var fo=s=>po(s)?s._$litType$.h:s.strings,go=Nn(class extends Pt{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[t]){let e=Ps(this.it)?fo(this.it):null,n=Ps(t)?fo(t):null;if(e!==null&&(n===null||e!==n)){let o=tn(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=Ln(y,r),i.setConnected(!1),this.et.set(e,i)}en(i,[o]),Ke(i,void 0,o)}if(n!==null){if(e===null||e!==n){let o=this.et.get(n);if(o!==void 0){let i=tn(o).pop();uo(s),Ke(s,void 0,i),en(s,[i])}}this.it=t}else this.it=void 0;return this.render(t)}});var mo=(s,t,e)=>{let n=new Map;for(let o=t;o<=e;o++)n.set(s[o],o);return n},Me=Nn(class extends Pt{constructor(s){if(super(s),s.type!==lo.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let o=[],i=[],r=0;for(let a of s)o[r]=n?n(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let o=tn(s),{values:i,keys:r}=this.dt(t,e,n);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,p,u=0,m=o.length-1,c=0,f=i.length-1;for(;u<=m&&c<=f;)if(o[u]===null)u++;else if(o[m]===null)m--;else if(a[u]===r[c])l[c]=nt(o[u],i[c]),u++,c++;else if(a[m]===r[f])l[f]=nt(o[m],i[f]),m--,f--;else if(a[u]===r[f])l[f]=nt(o[u],i[f]),Ke(s,l[f+1],o[u]),u++,f--;else if(a[m]===r[c])l[c]=nt(o[m],i[c]),Ke(s,o[u],o[m]),m--,c++;else if(d===void 0&&(d=mo(r,c,f),p=mo(a,u,m)),d.has(a[u]))if(d.has(a[m])){let x=p.get(r[c]),k=x!==void 0?o[x]:null;if(k===null){let _=Ke(s,o[u]);nt(_,i[c]),l[c]=_}else l[c]=nt(k,i[c]),Ke(s,o[u],k),o[x]=null;c++}else Bn(o[m]),m--;else Bn(o[u]),u++;for(;c<=f;){let x=Ke(s,l[f+1]);nt(x,i[c]),l[c++]=x}for(;u<=m;){let x=o[u++];x!==null&&Bn(x)}return this.ut=r,en(s,l),Ue}});var Hn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function Q(s){return Hn[(s%Hn.length+Hn.length)%Hn.length]}var Fn="#23272E",Ss="35,39,46";function St(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function vo(s,t,e){let n=[],o={};for(let i of s.outside?.days[t.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||t.from!=null&&i.end<=t.from)continue;let a=St(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;n.push(Pa(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:n,items:o}}function Pa(s,t,e,n){let o={text:n,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function yo(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(o=>e.includes(o)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function Un(s,t,e,n){return s?.outside?.days[t]?.find(o=>o.feed===e&&o.key===n)??null}function nn(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function bo(s,t,e){let n=t?s.was_date:s.date,o=t?s.was_start:s.start,i=e?`${ie(n)} `:"";return o==null?ie(n):`${i}${I(o)}`}function xo(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${bo(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${bo(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function wo(s){let t=[s.date!==s.was_date?`${ie(s.date)} ${s.start==null?"":I(s.start)}`.trim():s.start==null?"":I(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var As=3,an=36,Ms=12,Ds=8,$o=30,Oe=16,sn=100,At=60,Sa=120,ko=44,To=20,Aa=45,Ma=30,_o=20,zs=10,Wn=30,Ns=10,Da=150,La=150,Vn=1;function Lo(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??an}function Ra(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var Oa=26,Ro=4;function Fs(s,t){let e=Math.max(Da,La/Vn);return Math.ceil(At+Math.max(0,s-1)*zs+Wn+Math.max(0,t-1)*Ns+e*(s+Vn*t))}function ce(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function X(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Oo(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let o=e.filter(r=>r!==n),i=ce(s);return o.length&&(t.own!=null||o.some(r=>i.includes(r)))?o:null}function he(s){return new Map(ce(s).map((t,e)=>[t,Q(e)]))}function de(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function oe(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function Us(s,t){return t==="none"?"Not needed":X(s).includes(t)?oe(s,t):t}function qn(s){let t=Math.min(s.actual_start??s.start,s.end),e=Math.max(t,s.actual_end??s.end),n=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:t,end:e,there:n!==t?n:null,leave:o!==e&&o>t?o:null}}function Ws(s){let t=qn(s).there;return t!=null?` · arrive ${I(t)}`:""}function Ia(s){let t=qn(s).leave;return t!=null?` · leave ${I(t)}`:""}function Gn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${I(s.end)}`;if(s.end>=1440)return`From ${I(s.start)}`}let t=qn(s);return`${I(t.start)}–${I(t.end)}`}function Mt(s,t){return t.own?oe(s,t.own):de(s,t.kid)}var Ie={color:Fn,rgb:Ss,ink:Fn};function Io(s,t){return t.own?Ie:he(s).get(t.kid)??Q(0)}function ja(s,t){let e=ce(s);return t.along.map(n=>e.includes(n)?de(s,n):oe(s,n))}function Dt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function za(s,t){let e=ce(s),n=X(s).filter(a=>t.includes(a)),o=e.filter(a=>t.includes(a)),i=e.length>1&&o.length===e.length;if(i&&n.length===X(s).length)return"Everyone";let r=[...n.map(a=>oe(s,a)),...i?["the kids"]:o.map(a=>de(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Na(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function Kn(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function Ls(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(Kn(t,n.from)),e.push(Kn(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(Kn(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Ba(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],o=-1/0,i=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=o&&(i(),o=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),t}function Ha(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.t)return o.t===n.t?n.y:Math.round(n.y+(t-n.t)/(o.t-n.t)*(o.y-n.y))}return s[s.length-1].y}function Fa(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.y)return o.y===n.y?n.t:n.t+(t-n.y)/(o.y-n.y)*(o.t-n.t)}return s[s.length-1].t}function jo(s,t){return Ha(s.anchors,t)}function Ks(s,t){return Fa(s.anchors,t)}function Ua(s,t){let e=ce(s),n=X(s),o=Math.max(t,Fs(e.length,n.length)),r=(o-At-Math.max(0,e.length-1)*zs-Wn-Math.max(0,n.length-1)*Ns)/(e.length+Vn*n.length||1),a=Math.floor(r),l=Math.floor(r*Vn),d=qs(s.whole_week??s.days),p=new Set(d.map(k=>k.date)),u=new Map;for(let k of d)for(let _ of k.events)for(let g of _.own?_.along:[_.kid]){let v=u.get(g)??[];v.some(M=>M.event_id===_.event_id&&M.calendar_id===_.calendar_id)||v.push(_),u.set(g,v)}let m=he(s),c=[],f=At;e.forEach((k,_)=>{let g=u.get(k)??[],v=s.days.some(M=>p.has(M.date)&&M.events.some(j=>j.kid===k&&(j.sides.includes("drop")&&j.drop===""||j.sides.includes("pick")&&j.pick==="")));c.push({id:k,kind:"kid",x:f,w:a,name:de(s,k),dot:m.get(k).color,rgb:m.get(k).rgb,sub:v?"Needs a ride":`${g.length} this week`,subWarn:v}),f+=a+(_<e.length-1?zs:0)});let x=f+Wn/2;return f+=Wn,n.forEach((k,_)=>{let g=0,v=0;for(let M of d){let j=M.drivers[k];j&&(g+=j.outings.length,v+=j.drive??0)}c.push({id:k,kind:"driver",x:f,w:l,name:oe(s,k),dot:Fn,rgb:Ss,sub:`${g} ${g===1?"trip":"trips"} this week · ${pt(v)} driving`,subWarn:!1}),f+=l+(_<n.length-1?Ns:0)}),{columns:c,sepX:x,width:o}}function Wa(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(t.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Eo(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${I(s.start)}`:e||!t?`${s.title} until ${I(s.end)}`:`${s.title} ${I(s.start)}–${I(s.end)}`}function Vs(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Gs(s,t){let e=Se(t,s);return e===0?"Today":e===1?"Tomorrow":""}function ee(s,t=0){return s==null||!Number.isFinite(s)?t:s}var Bs=null;function zo(s){Bs=s}var on='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',st={title:`800 14.5px ${on}`,time:`400 12px ${on}`,line:`600 12px ${on}`,stop:`400 12px ${on}`,lead:`700 13px ${on}`};function Ka(s,t,e){let n=Math.max(8,Math.floor(t/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=n?i+=1+a:(o++,i=a);i>n;)o++,i-=n}return o}function Va(s,t,e,n){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=n(l,e);if(d==null)return null;if(d<=t){r=l;continue}r&&i++;let p=n(a,e);if(p==null)return null;p>t&&(i+=Math.ceil(p/t)-1),r=a}return i}function gt(s,t,e=7,n){if(n&&Bs){let o=Va(s,t-.5,n,Bs);if(o!=null)return o}return Ka(s,t,e)}var No=25,Ga=15,Bo=3;function Co(s){return Math.max(0,Math.min(Bo,Math.floor((s-No)/Ga)))}var qa=No+2,Rs=5,Os=6,Is=14;function Hs(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function Po(s){let t=s.home??"Home";if(!Hs(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function js(s,t,e,n){let o=t.drivers[e],i=o?.home;if(!i)return s;let r=n==null?void 0:o.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var rn="🚗";function So(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var Ao={muted:0,normal:1,pending:2,problem:3};function Ya(s){let{drop:t,pick:e}=s,n=t?So(t.text,"drop"):null,o=e?So(e.text,"pick"):null;if(t&&!n||e&&!o||!n&&!o)return s;let i=[t,e].reduce((l,d)=>d&&(Ao[d.tone]??1)>(Ao[l]??1)?d.tone:l,(t??e).tone);if(n==="needed"&&o==="needed")return{drop:{text:`${rn} No rides yet`,tone:i},pick:null};if(n&&o&&n!=="needed"&&o!=="needed"&&n.who===o.who&&!n.extra&&!o.extra){let l=`${rn} ${n.who}${n.stays?" stays":""}`;return!n.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!n.at||!o.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${rn} ${a.join(" · ")}`,tone:i},pick:null}}function Xa(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Za=5,Ja=13;function Qa(s,t,e={}){let n=e.clash?4:2,o=t-n-13-9,i=n+2*Za;i+=gt(s.title,o-(e.noted?Ja:0),9,st.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+gt(r,o,6.6,s.inline?st.line:st.time)*16,s.drop&&!s.inline&&(i+=1+gt(s.drop.text,o,7,st.line)*16),s.pick&&(i+=2+gt(s.pick.text,o,7,st.line)*16),s.flag&&(i+=2+gt(s.flag.text,o,7,st.line)*16),Math.ceil(i)+1}function Mo(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function Do(s,t,e="Home"){let n=o=>o.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var el=15;function tl(s,t,e="",n=0){let o=s.reduce((r,a)=>r+gt(a,t-20,7,st.stop),0);return 12+(e?gt(e,t-20-n*el,7.5,st.lead):1)*16+s.length+o*16+1}function Ho(s,t,e,n){let o=t==="compact",{columns:i,sepX:r,width:a}=Ua(s,e),l=new Map(i.map(g=>[g.id,g])),d=ce(s),p=X(s),u=[...d,...p],m=he(s),c=Na(s),f=g=>de(s,g),x=g=>oe(s,g),k={mode:t,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},_=0;return s.days.forEach((g,v)=>{let M=v*1440,j=vo(s,g,d),K=j.events.length?{...g,events:[...g.events,...j.events],kids:Object.fromEntries([...new Set([...Object.keys(g.kids),...Object.keys(j.items)])].map(b=>[b,{name:g.kids[b]?.name??de(s,b),items:[...g.kids[b]?.items??[],...j.items[b]??[]]}]))}:g,te=new Map(K.events.map(b=>[b.id,b])),ye=b=>b&&te.has(b)?{day:g.date,event:b}:null,W=Vs(g),$e=g.events.length,De=Gs(g.date,n.date),it=Pe(g.date),qe=($e?`${$e} ${$e===1?"activity":"activities"}${g.done?" left":""}`:g.done?"All done for today":"Nothing scheduled")+(W?` · ${W} to sort out`:""),ke=dl(s,g,m,a,a-Ra(it,De,qe));k.dayHeads.push({date:g.date,y:_,label:it,tag:De,sub:qe,warn:W>0,h:an+(ke&&ke.h?ke.h+Ro+2:0),allDay:ke?.chips??[],inline:ke?.inline??0}),k.anchors.push({t:M,y:_});let kt=k.dayHeads[k.dayHeads.length-1],xe=_+kt.h+Ms,Ye=p.flatMap(b=>g.drivers[b]?.outings??[]);if(!$e&&!Ye.length&&!j.events.length){k.empties.push({key:g.date,y:xe,text:g.done?"Nothing else today":"Nothing planned"}),_=xe+40,k.anchors.push({t:M+1439,y:_});return}let Xe=(b,w,C=b.kid)=>{let T=!!b.own&&C===b.own,L=!!b.own&&C!==b.own,P=T?x(C):f(C),N=L?{drop:{text:`${w?`${rn} `:""}With ${x(b.own)}`,tone:b.attending===!1?"muted":"normal"},pick:null}:w&&!b.own&&!b.outside?Ya(b.lines):b.lines,H=T?ja(s,b):[],R=(b.takes!=null?`${b.takes} min, any time ${I(b.start)}–${I(b.end)}`:Gn(b)+Ws(b)+Ia(b))+(H.length?` · with ${Dt(H)}`:""),pe=nn(s,b);return{who:P,mine:T,title:b.outside?b.title:Wa(b.title,P),time:R,drop:N.drop,pick:N.pick,inline:w&&Xa(N,b.attending===!1),flag:pe?xo(pe):null}},Ze=(b,w,C,T)=>Qa(Xe(b,!0,C),w,{noted:!!b.notes,clash:T}),Le=(b,w,C,T,L,P,N,H=b.kid)=>{let R=Xe(b,N,H),pe=R.mine?Ie:m.get(H)??Q(0),ge=R.who,E={drop:R.drop,pick:R.pick};return{key:`${g.date}|card|${b.id}`+(b.own?`|${H}`:""),x:w,y:C,w:T,h:L,target:{day:g.date,event:b.id},event:b,color:pe,kidName:ge,clash:P,stayed:!b.own&&b.stay&&p.includes(b.drop),skipped:b.attending===!1,title:R.title,time:R.time,drop:E.drop,pick:E.pick,showDrop:!!E.drop&&(N||L>=56),showPick:!!E.pick&&(N||L>=74),wrap:N,inline:R.inline,flag:R.flag??null,outside:!!b.outside,aria:`${ge}, ${b.title} ${b.takes!=null?`any time from ${I(b.start)} to ${I(b.end)}`:Gn(b).replace("–"," to ")}. `+(b.attending===!1&&!E.drop?"Not attending. ":"")+[E.drop,E.pick].filter(U=>!!U).map(U=>U.text).join(". ")}},ze=b=>{let w=g.rides[b];return w?(g.drivers[w.driver]?.segments??[]).filter(T=>T.type!=="home"&&T.kids.includes(w.kid)&&ee(T.start)>=ee(w.start)&&ee(T.end)<=ee(w.end)):[]},Tt=b=>{let w=g.rides[b];if(!w)return null;let C=w.serves.find(T=>te.get(T)?.kid===w.kid);return ye(C??w.serves[0])},Ne=(b,w)=>{if(w.event)return w;let C=g.events.find(T=>T.own&&T.own!==b&&T.along.includes(b)&&T.title===w.title);return C?{...w,title:`${w.title} with ${x(C.own)}`}:w},Ee=b=>{if(b.takes==null)return[b.start,b.end];let w=b.planned??b.start;return[w,w+b.takes]},Je=new Map;for(let b of g.issues)b.level!=="problem"||!b.event||(b.kind==="late"&&Je.set(b.event,`${Math.round(ee(b.minutes))} min late`),b.kind==="waiting"&&Je.set(`${b.event}|pick`,`Waits ${Math.round(ee(b.minutes))} min`));if(!o){let b=1/0,w=-1/0;for(let E of K.events)E.start<=0&&E.end>=1440||(E.start>0?b=Math.min(b,E.start-20,E.arrive_by!=null?E.arrive_by-10:1/0):b=Math.min(b,E.end-30),E.end<1440?w=Math.max(w,E.end+20):w=Math.max(w,E.start+30));for(let E of Ye)E.start!=null&&(b=Math.min(b,E.start)),E.end!=null&&(w=Math.max(w,E.end));let C=g.from;C!=null&&Number.isFinite(b)&&b<C+60?b=C-15:g.date===n.date&&Number.isFinite(b)&&n.minutes>b-60&&n.minutes<w&&(b=Math.min(b,n.minutes-15));let T=Number.isFinite(b)?Math.floor((b-5)/30)*30:900,L=Math.max(Number.isFinite(w)?Math.ceil((w+5)/30)*30:960,T+60),P=E=>C!=null&&ee(E)<=T,N=E=>C!=null&&ee(E)<T,H=sl(nl(K,p,Ee,g.date===n.date?n.minutes:null),T,L),R=E=>Math.round(xe+il(Math.max(T,Math.min(L,E))-T,H,T));k.anchors.push({t:M+T,y:R(T)});for(let E of H)k.anchors.push({t:M+E.from,y:R(E.from)},{t:M+E.to,y:R(E.to)}),k.folds.push({key:`${g.date}|fold|${E.from}`,y:R(E.from),h:R(E.to)-R(E.from),from:E.from,to:E.to,label:ol(E.to-E.from)});k.anchors.push({t:M+L,y:R(L)});let pe=(E,U)=>H.some(J=>U?E>=J.from&&E<=J.to:E>J.from&&E<J.to);for(let E of d){let U=l.get(E),J=m.get(E),Qe=(K.kids[E]?.items??[]).filter(S=>S.start!=null&&S.end!=null&&!P(S.end)).map(S=>({item:S,s:ee(S.start),en:ee(S.end)})),me=[];for(let S of Ba(Qe)){let B=U.w/S.cols,F=Math.round(U.x+S.col*B),G=Math.round(B-(S.cols>1?4:0)),we=R(S.s),q=S.item;if(q.type==="act"){let Re=te.get(q.event??"");if(!Re)continue;let hs=qn(Re),wn=Re.takes!=null?S.s:Math.min(Math.max(S.s,hs.start),S.en),ra=Re.takes!=null?S.en:Math.max(wn,Math.min(S.en,hs.end)),et=R(wn),$n=Math.max(30,R(ra)-et),_t=Le(Re,F,et,G,$n,q.clash,!1,E);_t.layer=sn,_t.cut=N(S.s),k.cards.push(_t);let kn=hs.there??wn;if(wn-kn>=5&&!_t.cut){let ps=R(kn),Ri={key:`${g.date}|prep|${Re.id}`,x:F,y:ps,w:G,h:et-ps+Oe,color:J,label:`Arrive by ${I(kn)}`,layer:sn-1};k.preps.push(Ri),me.push({s:kn,en:S.en,top:ps,bottom:et+$n,x:F,w:G,prep:Ri,card:_t})}else me.push({s:S.s,en:S.en,top:et,bottom:et+$n,x:F,w:G,card:_t});let Di=Je.get(Re.id);Di&&k.marks.push({key:`${g.date}|late|${Re.id}`,x:F+G-4,y:et+4,text:Di,right:!0});let Li=Je.get(`${Re.id}|pick`);Li&&k.marks.push({key:`${g.date}|wait|${Re.id}`,x:F+4,y:et+$n+2,text:Li,right:!1});continue}let ne=g.rides[q.ride??-1];if(!ne)continue;let re=Math.max(22,R(S.en)-we),ot=Ls(ze(ne.index),js(c,g,ne.driver,ne.start??void 0)),Ht=x(ne.driver),Ai={key:`${g.date}|ride|${ne.index}`,x:F,y:we,w:G,h:re,target:Tt(ne.index),l1:`${ne.own?"In":"Along in"} ${Ht}’s car`,l2:ot.join(" → "),show2:Co(re)>0,lines2:Co(re),dashed:!ne.own,clash:q.clash,aria:`${f(E)} ${ne.own?"in":"riding along in"} ${Ht}’s car, ${I(ee(ne.start))} to ${I(ee(ne.end))}: ${ot.join(" to ")}`};k.rides.push(Ai);let Mi=l.get(ne.driver),cs=null;Mi&&(cs={key:`${g.date}|band|${ne.index}`,x:F+G,y:we,w:Math.max(0,Mi.x+8-(F+G)),h:re,color:J},k.bands.push(cs)),me.push({s:S.s,en:S.en,top:we,bottom:we+re,x:F,w:G,ride:Ai,band:cs})}let xn=S=>S.ride?.layer??(S.prep?sn-1:sn),Bt=(S,B,F,G)=>{F>Oe&&k.links.push({key:`${S.key}|link`,x:S.x,y:B,w:S.w,h:F,color:J,layer:G})},D=(S,B)=>{if(!(B.x<S.x||B.x+B.w>S.x+S.w)&&(S.x=B.x,S.w=B.w,S.ride.x=B.x,S.ride.w=B.w,S.band)){let F=S.band.x+S.band.w;S.band.x=B.x+B.w,S.band.w=Math.max(0,F-S.band.x)}},le=new Set;for(let S of[...me].sort((B,F)=>F.s-B.s)){let B=S.ride;if(!B)continue;let F=me.filter(q=>q!==S&&q.s>=S.en&&q.s-S.en<=$o&&q.top>=S.bottom).sort((q,ne)=>q.s-ne.s||q.top-ne.top)[0];if(!F)continue;le.add(S),D(S,F);let G=xn(F),we=F.top-S.bottom;Bt(B,S.bottom,we+Oe,G-1),B.layer=G-(we>0?2:1),B.h+=Oe,B.tuckBottom=Oe}for(let S of[...me].sort((B,F)=>B.s-F.s)){let B=S.ride;if(!B||le.has(S))continue;let F=me.filter(q=>q!==S&&q.en<=S.s&&S.s-q.en<=$o&&q.bottom<=S.top&&(q.card||q.ride?.layer!=null)).sort((q,ne)=>ne.en-q.en||ne.bottom-q.bottom)[0];if(!F)continue;D(S,F);let G=F.ride?.layer??sn,we=S.top-F.bottom;Bt(B,F.bottom-Oe,we+Oe,G-1),B.layer=G-(we>0?2:1),B.y-=Oe,B.h+=Oe,B.tuckTop=Oe}}for(let E of p){let U=l.get(E),J=g.drivers[E];if(!J)continue;let Qe=[],me=null;for(let D of J.segments)if(!(D.start==null||D.end==null)){if(D.type==="home"){me=null;continue}if(D.type==="stay"){me=null,Qe.push({type:"stay",g:D,s:D.start,en:D.end});continue}me&&me.en===D.start?(me.en=D.end,me.legs.push(D)):(me={type:"trip",s:D.start,en:D.end,legs:[D]},Qe.push(me))}let xn=new Set,Bt=(D,le,S,B)=>{xn.add(D.id);let F=R(le),G=Le(D,U.x+8,F,U.w-16,Math.max(30,R(S)-F),!1,!1,E);G.cut=N(le),B&&G.drop?.tone==="normal"&&(G.drop=null,G.showDrop=!1),k.cards.push(G)};for(let D of Qe){if(P(D.en))continue;let le=R(D.s),S=Math.max(24,R(D.en)-le);if(D.type==="stay"){let re=te.get(D.g.event??D.g.serves??"");if(re?.own===E){Bt(re,D.s,D.en,!0);continue}let ot=re?m.get(re.kid)??Q(0):Q(0),Ht=D.g.kids.map(f);k.stays.push({cut:N(D.s),key:`${g.date}|stay|${E}|${D.s}`,x:U.x+8,y:le,w:U.w-16,h:S,target:ye(re?.id),color:ot,l1:re?`At ${re.title} with ${f(re.kid)}`:"Staying",l2:`until ${I(D.en)}`+(Ht.length?` · ${Ht.join(" and ")} too`:"")});continue}let B=D.legs[0],F=D.legs[D.legs.length-1],G=[];for(let re of D.legs)for(let ot of re.kids)G.includes(ot)||G.push(ot);let we=F.type==="drive"&&F.to==="home",q=js(c,g,E,D.s),ne=Ls(D.legs,q);k.trips.push({key:`${g.date}|trip|${E}|${D.s}`,x:U.x+8,y:le,w:U.w-16,h:S,target:ye(D.legs.find(re=>re.serves)?.serves),l1:B.type==="drive"&&B.from==="home"?`Leave ${I(D.s)}`:`From ${Kn(c,B.from??B.place)} ${I(D.s)}`,l2:ne.join(" → "),show2:S>=36,l3:we?`${q.get("home")??"Home"} ${I(D.en)}`:"",show3:we&&S>=62,stops:null,kids:G.map(re=>(m.get(re)??Q(0)).color),bad:D.legs.some(re=>re.overlaps_busy),aria:`${x(E)} drives ${ne.join(" to ")}, ${I(D.s)} to ${I(D.en)}`})}for(let D of J.segments)if(!(!D.overlaps_busy||D.start==null||D.end==null))for(let le of J.busy){let S=Math.max(D.start,le.start),B=Math.min(D.end,le.end);B<=S||P(B)||k.overlaps.push({key:`${g.date}|overlap|${E}|${S}`,x:U.x+6,y:R(S)-2,w:U.w-12,h:Math.max(8,R(B)-R(S)+4)})}for(let D of g.events)if(D.own===E&&(!xn.has(D.id)&&!P(Ee(D)[1])&&Bt(D,...Ee(D),!1),D.takes!=null&&D.attending!==!1&&!P(D.end))){let le=R(D.start);k.windows.push({key:`${g.date}|window|${D.id}`,x:U.x+4,y:le,w:U.w-8,h:Math.max(24,R(D.end)-le),label:`${D.title} · any time ${I(D.start)}–${I(D.end)}`})}for(let D of J.busy){if(D.event||D.end<=T||D.start>=L)continue;let le=Ne(E,D),S=R(le.start),B=R(le.end);k.busy.push({key:`${g.date}|busy|${E}|${le.start}`,x:U.x+1,y:S,w:U.w-2,h:B-S,labelY:8,label:Eo(le,!1)})}}let ge=-1/0;for(let E=T;E<=L;E+=30)pe(E,!0)||k.grid.push({key:`${g.date}|grid|${E}`,y:R(E),strong:E%60===0}),(H.some(J=>J.from===E||J.to===E)||E%60===0&&!pe(E,!1))&&R(E)-ge>=22&&(k.hours.push({key:`${g.date}|hour|${E}`,y:R(E)-8,label:E%60===0?no(E):We(E)}),ge=R(E));g.date===n.date&&n.minutes>T&&n.minutes<L&&(k.now={y:R(n.minutes),label:`Now ${I(n.minutes)}`}),_=R(L)+Ms;return}let ue=(b,w,C)=>{let T=g.rides.find(P=>P.kid===b&&P.serves.includes(w)&&ee(P.start)<=C),L=T?g.drivers[T.driver]?.outings.find(P=>P.start!=null&&P.start<=ee(T.start)&&ee(T.start)<=ee(P.end,P.start)):void 0;return Math.min(C,L?.start??C)},ae=[];for(let b of d){let w=l.get(b);for(let C of K.kids[b]?.items??[])if(C.start!=null){if(C.type==="act"){let T=te.get(C.event??"");if(!T)continue;ae.push({col:b,s:ue(b,T.id,C.start),h:Ze(T,w.w,b,C.clash),kind:"act",item:C})}else if(!g.rides[C.ride??-1]?.own){let T=g.rides[C.ride??-1],L=T?g.drivers[T.driver]?.outings.find(P=>P.start!=null&&P.start<=ee(T.start)&&ee(T.start)<=ee(P.end,P.start)):void 0;ae.push({col:b,s:L?.start??C.start,h:qa,kind:"along",item:C})}}}for(let b of p){let w=g.drivers[b];if(!w)continue;for(let T of w.busy)T.event||ae.push({col:b,s:T.start,h:32,kind:"busy",busy:Ne(b,T)});let C=l.get(b).w;for(let T of g.events)T.own!==b||!T.busy_only&&T.attending!==!1&&(T.takes==null||T.planned!=null)||ae.push({col:b,s:Ee(T)[0],h:Ze(T,C-16,b,!1),kind:"own",event:T});for(let T of w.outings){if(T.start==null)continue;let L=Po(T).map(P=>Mo(P,T.home));ae.push({col:b,s:T.start,h:tl([...L,...T.warn?[T.warn]:[]],C-16,Do(T.lead,Hs(T.lines,T.home),T.home),T.kids.length),kind:"out",out:T})}}ae.sort((b,w)=>b.s-w.s||u.indexOf(b.col)-u.indexOf(w.col));let ve=new Map,Be=b=>{ve.clear();let w=[],C=new Map,T=xe-Rs;for(let L=0;L<ae.length;){let P=L,N=T+Rs,H=-1/0;for(;P<ae.length&&ae[P].s===ae[L].s;P++){let U=ve.get(ae[P].col);U!=null&&(H=Math.max(H,U+Ds))}let R=b?.get(ae[L].s);R&&(N=Math.max(N,C.get(R.anchor)+R.at));let pe=H>N||!w.length;N=Math.max(N,H);let ge=new Set,E=0;for(let U=L;U<P;U++){let J=ae[U],Qe=ge.has(J.col)?ve.get(J.col)+Ds:N;ge.add(J.col),ve.set(J.col,Qe+J.h),E=Math.max(E,Qe+J.h-N)}w.push({s:ae[L].s,pushed:pe,tall:E}),C.set(ae[L].s,N),T=N,L=P}return{rows:w,tops:C,end:Math.max(xe,...ve.values())}},{rows:$,end:A}=Be(null),O=new Map;for(let b=0;b<$.length;){let w=b+1;for(;w<$.length&&!$[w].pushed;)w++;let C=w-b-1,T=L=>{for(let P=1;P<=C;P++)O.set($[b+P].s,{anchor:$[b].s,at:Math.max(Rs*P,L*$[b].tall*P/(C+1))})};if(T(1),C&&Be(O).end>A+.01){let L=0,P=1;for(let N=0;N<8;N++){let H=(L+P)/2;T(H),Be(O).end>A+.01?P=H:L=H}T(L)}b=w}let z=Be(O).tops,V=[];for(let[b,w]of[...z].sort((C,T)=>C[1]-T[1])){let C={s:[b],want:w+Os,y:w+Os};for(let T=V.at(-1);T&&T.y+T.s.length*Is>C.y;T=V.at(-1)){V.pop();let L=T.s.length,P=(T.want*L+C.want*C.s.length)/(L+C.s.length);C={s:[...T.s,...C.s],want:P,y:0},C.y=Math.max(xe+Os,P-(C.s.length-1)*Is/2)}V.push(C)}for(let b of V)b.s.forEach((w,C)=>k.hours.push({key:`${g.date}|start|${w}`,y:b.y+C*Is,label:We(w)}));ve.clear();let Z=[],fe=b=>(b.kind==="busy"?b.busy.end:b.kind==="own"?Ee(b.event)[1]:b.kind==="act"?te.get(b.item.event??"")?.end??0:0)>=1439;ae.forEach((b,w)=>{let C=ve.get(b.col),T=Math.max(C!=null?C+Ds:xe,z.get(b.s));ve.set(b.col,T+b.h),k.anchors.push({t:M+b.s,y:z.get(b.s)});let L=l.get(b.col);if(b.kind==="busy"){let P={key:`${g.date}|busy|${b.col}|${w}`,x:L.x+1,y:T,w:L.w-2,h:b.h,labelY:8,label:Eo(b.busy,!0)};k.busy.push(P),fe(b)&&Z.push({col:b.col,box:P})}else if(b.kind==="out"){let P=b.out,N=Hs(P.lines,P.home),H=Po(P);k.trips.push({key:`${g.date}|trip|${b.col}|${w}`,x:L.x+8,y:T,w:L.w-16,h:b.h,target:ye(P.target),l1:Do(P.lead,N,P.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...H.map(R=>({text:Mo(R,P.home),warn:!1})),...P.warn?[{text:P.warn,warn:!0}]:[]],kids:P.kids.map(R=>(m.get(R)??Q(0)).color),bad:!!P.warn,aria:`${x(b.col)}: ${P.lead}. ${P.lines.join(". ")}${P.warn?`. ${P.warn}`:""}`})}else if(b.kind==="own"){let P=Le(b.event,L.x+8,T,L.w-16,b.h,!1,!0,b.col);k.cards.push(P),fe(b)&&Z.push({col:b.col,box:P})}else if(b.kind==="act"){let P=te.get(b.item.event??""),N=Le(P,L.x,T,L.w,b.h,b.item.clash,!0,b.col);k.cards.push(N),fe(b)&&Z.push({col:b.col,box:N})}else{let P=g.rides[b.item.ride??-1],N=Ls(ze(P.index),js(c,g,P.driver,P.start??void 0)),H=x(P.driver);k.rides.push({key:`${g.date}|ride|${P.index}`,x:L.x,y:T,w:L.w,h:b.h,target:Tt(P.index),l1:`${rn} with ${H}`,l2:N.join(" → "),show2:!1,lines2:Bo,dashed:!0,clash:b.item.clash,aria:`${f(b.col)} riding along with ${H}, ${I(ee(P.start))} to ${I(ee(P.end))}: ${N.join(" to ")}`})}});let Ce=xe;for(let b of ve.values())Ce=Math.max(Ce,b);for(let{col:b,box:w}of Z)ve.get(b)===w.y+w.h&&(w.h=Math.max(w.h,Ce-w.y));_=Ce+Ms+6,k.anchors.push({t:M+1439,y:_})}),k.height=_,k}function nl(s,t,e,n){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-To,Math.min(a,r+Aa)+_o],[Math.max(r,a-Ma)-To,a+_o])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return n!=null&&o.push([n-30,n+30]),o}function sl(s,t,e){let n=s.map(([l,d])=>[Math.max(t,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=t,r=(l,d)=>{let p=Math.ceil(l/30)*30,u=Math.floor(d/30)*30;u-p>=Sa&&o.push({from:p,to:u})},a=!1;for(let[l,d]of n)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function il(s,t,e){let n=s*As,o=e+s;for(let i of t){let r=i.to-i.from;o>=i.to?n-=r*As-ko:o>i.from&&(n-=(o-i.from)*As-(o-i.from)/r*ko)}return n}function ol(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var rl=["","¼","½","¾"];function ft(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return pt(n);let o=Math.round(n*4),i=Math.floor(o/4),r=rl[o%4];return`${i||!r?i:""}${r} min`})}function Fo(s){let t=e=>e?{...e,text:ft(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,o])=>[n,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(ft),warn:i.warn==null?i.warn:ft(i.warn)}))}])),issues:e.issues.map(n=>({...n,title:ft(n.title),body:ft(n.body),note:n.note==null?n.note:ft(n.note),...n.suggestions?{suggestions:n.suggestions.map(o=>({...o,note:ft(o.note)}))}:{}}))}))}}var Yn=7;function qs(s){return s.slice(0,Yn)}var al=2,ll=48;function Uo(s,t,e=ll){let n=[],o=new Set(X(s)),i=ce(s).map(m=>de(s,m)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,p=0,u=t.minutes+e*60;for(let m of s.outside?.feeds??[]){if(!m.waiting)continue;a++;let c=m.waiting_first;n.push({key:`outside-waiting|${m.id}`,tone:"unassigned",title:`${m.name} wants to add ${m.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${c?`. The first is ${c.title}, ${ie(c.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${m.id}`,label:"Add them",note:`All ${m.waiting} go on your calendar`},{id:`outside|notnow|${m.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let m of s.days){let c=Se(t.date,m.date);if(c>=Yn)break;let f=c===0?"":`${ie(m.date)} · `,x=new Map(m.events.map(v=>[v.id,v])),k=v=>v&&x.has(v)?{day:m.date,event:v}:null,_=(v,M)=>c*1440+(v??x.get(M??"")?.start??0)<u;for(let v of m.issues)if(v.level==="problem"){if(!_(v.at,v.event)){d++,v.kind==="unassigned"&&p++;continue}a++,v.kind==="unassigned"&&l++,n.push({key:`${m.date}|${v.key}`,tone:v.kind==="unassigned"?"unassigned":"problem",title:f+v.title,body:v.body,target:k(v.event),suggestions:(v.suggestions??[]).map(M=>({id:M.id,label:M.label,note:M.note}))})}if(m.clashes.forEach((v,M)=>{if(!_(v.a.start,v.a.event)){d++;return}a++;let j=x.get(v.a.event??""),K=de(s,v.kid),te=(W,$e)=>{let De=k($e);return De?{text:W,target:De}:W},ye=[];if(v.b.type==="act"){let W=x.get(v.b.event??"");j&&W&&(ye=[te(j.title,j.id),` ${I(j.start)}–${I(j.end)} and `,te(W.title,W.id),` ${I(W.start)}–${I(W.end)} overlap.`])}else{let W=m.rides[v.b.ride??-1];j&&W&&(ye=[`${K} is in `,te(`${oe(s,W.driver)}’s car`,W.serves[0]),` ${I(ee(v.b.start))}–${I(ee(v.b.end))}, during `,te(j.title,j.id),"."])}n.push({key:`${m.date}|clash|${M}`,tone:"problem",title:`${f}${K} is double-booked`,body:ye.map(W=>typeof W=="string"?W:W.text).join(""),parts:ye,target:null,suggestions:[]})}),c>=0&&c<al)for(let v of m.issues)v.level!=="heads_up"||!_(v.at,v.event)||n.push({key:`${m.date}|${v.key}`,tone:"heads_up",title:f+v.title,body:v.body,target:k(v.event),suggestions:[]});for(let v of m.unplaced??[]){if(!_(v.at)){d++;continue}a++;let M=v.people.map(K=>o.has(K)?oe(s,K):de(s,K)),j=v.from_notes?"The For line in its notes":"Its title";n.push({key:`${m.date}|unplaced|${v.id}`,tone:"problem",title:`${f}${I(v.at)} ${v.title}: ${Wo(v).toLowerCase()}`,body:v.reason==="unknown"&&v.word?`${j} names “${v.word}”, who isn’t anyone in the family, so ${M.length?`it’s only in ${Dt(M)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:m.date,id:v.id}})}let g=new Set;for(let v of m.events){let M=nn(s,v);if(!M||!M.gone&&!M.offer||g.has(v.event_id)||!_(v.start))continue;g.add(v.event_id),a++;let j=`${Mt(s,v)}’s ${v.title}`,K=te=>`outside|${te}|${v.event_id}`;if(M.gone)n.push({key:`${m.date}|outside-gone|${v.event_id}`,tone:"unassigned",title:`${f}${M.feed_name} dropped ${j}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:k(v.id),suggestions:[{id:K("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:K("keep"),label:"Keep it",note:"Stops asking"}]});else if(M.offer){let te=wo(M.offer);n.push({key:`${m.date}|outside-offer|${v.event_id}`,tone:"unassigned",title:`${f}${M.feed_name} changed ${j}`,body:`They have it ${te||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:k(v.id),suggestions:[{id:K("theirs"),label:"Use theirs",note:te?`Moves it to ${te}`:"Takes their change"},{id:K("ours"),label:"Keep ours",note:`Stays at ${I(v.start)}`}]})}}for(let v of m.events)!v.problems.length||!_(v.start)||n.push({key:`${m.date}|notes|${v.id}`,tone:"heads_up",title:`${f}Check the notes on ${Mt(s,v)}’s ${v.title}`,body:`These lines couldn’t be read: ${v.problems.join("; ")}`,target:k(v.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:d,laterUnassigned:p}}function Wo(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function dl(s,t,e,n,o=0){let i=new Set(X(s)),r=f=>{let x=f[0];return x==null?null:i.has(x)?Ie:e.get(x)??null},a=[...(t.all_day??[]).map(f=>{let x=f.days>1?`Day ${f.day_number} of ${f.days}`:"";return{key:`${t.date}|allday|${f.id}`,title:f.stay?`🏨 ${f.title}`:f.title,note:f.stay?[za(s,f.people),x].filter(Boolean).join(" · "):x,color:r(f.people),cancelled:f.cancelled,warn:!1,pick:null,stay:f.stay&&!f.cancelled?f.id:null,canStay:!f.stay&&f.can_stay?f.id:null,notes:f.notes??""}}),...(t.unplaced??[]).map(f=>({key:`${t.date}|unplaced|${f.id}`,title:`${I(f.at)} ${f.title}`,note:Wo(f),color:null,cancelled:!1,warn:!0,pick:f.id,stay:null,canStay:null,notes:f.notes??""})),...yo(s,t,ce(s)).map(f=>({key:`${t.date}|outside|${f.feed}|${f.key}`,title:f.all_day?f.title:`${I(f.start)} ${f.title}`,note:St(s,f.feed),color:r(f.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:f.feed,key:f.key}}))];if(!a.length)return null;let l=Math.max(120,n-At),d=(f,x=7)=>30+x*f.title.length+(f.note?Math.min(x,5.6)*(f.note.length+2):0)+(f.notes?16:0)+(f.stay?12:0),p=0,u=0;for(;p<a.length&&u+d(a[p],6.4)<=o;)u+=d(a[p++],6.4);let m=0;u=0;for(let f of a.slice(p)){let x=Math.min(l,d(f));(!m||u+x>l)&&(m++,u=0),u+=x}let c=m?m*Oa+(m-1)*Ro:0;return{key:`${t.date}|allday`,h:c,chips:a,inline:p}}function Ko(s,t){let e=he(s),n=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Se(t.date,i.date);if(!(r<0))for(let a of X(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ee(l.end,l.start)<=t.minutes)continue;let u=d-t.minutes,m={driver:a,name:oe(s,a),date:i.date,ahead:r,start:l.start,inMinutes:u,ongoing:u<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(c=>e.get(c)??Q(0)),warn:l.warn,target:l.target&&i.events.some(c=>c.id===l.target)?{day:i.date,event:l.target}:null};(!n||o(m)<o(n)||o(m)===o(n)&&m.inMinutes<n.inMinutes)&&(n=m)}}return n}function Zs(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function Go(s,t){let e=[s.done_at?Qo(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function bt(s){return s.state==="done"||s.state==="late"||Lt(s.state)}function Lt(s){return s==="skipped"||s==="excused"}var qo=780;function Js(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function cl(s,t,e){return s.state==="open"&&Js(s,t)&&e<qo}function Yo(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function Xo(s,t){return s.chores.map(e=>cl(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=qo&&Yo(e,s.today)?{...e,state:"overdue"}:e)}function hl(s,t){return s.state==="overdue"&&s.for_day===t}function Zo(s){return s.state==="open"||s.state==="overdue"}function Jo(s,t){if(bt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Xn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(bt(s)){let n=s.done_at?Qo(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Ys(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Ys(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let o=Se(t,s.due);return`By ${o===1?"tomorrow":o<7?ie(s.due):Xs(s.due)}`}if(Js(s,t))return`Tonight · for ${Ys(s.for_day,t)}`;if(Yo(s,t))return"For school today";if(s.due&&s.due>t){let n=Se(t,s.due);return n===1?"By tomorrow":`By ${n<7?ie(s.due):Xs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Ys(s,t){let e=Se(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?ie(s):Xs(s)}function Xs(s){return ut(s)}function Qo(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let o=pl(e),i=o.day.format(n),r=o.time.format(n);return i===t?r:`${ie(i)} ${r}`}var Vo=new Map;function pl(s){let t=Vo.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Vo.set(s,t),t}function er(s,t,e=1440){let n=Xo(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=n.filter(p=>p.kid===o.id),a=new Map;for(let p of r){if(p.state!=="upcoming")continue;let u=p.shows_from??p.due??s.today;a.set(u,[...a.get(u)??[],p])}let l=r.filter(p=>p.state==="overdue"),d=r.filter(p=>p.state==="open");return{kid:o.id,name:o.name,color:t?.get(o.id)??Q(i),overdue:l,now:d,done:r.filter(bt),later:[...a.entries()].sort(([p],[u])=>p.localeCompare(u)).map(([p,u])=>({date:p,chores:u})),left:l.length+d.length}})}function tr(s,t=1440){return Xo(s,t).filter(e=>e.state==="overdue"&&!hl(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Js(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Qs(s){return!s.chores.length&&!s.templates.length}var mt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function ln(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[o,i]=n.split("-").map(r=>mt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function ei(s){let t=[...new Set(s)].sort((n,o)=>n-o);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let o=e.at(-1);o&&o.at(-1)===n-1?o.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${mt[n[0]]}-${mt[n.at(-1)]}`]:n.map(o=>mt[o])).join(", ")}var vt="none";function dn(s){return s==="daily"||s==="school"?"":"Any"}function nr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function sr(s){let t=s.days??dn(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function ti(s){return s.title.trim()?s.who.length?s.days===vt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function ir(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function ni(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function si(s,t,e=1,n=!1,o=!1){if(s==="school"){let p=t.trim().replace(/-/g,"–"),u=o?p?`${p} Bring lunch days`:"Bring lunch days":p?`${p} school days`:"Every school day";return n?`${u}, the night before`:u}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(p=>{let u=p.trim();return u.toLowerCase()==="last"?"the last day":/^\d+$/.test(u)?`the ${ni(Number(u))}`:`the ${u}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function ii(s,t,e=!1){let n=s.map(i=>t.find(r=>r.id===i)?.name??i);if(!n.length)return"Nobody yet";let o=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${o} take turns`:o}function oi(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function Ve(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function ri(s,t){return!!s?.points?.leaders.includes(t)}function or(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function ul(s){let t=Math.max(1,s.every??1),e=(s.days??dn(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?ln(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(ln(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function rr(s,t,e=1){let n=Object.fromEntries(t.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*ul(o);for(let r of o.who)r in n&&(n[r]=n[r]+i)}for(let o of t)n[o]=Math.round(n[o]*2)/2;return n}function Zn(s,t){return`${s}|${t}`}function Rt(s,t){let[e,n,o]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,o+t)).toISOString().slice(0,10)}function Jn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function ar(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function lr(s,t){return Jn(t)<5&&!ar(s,t)}function cn(s,t,e=new Map){if(!lr(s,t))return null;let n=Zn(s.id,t);if(e.has(n)){let i=e.get(n);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[t];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Ot(s,t){return lr(s,t)?s.menus?.[t]??null:null}var fl="From the school's menu feed.";function gl(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==fl);return t.length?t.join(`
`):null}function _e(s){return s.slice(0,7)}var ml=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function Qn(s){let[t,e]=s.split("-").map(Number);return ml.format(new Date(Date.UTC(t,e-1,1)))}function ai(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function dr(s){let t=[];for(let e=_e(s.first);e<=_e(s.last);e=ai(e))t.push(e);return t}function cr(s,t,e,n=new Map){let o=`${e}-01`,i=Rt(o,-Jn(o)),r=[];for(;_e(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=Rt(i,l),p=_e(d)!==e,u=p?null:ar(t,d),m=p?null:cn(t,d,n);a.push({date:d,day:Number(d.slice(8)),outside:p,off:u?u.title:null,lunch:m?.lunch??null,picked:m?.picked??!1,menu:p?null:Ot(t,d)?.dish??null,sides:p?null:gl(Ot(t,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Rt(i,7)}return r}function hr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function pr(s,t=!1){let e=0,n=0;for(let o of s.flat())o.outside||o.past&&!t||!o.lunch||(o.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function ur(s,t,e,n=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Rt(t,i),a=cn(s,r,n);if(!a)continue;let l=Se(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":ie(r),date:r,menu:Ot(s,r)?.dish??null}}return null}var bl={timeline:"timeline",full:"timeline",compact:"compact"};function hn(s){let t=new URLSearchParams(s),e={},n=bl[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(t.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}function li(s,t=0){return s==null||!Number.isFinite(s)?t:s}function vl(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let o of n.segments)o.type==="home"||o.end==null||(o.serves===t.id||o.event===t.id)&&(e=Math.max(e,o.end));return e}function yl(s,t){let e=[],n=[],o=()=>{let i=n[n.length-1];i&&li(i.end)>t&&e.push(...n),n=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>t&&e.push(i);continue}let r=n[n.length-1];r&&r.end!==i.start&&o(),n.push(i)}return o(),e}function xl(s,t){let e=new Set(s.events.filter(i=>vl(s,i)<=t).map(i=>i.id)),n=i=>li(s.rides[i??-1]?.end,-1)<=t,o=i=>i.type==="act"?e.has(i.event??""):n(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:yl(r.segments,t),outings:r.outings.filter(a=>a.start==null||li(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:t}}function fr(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?xl(e,t.minutes):e)}}var gr=rt`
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
`;function wl(s,t,e,n,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=t.h<=i,l=t.h<=r,d=n?a||!l&&i>r:!l&&(a||i>r),p=d?s.top-o-t.h:s.bottom+o,u=Math.max(8,Math.min(p,e.h-8-t.h)),m=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(m),top:Math.round(u),above:d}}function pn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var es=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?pn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=pn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:o,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&pn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=pn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&pn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,o){let i=t.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=wl(e,a,l,n,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;zo((e,n)=>{let o=`${n}|${e}`,i=t.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(o,i),i):null})})();var Qd=6e3,ec=1800,ia="mydashlight.rides.view",tc=1100,nc=440,sc=700,ic=3*6e4,oc=2e4,Pi=1200,rc=450,ac=110;function lc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ds=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Xr=se`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,dc=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Zr=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,cc=new URL("emoji.json",import.meta.url).href,Jr=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Qr=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,ea=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,hc=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,pc=se`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,gn={bring:"Bring",buy:"Buy"};function uc(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function be(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function Si(s){return ut(s)}function fc(s,t){return Gs(s,t)||Pe(s).split(",")[0]}function gc(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function mc(){try{return localStorage.getItem(ia)==="timeline"?"timeline":"compact"}catch{return"compact"}}function bc(s){try{localStorage.setItem(ia,s)}catch{}}function bn(s,t){return X(s).includes(t)?oe(s,t):de(s,t)}function ta(s,t,e){let n=t.map(i=>bn(s,i)),o=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function vc(s){let t=`${ie(s.first)} ${ut(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${ie(s.last)} ${ut(s.last)}`:`${t} · all day`:`${t} · ${I(s.start)}–${I(s.end)}`}function yc(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=oa(s,t),n=l=>(l??[]).filter(d=>t.people.includes(d)&&d!==e),o=n(t.ownWay),i=n(t.ownBack),r=t.people.find(l=>X(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function oa(s,t){if(t.driver==="none")return null;let e=X(s).filter(o=>t.people.includes(o)),n=t.people.filter(o=>e.includes(o));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function mn(s){return s.days.every(t=>!t.events.length)}var vn=class extends Te{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=hn(location.search).view;this.urlPage=hn(location.search).page;this.urlPast=hn(location.search).past;this.urlDayPicker=hn(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let o=e.clientX-n.x,i=e.clientY-n.y;if(!n.moved){if(Math.abs(o)+Math.abs(i)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-i,n.el.scrollLeft=n.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==Ae&&this.showDays(Ae),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},ic))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=Ae,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??mc(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Qd),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new es(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let n=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(n,{timeout:500}):setTimeout(n,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!cn(l,a))&&n.delete(o)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let o of e.chores){let i=n.get(o.id);i===void 0||!na(o,i)||(n.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of n.keys())e.chores.some(i=>i.id===o)||n.delete(o);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Fo(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:ec,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<tc)return!1;let e=this.plan;return!e||this.width-nc>=Fs(ce(e).length,X(e).length)}today(){return Zt(this.plan?.time_zone??lc())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),o=this.firstWeekOnly&&e.days.length>Yn,i=`${n.date}|${n.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=fr(e,n);this.shownFor={plan:e,key:i,shown:o?{...r,days:qs(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),o=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Ho(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,n,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(p=>p.date===this.pinDay)?.h??an,a=Ks(e,i.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(p=>p.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,n);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,n){let o=this.board,i=o.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(i,jo(o,e)-Lo(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),o=Math.max(0,this.dayIndexOf(n.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let p of d.outings)p.start!=null&&(l=Math.min(l,p.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,o=this.board.dayHeads[0];for(let m of this.board.dayHeads)m.y<=n+1&&(o=m);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-n-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,p=this.nowSpot(),u=this.today().date;if(p){let m=n-Math.min(this.topFor(p.t,p.date),e.scrollHeight-e.clientHeight),c=m>0?"up":"down";this.board.dayHeads.some(f=>f.date===u)&&o.date!==u?d=`${c}|Today`:this.mode==="timeline"&&Math.abs(m)>e.clientHeight*.6&&(d=`${c}|${o.date===u?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,n&&n!==e.kid?n:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof Y?a:new Y("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,n=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return y;let r=o.leaders.includes(e),a=Ve(i),l=n?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${Ve(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return h`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?h`<span class="out-of">/${Ve(l)}</span>`:y}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?bt(e):n!==!1}editMenu(e,n){let o=this.lunch?.kids??[],i=Ot(e,n),r=o.filter(a=>a.id===e.id||i&&Ot(a,n)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...n,busy:!1};let i=o instanceof Y?o:new Y("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,n,o){if(!this.backend||!n.length)return;let i=new Map(this.lunchDraft);for(let r of n)i.set(Zn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,n,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of n)a.delete(Zn(e,d));this.lunchDraft=a;let l=r instanceof Y?r:new Y("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?sr(e):nr(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Yr(),qr))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||ti(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(ir(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let o=n instanceof Y?n:new Y("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let o=n instanceof Y?n:new Y("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??an;this.keepAt=n&&this.board?Ks(this.board,n.scrollTop+o+4):null,this.mode=e,this.urlView||bc(e)}findUnplaced(e,n){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===n)??null}openForPick(e,n){let o=this.findUnplaced(e,n),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ce(i),...X(i)]);this.forPick={day:e,id:n,placed:!1,label:`${I(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ce(o),...X(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||X(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,n,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:n.date,id:o.id,placed:!0,label:`${I(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,o){let i=this.plan,r=Un(i,e,n,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...ce(i),...X(i)]);this.outsideAdd={day:e,feed:n,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,o=this.backend,i=e&&Un(n,e.day,e.feed,e.key);if(!e||!n||!o||!i)return;let r=(e.name??ta(n,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof Y?a:new Y("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,o=this.plan;if(!n||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=St(o,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,o=Un(n,e.day,e.feed,e.key),i=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=f=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...f})},l=f=>a({people:e.people.includes(f)?e.people.filter(x=>x!==f):[...e.people,f]}),d=he(n),p=ce(n),u=St(n,o.feed),m=e.name??ta(n,e.people,o.title),c=(f,x,k,_)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${k.color};--rgb:${k.rgb}"
      aria-pressed=${e.people.includes(f)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(f)}
    >
      <span class="avatar ${_?"driver":""}" aria-hidden="true">${be(x)}</span>${x}
    </button>`;return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${vc(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${u} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?h`<p class="field-hint outside-notes">${o.notes}</p>`:y}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${p.map(f=>c(f,de(n,f),d.get(f)??Q(0),!1))}
          ${X(n).map(f=>c(f,oe(n,f),Ie,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${m}
          ?disabled=${r}
          @input=${f=>a({name:f.target.value})}
        />
      </div>
      ${o.all_day?y:this.outsideTimes(o,e,a)}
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
        It goes on your calendar like any event${!o.all_day&&e.people.some(f=>p.includes(f))?", with rides planned":""}. If ${u} moves
        it, yours moves too. Its notes say <strong>From: ${u}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!m.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,n,o){let i=(a,l,d,p,u,m)=>h`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${a}</span>
        <span class="field-hint">${l}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${n.busy||p<=0} @click=${()=>o({[u]:Math.max(0,p-5)})}>
          −
        </button>
        <span class="arrive-value">${I(d)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${n.busy||p+5>m} @click=${()=>o({[u]:p+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return h`${i("Arrive",n.early?`${n.early} min early`:"on time",e.start-n.early,n.early,"early",180)}
    ${n.later||(e.built_in??0)?i("Actual start",n.later?Jt(n.later):"on time",e.start+n.later,n.later,"later",r):y}`}async saveForPick(e="save"){let n=this.forPick,o=this.plan,i=this.backend;if(!n||!o||!i||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await i.setPeople(n.id,null,"this",void 0,!1):await i.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?yc(o,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(p=>bn(o,p)),d=X(o).filter(p=>r.includes(p));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${Dt(d.map(p=>oe(o,p)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Dt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(n.id,null,"this",void 0,null).catch(p=>this.showToast(`Couldn’t undo that. ${String(p)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof Y?a:new Y("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,o=e.stay?n?.days.some(v=>v.date===e.day&&v.all_day?.some(M=>M.id===e.id&&(M.stay||M.can_stay))):e.placed?n?.days.some(v=>v.date===e.day&&v.events.some(M=>M.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=h`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o&&!e.busy)return h`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=v=>{this.forPick&&(this.forPick={...this.forPick,...v})},d=v=>l({people:e.people.includes(v)?e.people.filter(M=>M!==v):[...e.people,v]}),p=he(n),u=ce(n),m=u.length>1&&u.every(v=>e.people.includes(v)),f=[...u,...X(n)].filter(v=>e.people.includes(v)),x=f.map(v=>bn(n,v)),k=!!e.stay&&!f.some(v=>X(n).includes(v)),_=x.length<2?x.join(""):`${x.slice(0,-1).join(", ")} & ${x[x.length-1]}`,g=(v,M,j,K)=>h`<button
      type="button"
      class="who-chip"
      style="--c:${j.color};--rgb:${j.rgb}"
      aria-pressed=${e.people.includes(v)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(v)}
    >
      <span class="avatar ${K?"driver":""}" aria-hidden="true">${be(M)}</span>${M}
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
                Just ${ie(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:y}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${u.map(v=>g(v,de(n,v),p.get(v)??Q(0),!1))}
        </div>
        ${u.length>1?h`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${m?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:m?e.people.filter(v=>!u.includes(v)):[...u,...e.people.filter(v=>!u.includes(v))]})}
            >
              All the kids
            </button>`:y}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${X(n).map(v=>g(v,oe(n,v),Ie,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!k?this.renderStayDrive(n,e,l):y}
      <p class="field-hint">
        ${e.stay?h`${e.timed?h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:h`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${f.length?h` Saved in the event’s notes as <strong>For: ${_}</strong>.`:y}`:f.length?h`Saved in the event’s notes as <strong>For: ${_}</strong>, so its title stays as it is. It shows in ${f.length>1?"their lanes":`${x[0]}’s lane`}${f.some(v=>u.includes(v))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:y}
      ${e.stay&&!e.maybe?h`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!f.length||k} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":k?"Pick a parent too":f.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,o){let i=n.people.filter(u=>X(e).includes(u)),r=oa(e,n),a=n.people.filter(u=>u!==r),l=he(e),d=ce(e),p=(u,m)=>{let c=n[m]??[],f=!d.includes(u),x=f?Ie:l.get(u)??Q(0),k=bn(e,u);return h`<button
        type="button"
        class="who-chip"
        style="--c:${x.color};--rgb:${x.rgb}"
        aria-pressed=${c.includes(u)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>o({[m]:c.includes(u)?c.filter(_=>_!==u):[...c,u]})}
      >
        <span class="avatar ${f?"driver":""}" aria-hidden="true">${be(k)}</span>${k}
      </button>`};return h`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(u=>h`<button type="button" class="choice" aria-pressed=${r===u?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:u})}>
              ${oe(e,u)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?h`<div class="field">
              <span class="field-label">In the car there with ${oe(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(u=>p(u,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(u=>p(u,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:y}
      ${n.noAddress?h`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:y}`}renderForLine(e,n,o){let i=e.who?.[o.event_id];if(!i)return y;let r=he(e);return h`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??Ie,d=bn(e,a);return h`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${be(d)}</span>${d}</span
        >`})}${i.from_notes?"":h`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(i=>i.date===e.day),o=n?.events.find(i=>i.id===e.event);return n&&o?{day:n,event:o}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),o=this.dayIndexOf(e.day);!n||o<0||this.scrollToTime(o*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,o){if(!this.pending){this.pending={key:e,value:n};try{await o()}catch(i){let r=i instanceof Y?i:new Y("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope,!1));return}this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let o=this.backend,i=this.plan,r=!n&&i?Oo(i,e):null;if(r&&i){let a=Mt(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",n,()=>o.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,o){if(!this.backend)return;let i=this.backend;if(n&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",n,()=>i.setStay(e.id,n,this.scope))}toggleAlong(e,n,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let o=this.backend;this.save("takes",n,()=>o.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Pi)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+n);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Pi)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,n){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+n);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),Pi)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,a)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,ac)},rc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),o=this.shownPlan(),i=o?Uo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?tr(this.chores,this.today().minutes).filter(m=>!this.choreDone(m)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",p=h`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,u=this.page==="rides";return h`
      <div class="app ${r?"wide":this.width<sc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${u?this.renderBanner(e):y}
          <main>
            ${""}
            ${go(u?h`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?mn(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&o&&!mn(o)?this.renderDayRail(o):y}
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
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,o){let i=n.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let m=e.time_zone,c=`Plan from ${Es(new Date(e.updated),new Date,m)}`;if(this.error){let f=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:oo(this.error),detail:f?null:this.error.message,age:c}}else e.status&&!e.status.ok?l={...ro(e.status.error),age:c}:this.backend?.live||(a=`Updated ${Es(new Date(e.updated),new Date,m)}`)}let d=(m,c,f)=>h`
      <button type="button" class="seg-btn" aria-pressed=${this.page===m?"true":"false"} @click=${()=>this.setPage(m)}>
        ${f}<span class="seg-label">${c}</span>
      </button>
    `,p=We(r.minutes),u=!!e&&mn(e);return h`
      <header>
        ${this.showMenu?h`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${se`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:y}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Pe(r.date)}, ${p}`}>
            <span class="hm">${p.slice(0,-3)}</span><span class="ampm">${p.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Pe(r.date)}${a?h`<span class="status"> · ${a}</span>`:y}
          </p>
        </div>
        ${e&&!u?this.renderNext(e,Ko(e,r),n):y}
        <div class="controls">
          ${this.wide||u&&!o?y:h`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?y:d("lunch","Lunch",se`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):y}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?se`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:se`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return h`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${se`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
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
        </div>`;let m=e.days.some(c=>c.date>=d&&c.events.length);return h`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${m?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${m?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;n.ongoing?i="On the road now":n.ahead===0?i=n.inMinutes<180?`Next trip · in ${pt(n.inMinutes)}`:"Next trip · later today":n.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${_s(n.date,this.today().date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=h`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${be(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(d=>h`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${n.warn?h`<span class="next-stop warn">${n.warn}</span>`:n.stop?h`<span class="next-stop">${n.stop}</span>`:y}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?h`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:h`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return y;let n=this.today().date,o=he(e),i=this.railShown;return h`<div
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
        ${e.days.map(r=>{let a=Vs(r),l=r.events.length,d=r.events.slice(0,4).map(u=>u.own?Ie.color:o.get(u.kid)?.color??Q(0).color),p=`${Pe(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return h`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${p}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":ie(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(u=>h`<span class="rd-dot" style="background:${u}"></span>`):h`<span class="rd-free">free</span>`}
            </span>
            ${a?h`<span class="rd-badge" aria-hidden="true">${a}</span>`:y}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,n){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<zn&&this.backend!==null;return h`<div class="board-end" style="top:${n+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?h`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+ao)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:y}
    </div>`}showDays(e){let n=Math.min(zn,Math.max(Ae,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=n,this.backend?.showDays(n),!((this.plan?.days.length??0)>=n)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(Ae,this.plan?.days.length??Ae)},oc))}renderBackToToday(e){let[n,o]=e.split("|");return h`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${se`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=ce(e),o=X(e),i=he(e),r=n.map(a=>de(e,a));return h`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>se`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${gc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=i.get(a);return h`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${be(de(e,a))}</span>
            <span class="qw-name">${de(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>h`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${be(oe(e,a))}</span>
            <span class="qw-name">${oe(e,a)}</span>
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
      ${e.allDay.length>e.inline?h`<div class="day-strip" style="padding-left:${At}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,n))}
          </div>`:y}`}renderStripChip(e,n,o){let i=h`<span class="strip-title">${n.title}</span>${n.note?h`<span class="strip-note">${n.note}</span>`:y}${n.notes?Xr:y}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?h`<button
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
        >`}renderBoard(e){let n=this.sel,o=n?this.findEvent(n):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(c=>!c.own&&c.event_id===o.event.event_id).map(c=>c.id):[]),r=c=>!!c&&!!n&&c.day===n.day&&i.has(c.event),a=e.dayHeads.find(c=>c.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],p=Math.max(e.height+8,192),u=100,m=[...e.links.map(c=>({t:"link",x:c,z:c.layer??0})),...e.preps.map(c=>({t:"prep",x:c,z:c.layer??u-1})),...e.cards.map(c=>({t:"card",x:c,z:c.layer??u})),...e.rides.map(c=>({t:"ride",x:c,z:c.layer??u+1}))].sort((c,f)=>c.z-f.z);return h`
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
          ${e.columns.map(c=>h`<div class="col-head ${c.kind} ${ri(this.chores,c.id)?"leader":""}" style="left:${c.x}px;width:${c.w}px;--c:${c.dot};--rgb:${c.rgb}">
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
          ${Me(m,c=>c.x.key,c=>{if(c.t==="link"){let g=c.x;return h`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;border-color:${g.color.color};background:linear-gradient(rgba(${g.color.rgb},0.11), rgba(${g.color.rgb},0.11)), var(--surface)"
                ></div>`}if(c.t==="prep"){let g=c.x;return h`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;border-color:${g.color.color};background:linear-gradient(rgba(${g.color.rgb},0.11), rgba(${g.color.rgb},0.11)), var(--surface);color:${g.color.ink}"
                >
                  ${g.label}
                </div>`}if(c.t==="ride"){let g=c.x;return h`<button
                  type="button"
                  class="ride ${g.dashed?"dashed":""} ${g.clash?"clash":""} ${g.h>=120?"tall":""}"
                  aria-label=${g.aria}
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;padding-top:${3+(g.tuckTop??0)}px;padding-bottom:${3+(g.tuckBottom??0)}px"
                  @click=${()=>this.open(g.target)}
                >
                  <span class="l1">${g.l1}</span>${g.show2?h`<span class="l2" style="-webkit-line-clamp:${g.lines2}">${g.l2}</span>`:y}
                </button>`}let f=c.x,x=f.color,k=f.skipped?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.10) 0px, rgba(${x.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:f.stayed?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.24) 0px, rgba(${x.rgb},0.24) 6px, rgba(${x.rgb},0.08) 6px, rgba(${x.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${x.rgb},0.15), rgba(${x.rgb},0.15)), var(--surface)`,_=f.outside?f.event.outside:void 0;return h`<button
                type="button"
                class="card ${f.wrap?"wrap":""} ${r(f.target)?"sel":""} ${f.clash?"clash":""} ${f.skipped?"skipped":""} ${f.cut?"cut":""} ${f.event.notes?"noted":""} ${_?"outside":""}"
                aria-label=${_?`${f.aria}. From ${_.name}, not on your calendar. Tap to add it`:f.aria}
                data-note=${f.event.notes||y}
                style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;${_?"":`background:${k};`}border-color:${f.clash?"var(--bad)":`rgba(${x.rgb},${_?.6:.45})`};--c:${x.color};--rgb:${x.rgb};--ring:${x.color}"
                @click=${()=>_?this.openOutside(f.target.day,_.feed,_.key):this.open(f.target)}
              >
                ${f.event.notes?Xr:y}
                <span class="top">
                  <span class="title">${f.title}</span>
                  <span class="time">${f.time}${f.inline&&f.drop?h`<span class="line tone-${f.drop.tone} inline"> · ${f.drop.text}</span>`:y}</span>
                  ${f.showDrop&&f.drop&&!f.inline?h`<span class="line tone-${f.drop.tone}">${f.drop.text}</span>`:y}
                </span>
                ${f.showPick&&f.pick?h`<span class="line tone-${f.pick.tone}">${f.pick.text}</span>`:y}
                ${f.flag?h`<span class="line flag tone-${f.flag.tone}">${f.flag.text}</span>`:y}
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
                <span class="l1">${c.l1}${c.kids.map(f=>h`<span class="kid-dot" style="background:${f}"></span>`)}</span>
                ${c.show2?h`<span class="l2">${c.l2}</span>`:y}
                ${c.stops?c.stops.map(f=>h`<span class="stop ${f.warn?"warn":""}">${f.text}</span>`):y}
                ${c.show3?h`<span class="l3">${c.l3}</span>`:y}
              </button>`)}
          ${Me(e.overlaps,c=>c.key,c=>h`<div class="overlap" aria-hidden="true" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px"></div>`)}
          ${Me(e.marks,c=>c.key,c=>h`<span class="mark" style="left:${c.x}px;top:${c.y}px;${c.right?"transform:translateX(-100%)":""}">${c.text}</span>`)}
          ${Me(e.folds,c=>c.key,c=>h`<div class="fold" style="top:${c.y}px;width:${l-60}px;height:${c.h}px" aria-hidden="true">
                ${xc(l-60,c.h)}
              </div>
              <span class="fold-label" style="top:${c.y+c.h/2-9}px" title="${We(c.from)} to ${We(c.to)}">${c.label}</span>`)}
          ${e.now?h`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:y}
        </div>
      </div>
    `}renderAttention(e,n){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+n.length,d=this.chores,p=!!d&&!Qs(d);return h`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?y:h`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${p?h`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?h`<div class="attn-chores">${n.map(u=>this.renderChoreRow(u,!0))}</div>`:h`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:h`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?h`<div class="all-clear">
            <span class="check" aria-hidden="true">${se`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${mn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:y}
      ${o.map(u=>h`<div class="issue ${u.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${u.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${u.pick?h`<button type="button" class="issue-title" @click=${()=>u.pick&&this.openForPick(u.pick.day,u.pick.id)}>${u.title}</button>`:u.target?h`<button type="button" class="issue-title" @click=${()=>this.open(u.target,!0)}>${u.title}</button>`:h`<strong class="issue-title">${u.title}</strong>`}
              <span class="issue-body"
                >${u.parts?u.parts.map(m=>typeof m=="string"?m:h`<button type="button" class="issue-link" @click=${()=>this.open(m.target,!0)}>${m.text}</button>`):u.body}</span
              >
            </div>
          </div>
          ${u.suggestions.length?h`<div class="fixes">
                ${u.suggestions.map(m=>h`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(m.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${m.id}`?"Saving…":m.label}</span>
                    <span class="fix-note">${m.note}</span>
                  </button>`)}
              </div>`:y}
        </div>`)}
      ${this.wide&&a&&!mn(a)&&this.page==="rides"?this.renderLegend():y}
    `}kidColorOf(e){let n=this.plan?he(this.plan).get(e):void 0;if(n)return n;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return Q(Math.max(0,o))}renderLunchChip(e,n=!1){let o=this.lunch,i=o?.kids.find(p=>p.id===e);if(!o||!i)return y;this.tick;let r=this.today(),a=ur(i,r.date,r.minutes,this.lunchDraft);if(!a)return y;let l=gn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return h`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${d}
      >${a.lunch==="bring"?Qr:ea}<span class="lunch-chip-text"
        >${l}${n?y:` ${a.when}`}${!n&&a.menu?h`<span class="lunch-chip-menu"> · ${a.menu}</span>`:y}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return h`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=dr(e),o=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:_e(e.today),i=n.indexOf(o),r=p=>{let u=n[i+p];u&&(this.lunchMonth=u)},a=e.kids.some(p=>p.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(p=>p.id===a):e.kids,d=e.status&&!e.status.ok?h`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:y;return h`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${se`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Qn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=n.length-1} @click=${()=>r(1)}>
            ${se`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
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
          ${this.menuMode?"Done":h`${Zr} Edit menus`}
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
    </div>`}renderLunchCard(e,n,o,i,r=!1){let a=this.kidColorOf(n.id),l=cr(e,n,o,this.lunchDraft),d=o<_e(e.today),p=pr(l,d),u=l.flat(),m=u.filter(_=>!_.outside&&!_.past&&_.lunch),c=n.days_off.filter(_=>_e(_.first)<=o&&o<=_e(_.last)),f=_=>m.filter(g=>Jn(g.date)===_),x=_=>{let g=f(_);if(!g.length)return;let v=g.every(M=>M.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,g.map(M=>M.date),v)},k=p.bring+p.buy?`${p.bring} Bring · ${p.buy} Buy${o===_e(e.today)?" left this month":""}`:d?"No school days this month":"No school days left this month";return h`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${be(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${k}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${gn[n.default]} unless picked</span>
          ${e.kids.length<2?y:h`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:n.id}
              >
                ${i?pc:hc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?h`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:y}
      <div class="lunch-grid ${d?"over":""}" role="grid" aria-label=${`${n.name}, ${Qn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((_,g)=>h`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!f(g).length}
            aria-label=${`${f(g).every(v=>v.lunch==="bring")?"Buy":"Bring"} every ${_} left in ${Qn(o)} for ${n.name}`}
            @click=${()=>x(g)}
          >
            ${_}
          </button>`)}
        ${u.map(_=>this.renderLunchCell(n,_,i))}
      </div>
      ${c.length?h`<p class="lunch-offs">
            No school:
            ${c.map(_=>{let g=_.first<`${o}-01`?`${o}-01`:_.first,v=_e(_.last)>o?Rt(`${ai(o)}-01`,-1):_.last;return`${g===v?Si(g):`${Si(g)}–${Si(v)}`} ${hr(_.title)}`}).join(" · ")}
          </p>`:y}
    </section>`}renderLunchCell(e,n,o=!1){if(n.outside)return h`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return h`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=n.lunch,r=i==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),p=l?`${e.name}, ${Pe(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Pe(n.date)}: ${gn[i]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${gn[r]}.`;return h`<button
      type="button"
      class="lunch-day ${i} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${p}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${i==="bring"?Qr:ea}${gn[i]}</span>
      ${n.menu?h`<span class="lunch-menu">${n.menu}</span>${o&&n.sides?h`<span class="lunch-sides">${n.sides}</span>`:y}`:l?h`<span class="lunch-menu add">${ds} Menu</span>`:y}
    </button>`}renderChoreRow(e,n=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(M=>M.id===e.kid),a=(this.plan?he(this.plan).get(e.kid):void 0)??Q(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),p=d===void 0||na(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},u=i&&p.done_by&&p.done_by!==e.kid?o.people?.find(M=>M.id===p.done_by)?.name??p.done_by_name??null:null,m=`${Xn(p,o.today,o.time_zone)}${u?` · by ${u}`:""}`,c=i||Zo(e),f=i?this.pointsFlash.get(e.id):void 0,x=!i&&Jo(e,Date.now()),k=`${n?`${l}: `:""}${e.title}. ${m?`${m}. `:""}${x?"Up for grabs. ":""}${f?`Earned ${Ve(f)}. `:""}${i?"Done.":"Tap when it’s done."}`,_=h`<span class="box" aria-hidden="true"
        >${i?se`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Lt(p.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:y}</span
      >
      ${e.icon?h`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:y}
      <span class="chore-text">
        <span class="chore-title">${n?h`<span class="chore-kid">${l}</span> · `:y}${e.title}</span>
        ${m||x?h`<span class="chore-note">${m}${x?h`<span class="grabs">${m?" · ":""}up for grabs</span>`:y}</span>`:y}
      </span>
      ${f?h`<span class="pts-flash" aria-hidden="true">+${Ve(f)}</span>`:y}`,g=`chore ${i?"done":""} ${Lt(p.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${c?"":"later"}`,v=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return c?h`<button type="button" class=${g} style=${v} aria-pressed=${i?"true":"false"} aria-label=${k} @click=${()=>this.tapChore(e)}>
          ${_}
        </button>`:h`<div class=${g} style=${v}>${_}</div>`}renderChores(){let e=this.chores;if(e===void 0)return h`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return h`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return h`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return h`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Qs(e))return h`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ds} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),o=n.length?h`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:y;this.tick;let i=er(e,this.plan?he(this.plan):void 0,this.today().minutes);return h`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?h`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":h`${dc} Points this week`}</button>`:y}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ds} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${Zr} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return h`<section class="chore-col ${ri(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${be(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?wc(Zs(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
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
            ${n.later.map(o=>h`<h3 class="chore-group">${o.date===e.today?"Later today":fc(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?h`<p class="chore-none">No chores this week.</p>`:y}
          </div>`}renderPointsLog(e,n){let o=Zs(e,n);return h`<div class="points-log">
      ${o.length?o.map(i=>h`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?h`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:h`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${Go(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${Ve(i.points)}`:"0"}</span>
            </div>`):h`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=rr(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?he(this.plan):void 0;return h`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??Q(r);return h`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${be(i.name)}</span>${i.name} <strong>${Ve(n[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,o=n.kids,i=this.plan?he(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?h`<span class="tmpl-note bad">${e.problems.map(oi).join(" · ")} · tap to set up</span>`:h`<span class="tmpl-note">${ii(e.who,o,e.take_turns)} · ${si(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${sa(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return h`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?h` <span class="tag-paused">Paused</span>`:y}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(u=>u.id===l),p=i?.get(l)??Q(Math.max(0,d));return h`<span class="kid-dot" style="background:${p.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return h`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ds} Add a chore</button>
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
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return h``;let o=n.kids,i=this.plan?he(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(x=>x.id===e.template):void 0,l=ti(e),d=(a?.problems??[]).filter(x=>x!=="who:"),p=(x,k,_,g=!1)=>h`<button type="button" class="choice ${g?"wide":""}" aria-pressed=${x?"true":"false"} ?disabled=${r} @click=${_}>${k}</button>`,u=(x,k,_,g)=>h`<button type="button" class="chip" aria-pressed=${x?"true":"false"} aria-label=${g??y} ?disabled=${r} @click=${_}>${k}</button>`,m=x=>{x!==e.repeats&&this.changeDraft({repeats:x,days:a&&a.repeats===x?a.days??dn(x):dn(x)})},c=x=>{let k=e.who.includes(x)?e.who.filter(_=>_!==x):o.filter(_=>_.id===x||e.who.includes(_.id)).map(_=>_.id);this.changeDraft({who:k})},f;if(e.repeats==="school"){let x=e.days===vt?new Set:e.days===""?new Set([0,1,2,3,4]):ln(e.days)??new Set,k=_=>{let g=new Set(x);g.has(_)?g.delete(_):g.add(_),this.changeDraft({days:g.size===5?"":g.size?ei(g):vt})};f=h`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${mt.slice(0,5).map((_,g)=>u(x.has(g),_.slice(0,2),()=>k(g),_))}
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
        </div>`}else if(e.repeats==="monthly"){let x=e.days.trim(),k=/^\d+$/.test(x)?Number(x):null,_=x&&x.toLowerCase()!=="any"&&x.toLowerCase()!=="last"&&k===null;f=h`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${_?4:3}, minmax(0, 1fr))">
          ${p(x===""||x.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${p(k!==null,"On a date",()=>this.changeDraft({days:String(k??1)}))}
          ${p(x.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${_?p(!0,x,()=>{}):y}
        </div>
        ${k!==null?h`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||k<=1} @click=${()=>this.changeDraft({days:String(k-1)})}>−</button>
                <span class="arrive-value">${ni(k)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||k>=31} @click=${()=>this.changeDraft({days:String(k+1)})}>+</button>
              </span>
            </div>`:h`<p class="field-hint">${x.toLowerCase()==="last"?"Due on the month’s last day.":_?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")f=h`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let x=e.days===""||e.days.toLowerCase()==="any",k=e.days===vt?new Set:x?new Set:ln(e.days)??new Set,_=g=>{let v=new Set(k);v.has(g)?v.delete(g):v.add(g),this.changeDraft({days:v.size?ei(v)||"Mon-Sun":vt})};f=h`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${p(x,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${p(!x,"On set days",()=>this.changeDraft({days:x?"Sat":e.days}))}
        </div>
        ${x?h`<p class="field-hint">Shows all week, due on Sunday.</p>`:h`<div role="group" aria-label="Days of the week" class="day-chips">
                ${mt.map((g,v)=>u(k.has(v),g.slice(0,2),()=>_(v),g))}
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
          <span class="ed-meta">${e.who.length?ii(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===vt?"No days picked":si(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?h`<p class="field-hint bad">${d.map(oi).join(". ")}. Saving fixes it.</p>`:y}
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
          ${Jr.map(x=>u(e.icon===x,x,()=>this.changeDraft({icon:e.icon===x?null:x}),`Picture ${x}`))}
          ${e.icon&&!Jr.includes(e.icon)?u(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):y}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?h`<emoji-picker
              class="emoji-more"
              .dataSource=${cc}
              @emoji-click=${x=>{let k=x.detail.unicode;k&&this.changeDraft({icon:k}),this.iconMore=!1}}
            ></emoji-picker>`:y}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((x,k)=>{let _=i?.get(x.id)??Q(k),g=e.who.includes(x.id);return h`<button type="button" class="who-chip" style="--c:${_.color};--rgb:${_.rgb}" aria-pressed=${g?"true":"false"} ?disabled=${r} @click=${()=>c(x.id)}>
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
          ${p(e.repeats==="daily","Every day",()=>m("daily"))}
          ${p(e.repeats==="weekly","Every week",()=>m("weekly"))}
          ${p(e.repeats==="monthly","Every month",()=>m("monthly"))}
          ${p(e.repeats==="school","School days",()=>m("school"))}
        </div>
      </div>
      ${f}
      ${e.repeats==="school"?y:h`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${uc(e.repeats,e.every)}</span>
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
          @input=${x=>{let k=x.target,_=or(k.value);k.value=_===null?"":String(_),this.changeDraft({points:_})}}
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
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return h``;let o=e.busy,i=p=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...p})},r=p=>i({kids:e.kids.includes(p)?e.kids.filter(u=>u!==p):[...e.kids,p]}),a=n.kids.filter(p=>cn(p,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return h`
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
          ${a.map(p=>{let u=this.kidColorOf(p.id),m=e.kids.includes(p.id);return h`<button type="button" class="who-chip" style="--c:${u.color};--rgb:${u.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${o} @click=${()=>r(p.id)}>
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
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return h``;if(this.choreDone(e))return this.renderDoneChore(e,n);let o=n.people?.length?n.people:n.kids.map(u=>({...u,role:"kid"})),i=n.kids.findIndex(u=>u.id===e.kid),r=n.kids[i],a=this.plan?he(this.plan):void 0,l=a?.get(e.kid)??Q(Math.max(0,i)),d=o.filter(u=>u.id!==e.kid),p=u=>{let m=n.kids.findIndex(c=>c.id===u.id);return m>=0?(a?.get(u.id)??Q(m)).color:"var(--dark)"};return h`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?h`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Xn(e,n.today,n.time_zone)}</span>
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
    `}renderDoneChore(e,n){let o=n.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Xn(e,n.today,n.time_zone)}${i?` · by ${i}`:""}`,a=!Lt(e.state)&&e.earned!=null?` · ${sa(e.earned)}`:"";return h`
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
    </div>`}ownHint(e,n){let o=Mt(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${I(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${I(n.start)} to ${I(n.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=n.along.map(r=>X(e).includes(r)?oe(e,r):de(e,r));return`${o} drives there and back${i.length?`, with ${Dt(i)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return h``;let{day:o,event:i}=n,r=X(e),a=Io(e,i),l=Mt(e,i),d=!!this.pending,p=w=>this.pending?.key===w?this.pending.value:void 0,u=[...e.people?.carpools??[]];for(let w of e.days)for(let C of w.events)for(let T of[C.drop,C.pick])T&&T!=="none"&&!r.includes(T)&&!u.some(L=>L.toLowerCase()===T.toLowerCase())&&u.push(T);let m=new Set(e.days.flatMap(w=>w.events.filter(C=>C.title===i.title).flatMap(C=>[C.drop,C.pick].map(T=>(T??"").toLowerCase()))));u.sort((w,C)=>Number(m.has(C.toLowerCase()))-Number(m.has(w.toLowerCase())));let c=w=>{if(!i.sides.includes(w))return y;let C=p(w)??p("both"),T=w==="drop"?i.drop:i.pick,L=C!==void 0?String(C):i.no_ride_unless_named&&T==="none"?"":T,P=L===""&&!(C===void 0&&i.no_ride_unless_named),N=L&&L!=="none"&&!r.includes(L)?L:"",H=E=>{this.otherOpen=null,this.setRide(i,w,L===E?"":E,r)},R=[...r.map(E=>[E,Us(e,E)]),["none","Not needed"]],pe=`${i.id}|${w}`,ge=this.otherOpen===pe;return h`<div class="field ride-box">
        <span class="field-label">${w==="drop"?"Drop-off":"Pick-up"} ${P?h`<span class="nobody">· nobody yet</span>`:y}</span>
        <div role="group" aria-label=${w==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${R.length+1}, minmax(0, 1fr))">
          ${R.map(([E,U])=>h`<button type="button" class="choice" aria-pressed=${L===E?"true":"false"} ?disabled=${d} @click=${()=>H(E)}>
                ${U}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${N?"true":"false"}
            aria-expanded=${ge?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=ge?null:pe}
          >
            ${N||"Other"}
          </button>
        </div>
        ${ge?h`${u.length?h`<div role="group" aria-label=${w==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${u.map(E=>h`<button type="button" class="chip" aria-pressed=${L.toLowerCase()===E.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>H(E)}>
                    ${E}
                  </button>`)}
            </div>`:y}
        <input
          type="text"
          .value=${N&&!u.some(E=>E.toLowerCase()===N.toLowerCase())?N:""}
          ?disabled=${d}
          aria-label=${w==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${E=>{let U=E.target.value.trim();U&&U!==L&&H(U)}}
          @keydown=${E=>{E.key==="Enter"&&E.target.blur()}}
        />`:y}
        ${!g&&L!==""&&L!=="none"?f(w,L):y}
      </div>`},f=(w,C)=>{let T=p(`along-${w}`),L=T!==void 0?T:w==="pick"?i.pick_along??[]:i.along,P=new Set(o.events.filter(R=>R.event_id===i.event_id&&!R.own).map(R=>R.kid)),N=[...ce(e).filter(R=>R!==i.kid&&!P.has(R)),...r.filter(R=>R!==C)];return N.length?h`<div class="field-sub">
        <span class="field-label">${w==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${w==="pick"?"Coming home too. Anyone already there just gets in.":w==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${w==="drop"?"Riding along on the drop-off":w==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${N.map(R=>{let pe=r.includes(R),ge=pe?oe(e,R):de(e,R),E=pe?Ie:he(e).get(R)??Q(0);return h`<button
              type="button"
              class="who-chip"
              style="--c:${E.color};--rgb:${E.rgb}"
              aria-pressed=${L.includes(R)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,R,w)}
            >
              <span class="avatar ${pe?"driver":""}" aria-hidden="true">${be(ge)}</span>${ge}
            </button>`})}
        </div>
      </div>`:y},x=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",k=i.drop===i.pick&&r.includes(i.drop),_=p("stay"),g=_!==void 0?!!_:i.stay&&k,v=p("along"),M=v!==void 0?v:i.along,j=i.own?[...ce(e),...r.filter(w=>w!==i.own)]:[],K=i.own!=null&&i.takes!=null,te=i.own!=null&&!K,ye=p("takes"),W=ye!==void 0?ye:i.takes??null,$e=p("arrive"),De=this.arriveDraft!==void 0?this.arriveDraft:$e!==void 0?$e:i.arrive_by,it=p("leave"),qe=this.leaveDraft!==void 0?this.leaveDraft:it!==void 0?it:i.leave_by??null,ke=p("starts"),kt=this.startsDraft!==void 0?this.startsDraft:ke!==void 0?ke:i.actual_start??null,xe=(w,C)=>{let T=w!=="leave",L=T?i.start:i.end,P=H=>()=>w==="arrive"?this.nudgeArrive(i,H):w==="starts"?this.nudgeStarts(i,H):this.nudgeLeave(i,H),N=(H,R,pe,ge)=>h`<button
          type="button"
          class="step"
          aria-label=${R}
          ?disabled=${d||ge}
          @pointerdown=${()=>this.startHold(P(H))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(P(H))}
        >
          ${pe}
        </button>`;return h`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${w==="arrive"?"Arrive":w==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${w==="starts"?Jt(C-L):Rn(C-L)}</span>
        </span>
        <span class="stepper">
          ${N(-5,"Five minutes earlier","−",!T&&C-5<=i.start)}
          <span class="arrive-value">${I(C)}</span>
          ${N(5,"Five minutes later","+",w==="starts"&&C+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${w==="arrive"?"Arrive on time":w==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>w==="arrive"?this.clearArrive():w==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},Ye=i.sides.includes("pick")||i.own!=null,Xe=De!=null||this.timesOpen.arrive,Ze=Ye&&(qe!=null||this.timesOpen.leave),Le=kt!=null||this.timesOpen.starts,ze=w=>()=>{this.timesOpen={...this.timesOpen,[w]:!0}},Tt=()=>h`${Xe?xe("arrive",De??i.start):y}
      ${Ze?xe("leave",qe??i.end):y}
      ${Le?xe("starts",kt??i.start):y}
      ${!Xe||!Ze&&Ye||!Le?h`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${Xe?y:h`<button type="button" class="chip" ?disabled=${d} @click=${ze("arrive")}>Arrive early or late</button>`}
              ${!Ze&&Ye?h`<button type="button" class="chip" ?disabled=${d} @click=${ze("leave")}>Leave early or late</button>`:y}
              ${Le?y:h`<button type="button" class="chip" ?disabled=${d} @click=${ze("starts")}>Really starts later</button>`}
            </div>
          </div>`:y}`,Ne=i.sides.includes("drop")&&i.sides.includes("pick"),Ee=Ne&&(g||this.stayDraft===i.id),Je=()=>{let w=Ne?h`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Ee?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,x)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Ee?"true":"false"}
              ?disabled=${d}
              @click=${()=>{x?this.toggleStay(i,!0,x):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:y;if(!Ee)return h`${w} ${c("drop")} ${c("pick")}`;let C=g&&k?i.drop:"";return h`${w}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${C?y:h`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(T=>h`<button
                type="button"
                class="choice"
                aria-pressed=${C===T?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(C===T||!this.backend)return;let L=this.backend;this.stayDraft=null,this.save("stay",!0,()=>L.setRide(i.id,"both",T,this.scope,!0))}}
              >
                ${oe(e,T)}
              </button>`)}
          </div>
          ${C?f("both",C):y}
        </div>`},ue=[],ae=w=>w==="none"?"Not needed":Us(e,w),ve=w=>r.includes(w)?oe(e,w):de(e,w),Be=(w,C,T)=>{C===""&&!T.length||ue.push(`${w}: ${[C===""?"TBD":ae(C),...T.map(ve)].join(", ")}`)},$=w=>i.no_ride_unless_named&&w==="none"?"":w;i.own||Be("Drop-off",$(i.drop),i.along),i.own||Be("Pick-up",$(i.pick),i.pick_along??[]),!i.own&&i.stay&&ue.push("Stay: yes"),K&&ue.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&ue.push(`Take along: ${i.along.map(ve).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&ue.push(`Arrive: ${Rn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&ue.push(`Leave: ${Rn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&ue.push(`Actual start: ${Jt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&ue.push(`Actual end: ${Jt(i.actual_end-i.end)}`);let A=p("attending"),O=A!==void 0?!!A:i.attending!==!1;i.attending===!1&&ue.splice(0,ue.length,"Attending: no");let z=nn(e,i);z&&ue.push(`From: ${z.feed_name}`);let V=this.renderAddedFrom(e,z),Z=this.today().date,fe=o.date===Z?"":`${_s(o.date,Z)} · `,Ce=Gn(i)+(K?"":Ws(i)),b=h`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${fe}${K?"any time ":""}${Ce}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let w=i.place_name&&i.place_name!==i.title?i.place_name:"",C=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return h`${b}
        ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
        ${w?h`<div class="field"><span class="field-label">Where</span><span class="field-hint">${w}</span></div>`:y}
        <p class="field-hint">
          ${O?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${C}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!O)}>
          ${O?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...z?[`From: ${z.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${V}`}return i.where==="home"?h`${b}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${V}`:h`
      ${b}
      ${this.pending?h`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
      ${i.recurring?h`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${ie(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:y}
      ${O?h`${i.where==="anywhere"?h`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:y}
            ${i.own?h`<p class="field-hint">${this.ownHint(e,i)}</p>`:Je()}
      ${i.own?h`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${W!=null?`Takes ${W} min, any time ${I(i.start)}–${I(i.end)}`:"At its set time"}</span>
            </span>
            ${W!=null?h`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||W<=5} @click=${()=>this.setTakes(i,Math.max(5,W-5))}>−</button>
                  <span class="arrive-value">${W} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||W+5>i.end-i.start} @click=${()=>this.setTakes(i,W+5)}>+</button>
                </span>`:y}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,W!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${W!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:y}
      ${te&&j.length?h`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${j.map(w=>h`<button type="button" class="chip" aria-pressed=${M.includes(w)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,w)}>
                  ${r.includes(w)?oe(e,w):de(e,w)}
                </button>`)}
            </div>
          </div>`:y}
      ${K?y:Tt()}
`:h`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!O)}>
        ${O?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?h`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${ue.length?ue.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${O&&!i.own?h`<p class="field-hint">Tap a selected driver again to clear it.</p>`:y}
      ${V}
    `}renderAddedFrom(e,n){if(!n)return y;let o=e.outside?.feeds.find(l=>l.id===n.feed),i=o?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return h`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?h`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${n.feed_name}`}
          </button>`:y}
    </div>`}};vn.styles=gr,vn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",vn);function xc(s,t){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let p=+(d*i).toFixed(1);r.push(`${p},${d%2?5:0}`),a.push(`${p},${t-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return h`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${se`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function na(s,t){return t===!1?!bt(s):t===!0?bt(s)&&!Lt(s.state):s.state===t}function wc(s){return`${s} ${s===1?"chore":"chores"} done`}function sa(s){return`${Ve(s)} ${s===1?"point":"points"}`}var yn=class extends Te{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=eo(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(qt);let n=e.toString();history.replaceState(history.state,"",`${location.pathname}${n?`?${n}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new jn(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return h`<mydashlight-board .backend=${this.backend} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?h`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:y}`}};yn.styles=rt`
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
  `,yn.properties={hass:{attribute:!1},narrow:{type:Boolean},backend:{state:!0},pairing:{state:!0}};customElements.get("mydashlight-panel")||customElements.define("mydashlight-panel",yn);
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
