var Ra=Object.defineProperty;var is=(s,n)=>()=>(s&&(n=s(s=0)),n);var Oa=(s,n)=>{for(var e in n)Ra(s,e,{get:n[e],enumerable:!0})};function Vn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function qs(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function fd(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function vr(s){return fd(s,n=>n.unicode)}function gd(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}n(Rt),n(gt,ld,{[xr]:[ad,!0],[$r]:[[dd,cd]],[kr]:[hd,!0]}),n(Qs,void 0,{[wr]:[""]})}function Tr(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function md(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,od);Xs[s]=o,o.onupgradeneeded=i=>{i.oldVersion<rd&&gd(o.result)},Tr(e,t,o)});return n.onclose=()=>ei(s),n}function bd(s){return Yn[s]||(Yn[s]=md(s)),Yn[s]}function Ye(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),a=typeof n=="string"?r.objectStore(n):n.map(d=>r.objectStore(d)),l;t(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function ei(s){let n=Xs[s],e=n&&n.result;if(e){e.close();let t=Jn[s];if(t)for(let o of t)o()}delete Xs[s],delete Yn[s],delete Jn[s]}function vd(s){return new Promise((n,e)=>{ei(s);let t=indexedDB.deleteDatabase(s);Tr(n,e,t)})}function yd(s,n){let e=Jn[s];e||(e=Jn[s]=[]),e.push(n)}function Dt(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||xd.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function _r(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=wd)}function $d(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:h})=>{let c=[...new Set(_r([...(r||[]).map(Dt).flat(),...(l||[]).map(Dt).flat(),...Dt(e),t]))].sort(),p={annotation:e,group:o,order:i,tags:l,tokens:c,unicode:d,version:h};if(t&&(p.emoticon=t),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:u,emoji:m,version:v}of a)p.skinTones.push(u),p.skinUnicodes.push(m),p.skinVersions.push(v)}return p})}function Er(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function ft(s,n,e){Er(s,"get",n,e)}function Cr(s,n,e){Er(s,"getAll",n,e)}function ti(s){s.commit&&s.commit()}function kd(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function Pr(s,n){let e=kd(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function Td(s){return!await ni(s,Rt,Xn)}async function _d(s,n,e){let[t,o]=await Promise.all([Ys,Xn].map(i=>ni(s,Rt,i)));return t===e&&o===n}async function Ed(s,n){return Ye(s,gt,It,(t,o,i)=>{let r,a=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let h of d)if(r=h.unicode,n(h))return i(h);if(d.length<50)return i();a()}};a()})}async function Ar(s,n,e,t){try{let o=$d(n);await Ye(s,[gt,Rt],Zs,([i,r],a)=>{let l,d,h=0;function c(){++h===2&&p()}function p(){if(!(l===t&&d===e)){i.clear();for(let u of o)i.put(u);r.put(t,Ys),r.put(e,Xn),ti(a)}}ft(r,Ys,u=>{l=u,c()}),ft(r,Xn,u=>{d=u,c()})})}finally{}}async function Cd(s,n){return Ye(s,gt,It,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);Cr(e.index($r),i,o)})}async function Mr(s,n){let e=_r(Dt(n));return e.length?Ye(s,gt,It,(t,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Pr(r,h=>h.unicode);i(d.sort((h,c)=>h.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let h=e[d],c=d===e.length-1?IDBKeyRange.bound(h,h+"￿",!1,!0):IDBKeyRange.only(h);Cr(t.index(xr),c,p=>{r.push(p),a()})}}):[]}async function Pd(s,n){let e=await Mr(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await Ed(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function Ad(s,n){return Ye(s,gt,It,(e,t,o)=>ft(e,n,i=>{if(i)return o(i);ft(e.index(kr),n,r=>o(r||null))}))}function ni(s,n,e){return Ye(s,n,It,(t,o,i)=>ft(t,e,i))}function Md(s,n,e,t){return Ye(s,n,Zs,(o,i)=>{o.put(t,e),ti(i)})}function Sd(s,n){return Ye(s,Qs,Zs,(e,t)=>ft(e,n,o=>{e.put((o||0)+1,n),ti(t)}))}function Ld(s,n,e){return e===0?[]:Ye(s,[Qs,gt],It,([t,o],i,r)=>{let a=[];t.index(wr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function h(u){if(a.push(u),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=n.byName(c);if(p)return h(p);ft(o,c,u=>{if(u)return h(u);d.continue()})}})}function Dd(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let h=r.charAt(d),c=a.get(h);c||(c=new Map,a.set(h,c)),a=c}let l=a.get(qn);l||(l=[],a.set(qn,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let h=o.charAt(d),c=r.get(h);if(c)r=c;else return[]}if(i)return r.get(qn)||[];let a=[],l=[r];for(;l.length;){let h=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of h)c===qn?a.push(...p):l.push(p)}return a}}function Od(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||Rd.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function yr(s){Od(s);let n=(p,u)=>p.name.toLowerCase()<u.name.toLowerCase()?-1:1,e=s.sort(n),o=Dd(s,p=>{let u=new Set;if(p.shortcodes)for(let m of p.shortcodes)for(let v of Dt(m))u.add(v);return u}),i=p=>o(p,!0),r=p=>o(p,!1),a=p=>{let u=Dt(p),m=u.map((v,k)=>(k<u.length-1?i:r)(v));return Pr(m,v=>v.name).sort(n)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let u of p.shortcodes||[])l.set(u.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function on(s){if(!s)return s;if(Id&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Sr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Nd(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Bd.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function Lr(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function jd(s){let n=await fetch(s,{method:"HEAD"});Lr(n,s);let e=n.headers.get("etag");return Sr(e),e}async function Js(s){let n=await fetch(s);Lr(n,s);let e=n.headers.get("etag");Sr(e);let t=await n.json();return Nd(t),[e,t]}function zd(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function Hd(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function Dr(s){let n=JSON.stringify(s),e=Hd(n),t=await crypto.subtle.digest("SHA-1",e),o=zd(t);return btoa(o)}async function Fd(s,n){let e,t=await jd(n);if(!t){let o=await Js(n);t=o[0],e=o[1],t||(t=await Dr(e))}await _d(s,n,t)||(e||(e=(await Js(n))[1]),await Ar(s,e,n,t))}async function Ud(s,n){let[e,t]=await Js(n);e||(e=await Dr(t)),await Ar(s,t,n,e)}async function Wd(s,n){try{await Fd(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var od,rd,gt,Rt,Qs,ad,xr,ld,wr,dd,cd,$r,Ys,Xn,br,It,Zs,kr,hd,ud,pd,Xs,Yn,Jn,xd,wd,qn,Rd,Id,Bd,Ot,si=is(()=>{od=1,rd=1,gt="emoji",Rt="keyvalue",Qs="favorites",ad="tokens",xr="tokens",ld="unicode",wr="count",dd="group",cd="order",$r="group-order",Ys="eTag",Xn="url",br="skinTone",It="readonly",Zs="readwrite",kr="skinUnicodes",hd="skinUnicodes",ud="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",pd="en";Xs={},Yn={},Jn={};xd=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);wd=2;qn="";Rd=["name","url"];Id=typeof wrappedJSObject<"u";Bd=["annotation","emoji","group","order","version"];Ot=class{constructor({dataSource:n=ud,locale:e=pd,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=yr(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await bd(this._dbName);yd(this._dbName,this._clear);let e=this.dataSource;await Td(n)?await Ud(n,e):this._lazyUpdate=Wd(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return qs(n),await this.ready(),vr(await Cd(this._db,n)).map(on)}async getEmojiBySearchQuery(n){Vn(n),await this.ready();let e=this._custom.search(n),t=vr(await Mr(this._db,n)).map(on);return[...e,...t]}async getEmojiByShortcode(n){Vn(n),await this.ready();let e=this._custom.byShortcode(n);return e||on(await Pd(this._db,n))}async getEmojiByUnicodeOrName(n){Vn(n),await this.ready();let e=this._custom.byName(n);return e||on(await Ad(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await ni(this._db,Rt,br)||0}async setPreferredSkinTone(n){return qs(n),await this.ready(),Md(this._db,Rt,br,n)}async incrementFavoriteEmojiCount(n){return Vn(n),await this.ready(),Sd(this._db,n)}async getTopFavoriteEmoji(n){return qs(n),await this.ready(),(await Ld(this._db,this._custom,n)).map(on)}set customEmoji(n){this._custom=yr(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await ei(this._dbName)}async delete(){await this._shutdown(),await vd(this._dbName)}}});function Or(s){return s.unicode.includes("‍")}function Zd(s){let n=Ir(s,"#000"),e=Ir(s,"#fff");return n&&e&&Qd(n,e)}function ec(){let s=Object.entries(Gd);try{for(let[n,e]of s)if(Zd(n))return e}catch{}finally{}return s[0][1]}function rc(s,n){if(n===0)return s;let e=s.indexOf(sc);return e!==-1?s.substring(0,e)+String.fromCodePoint(ic+n-1)+s.substring(e):(s.endsWith(tc)&&(s=s.substring(0,s.length-1)),s+nc+String.fromCodePoint(oc+n-1))}function He(s){s.preventDefault(),s.stopPropagation()}function ai(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function Kr(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function ac(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:t,name:a,shortcodes:i,url:r,category:l,annotation:d,id:t||a,skins:o&&e(o)}))}function dc(s,n,e){let t;lc?(t=new ResizeObserver(e),t.observe(s)):Zn(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function Br(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function Nr(s,n,e){let t=Br(n);if(!t){if(!mt){mt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])mt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(mt),mt.firstChild.nodeValue=s,Br(mt)}finally{mt.remove()}}return t}function hc(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof li>"u"&&(li=Nr(cc,n,n));let a=Nr(o.unicode,i,n)/1.8<li;ui.set(o.unicode,a),a||(t=!1)}return t}function uc(s){return Kr(s,n=>n)}function pc(s){s&&(s.scrollTop=0)}function rn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function jr(s){return""+s}function fc(s){let n=document.createElement("template");return n.innerHTML=s,n}function yc(s,n){vc?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function xc(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function wc(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=xc(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&yc(t,s)}function $c(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)t.removeAttribute(r);else{let h=a+jr(d)+l;t.setAttribute(r,h)}else{let h;Array.isArray(d)?wc(d,e):d instanceof Element?(h=d,t.replaceWith(h)):t.nodeValue=jr(d),h&&(e.targetNode=h)}}}function kc(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,h=s.length;d<h;d++){let c=s[d];if(n+=c.slice(a),d===h-1)break;for(let b=0;b<c.length;b++)switch(c.charAt(b)){case"<":{c.charAt(b+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let p=r[r.length-1],u=rn(i,p,()=>[]),m,v,k;if(t){let b=/(\S+)="?([^"=]*)$/.exec(c);m=b[1],v=b[2];let y=/^([^">]*)("?)/.exec(s[d+1]);k=y[1],n=n.slice(0,-1*b[0].length),a=y[0].length}else a=0;let M={attributeName:m,attributeValuePre:v,attributeValuePost:k,expressionIndex:d};u.push(M),!e&&!t&&(n+=" ")}return{template:fc(n),elementsToBindings:i}}function zr(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Tc(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))zr(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=n.get(++r);a&&zr(a,i,e)}while(i=o.nextNode())}return e}function _c(s){let{template:n,elementsToBindings:e}=rn(gc,s,()=>kc(s)),t=n.cloneNode(!0).content.firstElementChild,o=Tc(t,e);return function(r){return $c(r,o),t}}function Ec(s){let n=rn(mc,s,()=>new Map),e=bc;function t(i,...r){let a=rn(n,i,()=>new Map);return rn(a,e,()=>_c(i))(r)}function o(i,r,a){return i.map((l,d)=>{let h=e;e=a(l);try{return r(l,d)}finally{e=h}})}return{map:o,html:t}}function Cc(s,n,e,t,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:h,unicodeWithSkin:c}=e,{html:p,map:u}=Ec(n);function m(b,y,I){return u(b,(K,J)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?J===n.activeSearchItem:null}" aria-label="${d(K,n.currentSkinTone)}" title="${h(K)}" class="${"emoji"+(y&&J===n.activeSearchItem?" active":"")+(K.unicode?"":" custom-emoji")}" id="${`${I}-${K.id}`}" style="${K.unicode?null:`--custom-emoji-background: url(${JSON.stringify(K.url)})`}">${K.unicode?c(K,n.currentSkinTone):""}</button>`,K=>`${I}-${K.id}`)}let k=p`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${u(n.skinTones,(b,y)=>p`<div id="skintone-${y}" class="emoji ${y===n.activeSkinTone?"active":""}" aria-selected="${y===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[y]}" aria-label="${n.i18n.skinTones[y]}">${b}</div>`,b=>b)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${u(n.groups,b=>p`<button role="tab" class="nav-button" aria-controls="tab-${b.id}" aria-label="${n.i18n.categories[b.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===b.id}" title="${n.i18n.categories[b.name]}" data-group-id="${b.id}"><div class="nav-emoji emoji">${b.emoji}</div></button>`,b=>b.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${u(n.currentEmojisWithCategories,(b,y)=>p`<div><div id="menu-label-${y}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:b.category?b.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(b.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${n.searchMode?"search-results":null}">${m(b.emojis,n.searchMode,"emo")}</div></div>`,b=>b.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${m(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,M=(b,y)=>{for(let I of s.querySelectorAll(`[${b}]`))y(I,I.getAttribute(b))};if(l){s.appendChild(k);for(let b of["click","focusout","input","keydown","keyup"])M(`data-on-${b}`,(y,I)=>{y.addEventListener(b,t[I])});M("data-ref",(b,y)=>{i[y]=b}),r.addEventListener("abort",()=>{s.removeChild(k)})}M("data-action",(b,y)=>{let I=a.get(y);I||a.set(y,I=new WeakSet),I.has(b)||(I.add(b),o[y](b))})}function Pc(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let d=[...o];o.clear();try{for(let h of d)h()}finally{i=!1,o.size&&(i=!0,es(r))}},a=new Proxy({},{get(d,h){if(e){let c=t.get(h);c||(c=new Set,t.set(h,c)),c.add(e)}return d[h]},set(d,h,c){if(d[h]!==c){d[h]=c;let p=t.get(h);if(p){for(let u of p)o.add(u);i||(i=!0,es(r))}}return!0}}),l=d=>{let h=()=>{let c=e;e=h;try{return d()}finally{e=c}};return h()};return s.addEventListener("abort",()=>{n=!0}),{state:a,createEffect:l}}function di(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function Ac(s,n,e){{let t=s.closest(".tabpanel"),o=Hr.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),Hr.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Mc(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=Pc(o),a=new Map;Qn(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Qn(i,n),Qn(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Yd,isRtl:!1,currentGroupIndex:0,groups:ii,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=_=>{s.getElementById(_).focus()},d=_=>s.getElementById(`emo-${_.id}`),h=(_,L)=>{e.rootElement.dispatchEvent(new CustomEvent(_,{detail:L,bubbles:!0,composed:!0}))},c=(_,L)=>_.id===L.id,p=(_,L)=>{let{category:g,emojis:A}=_,{category:R,emojis:w}=L;return g!==R?!1:di(A,w,c)},u=_=>{di(i.currentEmojis,_,c)||(i.currentEmojis=_)},m=_=>{i.searchMode!==_&&(i.searchMode=_)},v=_=>{di(i.currentEmojisWithCategories,_,p)||(i.currentEmojisWithCategories=_)},k=(_,L)=>L&&_.skins&&_.skins[L]||_.unicode,y={labelWithSkin:(_,L)=>uc([_.name||k(_,L),_.annotation,..._.shortcodes||ci].filter(Boolean)).join(", "),titleForEmoji:_=>_.annotation||(_.shortcodes||ci).join(", "),unicodeWithSkin:k},I={onClickSkinToneButton:Ue,onEmojiClick:Fe,onNavClick:Z,onNavKeydown:be,onSearchKeydown:U,onSkinToneOptionsClick:Ae,onSkinToneOptionsFocusOut:Ee,onSkinToneOptionsKeydown:pe,onSkinToneOptionsKeyup:Me,onSearchInput:Se},K={calculateEmojiGridStyle:P,updateOnIntersection:x},J=!0;r(()=>{Cc(s,i,y,I,K,e,o,a,J),J=!1}),i.emojiVersion||ri().then(_=>{_||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function _(){let L=!1,g=setTimeout(()=>{L=!0,i.message=i.i18n.loadingMessage},Vd);try{await i.database.ready(),i.databaseLoaded=!0}catch(A){console.error(A),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(g),L&&(L=!1,i.message="")}}i.database&&_()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Rr};`}),r(()=>{i.customEmoji&&i.database&&T()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==hi&&(i.groups=hi):i.groups!==ii&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=ii)}),r(()=>{async function _(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}_()}),r(()=>{i.skinTones=Array(Rr).fill().map((_,L)=>rc(i.skinToneEmoji,L))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function _(){let{database:L}=i,g=(await Promise.all(Xd.map(A=>L.getEmojiByUnicodeOrName(A)))).filter(Boolean);i.defaultFavoriteEmojis=g}i.databaseLoaded&&_()});function T(){let{customEmoji:_,database:L}=i,g=_||ci;L.customEmoji!==g&&(L.customEmoji=g)}r(()=>{async function _(){T();let{database:L,defaultFavoriteEmojis:g,numColumns:A}=i,R=await L.getTopFavoriteEmoji(A),w=await V(Kr([...R,...g],j=>j.unicode||j.name).slice(0,A));i.currentFavorites=w}i.databaseLoaded&&i.defaultFavoriteEmojis&&_()});function P(_){dc(_,o,()=>{{let L=getComputedStyle(e.rootElement),g=parseInt(L.getPropertyValue("--num-columns"),10),A=L.getPropertyValue("direction")==="rtl";i.numColumns=g,i.isRtl=A}})}function x(_){Ac(_,o,L=>{for(let{target:g,isIntersecting:A}of L)g.classList.toggle("onscreen",A)})}r(()=>{async function _(){let{searchText:L,currentGroup:g,databaseLoaded:A,customEmoji:R}=i;if(!A)i.currentEmojis=[],i.searchMode=!1;else if(L.length>=Kd){let w=await X(L);i.searchText===L&&(u(w),m(!0))}else{let{id:w}=g;if(w!==-1||R&&R.length){let j=await Q(w);i.currentGroup.id===w&&(u(j),m(!1))}}}_()});let C=()=>{Zn(()=>pc(e.tabpanelElement))};r(()=>{let{currentEmojis:_,emojiVersion:L}=i,g=_.filter(A=>A.unicode).filter(A=>Or(A)&&!ui.has(A.unicode));if(!L&&g.length)u(_),Zn(()=>E(g));else{let A=L?_:_.filter(D);u(A),C()}});function E(_){hc(_,e.baselineEmoji,d)?C():i.currentEmojis=[...i.currentEmojis]}function D(_){return!_.unicode||!Or(_)||ui.get(_.unicode)}async function H(_){let L=i.emojiVersion||await ri();return _.filter(({version:g})=>!g||g<=L)}async function V(_){return ac(_,i.emojiVersion||await ri())}async function Q(_){let L=_===-1?i.customEmoji:await i.database.getEmojiByGroup(_);return V(await H(L))}async function X(_){return V(await H(await i.database.getEmojiBySearchQuery(_)))}r(()=>{}),r(()=>{function _(){let{searchMode:g,currentEmojis:A}=i;if(g)return[{category:"",emojis:A}];let R=new Map;for(let w of A){let j=w.category||"",z=R.get(j);z||(z=[],R.set(j,z)),z.push(w)}return[...R.entries()].map(([w,j])=>({category:w,emojis:j})).sort((w,j)=>i.customCategorySorting(w.category,j.category))}let L=_();v(L)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:_}=i;Ur(()=>{i.searchText=(_||"").trim(),i.activeSearchItem=-1})});function U(_){if(!i.searchMode||!i.currentEmojis.length)return;let L=g=>{He(_),i.activeSearchItem=ai(g,i.activeSearchItem,i.currentEmojis)};switch(_.key){case"ArrowDown":return L(!1);case"ArrowUp":return L(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return He(_),Oe(i.currentEmojis[i.activeSearchItem].id)}}function Z(_){let{target:L}=_,g=L.closest(".nav-button");if(!g)return;let A=parseInt(g.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(R=>R.id===A)}function be(_){let{target:L,key:g}=_,A=R=>{R&&(He(_),R.focus())};switch(g){case"ArrowLeft":return A(L.previousElementSibling);case"ArrowRight":return A(L.nextElementSibling);case"Home":return A(L.parentElement.firstElementChild);case"End":return A(L.parentElement.lastElementChild)}}async function Ce(_){let L=await i.database.getEmojiByUnicodeOrName(_),g=[...i.currentEmojis,...i.currentFavorites].find(R=>R.id===_),A=g.unicode&&k(g,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(_),{emoji:L,skinTone:i.currentSkinTone,...A&&{unicode:A},...g.name&&{name:g.name}}}async function Oe(_){let L=Ce(_);h("emoji-click-sync",L),h("emoji-click",await L)}function Fe(_){let{target:L}=_;if(!L.classList.contains("emoji"))return;He(_);let g=L.id.substring(4);Oe(g)}function te(_){i.currentSkinTone=_,i.skinTonePickerExpanded=!1,l("skintone-button"),h("skin-tone-change",{skinTone:_}),i.database.setPreferredSkinTone(_)}function Ae(_){let{target:{id:L}}=_,g=L&&L.match(/^skintone-(\d)/);if(!g)return;He(_);let A=parseInt(g[1],10);te(A)}function Ue(_){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(He(_),Zn(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function pe(_){if(!i.skinTonePickerExpanded)return;let L=async g=>{He(_),i.activeSkinTone=g};switch(_.key){case"ArrowUp":return L(ai(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return L(ai(!1,i.activeSkinTone,i.skinTones));case"Home":return L(0);case"End":return L(i.skinTones.length-1);case"Enter":return He(_),te(i.activeSkinTone);case"Escape":return He(_),i.skinTonePickerExpanded=!1,l("skintone-button")}}function Me(_){if(i.skinTonePickerExpanded)switch(_.key){case" ":return He(_),te(i.activeSkinTone)}}async function Ee(_){let{relatedTarget:L}=_;(!L||L.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Se(_){i.rawSearchText=_.target.value}return{$set(_){Qn(i,_)},$destroy(){t.abort()}}}function Fr(s){s instanceof bt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var hi,ii,Kd,Rr,Ur,Gd,Vd,qd,Yd,Xd,Wr,Jd,Ir,Qd,oi,ri,ui,tc,nc,sc,ic,oc,Zn,lc,cc,li,mt,gc,mc,bc,vc,es,Hr,ci,Qn,Sc,Lc,Dc,Rc,Gr,Oc,bt,Vr,qr=is(()=>{si();hi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),ii=hi.slice(1),Kd=2,Rr=6,Ur=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;Gd={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},Vd=1e3,qd="🖐️",Yd=8,Xd=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Wr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Jd=(s,n)=>s<n?-1:s>n?1:0,Ir=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${Wr}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},Qd=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};ri=()=>(oi||(oi=new Promise(s=>Ur(()=>s(ec())))),oi),ui=new Map,tc="️",nc="\uD83C",sc="‍",ic=127995,oc=57339;Zn=requestAnimationFrame,lc=typeof ResizeObserver=="function";cc="😀";gc=new WeakMap,mc=new WeakMap,bc=Symbol("un-keyed"),vc="replaceChildren"in Element.prototype;es=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Hr=new WeakMap;ci=[],{assign:Qn}=Object;Sc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Lc="en",Dc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Rc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Gr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Oc=`:host{--emoji-font-family:${Wr}}`,bt=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Rc+Oc,this.shadowRoot.appendChild(e),this._ctx={locale:Lc,dataSource:Sc,skinToneEmoji:qd,customCategorySorting:Jd,customEmoji:null,i18n:Dc,emojiVersion:null,...n};for(let t of Gr)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){Fr(this),this._cmp||(this._cmp=Mc(this.shadowRoot,this._ctx))}disconnectedCallback(){Fr(this),es(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Ot({locale:n,dataSource:e}))}_dbFlush(){es(()=>this._dbCreate())}},Vr={};for(let s of Gr)Vr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(bt.prototype,Vr);customElements.get("emoji-picker")||customElements.define("emoji-picker",bt)});var Yr={};Oa(Yr,{Database:()=>Ot,Picker:()=>bt});var Xr=is(()=>{qr();si()});function Ti(s){return{type:"auth",access_token:s}}function _i(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function Ei(s){let n={type:"subscribe_events"};return s&&(n.event_type=s),n}function os(s){return{type:"unsubscribe_events",subscription:s}}function Ci(){return{type:"ping"}}function Pi(s,n){return{type:"result",success:!1,error:{code:s,message:n}}}function Mi(s){let n={},e=s.split("&");for(let t=0;t<e.length;t++){let o=e[t].split("="),i=decodeURIComponent(o[0]),r=o.length>1?decodeURIComponent(o[1]):void 0;n[i]=r}return n}var Si=(s,n,e,t)=>{let[o,i,r]=s.split(".",3);return Number(o)>n||Number(o)===n&&(t===void 0?Number(i)>=e:Number(i)>e)||t!==void 0&&Number(o)===n&&Number(i)===e&&Number(r)>=t};var bn=!1,Ba="auth_required",Na="auth_invalid",ja="auth_ok";function Di(s){if(!s.auth)throw 4;let n=s.auth,e=n.expired?n.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,t=n.wsUrl;bn&&console.log("[Auth phase] Initializing",t);function o(i,r,a){bn&&console.log("[Auth Phase] New connection",t);let l=new WebSocket(t),d=!1,h=()=>{if(l.removeEventListener("close",h),d){a(2);return}if(i===0){a(1);return}let u=i===-1?-1:i-1;setTimeout(()=>o(u,r,a),1e3)},c=async u=>{try{n.expired&&await(e||n.refreshAccessToken()),l.send(JSON.stringify(Ti(n.accessToken)))}catch(m){d=m===2,l.close()}},p=async u=>{let m=JSON.parse(u.data);switch(bn&&console.log("[Auth phase] Received",m),m.type){case Na:d=!0,l.close();break;case ja:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",h),l.removeEventListener("error",h),l.haVersion=m.ha_version,Si(l.haVersion,2022,9)&&l.send(JSON.stringify(_i())),r(l);break;default:bn&&m.type!==Ba&&console.warn("[Auth phase] Unhandled message",m)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",h),l.addEventListener("error",h)}return new Promise((i,r)=>o(s.setupRetry,i,r))}var zt=!1,vn=class{constructor(n,e){this._handleMessage=t=>{let o=JSON.parse(t.data);Array.isArray(o)||(o=[o]),o.forEach(i=>{zt&&console.log("Received",i);let r=this.commands.get(i.id);switch(i.type){case"event":r?r.callback(i.event):(console.warn(`Received event for unknown subscription ${i.id}. Unsubscribing.`),this.sendMessagePromise(os(i.id)).catch(a=>{zt&&console.warn(` Error unsubsribing from unknown subscription ${i.id}`,a)}));break;case"result":r&&(i.success?(r.resolve(i.result),"subscribe"in r||this.commands.delete(i.id)):(r.reject(i.error),this.commands.delete(i.id)));break;case"pong":r?(r.resolve(),this.commands.delete(i.id)):console.warn(`Received unknown pong response ${i.id}`);break;default:zt&&console.warn("Unhandled message",i)}})},this._handleClose=async()=>{let t=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,t.forEach(r=>{"subscribe"in r||r.reject(Pi(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let o=Object.assign(Object.assign({},this.options),{setupRetry:0}),i=r=>{setTimeout(async()=>{if(!this.closeRequested){zt&&console.log("Trying to reconnect");try{let a=await o.createSocket(o);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):i(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),i(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(n)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(n){this.socket=n,this.haVersion=n.haVersion,n.addEventListener("message",this._handleMessage),n.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(o=>{"subscribe"in o&&o.subscribe&&o.subscribe().then(i=>{o.unsubscribe=i,o.resolve()})}));let t=this._queuedMessages;if(t){this._queuedMessages=void 0;for(let o of t)o.resolve()}this.fireEvent("ready")}addEventListener(n,e){let t=this.eventListeners.get(n);t||(t=[],this.eventListeners.set(n,t)),t.push(e)}removeEventListener(n,e){let t=this.eventListeners.get(n);if(!t)return;let o=t.indexOf(e);o!==-1&&t.splice(o,1)}fireEvent(n,e){(this.eventListeners.get(n)||[]).forEach(t=>t(this,e))}suspendReconnectUntil(n){this.suspendReconnectPromise=n}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(n=!1){if(this.socket){if(!n){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(n,e){return this.subscribeMessage(n,Ei(e))}ping(){return this.sendMessagePromise(Ci())}sendMessage(n,e){if(!this.connected)throw 3;if(zt&&console.log("Sending",n),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(n)});return}e||(e=this._genCmdId()),n.id=e,this.socket.send(JSON.stringify(n))}sendMessagePromise(n){return new Promise((e,t)=>{if(this._queuedMessages){this._queuedMessages.push({reject:t,resolve:async()=>{try{e(await this.sendMessagePromise(n))}catch(i){t(i)}}});return}let o=this._genCmdId();this.commands.set(o,{resolve:e,reject:t}),this.sendMessage(n,o)})}async subscribeMessage(n,e,t){if(this._queuedMessages&&await new Promise((i,r)=>{this._queuedMessages.push({resolve:i,reject:r})}),t?.preCheck&&!await t.preCheck())throw new Error("Pre-check failed");let o;return await new Promise((i,r)=>{let a=this._genCmdId();o={resolve:i,reject:r,callback:n,subscribe:t?.resubscribe!==!1?()=>this.subscribeMessage(n,e,t):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(os(a)),this.commands.delete(a)}},this.commands.set(a,o);try{this.sendMessage(e,a)}catch{}}),()=>o.unsubscribe()}_genCmdId(){return++this.commandId}};var za=()=>`${location.protocol}//${location.host}/`,Ha=s=>s*1e3+Date.now();function Fa(){let{protocol:s,host:n,pathname:e,search:t}=location;return`${s}//${n}${e}${t}`}function Ua(s,n,e,t){let o=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return n!==null&&(o+=`&client_id=${encodeURIComponent(n)}`),t&&(o+=`&state=${encodeURIComponent(t)}`),o}function Wa(s,n,e,t){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=Ua(s,n,e,t)}async function Ii(s,n,e){let t=typeof location<"u"&&location;if(t&&t.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let o=new FormData;n!==null&&o.append("client_id",n),Object.keys(e).forEach(a=>{o.append(a,e[a])});let i=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:o});if(!i.ok)throw i.status===400||i.status===403?2:new Error("Unable to fetch tokens");let r=await i.json();return r.hassUrl=s,r.clientId=n,r.expires=Ha(r.expires_in),r}function Oi(s,n,e){return Ii(s,n,{code:e,grant_type:"authorization_code"})}function Ka(s){return btoa(JSON.stringify(s))}function Ga(s){return JSON.parse(atob(s))}var rs=class{constructor(n,e){this.data=n,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let n=await Ii(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});n.refresh_token=this.data.refresh_token,this.data=n,this._saveTokens&&this._saveTokens(n)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let n=new FormData;n.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:n}),this._saveTokens&&this._saveTokens(null)}};async function Bi(s={}){let n,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let t=s.clientId!==void 0?s.clientId:za(),o=s.limitHassInstance===!0;if(s.authCode&&e&&(n=await Oi(e,t,s.authCode),s.saveTokens&&s.saveTokens(n)),!n){let i=Mi(location.search.substr(1));if("auth_callback"in i){let r=Ga(i.state);if(o&&(r.hassUrl!==e||r.clientId!==t))throw 6;n=await Oi(r.hassUrl,r.clientId,i.code),s.saveTokens&&s.saveTokens(n)}}if(!n&&s.loadTokens&&(n=await s.loadTokens()),n&&(e===void 0||n.hassUrl===e))return new rs(n,s.saveTokens);if(e===void 0)throw 4;return Wa(e,t,s.redirectUrl||Fa(),Ka({hassUrl:e,clientId:t})),new Promise(()=>{})}async function Ni(s){let n=Object.assign({setupRetry:0,createSocket:Di},s),e=await n.createSocket(n);return new vn(e,n)}function W(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function We(s){let n=Math.floor(Math.round(s)/60)%24;return`${W(s)} ${n<12?"AM":"PM"}`}function zi(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function wt(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function yn(s){return s?`${wt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function as(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var Va=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),qa=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),Ya=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),Xa=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Ht(s){return new Date(`${s}T12:00:00Z`)}function Re(s){let n=Ht(s);return`${Va.format(n)}, ${Ya.format(n)}`}function $t(s){return Xa.format(Ht(s))}function he(s){return qa.format(Ht(s))}function Ie(s,n){return Math.round((Ht(n).getTime()-Ht(s).getTime())/864e5)}function Ft(s,n=new Date){let e=Ja(s);if(!e)return Ft("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var ji=new Map;function Ja(s){let n=ji.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return ji.set(s,n),n}function ls(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=Ft(e,s),i=Ft(e,n).date;return o.date===i?`at ${We(o.minutes)}`:`on ${he(o.date)} at ${We(o.minutes)}`}var re=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function Ui(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Wi(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var Xe="mydashlight",Qa=7,ds=3e4,Hi=3e4;function xn(s){if(s instanceof re)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new re(String(n.code??"error"),n.message)}return typeof s=="number"?new re("connection_lost","Lost the connection to Home Assistant."):new re("error",String(s))}function Fi(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new re("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Ut=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.type=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},wn=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new re("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new Ut(this.conn,`${Xe}/rides/subscribe`,n=>{n.plan?this.emit(n.plan):this.fail(new re("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},ds),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await Fi(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_plan",service_data:{days:Qa},return_response:!0}),Hi);this.emit(n.response)}catch(n){this.fail(xn(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:n,service_data:e})}catch(t){throw xn(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:n,service_data:e,return_response:!0})}catch(o){throw xn(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:as(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:as(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let a=await Fi(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_chores",service_data:{},return_response:!0}),Hi);if(e)return;t=!0,n(a.response??null)}catch{!e&&!t&&n(null)}},i=new Ut(this.conn,`${Xe}/chores/subscribe`,a=>{e||(t=!0,n(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},ds);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Ut(this.conn,`${Xe}/lunch/subscribe`,r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},ds);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:n,service_data:e})}catch(t){throw xn(t)}}};var $n=globalThis,kn=$n.ShadowRoot&&($n.ShadyCSS===void 0||$n.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,cs=Symbol(),Ki=new WeakMap,Wt=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==cs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(kn&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Ki.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Ki.set(e,n))}return n}toString(){return this.cssText}},Gi=s=>new Wt(typeof s=="string"?s:s+"",void 0,cs),nt=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Wt(e,s,cs)},Vi=(s,n)=>{if(kn)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=$n.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},hs=kn?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Gi(e)})(s):s;var{is:Za,defineProperty:el,getOwnPropertyDescriptor:tl,getOwnPropertyNames:nl,getOwnPropertySymbols:sl,getPrototypeOf:il}=Object,Tn=globalThis,qi=Tn.trustedTypes,ol=qi?qi.emptyScript:"",rl=Tn.reactiveElementPolyfillSupport,Kt=(s,n)=>s,us={toAttribute(s,n){switch(n){case Boolean:s=s?ol:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Xi=(s,n)=>!Za(s,n),Yi={attribute:!0,type:String,converter:us,reflect:!1,useDefault:!1,hasChanged:Xi};Symbol.metadata??=Symbol("metadata"),Tn.litPropertyMetadata??=new WeakMap;var Ke=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Yi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&el(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=tl(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Yi}static _$Ei(){if(this.hasOwnProperty(Kt("elementProperties")))return;let n=il(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Kt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Kt("properties"))){let e=this.properties,t=[...nl(e),...sl(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(hs(o))}else n!==void 0&&e.push(hs(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Vi(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:us).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:us;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??Xi)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Ke.elementStyles=[],Ke.shadowRootOptions={mode:"open"},Ke[Kt("elementProperties")]=new Map,Ke[Kt("finalized")]=new Map,rl?.({ReactiveElement:Ke}),(Tn.reactiveElementVersions??=[]).push("2.1.2");var fs=globalThis,Ji=s=>s,_n=fs.trustedTypes,Qi=_n?_n.createPolicy("lit-html",{createHTML:s=>s}):void 0,gs="$lit$",Ge=`lit$${Math.random().toFixed(9).slice(2)}$`,ms="?"+Ge,al=`<${ms}>`,ot=document,Vt=()=>ot.createComment(""),qt=s=>s===null||typeof s!="object"&&typeof s!="function",bs=Array.isArray,io=s=>bs(s)||typeof s?.[Symbol.iterator]=="function",ps=`[ 	
\f\r]`,Gt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zi=/-->/g,eo=/>/g,st=RegExp(`>|${ps}(?:([^\\s"'>=/]+)(${ps}*=${ps}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),to=/'/g,no=/"/g,oo=/^(?:script|style|textarea|title)$/i,vs=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),f=vs(1),le=vs(2),tu=vs(3),Ve=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),so=new WeakMap,it=ot.createTreeWalker(ot,129);function ro(s,n){if(!bs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qi!==void 0?Qi.createHTML(n):n}var ao=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=Gt;for(let a=0;a<e;a++){let l=s[a],d,h,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,h=r.exec(l),h!==null);)p=r.lastIndex,r===Gt?h[1]==="!--"?r=Zi:h[1]!==void 0?r=eo:h[2]!==void 0?(oo.test(h[2])&&(o=RegExp("</"+h[2],"g")),r=st):h[3]!==void 0&&(r=st):r===st?h[0]===">"?(r=o??Gt,c=-1):h[1]===void 0?c=-2:(c=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?st:h[3]==='"'?no:to):r===no||r===to?r=st:r===Zi||r===eo?r=Gt:(r=st,o=void 0);let u=r===st&&s[a+1].startsWith("/>")?" ":"";i+=r===Gt?l+al:c>=0?(t.push(d),l.slice(0,c)+gs+l.slice(c)+Ge+u):l+Ge+(c===-2?a:u)}return[ro(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},Yt=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,a=n.length-1,l=this.parts,[d,h]=ao(n,e);if(this.el=s.createElement(d,t),it.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=it.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(gs)){let p=h[r++],u=o.getAttribute(c).split(Ge),m=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:m[2],strings:u,ctor:m[1]==="."?Cn:m[1]==="?"?Pn:m[1]==="@"?An:at}),o.removeAttribute(c)}else c.startsWith(Ge)&&(l.push({type:6,index:i}),o.removeAttribute(c));if(oo.test(o.tagName)){let c=o.textContent.split(Ge),p=c.length-1;if(p>0){o.textContent=_n?_n.emptyScript:"";for(let u=0;u<p;u++)o.append(c[u],Vt()),it.nextNode(),l.push({type:2,index:++i});o.append(c[p],Vt())}}}else if(o.nodeType===8)if(o.data===ms)l.push({type:2,index:i});else{let c=-1;for(;(c=o.data.indexOf(Ge,c+1))!==-1;)l.push({type:7,index:i}),c+=Ge.length-1}i++}}static createElement(n,e){let t=ot.createElement("template");return t.innerHTML=n,t}};function rt(s,n,e=s,t){if(n===Ve)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=qt(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=rt(s,o._$AS(s,n.values),o,t)),n}var En=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??ot).importNode(e,!0);it.currentNode=o;let i=it.nextNode(),r=0,a=0,l=t[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new kt(i,i.nextSibling,this,n):l.type===1?d=new l.ctor(i,l.name,l.strings,this,n):l.type===6&&(d=new Mn(i,this,n)),this._$AV.push(d),l=t[++a]}r!==l?.index&&(i=it.nextNode(),r++)}return it.currentNode=ot,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},kt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=rt(this,n,e),qt(n)?n===$||n==null||n===""?(this._$AH!==$&&this._$AR(),this._$AH=$):n!==this._$AH&&n!==Ve&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):io(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==$&&qt(this._$AH)?this._$AA.nextSibling.data=n:this.T(ot.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=Yt.createElement(ro(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new En(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=so.get(n.strings);return e===void 0&&so.set(n.strings,e=new Yt(n)),e}k(n){bs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(Vt()),this.O(Vt()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Ji(n).nextSibling;Ji(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},at=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=$,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=$}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=rt(this,n,e,0),r=!qt(n)||n!==this._$AH&&n!==Ve,r&&(this._$AH=n);else{let a=n,l,d;for(n=i[0],l=0;l<i.length-1;l++)d=rt(this,a[t+l],e,l),d===Ve&&(d=this._$AH[l]),r||=!qt(d)||d!==this._$AH[l],d===$?n=$:n!==$&&(n+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(n)}j(n){n===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Cn=class extends at{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===$?void 0:n}},Pn=class extends at{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==$)}},An=class extends at{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=rt(this,n,e,0)??$)===Ve)return;let t=this._$AH,o=n===$&&t!==$||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==$&&(t===$||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Mn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){rt(this,n)}},lo={M:gs,P:Ge,A:ms,C:1,L:ao,R:En,D:io,V:rt,I:kt,H:at,N:Pn,U:An,B:Cn,F:Mn},ll=fs.litHtmlPolyfillSupport;ll?.(Yt,kt),(fs.litHtmlVersions??=[]).push("3.3.3");var co=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new kt(n.insertBefore(Vt(),i),i,void 0,e??{})}return o._$AI(s),o};var ys=globalThis,Le=class extends Ke{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=co(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ve}};Le._$litElement$=!0,Le.finalized=!0,ys.litElementHydrateSupport?.({LitElement:Le});var dl=ys.litElementPolyfillSupport;dl?.({LitElement:Le});(ys.litElementVersions??=[]).push("4.2.2");var ho={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},uo=s=>(...n)=>({_$litDirective$:s,values:n}),Sn=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:cl}=lo,po=s=>s;var fo=()=>document.createComment(""),Tt=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(fo(),o),r=t.insertBefore(fo(),o);e=new cl(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=po(l).nextSibling;po(t).insertBefore(l,o),l=d}}}return e},Je=(s,n,e=s)=>(s._$AI(n,e),s),hl={},go=(s,n=hl)=>s._$AH=n,mo=s=>s._$AH,Ln=s=>{s._$AR(),s._$AA.remove()};var bo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},Be=uo(class extends Sn{constructor(s){if(super(s),s.type!==ho.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let a of s)o[r]=t?t(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=mo(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,h,c=0,p=o.length-1,u=0,m=i.length-1;for(;c<=p&&u<=m;)if(o[c]===null)c++;else if(o[p]===null)p--;else if(a[c]===r[u])l[u]=Je(o[c],i[u]),c++,u++;else if(a[p]===r[m])l[m]=Je(o[p],i[m]),p--,m--;else if(a[c]===r[m])l[m]=Je(o[c],i[m]),Tt(s,l[m+1],o[c]),c++,m--;else if(a[p]===r[u])l[u]=Je(o[p],i[u]),Tt(s,o[c],o[p]),p--,u++;else if(d===void 0&&(d=bo(r,u,m),h=bo(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=h.get(r[u]),k=v!==void 0?o[v]:null;if(k===null){let M=Tt(s,o[c]);Je(M,i[u]),l[u]=M}else l[u]=Je(k,i[u]),Tt(s,o[c],k),o[v]=null;u++}else Ln(o[p]),p--;else Ln(o[c]),c++;for(;u<=m;){let v=Tt(s,l[m+1]);Je(v,i[u]),l[u++]=v}for(;c<=p;){let v=o[c++];v!==null&&Ln(v)}return this.ut=r,go(s,l),Ve}});var Dn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function de(s){return Dn[(s%Dn.length+Dn.length)%Dn.length]}var Rn="#23272E",xs="35,39,46";function _t(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function yo(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let a=_t(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;t.push(ul(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:t,items:o}}function ul(s,n,e,t){let o={text:t,tone:"muted"};return{id:n,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function xo(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function On(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function Xt(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function vo(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${he(t)} `:"";return o==null?he(t):`${i}${W(o)}`}function wo(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${vo(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${vo(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function $o(s){let n=[s.date!==s.was_date?`${he(s.date)} ${s.start==null?"":W(s.start)}`.trim():s.start==null?"":W(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}var ws=3,Zt=36,$s=12,In=8,ko=30,Ne=16,Jt=100,Ct=60,pl=120,To=44,_o=20,fl=45,gl=30,Eo=20,_s=10,Nn=30,Es=10,ml=150,bl=150,zn=1;function Ro(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??Zt}function vl(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var yl=26,Oo=4;function Ps(s,n){let e=Math.max(ml,bl/zn);return Math.ceil(Ct+Math.max(0,s-1)*_s+Nn+Math.max(0,n-1)*Es+e*(s+zn*n))}function we(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function ae(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Io(s,n){let e=s.who?.[n.event_id]?.people??[],t=n.own??n.kid;if(!e.includes(t))return null;let o=e.filter(r=>r!==t),i=we(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function $e(s){return new Map(we(s).map((n,e)=>[n,de(e)]))}function xe(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function ue(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function As(s,n){return n==="none"?"Not needed":ae(s).includes(n)?ue(s,n):n}function xl(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${W(s.leave_by)}`:""}function Hn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${W(s.end)}`;if(s.end>=1440)return`From ${W(s.start)}`}return`${W(s.start)}–${W(s.end)}`}function Pt(s,n){return n.own?ue(s,n.own):xe(s,n.kid)}var je={color:Rn,rgb:xs,ink:Rn};function Bo(s,n){return n.own?je:$e(s).get(n.kid)??de(0)}function wl(s,n){let e=we(s);return n.along.map(t=>e.includes(t)?xe(s,t):ue(s,t))}function At(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function $l(s,n){let e=we(s),t=ae(s).filter(a=>n.includes(a)),o=e.filter(a=>n.includes(a)),i=e.length>1&&o.length===e.length;if(i&&t.length===ae(s).length)return"Everyone";let r=[...t.map(a=>ue(s,a)),...i?["the kids"]:o.map(a=>xe(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function kl(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function jn(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function ks(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(jn(n,t.from)),e.push(jn(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(jn(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Tl(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let a=t.findIndex(l=>l<=r.s);a<0?(a=t.length,t.push(r.en)):t[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),n}function _l(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function El(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function No(s,n){return _l(s.anchors,n)}function Ms(s,n){return El(s.anchors,n)}function Cl(s,n){let e=we(s),t=ae(s),o=Math.max(n,Ps(e.length,t.length)),r=(o-Ct-Math.max(0,e.length-1)*_s-Nn-Math.max(0,t.length-1)*Es)/(e.length+zn*t.length||1),a=Math.floor(r),l=Math.floor(r*zn),d=s.whole_week??s.days,h=new Map;for(let v of d)for(let k of v.events)for(let M of k.own?k.along:[k.kid]){let b=h.get(M)??[];b.some(y=>y.event_id===k.event_id&&y.calendar_id===k.calendar_id)||b.push(k),h.set(M,b)}let c=$e(s),p=[],u=Ct;e.forEach((v,k)=>{let M=h.get(v)??[],b=s.days.some(y=>y.events.some(I=>I.kid===v&&(I.sides.includes("drop")&&I.drop===""||I.sides.includes("pick")&&I.pick==="")));p.push({id:v,kind:"kid",x:u,w:a,name:xe(s,v),dot:c.get(v).color,rgb:c.get(v).rgb,sub:b?"Needs a ride":`${M.length} this week`,subWarn:b}),u+=a+(k<e.length-1?_s:0)});let m=u+Nn/2;return u+=Nn,t.forEach((v,k)=>{let M=0,b=0;for(let y of d){let I=y.drivers[v];I&&(M+=I.outings.length,b+=I.drive??0)}p.push({id:v,kind:"driver",x:u,w:l,name:ue(s,v),dot:Rn,rgb:xs,sub:`${M} ${M===1?"trip":"trips"} this week · ${wt(b)} driving`,subWarn:!1}),u+=l+(k<t.length-1?Es:0)}),{columns:p,sepX:m,width:o}}function Pl(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Co(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${W(s.start)}`:e||!n?`${s.title} until ${W(s.end)}`:`${s.title} ${W(s.start)}–${W(s.end)}`}function Ss(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Ls(s,n){let e=Ie(n,s);return e===0?"Today":e===1?"Tomorrow":""}function ye(s,n=0){return s==null||!Number.isFinite(s)?n:s}var Cs=null;function jo(s){Cs=s}var Bn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',dt={title:`800 14.5px ${Bn}`,time:`400 12px ${Bn}`,line:`600 12px ${Bn}`,stop:`400 12px ${Bn}`};function Al(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=t?i+=1+a:(o++,i=a);i>t;)o++,i-=t}return o}function Ml(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=t(l,e);if(d==null)return null;if(d<=n){r=l;continue}r&&i++;let h=t(a,e);if(h==null)return null;h>n&&(i+=Math.ceil(h/n)-1),r=a}return i}function Et(s,n,e=7,t){if(t&&Cs){let o=Ml(s,n-.5,t,Cs);if(o!=null)return o}return Al(s,n,e)}var zo=25,Sl=15,Ho=3;function Po(s){return Math.max(0,Math.min(Ho,Math.floor((s-zo)/Sl)))}var Ll=zo+2,Ao=20;function Mo(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function Ts(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(a=>(a.start??1/0)<=t&&t<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var Qt="🚗";function So(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var Lo={muted:0,normal:1,pending:2,problem:3};function Dl(s){let{drop:n,pick:e}=s,t=n?So(n.text,"drop"):null,o=e?So(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((l,d)=>d&&(Lo[d.tone]??1)>(Lo[l]??1)?d.tone:l,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${Qt} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let l=`${Qt} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${l} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${Qt} ${a.join(" · ")}`,tone:i},pick:null}}function Rl(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Ol=5,Il=13;function Bl(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*Ol;i+=Et(s.title,o-(e.noted?Il:0),9,dt.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+Et(r,o,6.6,s.inline?dt.line:dt.time)*16,s.drop&&!s.inline&&(i+=1+Et(s.drop.text,o,7,dt.line)*16),s.pick&&(i+=2+Et(s.pick.text,o,7,dt.line)*16),s.flag&&(i+=2+Et(s.flag.text,o,7,dt.line)*16),Math.ceil(i)+1}function Do(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function Nl(s,n){let e=s.reduce((t,o)=>t+Et(o,n-20,7,dt.stop),0);return 28+s.length+e*16+1}function Fo(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:a}=Cl(s,e),l=new Map(i.map(b=>[b.id,b])),d=we(s),h=ae(s),c=[...d,...h],p=$e(s),u=kl(s),m=b=>xe(s,b),v=b=>ue(s,b),k={mode:n,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},M=0;return s.days.forEach((b,y)=>{let I=y*1440,K=yo(s,b,d),J=K.events.length?{...b,events:[...b.events,...K.events],kids:Object.fromEntries([...new Set([...Object.keys(b.kids),...Object.keys(K.items)])].map(g=>[g,{name:b.kids[g]?.name??xe(s,g),items:[...b.kids[g]?.items??[],...K.items[g]??[]]}]))}:b,T=new Map(J.events.map(g=>[g.id,g])),P=g=>g&&T.has(g)?{day:b.date,event:g}:null,x=Ss(b),C=b.events.length,E=Ls(b.date,t.date),D=Re(b.date),H=(C?`${C} ${C===1?"activity":"activities"}${b.done?" left":""}`:b.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),V=Gl(s,b,p,a,a-vl(D,E,H));k.dayHeads.push({date:b.date,y:M,label:D,tag:E,sub:H,warn:x>0,h:Zt+(V&&V.h?V.h+Oo+2:0),allDay:V?.chips??[],inline:V?.inline??0}),k.anchors.push({t:I,y:M});let Q=k.dayHeads[k.dayHeads.length-1],X=M+Q.h+$s,U=h.flatMap(g=>b.drivers[g]?.outings??[]);if(!C&&!U.length&&!K.events.length){k.empties.push({key:b.date,y:X,text:b.done?"Nothing else today":"Nothing planned"}),M=X+40,k.anchors.push({t:I+1439,y:M});return}let Z=(g,A,R=g.kid)=>{let w=!!g.own&&R===g.own,j=!!g.own&&R!==g.own,z=w?v(R):m(R),B=j?{drop:{text:`${A?`${Qt} `:""}With ${v(g.own)}`,tone:g.attending===!1?"muted":"normal"},pick:null}:A&&!g.own&&!g.outside?Dl(g.lines):g.lines,ne=w?wl(s,g):[],F=(g.takes!=null?`${g.takes} min, any time ${W(g.start)}–${W(g.end)}`:Hn(g)+(g.arrive_by!=null?` · arrive ${W(g.arrive_by)}`:"")+xl(g))+(ne.length?` · with ${At(ne)}`:""),fe=Xt(s,g);return{who:z,mine:w,title:g.outside?g.title:Pl(g.title,z),time:F,drop:B.drop,pick:B.pick,inline:A&&Rl(B,g.attending===!1),flag:fe?wo(fe):null}},be=(g,A,R,w)=>Bl(Z(g,!0,R),A,{noted:!!g.notes,clash:w}),Ce=(g,A,R,w,j,z,B,ne=g.kid)=>{let F=Z(g,B,ne),fe=F.mine?je:p.get(ne)??de(0),se=F.who,S={drop:F.drop,pick:F.pick};return{key:`${b.date}|card|${g.id}`+(g.own?`|${ne}`:""),x:A,y:R,w,h:j,target:{day:b.date,event:g.id},event:g,color:fe,kidName:se,clash:z,stayed:!g.own&&g.stay&&h.includes(g.drop),skipped:g.attending===!1,title:F.title,time:F.time,drop:S.drop,pick:S.pick,showDrop:!!S.drop&&(B||j>=56),showPick:!!S.pick&&(B||j>=74),wrap:B,inline:F.inline,flag:F.flag??null,outside:!!g.outside,aria:`${se}, ${g.title} ${g.takes!=null?`any time from ${W(g.start)} to ${W(g.end)}`:Hn(g).replace("–"," to ")}. `+(g.attending===!1&&!S.drop?"Not attending. ":"")+[S.drop,S.pick].filter(ee=>!!ee).map(ee=>ee.text).join(". ")}},Oe=g=>{let A=b.rides[g];return A?(b.drivers[A.driver]?.segments??[]).filter(w=>w.type!=="home"&&w.kids.includes(A.kid)&&ye(w.start)>=ye(A.start)&&ye(w.end)<=ye(A.end)):[]},Fe=g=>{let A=b.rides[g];if(!A)return null;let R=A.serves.find(w=>T.get(w)?.kid===A.kid);return P(R??A.serves[0])},te=(g,A)=>{if(A.event)return A;let R=b.events.find(w=>w.own&&w.own!==g&&w.along.includes(g)&&w.title===A.title);return R?{...A,title:`${A.title} with ${v(R.own)}`}:A},Ae=g=>{if(g.takes==null)return[g.start,g.end];let A=g.planned??g.start;return[A,A+g.takes]},Ue=new Map;for(let g of b.issues)g.level!=="problem"||!g.event||(g.kind==="late"&&Ue.set(g.event,`${Math.round(ye(g.minutes))} min late`),g.kind==="waiting"&&Ue.set(`${g.event}|pick`,`Waits ${Math.round(ye(g.minutes))} min`));if(!o){let g=1/0,A=-1/0;for(let S of J.events)S.start<=0&&S.end>=1440||(S.start>0?g=Math.min(g,S.start-20,S.arrive_by!=null?S.arrive_by-10:1/0):g=Math.min(g,S.end-30),S.end<1440?A=Math.max(A,S.end+20):A=Math.max(A,S.start+30));for(let S of U)S.start!=null&&(g=Math.min(g,S.start)),S.end!=null&&(A=Math.max(A,S.end));let R=b.from;R!=null&&Number.isFinite(g)&&g<R+60?g=R-15:b.date===t.date&&Number.isFinite(g)&&t.minutes>g-60&&t.minutes<A&&(g=Math.min(g,t.minutes-15));let w=Number.isFinite(g)?Math.floor((g-5)/30)*30:900,j=Math.max(Number.isFinite(A)?Math.ceil((A+5)/30)*30:960,w+60),z=S=>R!=null&&ye(S)<=w,B=S=>R!=null&&ye(S)<w,ne=zl(jl(J,h,Ae,b.date===t.date?t.minutes:null),w,j),F=S=>Math.round(X+Hl(Math.max(w,Math.min(j,S))-w,ne,w));k.anchors.push({t:I+w,y:F(w)});for(let S of ne)k.anchors.push({t:I+S.from,y:F(S.from)},{t:I+S.to,y:F(S.to)}),k.folds.push({key:`${b.date}|fold|${S.from}`,y:F(S.from),h:F(S.to)-F(S.from),from:S.from,to:S.to,label:Fl(S.to-S.from)});k.anchors.push({t:I+j,y:F(j)});let fe=(S,ee)=>ne.some(q=>ee?S>=q.from&&S<=q.to:S>q.from&&S<q.to);for(let S of d){let ee=l.get(S),q=p.get(S),De=(J.kids[S]?.items??[]).filter(O=>O.start!=null&&O.end!=null&&!z(O.end)).map(O=>({item:O,s:ye(O.start),en:ye(O.end)})),ke=[];for(let O of Tl(De)){let G=ee.w/O.cols,Y=Math.round(ee.x+O.col*G),ie=Math.round(G-(O.cols>1?4:0)),ge=F(O.s),oe=O.item;if(oe.type==="act"){let Pe=T.get(oe.event??"");if(!Pe)continue;let mn=Math.max(30,F(O.en)-ge),yt=Ce(Pe,Y,ge,ie,mn,oe.clash,!1,S);if(yt.layer=Jt,yt.cut=B(O.s),k.cards.push(yt),Pe.arrive_by!=null&&Pe.start-Pe.arrive_by>=5&&!yt.cut){let ss=F(Pe.arrive_by),ki={key:`${b.date}|prep|${Pe.id}`,x:Y,y:ss,w:ie,h:ge-ss+Ne,color:q,label:`Arrive by ${W(Pe.arrive_by)}`,layer:Jt-1};k.preps.push(ki),ke.push({s:Pe.arrive_by,en:O.en,top:ss,bottom:ge+mn,x:Y,w:ie,prep:ki,card:yt})}else ke.push({s:O.s,en:O.en,top:ge,bottom:ge+mn,x:Y,w:ie,card:yt});let wi=Ue.get(Pe.id);wi&&k.marks.push({key:`${b.date}|late|${Pe.id}`,x:Y+ie-4,y:ge+4,text:wi,right:!0});let $i=Ue.get(`${Pe.id}|pick`);$i&&k.marks.push({key:`${b.date}|wait|${Pe.id}`,x:Y+4,y:ge+mn+2,text:$i,right:!1});continue}let ce=b.rides[oe.ride??-1];if(!ce)continue;let me=Math.max(22,F(O.en)-ge),tt=ks(Oe(ce.index),Ts(u,b,ce.driver,ce.start??void 0)),jt=v(ce.driver),yi={key:`${b.date}|ride|${ce.index}`,x:Y,y:ge,w:ie,h:me,target:Fe(ce.index),l1:`${ce.own?"In":"Along in"} ${jt}’s car`,l2:tt.join(" → "),show2:Po(me)>0,lines2:Po(me),dashed:!ce.own,clash:oe.clash,aria:`${m(S)} ${ce.own?"in":"riding along in"} ${jt}’s car, ${W(ye(ce.start))} to ${W(ye(ce.end))}: ${tt.join(" to ")}`};k.rides.push(yi);let xi=l.get(ce.driver),ns=null;xi&&(ns={key:`${b.date}|band|${ce.index}`,x:Y+ie,y:ge,w:Math.max(0,xi.x+8-(Y+ie)),h:me,color:q},k.bands.push(ns)),ke.push({s:O.s,en:O.en,top:ge,bottom:ge+me,x:Y,w:ie,ride:yi,band:ns})}let gn=O=>O.ride?.layer??(O.prep?Jt-1:Jt),Nt=(O,G,Y,ie)=>{Y>Ne&&k.links.push({key:`${O.key}|link`,x:O.x,y:G,w:O.w,h:Y,color:q,layer:ie})},N=(O,G)=>{if(!(G.x<O.x||G.x+G.w>O.x+O.w)&&(O.x=G.x,O.w=G.w,O.ride.x=G.x,O.ride.w=G.w,O.band)){let Y=O.band.x+O.band.w;O.band.x=G.x+G.w,O.band.w=Math.max(0,Y-O.band.x)}},ve=new Set;for(let O of[...ke].sort((G,Y)=>Y.s-G.s)){let G=O.ride;if(!G)continue;let Y=ke.filter(oe=>oe!==O&&oe.s>=O.en&&oe.s-O.en<=ko&&oe.top>=O.bottom).sort((oe,ce)=>oe.s-ce.s||oe.top-ce.top)[0];if(!Y)continue;ve.add(O),N(O,Y);let ie=gn(Y),ge=Y.top-O.bottom;Nt(G,O.bottom,ge+Ne,ie-1),G.layer=ie-(ge>0?2:1),G.h+=Ne,G.tuckBottom=Ne}for(let O of[...ke].sort((G,Y)=>G.s-Y.s)){let G=O.ride;if(!G||ve.has(O))continue;let Y=ke.filter(oe=>oe!==O&&oe.en<=O.s&&O.s-oe.en<=ko&&oe.bottom<=O.top&&(oe.card||oe.ride?.layer!=null)).sort((oe,ce)=>ce.en-oe.en||ce.bottom-oe.bottom)[0];if(!Y)continue;N(O,Y);let ie=Y.ride?.layer??Jt,ge=O.top-Y.bottom;Nt(G,Y.bottom-Ne,ge+Ne,ie-1),G.layer=ie-(ge>0?2:1),G.y-=Ne,G.h+=Ne,G.tuckTop=Ne}}for(let S of h){let ee=l.get(S),q=b.drivers[S];if(!q)continue;let De=[],ke=null;for(let N of q.segments)if(!(N.start==null||N.end==null)){if(N.type==="home"){ke=null;continue}if(N.type==="stay"){ke=null,De.push({type:"stay",g:N,s:N.start,en:N.end});continue}ke&&ke.en===N.start?(ke.en=N.end,ke.legs.push(N)):(ke={type:"trip",s:N.start,en:N.end,legs:[N]},De.push(ke))}let gn=new Set,Nt=(N,ve,O,G)=>{gn.add(N.id);let Y=F(ve),ie=Ce(N,ee.x+8,Y,ee.w-16,Math.max(30,F(O)-Y),!1,!1,S);ie.cut=B(ve),G&&ie.drop?.tone==="normal"&&(ie.drop=null,ie.showDrop=!1),k.cards.push(ie)};for(let N of De){if(z(N.en))continue;let ve=F(N.s),O=Math.max(24,F(N.en)-ve);if(N.type==="stay"){let me=T.get(N.g.event??N.g.serves??"");if(me?.own===S){Nt(me,N.s,N.en,!0);continue}let tt=me?p.get(me.kid)??de(0):de(0),jt=N.g.kids.map(m);k.stays.push({cut:B(N.s),key:`${b.date}|stay|${S}|${N.s}`,x:ee.x+8,y:ve,w:ee.w-16,h:O,target:P(me?.id),color:tt,l1:me?`At ${me.title} with ${m(me.kid)}`:"Staying",l2:`until ${W(N.en)}`+(jt.length?` · ${jt.join(" and ")} too`:"")});continue}let G=N.legs[0],Y=N.legs[N.legs.length-1],ie=[];for(let me of N.legs)for(let tt of me.kids)ie.includes(tt)||ie.push(tt);let ge=Y.type==="drive"&&Y.to==="home",oe=Ts(u,b,S,N.s),ce=ks(N.legs,oe);k.trips.push({key:`${b.date}|trip|${S}|${N.s}`,x:ee.x+8,y:ve,w:ee.w-16,h:O,target:P(N.legs.find(me=>me.serves)?.serves),l1:G.type==="drive"&&G.from==="home"?`Leave ${W(N.s)}`:`From ${jn(u,G.from??G.place)} ${W(N.s)}`,l2:ce.join(" → "),show2:O>=36,l3:ge?`${oe.get("home")??"Home"} ${W(N.en)}`:"",show3:ge&&O>=62,stops:null,kids:ie.map(me=>(p.get(me)??de(0)).color),bad:N.legs.some(me=>me.overlaps_busy),aria:`${v(S)} drives ${ce.join(" to ")}, ${W(N.s)} to ${W(N.en)}`})}for(let N of q.segments)if(!(!N.overlaps_busy||N.start==null||N.end==null))for(let ve of q.busy){let O=Math.max(N.start,ve.start),G=Math.min(N.end,ve.end);G<=O||z(G)||k.overlaps.push({key:`${b.date}|overlap|${S}|${O}`,x:ee.x+6,y:F(O)-2,w:ee.w-12,h:Math.max(8,F(G)-F(O)+4)})}for(let N of b.events)if(N.own===S&&(!gn.has(N.id)&&!z(Ae(N)[1])&&Nt(N,...Ae(N),!1),N.takes!=null&&N.attending!==!1&&!z(N.end))){let ve=F(N.start);k.windows.push({key:`${b.date}|window|${N.id}`,x:ee.x+4,y:ve,w:ee.w-8,h:Math.max(24,F(N.end)-ve),label:`${N.title} · any time ${W(N.start)}–${W(N.end)}`})}for(let N of q.busy){if(N.event||N.end<=w||N.start>=j)continue;let ve=te(S,N),O=F(ve.start),G=F(ve.end);k.busy.push({key:`${b.date}|busy|${S}|${ve.start}`,x:ee.x+1,y:O,w:ee.w-2,h:G-O,labelY:8,label:Co(ve,!1)})}}let se=-1/0;for(let S=w;S<=j;S+=30)fe(S,!0)||k.grid.push({key:`${b.date}|grid|${S}`,y:F(S),strong:S%60===0}),(ne.some(q=>q.from===S||q.to===S)||S%60===0&&!fe(S,!1))&&F(S)-se>=22&&(k.hours.push({key:`${b.date}|hour|${S}`,y:F(S)-8,label:S%60===0?zi(S):We(S)}),se=F(S));b.date===t.date&&t.minutes>w&&t.minutes<j&&(k.now={y:F(t.minutes),label:`Now ${W(t.minutes)}`}),M=F(j)+$s;return}let pe=[];for(let g of d){let A=l.get(g);for(let R of J.kids[g]?.items??[])if(R.start!=null){if(R.type==="act"){let w=T.get(R.event??"");if(!w)continue;pe.push({col:g,s:R.start,h:be(w,A.w,g,R.clash),kind:"act",item:R})}else if(!b.rides[R.ride??-1]?.own){let w=b.rides[R.ride??-1],j=w?b.drivers[w.driver]?.outings.find(z=>z.start!=null&&z.start<=ye(w.start)&&ye(w.start)<=ye(z.end,z.start)):void 0;pe.push({col:g,s:j?.start??R.start,h:Ll,kind:"along",item:R})}}}for(let g of h){let A=b.drivers[g];if(!A)continue;for(let w of A.busy)w.event||pe.push({col:g,s:w.start,h:32,kind:"busy",busy:te(g,w)});let R=l.get(g).w;for(let w of b.events)w.own!==g||!w.busy_only&&w.attending!==!1&&(w.takes==null||w.planned!=null)||pe.push({col:g,s:Ae(w)[0],h:be(w,R-16,g,!1),kind:"own",event:w});for(let w of A.outings){if(w.start==null)continue;let j=(Mo(w.lines,w.home)?w.lines.slice(0,-1):w.lines).map(z=>Do(z,w.home));pe.push({col:g,s:w.start,h:Nl([...j,...w.warn?[w.warn]:[]],R-16),kind:"out",out:w})}}pe.sort((g,A)=>g.s-A.s||c.indexOf(g.col)-c.indexOf(A.col));let Me=new Map,Ee=[],Se=new Map,_=X-Ao;for(let g=0;g<pe.length;){let A=g,R=_+Ao;for(;A<pe.length&&pe[A].s===pe[g].s;A++){let j=Me.get(pe[A].col);j!=null&&(R=Math.max(R,j+In))}let w=new Set;for(let j=g;j<A;j++){let z=pe[j],B=w.has(z.col)?Me.get(z.col)+In:R;w.add(z.col),Me.set(z.col,B+z.h)}Se.set(pe[g].s,R),pe[g].s>0&&k.hours.push({key:`${b.date}|hour|${pe[g].s}`,y:R+2,label:We(pe[g].s)}),_=R,g=A}Me.clear(),pe.forEach((g,A)=>{let R=Me.get(g.col),w=Math.max(R!=null?R+In:X,Se.get(g.s));Me.set(g.col,w+g.h);let j=g.kind==="busy"?g.busy.end:g.kind==="act"?T.get(g.item.event??"")?.end??null:g.kind==="own"?Ae(g.event)[1]:null;Ee.push({col:g.col,s:g.s,end:j,y:w,h:g.h,box:null}),k.anchors.push({t:I+g.s,y:w});let z=l.get(g.col);if(g.kind==="busy"){let B={key:`${b.date}|busy|${g.col}|${A}`,x:z.x+1,y:w,w:z.w-2,h:g.h,labelY:8,label:Co(g.busy,!0)};k.busy.push(B),Ee[Ee.length-1].box=B}else if(g.kind==="out"){let B=g.out,ne=Mo(B.lines,B.home),F=ne?B.lines.slice(0,-1):B.lines;k.trips.push({key:`${b.date}|trip|${g.col}|${A}`,x:z.x+8,y:w,w:z.w-16,h:g.h,target:P(B.target),l1:ne?`${B.lead} · ${B.home&&B.home!=="Home"?B.home:"home"} ${ne}`:B.lead,l2:"",show2:!1,l3:"",show3:!1,stops:[...F.map(fe=>({text:Do(fe,B.home),warn:!1})),...B.warn?[{text:B.warn,warn:!0}]:[]],kids:B.kids.map(fe=>(p.get(fe)??de(0)).color),bad:!!B.warn,aria:`${v(g.col)}: ${B.lead}. ${B.lines.join(". ")}${B.warn?`. ${B.warn}`:""}`})}else if(g.kind==="own"){let B=Ce(g.event,z.x+8,w,z.w-16,g.h,!1,!0,g.col);k.cards.push(B),Ee[Ee.length-1].box=B}else if(g.kind==="act"){let B=T.get(g.item.event??""),ne=Ce(B,z.x,w,z.w,g.h,g.item.clash,!0,g.col);k.cards.push(ne),Ee[Ee.length-1].box=ne}else{let B=b.rides[g.item.ride??-1],ne=ks(Oe(B.index),Ts(u,b,B.driver,B.start??void 0)),F=v(B.driver);k.rides.push({key:`${b.date}|ride|${B.index}`,x:z.x,y:w,w:z.w,h:g.h,target:Fe(B.index),l1:`${Qt} with ${F}`,l2:ne.join(" → "),show2:!1,lines2:Ho,dashed:!0,clash:g.item.clash,aria:`${m(g.col)} riding along with ${F}, ${W(ye(B.start))} to ${W(ye(B.end))}: ${ne.join(" to ")}`})}});let L=X;for(let g of Me.values())L=Math.max(L,g);for(let g of Ee){if(!g.box||g.end==null)continue;let A=g.y+g.h;for(let R of Ee)R.col!==g.col&&R.s>=g.s&&R.s<g.end&&(A=Math.max(A,R.y+R.h));g.end>=1440&&(A=L);for(let R of Ee)R.col===g.col&&R.y>g.y&&(A=Math.min(A,R.y-In));A=Math.min(A,L),A>g.y+g.h&&(g.box.h=A-g.y)}M=L+$s+6,k.anchors.push({t:I+1439,y:M})}),k.height=M,k}function jl(s,n,e,t){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-_o,Math.min(a,r+fl)+Eo],[Math.max(r,a-gl)-_o,a+Eo])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of n){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return t!=null&&o.push([t-30,t+30]),o}function zl(s,n,e){let t=s.map(([l,d])=>[Math.max(n,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=n,r=(l,d)=>{let h=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-h>=pl&&o.push({from:h,to:c})},a=!1;for(let[l,d]of t)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function Hl(s,n,e){let t=s*ws,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*ws-To:o>i.from&&(t-=(o-i.from)*ws-(o-i.from)/r*To)}return t}function Fl(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var Ul=["","¼","½","¾"];function lt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return wt(t);let o=Math.round(t*4),i=Math.floor(o/4),r=Ul[o%4];return`${i||!r?i:""}${r} min`})}function Uo(s){let n=e=>e?{...e,text:lt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:{drop:n(t.lines.drop),pick:n(t.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(lt),warn:i.warn==null?i.warn:lt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:lt(t.title),body:lt(t.body),note:t.note==null?t.note:lt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:lt(o.note)}))}:{}}))}))}}var Wl=2,Kl=48;function Wo(s,n,e=Kl){let t=[],o=new Set(ae(s)),i=we(s).map(p=>xe(s,p)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,h=0,c=n.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let u=p.waiting_first;t.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${u?`. The first is ${u.title}, ${he(u.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let u=Ie(n.date,p.date),m=u===0?"":`${he(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),k=y=>y&&v.has(y)?{day:p.date,event:y}:null,M=(y,I)=>u*1440+(y??v.get(I??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!M(y.at,y.event)){d++,y.kind==="unassigned"&&h++;continue}a++,y.kind==="unassigned"&&l++,t.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:m+y.title,body:y.body,target:k(y.event),suggestions:(y.suggestions??[]).map(I=>({id:I.id,label:I.label,note:I.note}))})}if(p.clashes.forEach((y,I)=>{if(!M(y.a.start,y.a.event)){d++;return}a++;let K=v.get(y.a.event??""),J=xe(s,y.kid),T=(x,C)=>{let E=k(C);return E?{text:x,target:E}:x},P=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");K&&x&&(P=[T(K.title,K.id),` ${W(K.start)}–${W(K.end)} and `,T(x.title,x.id),` ${W(x.start)}–${W(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];K&&x&&(P=[`${J} is in `,T(`${ue(s,x.driver)}’s car`,x.serves[0]),` ${W(ye(y.b.start))}–${W(ye(y.b.end))}, during `,T(K.title,K.id),"."])}t.push({key:`${p.date}|clash|${I}`,tone:"problem",title:`${m}${J} is double-booked`,body:P.map(x=>typeof x=="string"?x:x.text).join(""),parts:P,target:null,suggestions:[]})}),u>=0&&u<Wl)for(let y of p.issues)y.level!=="heads_up"||!M(y.at,y.event)||t.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:m+y.title,body:y.body,target:k(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!M(y.at)){d++;continue}a++;let I=y.people.map(J=>o.has(J)?ue(s,J):xe(s,J)),K=y.from_notes?"The For line in its notes":"Its title";t.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${m}${W(y.at)} ${y.title}: ${Ko(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${K} names “${y.word}”, who isn’t anyone in the family, so ${I.length?`it’s only in ${At(I)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let b=new Set;for(let y of p.events){let I=Xt(s,y);if(!I||!I.gone&&!I.offer||b.has(y.event_id)||!M(y.start))continue;b.add(y.event_id),a++;let K=`${Pt(s,y)}’s ${y.title}`,J=T=>`outside|${T}|${y.event_id}`;if(I.gone)t.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${m}${I.feed_name} dropped ${K}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:k(y.id),suggestions:[{id:J("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:J("keep"),label:"Keep it",note:"Stops asking"}]});else if(I.offer){let T=$o(I.offer);t.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${m}${I.feed_name} changed ${K}`,body:`They have it ${T||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:k(y.id),suggestions:[{id:J("theirs"),label:"Use theirs",note:T?`Moves it to ${T}`:"Takes their change"},{id:J("ours"),label:"Keep ours",note:`Stays at ${W(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!M(y.start)||t.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${m}Check the notes on ${Pt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:k(y.id),suggestions:[]})}return{items:t,problems:a,unassigned:l,later:d,laterUnassigned:h}}function Ko(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function Gl(s,n,e,t,o=0){let i=new Set(ae(s)),r=m=>{let v=m[0];return v==null?null:i.has(v)?je:e.get(v)??null},a=[...(n.all_day??[]).map(m=>{let v=m.days>1?`Day ${m.day_number} of ${m.days}`:"";return{key:`${n.date}|allday|${m.id}`,title:m.stay?`🏨 ${m.title}`:m.title,note:m.stay?[$l(s,m.people),v].filter(Boolean).join(" · "):v,color:r(m.people),cancelled:m.cancelled,warn:!1,pick:null,stay:m.stay&&!m.cancelled?m.id:null,canStay:!m.stay&&m.can_stay?m.id:null,notes:m.notes??""}}),...(n.unplaced??[]).map(m=>({key:`${n.date}|unplaced|${m.id}`,title:`${W(m.at)} ${m.title}`,note:Ko(m),color:null,cancelled:!1,warn:!0,pick:m.id,stay:null,canStay:null,notes:m.notes??""})),...xo(s,n,we(s)).map(m=>({key:`${n.date}|outside|${m.feed}|${m.key}`,title:m.all_day?m.title:`${W(m.start)} ${m.title}`,note:_t(s,m.feed),color:r(m.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:m.feed,key:m.key}}))];if(!a.length)return null;let l=Math.max(120,t-Ct),d=(m,v=7)=>30+v*m.title.length+(m.note?Math.min(v,5.6)*(m.note.length+2):0)+(m.notes?16:0)+(m.stay?12:0),h=0,c=0;for(;h<a.length&&c+d(a[h],6.4)<=o;)c+=d(a[h++],6.4);let p=0;c=0;for(let m of a.slice(h)){let v=Math.min(l,d(m));(!p||c+v>l)&&(p++,c=0),c+=v}let u=p?p*yl+(p-1)*Oo:0;return{key:`${n.date}|allday`,h:u,chips:a,inline:h}}function Go(s,n){let e=$e(s),t=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Ie(n.date,i.date);if(!(r<0))for(let a of ae(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ye(l.end,l.start)<=n.minutes)continue;let c=d-n.minutes,p={driver:a,name:ue(s,a),date:i.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(u=>e.get(u)??de(0)),warn:l.warn,target:l.target&&i.events.some(u=>u.id===l.target)?{day:i.date,event:l.target}:null};(!t||o(p)<o(t)||o(p)===o(t)&&p.inMinutes<t.inMinutes)&&(t=p)}}return t}function Os(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function qo(s,n){let e=[s.done_at?er(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function ht(s){return s.state==="done"||s.state==="late"||Mt(s.state)}function Mt(s){return s==="skipped"||s==="excused"}var Yo=780;function Is(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function Vl(s,n,e){return s.state==="open"&&Is(s,n)&&e<Yo}function Xo(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function Jo(s,n){return s.chores.map(e=>Vl(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=Yo&&Xo(e,s.today)?{...e,state:"overdue"}:e)}function ql(s,n){return s.state==="overdue"&&s.for_day===n}function Qo(s){return s.state==="open"||s.state==="overdue"}function Zo(s,n){if(ht(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function Fn(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(ht(s)){let t=s.done_at?er(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Ds(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Ds(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=Ie(n,s.due);return`By ${o===1?"tomorrow":o<7?he(s.due):Rs(s.due)}`}if(Is(s,n))return`Tonight · for ${Ds(s.for_day,n)}`;if(Xo(s,n))return"For school today";if(s.due&&s.due>n){let t=Ie(n,s.due);return t===1?"By tomorrow":`By ${t<7?he(s.due):Rs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Ds(s,n){let e=Ie(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?he(s):Rs(s)}function Rs(s){return $t(s)}function er(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=Yl(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${he(i)} ${r}`}var Vo=new Map;function Yl(s){let n=Vo.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Vo.set(s,n),n}function tr(s,n,e=1440){let t=Jo(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(h=>h.kid===o.id),a=new Map;for(let h of r){if(h.state!=="upcoming")continue;let c=h.shows_from??h.due??s.today;a.set(c,[...a.get(c)??[],h])}let l=r.filter(h=>h.state==="overdue"),d=r.filter(h=>h.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??de(i),overdue:l,now:d,done:r.filter(ht),later:[...a.entries()].sort(([h],[c])=>h.localeCompare(c)).map(([h,c])=>({date:h,chores:c})),left:l.length+d.length}})}function nr(s,n=1440){return Jo(s,n).filter(e=>e.state==="overdue"&&!ql(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Is(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function Bs(s){return!s.chores.length&&!s.templates.length}var ct=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function en(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>ct.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function Ns(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${ct[t[0]]}-${ct[t.at(-1)]}`]:t.map(o=>ct[o])).join(", ")}var ut="none";function tn(s){return s==="daily"||s==="school"?"":"Any"}function sr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function ir(s){let n=s.days??tn(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function js(s){return s.title.trim()?s.who.length?s.days===ut?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function or(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function zs(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function Hs(s,n,e=1,t=!1,o=!1){if(s==="school"){let h=n.trim().replace(/-/g,"–"),c=o?h?`${h} Bring lunch days`:"Bring lunch days":h?`${h} school days`:"Every school day";return t?`${c}, the night before`:c}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(h=>{let c=h.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${zs(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function Fs(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function Us(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function qe(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function Ws(s,n){return!!s?.points?.leaders.includes(n)}function rr(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function Xl(s){let n=Math.max(1,s.every??1),e=(s.days??tn(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?en(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(en(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function ar(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*Xl(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function Un(s,n){return`${s}|${n}`}function St(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function Wn(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function lr(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function dr(s,n){return Wn(n)<5&&!lr(s,n)}function nn(s,n,e=new Map){if(!dr(s,n))return null;let t=Un(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Lt(s,n){return dr(s,n)?s.menus?.[n]??null:null}var Jl="From the school's menu feed.";function Ql(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Jl);return n.length?n.join(`
`):null}function ze(s){return s.slice(0,7)}function Kn(s){let[n,e]=s.split("-").map(Number);return new Date(Date.UTC(n,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function Ks(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function cr(s){let n=[];for(let e=ze(s.first);e<=ze(s.last);e=Ks(e))n.push(e);return n}function hr(s,n,e,t=new Map){let o=`${e}-01`,i=St(o,-Wn(o)),r=[];for(;ze(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=St(i,l),h=ze(d)!==e,c=h?null:lr(n,d),p=h?null:nn(n,d,t);a.push({date:d,day:Number(d.slice(8)),outside:h,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:h?null:Lt(n,d)?.dish??null,sides:h?null:Ql(Lt(n,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=St(i,7)}return r}function ur(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function pr(s){let n=0,e=0;for(let t of s.flat())t.outside||t.past||!t.lunch||(t.lunch==="bring"?n++:e++);return{bring:n,buy:e}}function fr(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=St(n,i),a=nn(s,r,t);if(!a)continue;let l=Ie(n,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":he(r),date:r,menu:Lt(s,r)?.dish??null}}return null}var Zl={timeline:"timeline",full:"timeline",compact:"compact"};function pt(s){let n=new URLSearchParams(s),e={},t=Zl[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var ed=["auth_callback","code","state"];function Gs(s){let n=new URLSearchParams(s);for(let t of ed)n.delete(t);let e=n.toString();return e?`?${e}`:""}function Vs(s,n=0){return s==null||!Number.isFinite(s)?n:s}function td(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.includes(n.id)&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function nd(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&Vs(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function sd(s,n){let e=new Set(s.events.filter(i=>td(s,i)<=n).map(i=>i.id)),t=i=>Vs(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:nd(r.segments,n),outings:r.outings.filter(a=>a.start==null||Vs(a.end,a.start)>n),busy:r.busy.filter(a=>a.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function gr(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?sd(e,n.minutes):e)}}var mr=nt`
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
`;function id(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=n.h<=i,l=n.h<=r,d=t?a||!l&&i>r:!l&&(a||i>r),h=d?s.top-o-n.h:s.bottom+o,c=Math.max(8,Math.min(h,e.h-8-n.h)),p=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(p),top:Math.round(c),above:d}}function sn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Gn=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?sn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=sn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&sn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=sn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&sn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=id(e,a,l,t,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,n=new Map;jo((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var Ic=6e3,Bc=1800,ra="mydashlight.rides.view",Nc=1100,jc=440,zc=700,Hc=3*6e4,Jr=1200,Fc=450,Uc=110;function Wc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ts=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Qr=le`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,Kc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Zr=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Gc=new URL("emoji.json",import.meta.url).href,ea=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],ta=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,na=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Vc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,qc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,an={bring:"Bring",buy:"Buy"};function Yc(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function Te(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function pi(s){return $t(s)}function Xc(s,n){return Ls(s,n)||Re(s).split(",")[0]}function Jc(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function Qc(){try{return localStorage.getItem(ra)==="timeline"?"timeline":"compact"}catch{return"compact"}}function Zc(s){try{localStorage.setItem(ra,s)}catch{}}function dn(s,n){return ae(s).includes(n)?ue(s,n):xe(s,n)}function sa(s,n,e){let t=n.map(i=>dn(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function eh(s){let n=`${he(s.first)} ${$t(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${he(s.last)} ${$t(s.last)}`:`${n} · all day`:`${n} · ${W(s.start)}–${W(s.end)}`}function th(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=aa(s,n),t=l=>(l??[]).filter(d=>n.people.includes(d)&&d!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(l=>ae(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>n.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function aa(s,n){if(n.driver==="none")return null;let e=ae(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function ln(s){return s.days.every(n=>!n.events.length)}var cn=class extends Le{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=pt(location.search).view;this.urlPage=pt(location.search).page;this.urlPast=pt(location.search).past;this.urlDayPicker=pt(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Hc))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Qc(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Ic),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Gn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!nn(l,a))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!ia(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=Uo(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Bc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Nc)return!1;let e=this.plan;return!e||this.width-jc>=Ps(we(e).length,ae(e).length)}today(){return Ft(this.plan?.time_zone??Wc())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=`${t.date}|${t.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==o)&&(this.shownFor={plan:e,key:o,shown:gr(e,t)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Fo(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(h=>h.date===this.pinDay)?.h??Zt,a=Ms(e,i.scrollTop+r+4),l=t.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(h=>h.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,No(o,e)-Ro(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let h of d.outings)h.start!=null&&(l=Math.min(l,h.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let l of this.board.dayHeads)l.y<=t+1&&(o=l);this.pinDay!==o.date&&(this.pinDay=o.date);let i=null,r=this.nowSpot(),a=this.today().date;if(r){let l=t-Math.min(this.topFor(r.t,r.date),e.scrollHeight-e.clientHeight),d=l>0?"up":"down";this.board.dayHeads.some(h=>h.date===a)&&o.date!==a?i=`${d}|Today`:this.mode==="timeline"&&Math.abs(l)>e.clientHeight*.6&&(i=`${d}|${o.date===a?"Now":"Today"}`)}this.away!==i&&(this.away=i)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof re?a:new re("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return $;let r=o.leaders.includes(e),a=qe(i),l=t?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${qe(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${qe(l)}</span>`:$}</span
    >`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?ht(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=Lt(e,t),r=o.filter(a=>a.id===e.id||i&&Lt(a,t)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof re?o:new re("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(Un(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of t)a.delete(Un(e,d));this.lunchDraft=a;let l=r instanceof re?r:new re("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?ir(e):sr(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Xr(),Yr))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||js(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(or(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof re?t:new re("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof re?t:new re("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??Zt;this.keepAt=t&&this.board?Ms(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||Zc(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...we(i),...ae(i)]);this.forPick={day:e,id:t,placed:!1,label:`${W(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...we(o),...ae(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||ae(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${W(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=On(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...we(i),...ae(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&On(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??sa(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=_t(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=On(t,e.day,e.feed,e.key),i=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=m=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...m})},l=m=>a({people:e.people.includes(m)?e.people.filter(v=>v!==m):[...e.people,m]}),d=$e(t),h=we(t),c=_t(t,o.feed),p=e.name??sa(t,e.people,o.title),u=(m,v,k,M)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${k.color};--rgb:${k.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(m)}
    >
      <span class="avatar ${M?"driver":""}" aria-hidden="true">${Te(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${eh(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?f`<p class="field-hint outside-notes">${o.notes}</p>`:$}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${h.map(m=>u(m,xe(t,m),d.get(m)??de(0),!1))}
          ${ae(t).map(m=>u(m,ue(t,m),je,!0))}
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
        It goes on your calendar like any event${!o.all_day&&e.people.some(m=>h.includes(m))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?th(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=t.label.replace(/^\S+ /,""),l=r.map(h=>dn(o,h)),d=ae(o).filter(h=>r.includes(h));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:t.stay?`Saved. ${At(d.map(h=>ue(o,h)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${At(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(h=>this.showToast(`Couldn’t undo that. ${String(h)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(y=>y.date===e.day&&y.all_day?.some(I=>I.id===e.id&&(I.stay||I.can_stay))):e.placed?t?.days.some(y=>y.date===e.day&&y.events.some(I=>I.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(I=>I!==y):[...e.people,y]}),h=$e(t),c=we(t),p=c.length>1&&c.every(y=>e.people.includes(y)),m=[...c,...ae(t)].filter(y=>e.people.includes(y)),v=m.map(y=>dn(t,y)),k=!!e.stay&&!m.some(y=>ae(t).includes(y)),M=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,b=(y,I,K,J)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${K.color};--rgb:${K.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${J?"driver":""}" aria-hidden="true">${Te(I)}</span>${I}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Re(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?f`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?f`<p class="field-hint">Guessed from the names at the start of the title.</p>`:$}
      ${e.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${he(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:$}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>b(y,xe(t,y),h.get(y)??de(0),!1))}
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
          ${ae(t).map(y=>b(y,ue(t,y),je,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!k?this.renderStayDrive(t,e,l):$}
      <p class="field-hint">
        ${e.stay?f`${e.timed?f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${m.length?f` Saved in the event’s notes as <strong>For: ${M}</strong>.`:$}`:m.length?f`Saved in the event’s notes as <strong>For: ${M}</strong>, so its title stays as it is. It shows in ${m.length>1?"their lanes":`${v[0]}’s lane`}${m.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:$}
      ${e.stay&&!e.maybe?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!m.length||k} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":k?"Pick a parent too":m.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(c=>ae(e).includes(c)),r=aa(e,t),a=t.people.filter(c=>c!==r),l=$e(e),d=we(e),h=(c,p)=>{let u=t[p]??[],m=!d.includes(c),v=m?je:l.get(c)??de(0),k=dn(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${u.includes(c)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[p]:u.includes(c)?u.filter(M=>M!==c):[...u,c]})}
      >
        <span class="avatar ${m?"driver":""}" aria-hidden="true">${Te(k)}</span>${k}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:c})}>
              ${ue(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${ue(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>h(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>h(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:$}
      ${t.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:$}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return $;let r=$e(e);return f`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??je,d=dn(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Te(d)}</span>${d}</span
        >`})}${i.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof re?i:new re("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t){if(!this.backend||e.attending!==!1===t)return;let o=this.backend,i=this.plan,r=!t&&i?Io(i,e):null;if(r&&i){let a=Pt(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",t,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",t,()=>o.setAttending(e.id,t,"this"))}findAnyCopy(e,t){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&t.includes(r.own??r.kid))?.id??null}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(t)?r.filter(l=>l!==t):[...r,t];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Jr)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Jr)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Uc)},Fc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await t.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?Wo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?nr(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",h=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<zc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${c?this.renderBanner(e):$}
          <main>
            ${c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?ln(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!ln(o)?this.renderDayRail(o):$}
                  ${t&&this.away?this.renderBackToToday(this.away):$}
                </section>`:this.page==="lunch"?f`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:f`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?f`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${h}`:$}
          </main>
        </div>
        ${r?h:$}
        ${this.toast?f`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?f`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:$}
            </div>`:$}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,u=`Plan from ${ls(new Date(e.updated),new Date,p)}`;if(this.error){let m=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Ui(this.error),detail:m?null:this.error.message,age:u}}else e.status&&!e.status.ok?l={...Wi(e.status.error),age:u}:this.backend?.live||(a=`Updated ${ls(new Date(e.updated),new Date,p)}`)}let d=(p,u,m)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${m}<span class="seg-label">${u}</span>
      </button>
    `,h=We(r.minutes),c=!!e&&ln(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${le`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:$}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Re(r.date)}, ${h}`}>
            <span class="hm">${h.slice(0,-3)}</span><span class="ampm">${h.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Re(r.date)}${a?f`<span class="status"> · ${a}</span>`:$}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,Go(e,r),t):$}
        <div class="controls">
          ${this.wide||c&&!o?$:f`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?$:d("lunch","Lunch",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):$}
    `}renderViewToggle(){let e=this.mode==="compact",t=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?le`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:le`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return f`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${le`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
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
    </button>`}renderNext(e,t,o){if(!t){let d=this.today().date,h=o.unassigned,c=o.laterUnassigned;if(h){let u=f`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${h} ${h===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?f`<div class="next idle needs">${u}</div>`:f`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${u}</button>`}if(c)return f`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${c} ${c===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let p=e.days.some(u=>u.date>=d&&u.events.length);return f`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${p?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${p?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${wt(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${he(t.date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,a=f`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Te(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${t.warn?f`<span class="next-stop warn">${t.warn}</span>`:t.stop?f`<span class="next-stop">${t.stop}</span>`:$}
      </span>
    `,l=`next ${t.ongoing?"ongoing":r?"soon":""}`;return t.target?f`<button type="button" class=${l} @click=${()=>this.open(t.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return $;let t=this.today().date,o=$e(e),i=this.railShown;return f`<div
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
        ${e.days.map(r=>{let a=Ss(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?je.color:o.get(c.kid)?.color??de(0).color),h=`${Re(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${h}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":he(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:$}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[t,o]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${le`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=we(e),o=ae(e),i=$e(e),r=t.map(a=>xe(e,a));return f`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${t.slice(0,3).map((a,l)=>le`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Jc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(a=>{let l=i.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Te(xe(e,a))}</span>
            <span class="qw-name">${xe(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>f`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Te(ue(e,a))}</span>
            <span class="qw-name">${ue(e,a)}</span>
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
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${Ct}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:$}`}renderStripChip(e,t,o){let i=f`<span class="strip-title">${t.title}</span>${t.note?f`<span class="strip-note">${t.note}</span>`:$}${t.notes?Qr:$}`,r=t.pick,a=t.stay??t.canStay,l=t.outside;return l?f`<button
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
        >`}renderBoard(e){let t=this.sel,o=t?this.findEvent(t):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(u=>!u.own&&u.event_id===o.event.event_id).map(u=>u.id):[]),r=u=>!!u&&!!t&&u.day===t.day&&i.has(u.event),a=e.dayHeads.find(u=>u.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],h=Math.max(e.height+8,192),c=100,p=[...e.links.map(u=>({t:"link",x:u,z:u.layer??0})),...e.preps.map(u=>({t:"prep",x:u,z:u.layer??c-1})),...e.cards.map(u=>({t:"card",x:u,z:u.layer??c})),...e.rides.map(u=>({t:"ride",x:u,z:u.layer??c+1}))].sort((u,m)=>u.z-m.z);return f`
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
          ${e.columns.map(u=>f`<div class="col-head ${u.kind} ${Ws(this.chores,u.id)?"leader":""}" style="left:${u.x}px;width:${u.w}px;--c:${u.dot};--rgb:${u.rgb}">
              <span class="avatar ${u.kind}" aria-hidden="true">${Te(u.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${u.name}</span>${this.renderScore(u.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${u.subWarn?"warn":""}">${u.sub}</span>${u.kind==="kid"?this.renderLunchChip(u.id,!0):$}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?f`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:$}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(u=>f`<div
                class="col-bg ${u.kind}"
                style="left:${u.x}px;width:${u.w}px;height:${h}px;--rgb:${u.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${h}px"></span>
          ${d?f`<span class="empty board-end" style="top:${h+14}px">That’s everything through ${d.label}.</span>`:$}
          ${e.dayHeads.map(u=>f`<div class="day-head" style="top:${u.y}px;width:${l}px;height:${u.h}px">${this.renderHead(u)}</div>`)}
          ${e.empties.map(u=>f`<span class="empty" style="top:${u.y}px">${u.text}</span>`)}
          ${e.grid.map(u=>f`<div class="grid ${u.strong?"strong":""}" style="top:${u.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(u=>f`<span class="hour" style="top:${u.y}px">${u.label}</span>`)}
          ${Be(e.bands,u=>u.key,u=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;background:rgba(${u.color.rgb},0.10);border-color:rgba(${u.color.rgb},0.45)"
              ></div>`)}
          ${Be(e.busy,u=>u.key,u=>f`<div class="busy" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span style="top:${u.labelY}px">${u.label}</span>
              </div>`)}
          ${Be(e.windows,u=>u.key,u=>f`<div class="window" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span>${u.label}</span>
              </div>`)}
          ${Be(p,u=>u.x.key,u=>{if(u.t==="link"){let b=u.x;return f`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface)"
                ></div>`}if(u.t==="prep"){let b=u.x;return f`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-color:${b.color.color};background:linear-gradient(rgba(${b.color.rgb},0.11), rgba(${b.color.rgb},0.11)), var(--surface);color:${b.color.ink}"
                >
                  ${b.label}
                </div>`}if(u.t==="ride"){let b=u.x;return f`<button
                  type="button"
                  class="ride ${b.dashed?"dashed":""} ${b.clash?"clash":""} ${b.h>=120?"tall":""}"
                  aria-label=${b.aria}
                  style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;padding-top:${3+(b.tuckTop??0)}px;padding-bottom:${3+(b.tuckBottom??0)}px"
                  @click=${()=>this.open(b.target)}
                >
                  <span class="l1">${b.l1}</span>${b.show2?f`<span class="l2" style="-webkit-line-clamp:${b.lines2}">${b.l2}</span>`:$}
                </button>`}let m=u.x,v=m.color,k=m.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:m.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,M=m.outside?m.event.outside:void 0;return f`<button
                type="button"
                class="card ${m.wrap?"wrap":""} ${r(m.target)?"sel":""} ${m.clash?"clash":""} ${m.skipped?"skipped":""} ${m.cut?"cut":""} ${m.event.notes?"noted":""} ${M?"outside":""}"
                aria-label=${M?`${m.aria}. From ${M.name}, not on your calendar. Tap to add it`:m.aria}
                data-note=${m.event.notes||$}
                style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;${M?"":`background:${k};`}border-color:${m.clash?"var(--bad)":`rgba(${v.rgb},${M?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>M?this.openOutside(m.target.day,M.feed,M.key):this.open(m.target)}
              >
                ${m.event.notes?Qr:$}
                <span class="top">
                  <span class="title">${m.title}</span>
                  <span class="time">${m.time}${m.inline&&m.drop?f`<span class="line tone-${m.drop.tone} inline"> · ${m.drop.text}</span>`:$}</span>
                  ${m.showDrop&&m.drop&&!m.inline?f`<span class="line tone-${m.drop.tone}">${m.drop.text}</span>`:$}
                </span>
                ${m.showPick&&m.pick?f`<span class="line tone-${m.pick.tone}">${m.pick.text}</span>`:$}
                ${m.flag?f`<span class="line flag tone-${m.flag.tone}">${m.flag.text}</span>`:$}
              </button>`})}
          ${Be(e.stays,u=>u.key,u=>f`<button
                type="button"
                class="stay ${u.cut?"cut":""}"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;border-color:${u.color.color};background:repeating-linear-gradient(135deg, rgba(${u.color.rgb},0.28) 0px, rgba(${u.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1" style="color:${u.color.ink}">${u.l1}</span><span class="l2">${u.l2}</span>
              </button>`)}
          ${Be(e.trips,u=>u.key,u=>f`<button
                type="button"
                class="trip ${u.bad?"bad":""} ${u.stops?"list":""} ${u.h>=120?"tall":""}"
                aria-label=${u.aria}
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1">${u.l1}${u.kids.map(m=>f`<span class="kid-dot" style="background:${m}"></span>`)}</span>
                ${u.show2?f`<span class="l2">${u.l2}</span>`:$}
                ${u.stops?u.stops.map(m=>f`<span class="stop ${m.warn?"warn":""}">${m.text}</span>`):$}
                ${u.show3?f`<span class="l3">${u.l3}</span>`:$}
              </button>`)}
          ${Be(e.overlaps,u=>u.key,u=>f`<div class="overlap" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"></div>`)}
          ${Be(e.marks,u=>u.key,u=>f`<span class="mark" style="left:${u.x}px;top:${u.y}px;${u.right?"transform:translateX(-100%)":""}">${u.text}</span>`)}
          ${Be(e.folds,u=>u.key,u=>f`<div class="fold" style="top:${u.y}px;width:${l-60}px;height:${u.h}px" aria-hidden="true">
                ${nh(l-60,u.h)}
              </div>
              <span class="fold-label" style="top:${u.y+u.h/2-9}px" title="${We(u.from)} to ${We(u.to)}">${u.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:$}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+t.length,d=this.chores,h=!!d&&!Bs(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?$:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${h?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?f`<div class="attn-chores">${t.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${le`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${ln(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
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
      ${this.wide&&a&&!ln(a)&&this.page==="rides"?this.renderLegend():$}
    `}kidColorOf(e){let t=this.plan?$e(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return de(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(h=>h.id===e);if(!o||!i)return $;this.tick;let r=this.today(),a=fr(i,r.date,r.minutes,this.lunchDraft);if(!a)return $;let l=an[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${t?"small":""}" title=${d}
      >${a.lunch==="bring"?ta:na}<span class="lunch-chip-text"
        >${l}${t?$:` ${a.when}`}${!t&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:$}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=cr(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:ze(e.today),i=t.indexOf(o),r=h=>{let c=t[i+h];c&&(this.lunchMonth=c)},a=e.kids.some(h=>h.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(h=>h.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:$;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Kn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":f`${Zr} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${l.map(h=>this.renderLunchCard(e,h,o,a!==null))}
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
    </div>`}renderLunchCard(e,t,o,i){let r=this.kidColorOf(t.id),a=hr(e,t,o,this.lunchDraft),l=pr(a),d=a.flat(),h=d.filter(v=>!v.outside&&!v.past&&v.lunch),c=t.days_off.filter(v=>ze(v.first)<=o&&o<=ze(v.last)),p=v=>h.filter(k=>Wn(k.date)===v),u=v=>{let k=p(v);if(!k.length)return;let M=k.every(b=>b.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,k.map(b=>b.date),M)},m=h.length?`${l.bring} Bring · ${l.buy} Buy${o===ze(e.today)?" left this month":""}`:"No school days left this month";return f`<section class="chore-col lunch-card ${i?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Te(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${m}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${an[t.default]} unless picked</span>
          ${e.kids.length<2?$:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?qc:Vc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:$}
      <div class="lunch-grid" role="grid" aria-label=${`${t.name}, ${Kn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((v,k)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!p(k).length}
            aria-label=${`${p(k).every(M=>M.lunch==="bring")?"Buy":"Bring"} every ${v} left in ${Kn(o)} for ${t.name}`}
            @click=${()=>u(k)}
          >
            ${v}
          </button>`)}
        ${d.map(v=>this.renderLunchCell(t,v,i))}
      </div>
      ${c.length?f`<p class="lunch-offs">
            No school:
            ${c.map(v=>{let k=v.first<`${o}-01`?`${o}-01`:v.first,M=ze(v.last)>o?St(`${Ks(o)}-01`,-1):v.last;return`${k===M?pi(k):`${pi(k)}–${pi(M)}`} ${ur(v.title)}`}).join(" · ")}
          </p>`:$}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return f`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",a=t.menu?`, ${t.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),h=l?`${e.name}, ${Re(t.date)}${a||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${Re(t.date)}: ${an[i]}${t.picked?"":" (not picked yet)"}${a}. Tap to ${an[r]}.`;return f`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${t.past&&!l}
      aria-label=${h}
      @click=${()=>l?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?ta:na}${an[i]}</span>
      ${t.menu?f`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?f`<span class="lunch-sides">${t.sides}</span>`:$}`:l?f`<span class="lunch-menu add">${ts} Menu</span>`:$}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(I=>I.id===e.kid),a=(this.plan?$e(this.plan).get(e.kid):void 0)??de(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),h=d===void 0||ia(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=i&&h.done_by&&h.done_by!==e.kid?o.people?.find(I=>I.id===h.done_by)?.name??h.done_by_name??null:null,p=`${Fn(h,o.today,o.time_zone)}${c?` · by ${c}`:""}`,u=i||Qo(e),m=i?this.pointsFlash.get(e.id):void 0,v=!i&&Zo(e,Date.now()),k=`${t?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${m?`Earned ${qe(m)}. `:""}${i?"Done.":"Tap when it’s done."}`,M=f`<span class="box" aria-hidden="true"
        >${i?le`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Mt(h.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:$}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:$}
      <span class="chore-text">
        <span class="chore-title">${t?f`<span class="chore-kid">${l}</span> · `:$}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:$}</span>`:$}
      </span>
      ${m?f`<span class="pts-flash" aria-hidden="true">+${qe(m)}</span>`:$}`,b=`chore ${i?"done":""} ${Mt(h.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${u?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return u?f`<button type="button" class=${b} style=${y} aria-pressed=${i?"true":"false"} aria-label=${k} @click=${()=>this.tapChore(e)}>
          ${M}
        </button>`:f`<div class=${b} style=${y}>${M}</div>`}renderChores(){let e=this.chores;if(e===void 0)return f`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return f`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return f`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Bs(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ts} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:$;this.tick;let i=tr(e,this.plan?$e(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${Kc} Points this week`}</button>`:$}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ts} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${Zr} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return f`<section class="chore-col ${Ws(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Te(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?sh(Os(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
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
            ${t.later.map(o=>f`<h3 class="chore-group">${o.date===e.today?"Later today":Xc(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?f`<p class="chore-none">No chores this week.</p>`:$}
          </div>`}renderPointsLog(e,t){let o=Os(e,t);return f`<div class="points-log">
      ${o.length?o.map(i=>f`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?f`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${qo(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${qe(i.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=ar(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?$e(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??de(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Te(i.name)}</span>${i.name} <strong>${qe(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?$e(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(Us).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${Fs(e.who,o,e.take_turns)} · ${Hs(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${oa(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:$}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(c=>c.id===l),h=i?.get(l)??de(Math.max(0,d));return f`<span class="kid-dot" style="background:${h.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ts} Add a chore</button>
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
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return f``;let o=t.kids,i=this.plan?$e(this.plan):void 0,r=this.choreBusy,a=e.template?t.templates.find(v=>v.id===e.template):void 0,l=js(e),d=(a?.problems??[]).filter(v=>v!=="who:"),h=(v,k,M,b=!1)=>f`<button type="button" class="choice ${b?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${M}>${k}</button>`,c=(v,k,M,b)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${b??$} ?disabled=${r} @click=${M}>${k}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??tn(v):tn(v)})},u=v=>{let k=e.who.includes(v)?e.who.filter(M=>M!==v):o.filter(M=>M.id===v||e.who.includes(M.id)).map(M=>M.id);this.changeDraft({who:k})},m;if(e.repeats==="school"){let v=e.days===ut?new Set:e.days===""?new Set([0,1,2,3,4]):en(e.days)??new Set,k=M=>{let b=new Set(v);b.has(M)?b.delete(M):b.add(M),this.changeDraft({days:b.size===5?"":b.size?Ns(b):ut})};m=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${ct.slice(0,5).map((M,b)=>c(v.has(b),M.slice(0,2),()=>k(b),M))}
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
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),k=/^\d+$/.test(v)?Number(v):null,M=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&k===null;m=f`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${M?4:3}, minmax(0, 1fr))">
          ${h(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${h(k!==null,"On a date",()=>this.changeDraft({days:String(k??1)}))}
          ${h(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${M?h(!0,v,()=>{}):$}
        </div>
        ${k!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||k<=1} @click=${()=>this.changeDraft({days:String(k-1)})}>−</button>
                <span class="arrive-value">${zs(k)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||k>=31} @click=${()=>this.changeDraft({days:String(k+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":M?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")m=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",k=e.days===ut?new Set:v?new Set:en(e.days)??new Set,M=b=>{let y=new Set(k);y.has(b)?y.delete(b):y.add(b),this.changeDraft({days:y.size?Ns(y)||"Mon-Sun":ut})};m=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${h(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${h(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${ct.map((b,y)=>c(k.has(y),b.slice(0,2),()=>M(y),b))}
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
          <span class="ed-meta">${e.who.length?Fs(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===ut?"No days picked":Hs(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(Us).join(". ")}. Saving fixes it.</p>`:$}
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
          ${ea.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!ea.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):$}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${Gc}
              @emoji-click=${v=>{let k=v.detail.unicode;k&&this.changeDraft({icon:k}),this.iconMore=!1}}
            ></emoji-picker>`:$}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((v,k)=>{let M=i?.get(v.id)??de(k),b=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${M.color};--rgb:${M.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${r} @click=${()=>u(v.id)}>
              <span class="avatar" aria-hidden="true">${Te(v.name)}</span>${v.name}
            </button>`})}
        </div>
        ${e.who.length>1?f`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${h(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${h(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:$}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${h(e.repeats==="daily","Every day",()=>p("daily"))}
          ${h(e.repeats==="weekly","Every week",()=>p("weekly"))}
          ${h(e.repeats==="monthly","Every month",()=>p("monthly"))}
          ${h(e.repeats==="school","School days",()=>p("school"))}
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
        <span class="field-label every-unit">${Yc(e.repeats,e.every)}</span>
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
          @input=${v=>{let k=v.target,M=rr(k.value);k.value=M===null?"":String(M),this.changeDraft({points:M})}}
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
      ${e.template?f`<div class="field">
              ${h(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return f``;let o=e.busy,i=h=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...h})},r=h=>i({kids:e.kids.includes(h)?e.kids.filter(c=>c!==h):[...e.kids,h]}),a=t.kids.filter(h=>nn(h,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Re(e.date)}</span>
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
          ${a.map(h=>{let c=this.kidColorOf(h.id),p=e.kids.includes(h.id);return f`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${p?"true":"false"} ?disabled=${o} @click=${()=>r(h.id)}>
              <span class="avatar" aria-hidden="true">${Te(h.name)}</span>${h.name}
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
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return f``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(c=>({...c,role:"kid"})),i=t.kids.findIndex(c=>c.id===e.kid),r=t.kids[i],a=this.plan?$e(this.plan):void 0,l=a?.get(e.kid)??de(Math.max(0,i)),d=o.filter(c=>c.id!==e.kid),h=c=>{let p=t.kids.findIndex(u=>u.id===c.id);return p>=0?(a?.get(c.id)??de(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Fn(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Te(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?f`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?f`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${h(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Te(c.name)}</span>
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
    `}renderDoneChore(e,t){let o=t.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Fn(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,a=!Mt(e.state)&&e.earned!=null?` · ${oa(e.earned)}`:"";return f`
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
    </div>`}ownHint(e,t){let o=Pt(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${W(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${W(t.start)} to ${W(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>ae(e).includes(r)?ue(e,r):xe(e,r));return`${o} drives there and back${i.length?`, with ${At(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return f``;let{day:o,event:i}=t,r=ae(e),a=Bo(e,i),l=Pt(e,i),d=!!this.pending,h=w=>this.pending?.key===w?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let w of e.days)for(let j of w.events)for(let z of[j.drop,j.pick])z&&z!=="none"&&!r.includes(z)&&!c.some(B=>B.toLowerCase()===z.toLowerCase())&&c.push(z);let p=new Set(e.days.flatMap(w=>w.events.filter(j=>j.title===i.title).flatMap(j=>[j.drop,j.pick].map(z=>(z??"").toLowerCase()))));c.sort((w,j)=>Number(p.has(j.toLowerCase()))-Number(p.has(w.toLowerCase())));let u=w=>{if(!i.sides.includes(w))return $;let j=h(w)??h("both"),z=w==="drop"?i.drop:i.pick,B=j!==void 0?String(j):i.no_ride_unless_named&&z==="none"?"":z,ne=B===""&&!(j===void 0&&i.no_ride_unless_named),F=B&&B!=="none"&&!r.includes(B)?B:"",fe=q=>{this.otherOpen=null,this.setRide(i,w,B===q?"":q,r)},se=[...r.map(q=>[q,As(e,q)]),["none","Not needed"]],S=`${i.id}|${w}`,ee=this.otherOpen===S;return f`<div class="field ride-box">
        <span class="field-label">${w==="drop"?"Drop-off":"Pick-up"} ${ne?f`<span class="nobody">· nobody yet</span>`:$}</span>
        <div role="group" aria-label=${w==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${se.length+1}, minmax(0, 1fr))">
          ${se.map(([q,De])=>f`<button type="button" class="choice" aria-pressed=${B===q?"true":"false"} ?disabled=${d} @click=${()=>fe(q)}>
                ${De}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${F?"true":"false"}
            aria-expanded=${ee?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=ee?null:S}
          >
            ${F||"Other"}
          </button>
        </div>
        ${ee?f`${c.length?f`<div role="group" aria-label=${w==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(q=>f`<button type="button" class="chip" aria-pressed=${B.toLowerCase()===q.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>fe(q)}>
                    ${q}
                  </button>`)}
            </div>`:$}
        <input
          type="text"
          .value=${F&&!c.some(q=>q.toLowerCase()===F.toLowerCase())?F:""}
          ?disabled=${d}
          aria-label=${w==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${q=>{let De=q.target.value.trim();De&&De!==B&&fe(De)}}
          @keydown=${q=>{q.key==="Enter"&&q.target.blur()}}
        />`:$}
        ${!b&&B!==""&&B!=="none"?m(w,B):$}
      </div>`},m=(w,j)=>{let z=h(`along-${w}`),B=z!==void 0?z:w==="pick"?i.pick_along??[]:i.along,ne=new Set(o.events.filter(se=>se.event_id===i.event_id&&!se.own).map(se=>se.kid)),F=[...we(e).filter(se=>se!==i.kid&&!ne.has(se)),...r.filter(se=>se!==j)];return F.length?f`<div class="field-sub">
        <span class="field-label">${w==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${w==="pick"?"Coming home too. Anyone already there just gets in.":w==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${w==="drop"?"Riding along on the drop-off":w==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${F.map(se=>{let S=r.includes(se),ee=S?ue(e,se):xe(e,se),q=S?je:$e(e).get(se)??de(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${q.color};--rgb:${q.rgb}"
              aria-pressed=${B.includes(se)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,se,w)}
            >
              <span class="avatar ${S?"driver":""}" aria-hidden="true">${Te(ee)}</span>${ee}
            </button>`})}
        </div>
      </div>`:$},v=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",k=i.drop===i.pick&&r.includes(i.drop),M=h("stay"),b=M!==void 0?!!M:i.stay&&k,y=h("along"),I=y!==void 0?y:i.along,K=i.own?[...we(e),...r.filter(w=>w!==i.own)]:[],J=i.own!=null&&i.takes!=null,T=i.own!=null&&!J,P=h("takes"),x=P!==void 0?P:i.takes??null,C=h("arrive"),E=this.arriveDraft!==void 0?this.arriveDraft:C!==void 0?C:i.arrive_by,D=h("leave"),H=this.leaveDraft!==void 0?this.leaveDraft:D!==void 0?D:i.leave_by??null,V=(w,j)=>{let z=w==="arrive",B=z?i.start:i.end,ne=fe=>()=>z?this.nudgeArrive(i,fe):this.nudgeLeave(i,fe),F=(fe,se,S,ee)=>f`<button
          type="button"
          class="step"
          aria-label=${se}
          ?disabled=${d||ee}
          @pointerdown=${()=>this.startHold(ne(fe))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(ne(fe))}
        >
          ${S}
        </button>`;return f`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${z?"Arrive":"Leave"}</span>
          <span class="field-hint">${yn(j-B)}</span>
        </span>
        <span class="stepper">
          ${F(-5,"Five minutes earlier","−",!z&&j-5<=i.start)}
          <span class="arrive-value">${W(j)}</span>
          ${F(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${z?"Arrive on time":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>z?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},Q=i.sides.includes("pick")||i.own!=null,X=E!=null||this.timesOpen.arrive,U=Q&&(H!=null||this.timesOpen.leave),Z=w=>()=>{this.timesOpen={...this.timesOpen,[w]:!0}},be=()=>f`${X?V("arrive",E??i.start):$}
      ${U?V("leave",H??i.end):$}
      ${!X||!U&&Q?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${X?$:f`<button type="button" class="chip" ?disabled=${d} @click=${Z("arrive")}>Arrive early or late</button>`}
              ${!U&&Q?f`<button type="button" class="chip" ?disabled=${d} @click=${Z("leave")}>Leave early or late</button>`:$}
            </div>
          </div>`:$}`,Ce=i.sides.includes("drop")&&i.sides.includes("pick"),Oe=Ce&&(b||this.stayDraft===i.id),Fe=()=>{let w=Ce?f`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Oe?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Oe?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(i,!0,v):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:$;if(!Oe)return f`${w} ${u("drop")} ${u("pick")}`;let j=b&&k?i.drop:"";return f`${w}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${j?$:f`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(z=>f`<button
                type="button"
                class="choice"
                aria-pressed=${j===z?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(j===z||!this.backend)return;let B=this.backend;this.stayDraft=null,this.save("stay",!0,()=>B.setRide(i.id,"both",z,this.scope,!0))}}
              >
                ${ue(e,z)}
              </button>`)}
          </div>
          ${j?m("both",j):$}
        </div>`},te=[],Ae=w=>w==="none"?"Not needed":As(e,w),Ue=w=>r.includes(w)?ue(e,w):xe(e,w),pe=(w,j,z)=>{j===""&&!z.length||te.push(`${w}: ${[j===""?"TBD":Ae(j),...z.map(Ue)].join(", ")}`)},Me=w=>i.no_ride_unless_named&&w==="none"?"":w;i.own||pe("Drop-off",Me(i.drop),i.along),i.own||pe("Pick-up",Me(i.pick),i.pick_along??[]),!i.own&&i.stay&&te.push("Stay: yes"),J&&te.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&te.push(`Take along: ${i.along.map(Ue).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&te.push(`Arrive: ${yn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&te.push(`Leave: ${yn(i.leave_by-i.end)}`);let Ee=h("attending"),Se=Ee!==void 0?!!Ee:i.attending!==!1;i.attending===!1&&te.splice(0,te.length,"Attending: no");let _=Xt(e,i);_&&te.push(`From: ${_.feed_name}`);let L=this.renderAddedFrom(e,_),g=o.date===this.today().date?"":`${he(o.date)} · `,A=Hn(i),R=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${g}${J?"any time ":""}${A}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let w=i.place_name&&i.place_name!==i.title?i.place_name:"",j=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${R}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
        ${w?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${w}</span></div>`:$}
        <p class="field-hint">
          ${Se?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${j}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!Se)}>
          ${Se?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:$}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],..._?[`From: ${_.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${L}`}return i.where==="home"?f`${R}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${L}`:f`
      ${R}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
      ${i.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${he(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:$}
      ${Se?f`${i.where==="anywhere"?f`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:$}
            ${i.own?f`<p class="field-hint">${this.ownHint(e,i)}</p>`:Fe()}
      ${i.own?f`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${W(i.start)}–${W(i.end)}`:"At its set time"}</span>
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
      ${T&&K.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${K.map(w=>f`<button type="button" class="chip" aria-pressed=${I.includes(w)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,w)}>
                  ${r.includes(w)?ue(e,w):xe(e,w)}
                </button>`)}
            </div>
          </div>`:$}
      ${J?$:be()}
`:f`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!Se)}>
        ${Se?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:$}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${te.length?te.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${Se&&!i.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:$}
      ${L}
    `}renderAddedFrom(e,t){if(!t)return $;let o=e.outside?.feeds.find(l=>l.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:$}
    </div>`}};cn.styles=mr,cn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",cn);function nh(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let h=+(d*i).toFixed(1);r.push(`${h},${d%2?5:0}`),a.push(`${h},${n-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${le`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function ia(s,n){return n===!1?!ht(s):n===!0?ht(s)&&!Mt(s.state):s.state===n}function sh(s){return`${s} ${s===1?"chore":"chores"} done`}function oa(s){return`${qe(s)} ${s===1?"point":"points"}`}function ih(){let s=[document];for(let n of document.querySelectorAll("*"))n.shadowRoot&&s.push(n.shadowRoot);return s}function la(s=3e3){let n=new CSSStyleSheet;n.replaceSync("*, *::before, *::after { cursor: none !important; }"),n.disabled=!0;let e,t=i=>{if(i)for(let r of ih())r.adoptedStyleSheets.includes(n)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,n]);n.disabled=!i},o=i=>{if(clearTimeout(e),i.pointerType==="touch"){t(!0);return}t(!1),e=setTimeout(()=>t(!0),s)};window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("pointerdown",o,{passive:!0}),e=setTimeout(()=>t(!0),s)}function da(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function ca(s,n,e){if(!n)return()=>{};let t=e.everyMs??6e5,o=e.retryMs??3e4,i=e.idleMs??12e4,r=null,a=null,l=0,d=!1,h=m=>{if(d||a)return;let v=e.idleFor();if(v>=i){e.reload(m);return}a=setTimeout(()=>{a=null,h(m)},i-v)},c=async()=>{try{let m=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=m["kiosk.js"];!d&&v&&v!==n&&h(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},o)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let u=setInterval(()=>void c(),t);return()=>{d=!0,clearInterval(u),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function ha(s,n=6e4,e=15e3){let t=null,o=setInterval(()=>{if(!s.connected||t)return;let i=!1;t=setTimeout(()=>{t=null,!i&&s.connected&&s.reconnect(!0)},e);let r=()=>{i=!0,t&&clearTimeout(t),t=null};s.ping().then(r,r)},n);return()=>{clearInterval(o),t&&clearTimeout(t),t=null}}var ua=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],pa=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function fa(s,n,e,t){let o=Math.max(0,Math.min(n,s.length)),i=Math.max(o,Math.min(e,s.length));return{value:s.slice(0,o)+t+s.slice(i),caret:o+t.length}}function ga(s,n,e){let t=Math.max(0,Math.min(n,s.length)),o=Math.max(t,Math.min(e,s.length));if(t!==o)return{value:s.slice(0,t)+s.slice(o),caret:t};if(t===0)return{value:s,caret:0};let i=Array.from(s.slice(0,t));i.pop();let r=i.join("");return{value:r+s.slice(t),caret:r.length}}function ma(s,n){return n===0||/\s$/.test(s.slice(0,n))}var oh=new Set(["text","search","email","url","tel","number","password"]);function ba(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&oh.has(s.type)&&!s.readOnly&&!s.disabled}var rh={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},ah={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},hn=class extends Le{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=t=>t.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let t=e.selectionStart,o=e.selectionEnd;if(t!==null&&o!==null)return[t,o]}catch{}return[e.value.length,e.value.length]}apply(e,t,o){e.value=t;try{e.setSelectionRange(o,o)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=ma(this.field.value,e)}press(e){let t=this.field;if(t){switch(e){case"hide":t.blur();return;case"done":this.commit(),t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),t.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[o,i]=this.selection(t),r=ga(t.value,o,i);this.apply(t,r.value,r.caret);break}default:{let o=e==="space"?" ":this.shift?e.toUpperCase():e,[i,r]=this.selection(t),a=fa(t.value,i,r,o);this.apply(t,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let t=e.length>1,o=e==="layout"?this.layout==="letters"?"123":"ABC":rh[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":t?"wide":""}
      aria-label=${ah[e]??o}
      aria-pressed=${e==="shift"?String(this.shift):$}
      @click=${()=>this.press(e)}
    >
      ${o}
    </button>`}render(){let e=this.layout==="letters"?ua:pa;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(t=>f`<div class="row">${t.map(o=>this.key(o))}</div>`)}
      </div>`}};hn.styles=nt`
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
  `,hn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",hn);function lh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function va(s){let n=new WeakSet,e=r=>{let a=r.composedPath();i(a);let l=a[0];ba(l)&&s.attach(l)},t=()=>{setTimeout(()=>{let r=lh();!s.target||r===s.target||(ba(r)?s.attach(r):s.detach())},0)},o=r=>{n.has(r)||(n.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",t))},i=r=>{for(let a of r)a instanceof ShadowRoot&&o(a)};o(document),document.addEventListener("pointerdown",r=>i(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var fi="mydashlight",dh=`/api/${fi}/pair`,ch=`/api/${fi}/pair/poll`,gi=`/${fi}`,mi="pair";function ya(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function xa(s,n){return`${s}${gi}?${mi}=${encodeURIComponent(n)}`}function hh(s,n,e=Date.now()){return{hassUrl:s,clientId:n.client_id,access_token:n.access_token,refresh_token:n.refresh_token,expires_in:n.expires_in,expires:e+n.expires_in*1e3}}var vt=class extends Error{constructor(n,e=!1){super(n),this.busy=e}};async function wa(s=fetch){let n=await s(dh,{method:"POST",cache:"no-store"});if(n.status===429)throw new vt("Too many screens are asking to pair right now.",!0);if(!n.ok)throw new vt(`Home Assistant answered ${n.status}.`);return await n.json()}async function $a(s,n,e=fetch){let t=await e(ch,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(t.status===404)return{status:"expired"};if(!t.ok)throw new vt(`Home Assistant answered ${t.status}.`);let o=await t.json();return o.status==="paired"&&o.auth?{status:"paired",auth:hh(n,o.auth)}:{status:"pending"}}var Bt=function(s,n){let o=s,i=un[n],r=null,a=0,l=null,d=[],h={},c=function(T,P){a=o*4+17,r=(function(x){let C=new Array(x);for(let E=0;E<x;E+=1){C[E]=new Array(x);for(let D=0;D<x;D+=1)C[E][D]=null}return C})(a),p(0,0),p(a-7,0),p(0,a-7),v(),m(),M(T,P),o>=7&&k(T),l==null&&(l=I(o,i,d)),b(l,P)},p=function(T,P){for(let x=-1;x<=7;x+=1)if(!(T+x<=-1||a<=T+x))for(let C=-1;C<=7;C+=1)P+C<=-1||a<=P+C||(0<=x&&x<=6&&(C==0||C==6)||0<=C&&C<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=C&&C<=4?r[T+x][P+C]=!0:r[T+x][P+C]=!1)},u=function(){let T=0,P=0;for(let x=0;x<8;x+=1){c(!0,x);let C=Ze.getLostPoint(h);(x==0||T>C)&&(T=C,P=x)}return P},m=function(){for(let T=8;T<a-8;T+=1)r[T][6]==null&&(r[T][6]=T%2==0);for(let T=8;T<a-8;T+=1)r[6][T]==null&&(r[6][T]=T%2==0)},v=function(){let T=Ze.getPatternPosition(o);for(let P=0;P<T.length;P+=1)for(let x=0;x<T.length;x+=1){let C=T[P],E=T[x];if(r[C][E]==null)for(let D=-2;D<=2;D+=1)for(let H=-2;H<=2;H+=1)D==-2||D==2||H==-2||H==2||D==0&&H==0?r[C+D][E+H]=!0:r[C+D][E+H]=!1}},k=function(T){let P=Ze.getBCHTypeNumber(o);for(let x=0;x<18;x+=1){let C=!T&&(P>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=C}for(let x=0;x<18;x+=1){let C=!T&&(P>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=C}},M=function(T,P){let x=i<<3|P,C=Ze.getBCHTypeInfo(x);for(let E=0;E<15;E+=1){let D=!T&&(C>>E&1)==1;E<6?r[E][8]=D:E<8?r[E+1][8]=D:r[a-15+E][8]=D}for(let E=0;E<15;E+=1){let D=!T&&(C>>E&1)==1;E<8?r[8][a-E-1]=D:E<9?r[8][15-E-1+1]=D:r[8][15-E-1]=D}r[a-8][8]=!T},b=function(T,P){let x=-1,C=a-1,E=7,D=0,H=Ze.getMaskFunction(P);for(let V=a-1;V>0;V-=2)for(V==6&&(V-=1);;){for(let Q=0;Q<2;Q+=1)if(r[C][V-Q]==null){let X=!1;D<T.length&&(X=(T[D]>>>E&1)==1),H(C,V-Q)&&(X=!X),r[C][V-Q]=X,E-=1,E==-1&&(D+=1,E=7)}if(C+=x,C<0||a<=C){C-=x,x=-x;break}}},y=function(T,P){let x=0,C=0,E=0,D=new Array(P.length),H=new Array(P.length);for(let U=0;U<P.length;U+=1){let Z=P[U].dataCount,be=P[U].totalCount-Z;C=Math.max(C,Z),E=Math.max(E,be),D[U]=new Array(Z);for(let te=0;te<D[U].length;te+=1)D[U][te]=255&T.getBuffer()[te+x];x+=Z;let Ce=Ze.getErrorCorrectPolynomial(be),Fe=pn(D[U],Ce.getLength()-1).mod(Ce);H[U]=new Array(Ce.getLength()-1);for(let te=0;te<H[U].length;te+=1){let Ae=te+Fe.getLength()-H[U].length;H[U][te]=Ae>=0?Fe.getAt(Ae):0}}let V=0;for(let U=0;U<P.length;U+=1)V+=P[U].totalCount;let Q=new Array(V),X=0;for(let U=0;U<C;U+=1)for(let Z=0;Z<P.length;Z+=1)U<D[Z].length&&(Q[X]=D[Z][U],X+=1);for(let U=0;U<E;U+=1)for(let Z=0;Z<P.length;Z+=1)U<H[Z].length&&(Q[X]=H[Z][U],X+=1);return Q},I=function(T,P,x){let C=ka.getRSBlocks(T,P),E=Ta();for(let H=0;H<x.length;H+=1){let V=x[H];E.put(V.getMode(),4),E.put(V.getLength(),Ze.getLengthInBits(V.getMode(),T)),V.write(E)}let D=0;for(let H=0;H<C.length;H+=1)D+=C[H].dataCount;if(E.getLengthInBits()>D*8)throw"code length overflow. ("+E.getLengthInBits()+">"+D*8+")";for(E.getLengthInBits()+4<=D*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=D*8||(E.put(236,8),E.getLengthInBits()>=D*8));)E.put(17,8);return y(E,C)};h.addData=function(T,P){P=P||"Byte";let x=null;switch(P){case"Numeric":x=uh(T);break;case"Alphanumeric":x=ph(T);break;case"Byte":x=fh(T);break;case"Kanji":x=gh(T);break;default:throw"mode:"+P}d.push(x),l=null},h.isDark=function(T,P){if(T<0||a<=T||P<0||a<=P)throw T+","+P;return r[T][P]},h.getModuleCount=function(){return a},h.make=function(){if(o<1){let T=1;for(;T<40;T++){let P=ka.getRSBlocks(T,i),x=Ta();for(let E=0;E<d.length;E++){let D=d[E];x.put(D.getMode(),4),x.put(D.getLength(),Ze.getLengthInBits(D.getMode(),T)),D.write(x)}let C=0;for(let E=0;E<P.length;E++)C+=P[E].dataCount;if(x.getLengthInBits()<=C*8)break}o=T}c(!1,u())},h.createTableTag=function(T,P){T=T||2,P=typeof P>"u"?T*4:P;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+P+"px;",x+='">',x+="<tbody>";for(let C=0;C<h.getModuleCount();C+=1){x+="<tr>";for(let E=0;E<h.getModuleCount();E+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+T+"px;",x+=" height: "+T+"px;",x+=" background-color: ",x+=h.isDark(C,E)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(T,P,x,C){let E={};typeof arguments[0]=="object"&&(E=arguments[0],T=E.cellSize,P=E.margin,x=E.alt,C=E.title),T=T||2,P=typeof P>"u"?T*4:P,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,C=typeof C=="string"?{text:C}:C||{},C.text=C.text||null,C.id=C.text?C.id||"qrcode-title":null;let D=h.getModuleCount()*T+P*2,H,V,Q,X,U="",Z;for(Z="l"+T+",0 0,"+T+" -"+T+",0 0,-"+T+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=E.scalable?"":' width="'+D+'px" height="'+D+'px"',U+=' viewBox="0 0 '+D+" "+D+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=C.text||x.text?' role="img" aria-labelledby="'+K([C.id,x.id].join(" ").trim())+'"':"",U+=">",U+=C.text?'<title id="'+K(C.id)+'">'+K(C.text)+"</title>":"",U+=x.text?'<description id="'+K(x.id)+'">'+K(x.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',Q=0;Q<h.getModuleCount();Q+=1)for(X=Q*T+P,H=0;H<h.getModuleCount();H+=1)h.isDark(Q,H)&&(V=H*T+P,U+="M"+V+","+X+Z);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(T,P){T=T||2,P=typeof P>"u"?T*4:P;let x=h.getModuleCount()*T+P*2,C=P,E=x-P;return yh(x,x,function(D,H){if(C<=D&&D<E&&C<=H&&H<E){let V=Math.floor((D-C)/T),Q=Math.floor((H-C)/T);return h.isDark(Q,V)?0:1}else return 1})},h.createImgTag=function(T,P,x){T=T||2,P=typeof P>"u"?T*4:P;let C=h.getModuleCount()*T+P*2,E="";return E+="<img",E+=' src="',E+=h.createDataURL(T,P),E+='"',E+=' width="',E+=C,E+='"',E+=' height="',E+=C,E+='"',x&&(E+=' alt="',E+=K(x),E+='"'),E+="/>",E};let K=function(T){let P="";for(let x=0;x<T.length;x+=1){let C=T.charAt(x);switch(C){case"<":P+="&lt;";break;case">":P+="&gt;";break;case"&":P+="&amp;";break;case'"':P+="&quot;";break;default:P+=C;break}}return P},J=function(T){T=typeof T>"u"?2:T;let x=h.getModuleCount()*1+T*2,C=T,E=x-T,D,H,V,Q,X,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},Z={"██":"▀","█ ":"▀"," █":" ","  ":" "},be="";for(D=0;D<x;D+=2){for(V=Math.floor((D-C)/1),Q=Math.floor((D+1-C)/1),H=0;H<x;H+=1)X="█",C<=H&&H<E&&C<=D&&D<E&&h.isDark(V,Math.floor((H-C)/1))&&(X=" "),C<=H&&H<E&&C<=D+1&&D+1<E&&h.isDark(Q,Math.floor((H-C)/1))?X+=" ":X+="█",be+=T<1&&D+1>=E?Z[X]:U[X];be+=`
`}return x%2&&T>0?be.substring(0,be.length-x-1)+Array(x+1).join("▀"):be.substring(0,be.length-1)};return h.createASCII=function(T,P){if(T=T||1,T<2)return J(P);T-=1,P=typeof P>"u"?T*2:P;let x=h.getModuleCount()*T+P*2,C=P,E=x-P,D,H,V,Q,X=Array(T+1).join("██"),U=Array(T+1).join("  "),Z="",be="";for(D=0;D<x;D+=1){for(V=Math.floor((D-C)/T),be="",H=0;H<x;H+=1)Q=1,C<=H&&H<E&&C<=D&&D<E&&h.isDark(V,Math.floor((H-C)/T))&&(Q=0),be+=Q?X:U;for(V=0;V<T;V+=1)Z+=be+`
`}return Z.substring(0,Z.length-1)},h.renderTo2dContext=function(T,P){P=P||2;let x=h.getModuleCount();for(let C=0;C<x;C++)for(let E=0;E<x;E++)T.fillStyle=h.isDark(C,E)?"black":"white",T.fillRect(E*P,C*P,P,P)},h};Bt.stringToBytes=function(s){let n=[];for(let e=0;e<s.length;e+=1){let t=s.charCodeAt(e);n.push(t&255)}return n};Bt.createStringToBytes=function(s,n){let e=(function(){let o=bh(s),i=function(){let l=o.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=i(),h=i(),c=i(),p=String.fromCharCode(l<<8|d),u=h<<8|c;a[p]=u,r+=1}if(r!=n)throw r+" != "+n;return a})(),t=63;return function(o){let i=[];for(let r=0;r<o.length;r+=1){let a=o.charCodeAt(r);if(a<128)i.push(a);else{let l=e[o.charAt(r)];typeof l=="number"?(l&255)==l?i.push(l):(i.push(l>>>8),i.push(l&255)):i.push(t)}}return i}};var _e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},un={L:1,M:0,Q:3,H:2},Qe={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ze=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n=1335,e=7973,t=21522,o={},i=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return o.getBCHTypeInfo=function(r){let a=r<<10;for(;i(a)-i(n)>=0;)a^=n<<i(a)-i(n);return(r<<10|a)^t},o.getBCHTypeNumber=function(r){let a=r<<12;for(;i(a)-i(e)>=0;)a^=e<<i(a)-i(e);return r<<12|a},o.getPatternPosition=function(r){return s[r-1]},o.getMaskFunction=function(r){switch(r){case Qe.PATTERN000:return function(a,l){return(a+l)%2==0};case Qe.PATTERN001:return function(a,l){return a%2==0};case Qe.PATTERN010:return function(a,l){return l%3==0};case Qe.PATTERN011:return function(a,l){return(a+l)%3==0};case Qe.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Qe.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Qe.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Qe.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){let a=pn([1],0);for(let l=0;l<r;l+=1)a=a.multiply(pn([1,et.gexp(l)],0));return a},o.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case _e.MODE_NUMBER:return 10;case _e.MODE_ALPHA_NUM:return 9;case _e.MODE_8BIT_BYTE:return 8;case _e.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case _e.MODE_NUMBER:return 12;case _e.MODE_ALPHA_NUM:return 11;case _e.MODE_8BIT_BYTE:return 16;case _e.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case _e.MODE_NUMBER:return 14;case _e.MODE_ALPHA_NUM:return 13;case _e.MODE_8BIT_BYTE:return 16;case _e.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},o.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let u=0,m=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let k=-1;k<=1;k+=1)p+k<0||a<=p+k||v==0&&k==0||m==r.isDark(c+v,p+k)&&(u+=1);u>5&&(l+=3+u-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let u=0;r.isDark(c,p)&&(u+=1),r.isDark(c+1,p)&&(u+=1),r.isDark(c,p+1)&&(u+=1),r.isDark(c+1,p+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let h=Math.abs(100*d/a/a-50)/5;return l+=h*10,l},o})(),et=(function(){let s=new Array(256),n=new Array(256);for(let t=0;t<8;t+=1)s[t]=1<<t;for(let t=8;t<256;t+=1)s[t]=s[t-4]^s[t-5]^s[t-6]^s[t-8];for(let t=0;t<255;t+=1)n[s[t]]=t;let e={};return e.glog=function(t){if(t<1)throw"glog("+t+")";return n[t]},e.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return s[t]},e})(),pn=function(s,n){if(typeof s.length>"u")throw s.length+"/"+n;let e=(function(){let o=0;for(;o<s.length&&s[o]==0;)o+=1;let i=new Array(s.length-o+n);for(let r=0;r<s.length-o;r+=1)i[r]=s[r+o];return i})(),t={};return t.getAt=function(o){return e[o]},t.getLength=function(){return e.length},t.multiply=function(o){let i=new Array(t.getLength()+o.getLength()-1);for(let r=0;r<t.getLength();r+=1)for(let a=0;a<o.getLength();a+=1)i[r+a]^=et.gexp(et.glog(t.getAt(r))+et.glog(o.getAt(a)));return pn(i,0)},t.mod=function(o){if(t.getLength()-o.getLength()<0)return t;let i=et.glog(t.getAt(0))-et.glog(o.getAt(0)),r=new Array(t.getLength());for(let a=0;a<t.getLength();a+=1)r[a]=t.getAt(a);for(let a=0;a<o.getLength();a+=1)r[a]^=et.gexp(et.glog(o.getAt(a))+i);return pn(r,0).mod(o)},t},ka=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],n=function(o,i){let r={};return r.totalCount=o,r.dataCount=i,r},e={},t=function(o,i){switch(i){case un.L:return s[(o-1)*4+0];case un.M:return s[(o-1)*4+1];case un.Q:return s[(o-1)*4+2];case un.H:return s[(o-1)*4+3];default:return}};return e.getRSBlocks=function(o,i){let r=t(o,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+i;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let h=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let u=0;u<h;u+=1)l.push(n(c,p))}return l},e})(),Ta=function(){let s=[],n=0,e={};return e.getBuffer=function(){return s},e.getAt=function(t){let o=Math.floor(t/8);return(s[o]>>>7-t%8&1)==1},e.put=function(t,o){for(let i=0;i<o;i+=1)e.putBit((t>>>o-i-1&1)==1)},e.getLengthInBits=function(){return n},e.putBit=function(t){let o=Math.floor(n/8);s.length<=o&&s.push(0),t&&(s[o]|=128>>>n%8),n+=1},e},uh=function(s){let n=_e.MODE_NUMBER,e=s,t={};t.getMode=function(){return n},t.getLength=function(r){return e.length},t.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(o(a.substring(l,l+1)),4):a.length-l==2&&r.put(o(a.substring(l,l+2)),7))};let o=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+i(r.charAt(l));return a},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return t},ph=function(s){let n=_e.MODE_ALPHA_NUM,e=s,t={};t.getMode=function(){return n},t.getLength=function(i){return e.length},t.write=function(i){let r=e,a=0;for(;a+1<r.length;)i.put(o(r.charAt(a))*45+o(r.charAt(a+1)),11),a+=2;a<r.length&&i.put(o(r.charAt(a)),6)};let o=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return t},fh=function(s){let n=_e.MODE_8BIT_BYTE,e=s,t=Bt.stringToBytes(s),o={};return o.getMode=function(){return n},o.getLength=function(i){return t.length},o.write=function(i){for(let r=0;r<t.length;r+=1)i.put(t[r],8)},o},gh=function(s){let n=_e.MODE_KANJI,e=s,t=Bt.stringToBytes;(function(r,a){let l=t(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=t(s),i={};return i.getMode=function(){return n},i.getLength=function(r){return~~(o.length/2)},i.write=function(r){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},i},_a=function(){let s=[],n={};return n.writeByte=function(e){s.push(e&255)},n.writeShort=function(e){n.writeByte(e),n.writeByte(e>>>8)},n.writeBytes=function(e,t,o){t=t||0,o=o||e.length;for(let i=0;i<o;i+=1)n.writeByte(e[i+t])},n.writeString=function(e){for(let t=0;t<e.length;t+=1)n.writeByte(e.charCodeAt(t))},n.toByteArray=function(){return s},n.toString=function(){let e="";e+="[";for(let t=0;t<s.length;t+=1)t>0&&(e+=","),e+=s[t];return e+="]",e},n},mh=function(){let s=0,n=0,e=0,t="",o={},i=function(a){t+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(s=s<<8|a&255,n+=8,e+=1;n>=6;)i(s>>>n-6),n-=6},o.flush=function(){if(n>0&&(i(s<<6-n),s=0,n=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)t+="="}},o.toString=function(){return t},o},bh=function(s){let n=s,e=0,t=0,o=0,i={};i.read=function(){for(;o<8;){if(e>=n.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=n.charAt(e);if(e+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;t=t<<6|r(l.charCodeAt(0)),o+=6}let a=t>>>o-8&255;return o-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return i},vh=function(s,n){let e=s,t=n,o=new Array(s*n),i={};i.setPixel=function(d,h,c){o[h*e+d]=c},i.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(t),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(t),d.writeByte(0);let h=2,c=a(h);d.writeByte(h);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let h=d,c=0,p=0,u={};return u.write=function(m,v){if(m>>>v)throw"length over";for(;c+v>=8;)h.writeByte(255&(m<<c|p)),v-=8-c,m>>>=8-c,p=0,c=0;p=m<<c|p,c=c+v},u.flush=function(){c>0&&h.writeByte(p)},u},a=function(d){let h=1<<d,c=(1<<d)+1,p=d+1,u=l();for(let b=0;b<h;b+=1)u.add(String.fromCharCode(b));u.add(String.fromCharCode(h)),u.add(String.fromCharCode(c));let m=_a(),v=r(m);v.write(h,p);let k=0,M=String.fromCharCode(o[k]);for(k+=1;k<o.length;){let b=String.fromCharCode(o[k]);k+=1,u.contains(M+b)?M=M+b:(v.write(u.indexOf(M),p),u.size()<4095&&(u.size()==1<<p&&(p+=1),u.add(M+b)),M=b)}return v.write(u.indexOf(M),p),v.write(c,p),v.flush(),m.toByteArray()},l=function(){let d={},h=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=h,h+=1},c.size=function(){return h},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return i},yh=function(s,n,e){let t=vh(s,n);for(let a=0;a<n;a+=1)for(let l=0;l<s;l+=1)t.setPixel(l,a,e(l,a));let o=_a();t.write(o);let i=mh(),r=o.toByteArray();for(let a=0;a<r.length;a+=1)i.writeByte(r[a]);return i.flush(),"data:image/gif;base64,"+i},Ea=Bt,fp=Bt.stringToBytes;function Ca(s){let n=Ea(0,"M");n.addData(s),n.make();let e=n.getModuleCount(),t="";for(let o=0;o<e;o++)for(let i=0;i<e;i++)n.isDark(o,i)&&(t+=`M${i} ${o}h1v1h-1z`);return{size:e,d:t}}var xh=1e4,fn=class extends Le{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,t){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,t))}async newCode(){try{let e=await wa();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof vt&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),xh)}}async poll(e){let t=this.secret;if(t)try{let o=await $a(t,location.origin);if(!this.running||t!==this.secret)return;if(this.problem=null,o.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:o.auth}));return}if(o.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return $;let{size:e,d:t}=Ca(xa(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${le`<path d=${t} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return f`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?ya(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${gi}?${mi}</span> and type the code.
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
    </div>`}};fn.styles=nt`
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
  `,fn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",fn);var bi="hassTokens";function Pa(){try{let s=localStorage.getItem(bi);return s?JSON.parse(s):null}catch{return null}}function vi(s){try{s?localStorage.setItem(bi,JSON.stringify(s)):localStorage.removeItem(bi)}catch{}}function wh(s){let n=document.getElementById("problem");n&&(n.hidden=!1,n.querySelector("p").textContent=s)}function $h(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(n=>{let e=t=>{s.stop(),s.hidden=!0,n(t)};s.addEventListener("paired",t=>e(t.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function kh(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let n=location.search.includes("auth_callback");if(!n&&!Pa()){let e=await $h();e&&vi(e)}try{let e=await Bi({hassUrl:location.origin,loadTokens:async()=>Pa(),saveTokens:vi});n&&history.replaceState(null,"",location.pathname+Gs(location.search));let t=await Ni({auth:e});s.backend=new wn(t),ha(t),ca(t,da(import.meta.url),{reload:Th,idleFor:()=>Date.now()-La}),t.addEventListener("reconnect-error",(o,i)=>{i===2&&Ma()})}catch(e){if(e===2){Ma();return}wh(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var La=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>La=Date.now(),{capture:!0,passive:!0});var Aa="mydashlight-reloaded-for";function Th(s){try{if(sessionStorage.getItem(Aa)===s)return;sessionStorage.setItem(Aa,s)}catch{}location.reload()}function Ma(){vi(null),location.replace(location.pathname+Gs(location.search))}var Da=pt(location.search),Sa=document.querySelector("mydashlight-keyboard");Sa&&Da.keyboard!==!1&&va(Sa);Da.cursor!=="show"&&la();kh();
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
