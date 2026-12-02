var Ra=Object.defineProperty;var is=(s,t)=>()=>(s&&(t=s(s=0)),t);var Oa=(s,t)=>{for(var e in t)Ra(s,e,{get:t[e],enumerable:!0})};function Vn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function qs(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function fd(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function vr(s){return fd(s,t=>t.unicode)}function gd(s){function t(e,n,o){let i=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}t(Rt),t(gt,ld,{[xr]:[ad,!0],[$r]:[[dd,cd]],[kr]:[hd,!0]}),t(Qs,void 0,{[wr]:[""]})}function Tr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function md(s){let t=await new Promise((e,n)=>{let o=indexedDB.open(s,od);Xs[s]=o,o.onupgradeneeded=i=>{i.oldVersion<rd&&gd(o.result)},Tr(e,n,o)});return t.onclose=()=>ei(s),t}function bd(s){return Yn[s]||(Yn[s]=md(s)),Yn[s]}function Ye(s,t,e,n){return new Promise((o,i)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(d=>r.objectStore(d)),l;n(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function ei(s){let t=Xs[s],e=t&&t.result;if(e){e.close();let n=Jn[s];if(n)for(let o of n)o()}delete Xs[s],delete Yn[s],delete Jn[s]}function vd(s){return new Promise((t,e)=>{ei(s);let n=indexedDB.deleteDatabase(s);Tr(t,e,n)})}function yd(s,t){let e=Jn[s];e||(e=Jn[s]=[]),e.push(t)}function Dt(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||xd.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function _r(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=wd)}function $d(s){return s.map(({annotation:e,emoticon:n,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:u})=>{let c=[...new Set(_r([...(r||[]).map(Dt).flat(),...(l||[]).map(Dt).flat(),...Dt(e),n]))].sort(),p={annotation:e,group:o,order:i,tags:l,tokens:c,unicode:d,version:u};if(n&&(p.emoticon=n),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:h,emoji:m,version:v}of a)p.skinTones.push(h),p.skinUnicodes.push(m),p.skinVersions.push(v)}return p})}function Er(s,t,e,n){s[t](e).onsuccess=o=>n&&n(o.target.result)}function ft(s,t,e){Er(s,"get",t,e)}function Cr(s,t,e){Er(s,"getAll",t,e)}function ti(s){s.commit&&s.commit()}function kd(s,t){let e=s[0];for(let n=1;n<s.length;n++){let o=s[n];t(e)>t(o)&&(e=o)}return e}function Pr(s,t){let e=kd(s,o=>o.length),n=[];for(let o of e)s.some(i=>i.findIndex(r=>t(r)===t(o))===-1)||n.push(o);return n}async function Td(s){return!await ni(s,Rt,Xn)}async function _d(s,t,e){let[n,o]=await Promise.all([Ys,Xn].map(i=>ni(s,Rt,i)));return n===e&&o===t}async function Ed(s,t){return Ye(s,gt,It,(n,o,i)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let u of d)if(r=u.unicode,t(u))return i(u);if(d.length<50)return i();a()}};a()})}async function Ar(s,t,e,n){try{let o=$d(t);await Ye(s,[gt,Rt],Zs,([i,r],a)=>{let l,d,u=0;function c(){++u===2&&p()}function p(){if(!(l===n&&d===e)){i.clear();for(let h of o)i.put(h);r.put(n,Ys),r.put(e,Xn),ti(a)}}ft(r,Ys,h=>{l=h,c()}),ft(r,Xn,h=>{d=h,c()})})}finally{}}async function Cd(s,t){return Ye(s,gt,It,(e,n,o)=>{let i=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);Cr(e.index($r),i,o)})}async function Mr(s,t){let e=_r(Dt(t));return e.length?Ye(s,gt,It,(n,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Pr(r,u=>u.unicode);i(d.sort((u,c)=>u.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let u=e[d],c=d===e.length-1?IDBKeyRange.bound(u,u+"￿",!1,!0):IDBKeyRange.only(u);Cr(n.index(xr),c,p=>{r.push(p),a()})}}):[]}async function Pd(s,t){let e=await Mr(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(i=>i.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Ed(s,o=>(o.shortcodes||[]).includes(t.toLowerCase()))||null}async function Ad(s,t){return Ye(s,gt,It,(e,n,o)=>ft(e,t,i=>{if(i)return o(i);ft(e.index(kr),t,r=>o(r||null))}))}function ni(s,t,e){return Ye(s,t,It,(n,o,i)=>ft(n,e,i))}function Md(s,t,e,n){return Ye(s,t,Zs,(o,i)=>{o.put(n,e),ti(i)})}function Sd(s,t){return Ye(s,Qs,Zs,(e,n)=>ft(e,t,o=>{e.put((o||0)+1,t),ti(n)}))}function Ld(s,t,e){return e===0?[]:Ye(s,[Qs,gt],It,([n,o],i,r)=>{let a=[];n.index(wr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function u(h){if(a.push(h),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=t.byName(c);if(p)return u(p);ft(o,c,h=>{if(h)return u(h);d.continue()})}})}function Dd(s,t){let e=new Map;for(let o of s){let i=t(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let u=r.charAt(d),c=a.get(u);c||(c=new Map,a.set(u,c)),a=c}let l=a.get(qn);l||(l=[],a.set(qn,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let u=o.charAt(d),c=r.get(u);if(c)r=c;else return[]}if(i)return r.get(qn)||[];let a=[],l=[r];for(;l.length;){let u=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of u)c===qn?a.push(...p):l.push(p)}return a}}function Od(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Rd.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function yr(s){Od(s);let t=(p,h)=>p.name.toLowerCase()<h.name.toLowerCase()?-1:1,e=s.sort(t),o=Dd(s,p=>{let h=new Set;if(p.shortcodes)for(let m of p.shortcodes)for(let v of Dt(m))h.add(v);return h}),i=p=>o(p,!0),r=p=>o(p,!1),a=p=>{let h=Dt(p),m=h.map((v,w)=>(w<h.length-1?i:r)(v));return Pr(m,v=>v.name).sort(t)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let h of p.shortcodes||[])l.set(h.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function on(s){if(!s)return s;if(Id&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Sr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Nd(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Bd.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function Lr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function jd(s){let t=await fetch(s,{method:"HEAD"});Lr(t,s);let e=t.headers.get("etag");return Sr(e),e}async function Js(s){let t=await fetch(s);Lr(t,s);let e=t.headers.get("etag");Sr(e);let n=await t.json();return Nd(n),[e,n]}function zd(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,o=-1;++o<n;)t+=String.fromCharCode(e[o]);return t}function Hd(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),o=-1;++o<t;)n[o]=s.charCodeAt(o);return e}async function Dr(s){let t=JSON.stringify(s),e=Hd(t),n=await crypto.subtle.digest("SHA-1",e),o=zd(n);return btoa(o)}async function Fd(s,t){let e,n=await jd(t);if(!n){let o=await Js(t);n=o[0],e=o[1],n||(n=await Dr(e))}await _d(s,t,n)||(e||(e=(await Js(t))[1]),await Ar(s,e,t,n))}async function Ud(s,t){let[e,n]=await Js(t);e||(e=await Dr(n)),await Ar(s,n,t,e)}async function Wd(s,t){try{await Fd(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var od,rd,gt,Rt,Qs,ad,xr,ld,wr,dd,cd,$r,Ys,Xn,br,It,Zs,kr,hd,ud,pd,Xs,Yn,Jn,xd,wd,qn,Rd,Id,Bd,Ot,si=is(()=>{od=1,rd=1,gt="emoji",Rt="keyvalue",Qs="favorites",ad="tokens",xr="tokens",ld="unicode",wr="count",dd="group",cd="order",$r="group-order",Ys="eTag",Xn="url",br="skinTone",It="readonly",Zs="readwrite",kr="skinUnicodes",hd="skinUnicodes",ud="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",pd="en";Xs={},Yn={},Jn={};xd=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);wd=2;qn="";Rd=["name","url"];Id=typeof wrappedJSObject<"u";Bd=["annotation","emoji","group","order","version"];Ot=class{constructor({dataSource:t=ud,locale:e=pd,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=yr(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await bd(this._dbName);yd(this._dbName,this._clear);let e=this.dataSource;await Td(t)?await Ud(t,e):this._lazyUpdate=Wd(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return qs(t),await this.ready(),vr(await Cd(this._db,t)).map(on)}async getEmojiBySearchQuery(t){Vn(t),await this.ready();let e=this._custom.search(t),n=vr(await Mr(this._db,t)).map(on);return[...e,...n]}async getEmojiByShortcode(t){Vn(t),await this.ready();let e=this._custom.byShortcode(t);return e||on(await Pd(this._db,t))}async getEmojiByUnicodeOrName(t){Vn(t),await this.ready();let e=this._custom.byName(t);return e||on(await Ad(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await ni(this._db,Rt,br)||0}async setPreferredSkinTone(t){return qs(t),await this.ready(),Md(this._db,Rt,br,t)}async incrementFavoriteEmojiCount(t){return Vn(t),await this.ready(),Sd(this._db,t)}async getTopFavoriteEmoji(t){return qs(t),await this.ready(),(await Ld(this._db,this._custom,t)).map(on)}set customEmoji(t){this._custom=yr(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await ei(this._dbName)}async delete(){await this._shutdown(),await vd(this._dbName)}}});function Or(s){return s.unicode.includes("‍")}function Zd(s){let t=Ir(s,"#000"),e=Ir(s,"#fff");return t&&e&&Qd(t,e)}function ec(){let s=Object.entries(Gd);try{for(let[t,e]of s)if(Zd(t))return e}catch{}finally{}return s[0][1]}function rc(s,t){if(t===0)return s;let e=s.indexOf(sc);return e!==-1?s.substring(0,e)+String.fromCodePoint(ic+t-1)+s.substring(e):(s.endsWith(tc)&&(s=s.substring(0,s.length-1)),s+nc+String.fromCodePoint(oc+t-1))}function He(s){s.preventDefault(),s.stopPropagation()}function ai(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function Kr(s,t){let e=new Set,n=[];for(let o of s){let i=t(o);e.has(i)||(e.add(i),n.push(o))}return n}function ac(s,t){let e=n=>{let o={};for(let i of n)typeof i.tone=="number"&&i.version<=t&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:n,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:n,name:a,shortcodes:i,url:r,category:l,annotation:d,id:n||a,skins:o&&e(o)}))}function dc(s,t,e){let n;lc?(n=new ResizeObserver(e),n.observe(s)):Zn(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function Br(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function Nr(s,t,e){let n=Br(t);if(!n){if(!mt){mt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])mt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(mt),mt.firstChild.nodeValue=s,Br(mt)}finally{mt.remove()}}return n}function hc(s,t,e){let n=!0;for(let o of s){let i=e(o);if(!i)continue;typeof li>"u"&&(li=Nr(cc,t,t));let a=Nr(o.unicode,i,t)/1.8<li;ui.set(o.unicode,a),a||(n=!1)}return n}function uc(s){return Kr(s,t=>t)}function pc(s){s&&(s.scrollTop=0)}function rn(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function jr(s){return""+s}function fc(s){let t=document.createElement("template");return t.innerHTML=s,t}function yc(s,t){vc?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function xc(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function wc(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,o=!1;n?o=xc(n,s):(o=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),o&&yc(n,s)}function $c(s,t){for(let e of t){let{targetNode:n,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)n.removeAttribute(r);else{let u=a+jr(d)+l;n.setAttribute(r,u)}else{let u;Array.isArray(d)?wc(d,e):d instanceof Element?(u=d,n.replaceWith(u)):n.nodeValue=jr(d),u&&(e.targetNode=u)}}}function kc(s){let t="",e=!1,n=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,u=s.length;d<u;d++){let c=s[d];if(t+=c.slice(a),d===u-1)break;for(let b=0;b<c.length;b++)switch(c.charAt(b)){case"<":{c.charAt(b+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let p=r[r.length-1],h=rn(i,p,()=>[]),m,v,w;if(n){let b=/(\S+)="?([^"=]*)$/.exec(c);m=b[1],v=b[2];let y=/^([^">]*)("?)/.exec(s[d+1]);w=y[1],t=t.slice(0,-1*b[0].length),a=y[0].length}else a=0;let C={attributeName:m,attributeValuePre:v,attributeValuePost:w,expressionIndex:d};h.push(C),!e&&!n&&(t+=" ")}return{template:fc(t),elementsToBindings:i}}function zr(s,t,e){for(let n=0;n<s.length;n++){let o=s[n],i=o.attributeName?t:t.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Tc(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))zr(n,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=t.get(++r);a&&zr(a,i,e)}while(i=o.nextNode())}return e}function _c(s){let{template:t,elementsToBindings:e}=rn(gc,s,()=>kc(s)),n=t.cloneNode(!0).content.firstElementChild,o=Tc(n,e);return function(r){return $c(r,o),n}}function Ec(s){let t=rn(mc,s,()=>new Map),e=bc;function n(i,...r){let a=rn(t,i,()=>new Map);return rn(a,e,()=>_c(i))(r)}function o(i,r,a){return i.map((l,d)=>{let u=e;e=a(l);try{return r(l,d)}finally{e=u}})}return{map:o,html:n}}function Cc(s,t,e,n,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:u,unicodeWithSkin:c}=e,{html:p,map:h}=Ec(t);function m(b,y,I){return h(b,(K,J)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?J===t.activeSearchItem:null}" aria-label="${d(K,t.currentSkinTone)}" title="${u(K)}" class="${"emoji"+(y&&J===t.activeSearchItem?" active":"")+(K.unicode?"":" custom-emoji")}" id="${`${I}-${K.id}`}" style="${K.unicode?null:`--custom-emoji-background: url(${JSON.stringify(K.url)})`}">${K.unicode?c(K,t.currentSkinTone):""}</button>`,K=>`${I}-${K.id}`)}let w=p`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${h(t.skinTones,(b,y)=>p`<div id="skintone-${y}" class="emoji ${y===t.activeSkinTone?"active":""}" aria-selected="${y===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[y]}" aria-label="${t.i18n.skinTones[y]}">${b}</div>`,b=>b)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${h(t.groups,b=>p`<button role="tab" class="nav-button" aria-controls="tab-${b.id}" aria-label="${t.i18n.categories[b.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===b.id}" title="${t.i18n.categories[b.name]}" data-group-id="${b.id}"><div class="nav-emoji emoji">${b.emoji}</div></button>`,b=>b.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${h(t.currentEmojisWithCategories,(b,y)=>p`<div><div id="menu-label-${y}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:b.category?b.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(b.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${t.searchMode?"search-results":null}">${m(b.emojis,t.searchMode,"emo")}</div></div>`,b=>b.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${m(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,C=(b,y)=>{for(let I of s.querySelectorAll(`[${b}]`))y(I,I.getAttribute(b))};if(l){s.appendChild(w);for(let b of["click","focusout","input","keydown","keyup"])C(`data-on-${b}`,(y,I)=>{y.addEventListener(b,n[I])});C("data-ref",(b,y)=>{i[y]=b}),r.addEventListener("abort",()=>{s.removeChild(w)})}C("data-action",(b,y)=>{let I=a.get(y);I||a.set(y,I=new WeakSet),I.has(b)||(I.add(b),o[y](b))})}function Pc(s){let t=!1,e,n=new Map,o=new Set,i,r=()=>{if(t)return;let d=[...o];o.clear();try{for(let u of d)u()}finally{i=!1,o.size&&(i=!0,es(r))}},a=new Proxy({},{get(d,u){if(e){let c=n.get(u);c||(c=new Set,n.set(u,c)),c.add(e)}return d[u]},set(d,u,c){if(d[u]!==c){d[u]=c;let p=n.get(u);if(p){for(let h of p)o.add(h);i||(i=!0,es(r))}}return!0}}),l=d=>{let u=()=>{let c=e;e=u;try{return d()}finally{e=c}};return u()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function di(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function Ac(s,t,e){{let n=s.closest(".tabpanel"),o=Hr.get(n);o||(o=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),Hr.set(n,o),t.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function Mc(s,t){let e={},n=new AbortController,o=n.signal,{state:i,createEffect:r}=Pc(o),a=new Map;Qn(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Qn(i,t),Qn(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Yd,isRtl:!1,currentGroupIndex:0,groups:ii,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=_=>{s.getElementById(_).focus()},d=_=>s.getElementById(`emo-${_.id}`),u=(_,L)=>{e.rootElement.dispatchEvent(new CustomEvent(_,{detail:L,bubbles:!0,composed:!0}))},c=(_,L)=>_.id===L.id,p=(_,L)=>{let{category:g,emojis:M}=_,{category:R,emojis:$}=L;return g!==R?!1:di(M,$,c)},h=_=>{di(i.currentEmojis,_,c)||(i.currentEmojis=_)},m=_=>{i.searchMode!==_&&(i.searchMode=_)},v=_=>{di(i.currentEmojisWithCategories,_,p)||(i.currentEmojisWithCategories=_)},w=(_,L)=>L&&_.skins&&_.skins[L]||_.unicode,y={labelWithSkin:(_,L)=>uc([_.name||w(_,L),_.annotation,..._.shortcodes||ci].filter(Boolean)).join(", "),titleForEmoji:_=>_.annotation||(_.shortcodes||ci).join(", "),unicodeWithSkin:w},I={onClickSkinToneButton:Ue,onEmojiClick:Fe,onNavClick:Z,onNavKeydown:be,onSearchKeydown:U,onSkinToneOptionsClick:Ae,onSkinToneOptionsFocusOut:Ee,onSkinToneOptionsKeydown:pe,onSkinToneOptionsKeyup:Me,onSearchInput:Se},K={calculateEmojiGridStyle:A,updateOnIntersection:x},J=!0;r(()=>{Cc(s,i,y,I,K,e,o,a,J),J=!1}),i.emojiVersion||ri().then(_=>{_||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function _(){let L=!1,g=setTimeout(()=>{L=!0,i.message=i.i18n.loadingMessage},Vd);try{await i.database.ready(),i.databaseLoaded=!0}catch(M){console.error(M),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(g),L&&(L=!1,i.message="")}}i.database&&_()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Rr};`}),r(()=>{i.customEmoji&&i.database&&T()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==hi&&(i.groups=hi):i.groups!==ii&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=ii)}),r(()=>{async function _(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}_()}),r(()=>{i.skinTones=Array(Rr).fill().map((_,L)=>rc(i.skinToneEmoji,L))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function _(){let{database:L}=i,g=(await Promise.all(Xd.map(M=>L.getEmojiByUnicodeOrName(M)))).filter(Boolean);i.defaultFavoriteEmojis=g}i.databaseLoaded&&_()});function T(){let{customEmoji:_,database:L}=i,g=_||ci;L.customEmoji!==g&&(L.customEmoji=g)}r(()=>{async function _(){T();let{database:L,defaultFavoriteEmojis:g,numColumns:M}=i,R=await L.getTopFavoriteEmoji(M),$=await V(Kr([...R,...g],j=>j.unicode||j.name).slice(0,M));i.currentFavorites=$}i.databaseLoaded&&i.defaultFavoriteEmojis&&_()});function A(_){dc(_,o,()=>{{let L=getComputedStyle(e.rootElement),g=parseInt(L.getPropertyValue("--num-columns"),10),M=L.getPropertyValue("direction")==="rtl";i.numColumns=g,i.isRtl=M}})}function x(_){Ac(_,o,L=>{for(let{target:g,isIntersecting:M}of L)g.classList.toggle("onscreen",M)})}r(()=>{async function _(){let{searchText:L,currentGroup:g,databaseLoaded:M,customEmoji:R}=i;if(!M)i.currentEmojis=[],i.searchMode=!1;else if(L.length>=Kd){let $=await X(L);i.searchText===L&&(h($),m(!0))}else{let{id:$}=g;if($!==-1||R&&R.length){let j=await Q($);i.currentGroup.id===$&&(h(j),m(!1))}}}_()});let P=()=>{Zn(()=>pc(e.tabpanelElement))};r(()=>{let{currentEmojis:_,emojiVersion:L}=i,g=_.filter(M=>M.unicode).filter(M=>Or(M)&&!ui.has(M.unicode));if(!L&&g.length)h(_),Zn(()=>E(g));else{let M=L?_:_.filter(D);h(M),P()}});function E(_){hc(_,e.baselineEmoji,d)?P():i.currentEmojis=[...i.currentEmojis]}function D(_){return!_.unicode||!Or(_)||ui.get(_.unicode)}async function H(_){let L=i.emojiVersion||await ri();return _.filter(({version:g})=>!g||g<=L)}async function V(_){return ac(_,i.emojiVersion||await ri())}async function Q(_){let L=_===-1?i.customEmoji:await i.database.getEmojiByGroup(_);return V(await H(L))}async function X(_){return V(await H(await i.database.getEmojiBySearchQuery(_)))}r(()=>{}),r(()=>{function _(){let{searchMode:g,currentEmojis:M}=i;if(g)return[{category:"",emojis:M}];let R=new Map;for(let $ of M){let j=$.category||"",z=R.get(j);z||(z=[],R.set(j,z)),z.push($)}return[...R.entries()].map(([$,j])=>({category:$,emojis:j})).sort(($,j)=>i.customCategorySorting($.category,j.category))}let L=_();v(L)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:_}=i;Ur(()=>{i.searchText=(_||"").trim(),i.activeSearchItem=-1})});function U(_){if(!i.searchMode||!i.currentEmojis.length)return;let L=g=>{He(_),i.activeSearchItem=ai(g,i.activeSearchItem,i.currentEmojis)};switch(_.key){case"ArrowDown":return L(!1);case"ArrowUp":return L(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return He(_),Ie(i.currentEmojis[i.activeSearchItem].id)}}function Z(_){let{target:L}=_,g=L.closest(".nav-button");if(!g)return;let M=parseInt(g.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(R=>R.id===M)}function be(_){let{target:L,key:g}=_,M=R=>{R&&(He(_),R.focus())};switch(g){case"ArrowLeft":return M(L.previousElementSibling);case"ArrowRight":return M(L.nextElementSibling);case"Home":return M(L.parentElement.firstElementChild);case"End":return M(L.parentElement.lastElementChild)}}async function Ce(_){let L=await i.database.getEmojiByUnicodeOrName(_),g=[...i.currentEmojis,...i.currentFavorites].find(R=>R.id===_),M=g.unicode&&w(g,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(_),{emoji:L,skinTone:i.currentSkinTone,...M&&{unicode:M},...g.name&&{name:g.name}}}async function Ie(_){let L=Ce(_);u("emoji-click-sync",L),u("emoji-click",await L)}function Fe(_){let{target:L}=_;if(!L.classList.contains("emoji"))return;He(_);let g=L.id.substring(4);Ie(g)}function te(_){i.currentSkinTone=_,i.skinTonePickerExpanded=!1,l("skintone-button"),u("skin-tone-change",{skinTone:_}),i.database.setPreferredSkinTone(_)}function Ae(_){let{target:{id:L}}=_,g=L&&L.match(/^skintone-(\d)/);if(!g)return;He(_);let M=parseInt(g[1],10);te(M)}function Ue(_){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(He(_),Zn(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function pe(_){if(!i.skinTonePickerExpanded)return;let L=async g=>{He(_),i.activeSkinTone=g};switch(_.key){case"ArrowUp":return L(ai(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return L(ai(!1,i.activeSkinTone,i.skinTones));case"Home":return L(0);case"End":return L(i.skinTones.length-1);case"Enter":return He(_),te(i.activeSkinTone);case"Escape":return He(_),i.skinTonePickerExpanded=!1,l("skintone-button")}}function Me(_){if(i.skinTonePickerExpanded)switch(_.key){case" ":return He(_),te(i.activeSkinTone)}}async function Ee(_){let{relatedTarget:L}=_;(!L||L.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Se(_){i.rawSearchText=_.target.value}return{$set(_){Qn(i,_)},$destroy(){n.abort()}}}function Fr(s){s instanceof bt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var hi,ii,Kd,Rr,Ur,Gd,Vd,qd,Yd,Xd,Wr,Jd,Ir,Qd,oi,ri,ui,tc,nc,sc,ic,oc,Zn,lc,cc,li,mt,gc,mc,bc,vc,es,Hr,ci,Qn,Sc,Lc,Dc,Rc,Gr,Oc,bt,Vr,qr=is(()=>{si();hi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),ii=hi.slice(1),Kd=2,Rr=6,Ur=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;Gd={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},Vd=1e3,qd="🖐️",Yd=8,Xd=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Wr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Jd=(s,t)=>s<t?-1:s>t?1:0,Ir=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${Wr}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},Qd=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};ri=()=>(oi||(oi=new Promise(s=>Ur(()=>s(ec())))),oi),ui=new Map,tc="️",nc="\uD83C",sc="‍",ic=127995,oc=57339;Zn=requestAnimationFrame,lc=typeof ResizeObserver=="function";cc="😀";gc=new WeakMap,mc=new WeakMap,bc=Symbol("un-keyed"),vc="replaceChildren"in Element.prototype;es=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Hr=new WeakMap;ci=[],{assign:Qn}=Object;Sc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Lc="en",Dc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Rc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Gr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Oc=`:host{--emoji-font-family:${Wr}}`,bt=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Rc+Oc,this.shadowRoot.appendChild(e),this._ctx={locale:Lc,dataSource:Sc,skinToneEmoji:qd,customCategorySorting:Jd,customEmoji:null,i18n:Dc,emojiVersion:null,...t};for(let n of Gr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Fr(this),this._cmp||(this._cmp=Mc(this.shadowRoot,this._ctx))}disconnectedCallback(){Fr(this),es(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new Ot({locale:t,dataSource:e}))}_dbFlush(){es(()=>this._dbCreate())}},Vr={};for(let s of Gr)Vr[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties(bt.prototype,Vr);customElements.get("emoji-picker")||customElements.define("emoji-picker",bt)});var Yr={};Oa(Yr,{Database:()=>Ot,Picker:()=>bt});var Xr=is(()=>{qr();si()});function Ti(s){return{type:"auth",access_token:s}}function _i(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function Ei(s){let t={type:"subscribe_events"};return s&&(t.event_type=s),t}function os(s){return{type:"unsubscribe_events",subscription:s}}function Ci(){return{type:"ping"}}function Pi(s,t){return{type:"result",success:!1,error:{code:s,message:t}}}function Mi(s){let t={},e=s.split("&");for(let n=0;n<e.length;n++){let o=e[n].split("="),i=decodeURIComponent(o[0]),r=o.length>1?decodeURIComponent(o[1]):void 0;t[i]=r}return t}var Si=(s,t,e,n)=>{let[o,i,r]=s.split(".",3);return Number(o)>t||Number(o)===t&&(n===void 0?Number(i)>=e:Number(i)>e)||n!==void 0&&Number(o)===t&&Number(i)===e&&Number(r)>=n};var bn=!1,Ba="auth_required",Na="auth_invalid",ja="auth_ok";function Di(s){if(!s.auth)throw 4;let t=s.auth,e=t.expired?t.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,n=t.wsUrl;bn&&console.log("[Auth phase] Initializing",n);function o(i,r,a){bn&&console.log("[Auth Phase] New connection",n);let l=new WebSocket(n),d=!1,u=()=>{if(l.removeEventListener("close",u),d){a(2);return}if(i===0){a(1);return}let h=i===-1?-1:i-1;setTimeout(()=>o(h,r,a),1e3)},c=async h=>{try{t.expired&&await(e||t.refreshAccessToken()),l.send(JSON.stringify(Ti(t.accessToken)))}catch(m){d=m===2,l.close()}},p=async h=>{let m=JSON.parse(h.data);switch(bn&&console.log("[Auth phase] Received",m),m.type){case Na:d=!0,l.close();break;case ja:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",u),l.removeEventListener("error",u),l.haVersion=m.ha_version,Si(l.haVersion,2022,9)&&l.send(JSON.stringify(_i())),r(l);break;default:bn&&m.type!==Ba&&console.warn("[Auth phase] Unhandled message",m)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",u),l.addEventListener("error",u)}return new Promise((i,r)=>o(s.setupRetry,i,r))}var zt=!1,vn=class{constructor(t,e){this._handleMessage=n=>{let o=JSON.parse(n.data);Array.isArray(o)||(o=[o]),o.forEach(i=>{zt&&console.log("Received",i);let r=this.commands.get(i.id);switch(i.type){case"event":r?r.callback(i.event):(console.warn(`Received event for unknown subscription ${i.id}. Unsubscribing.`),this.sendMessagePromise(os(i.id)).catch(a=>{zt&&console.warn(` Error unsubsribing from unknown subscription ${i.id}`,a)}));break;case"result":r&&(i.success?(r.resolve(i.result),"subscribe"in r||this.commands.delete(i.id)):(r.reject(i.error),this.commands.delete(i.id)));break;case"pong":r?(r.resolve(),this.commands.delete(i.id)):console.warn(`Received unknown pong response ${i.id}`);break;default:zt&&console.warn("Unhandled message",i)}})},this._handleClose=async()=>{let n=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,n.forEach(r=>{"subscribe"in r||r.reject(Pi(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let o=Object.assign(Object.assign({},this.options),{setupRetry:0}),i=r=>{setTimeout(async()=>{if(!this.closeRequested){zt&&console.log("Trying to reconnect");try{let a=await o.createSocket(o);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):i(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),i(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(t)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(t){this.socket=t,this.haVersion=t.haVersion,t.addEventListener("message",this._handleMessage),t.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(o=>{"subscribe"in o&&o.subscribe&&o.subscribe().then(i=>{o.unsubscribe=i,o.resolve()})}));let n=this._queuedMessages;if(n){this._queuedMessages=void 0;for(let o of n)o.resolve()}this.fireEvent("ready")}addEventListener(t,e){let n=this.eventListeners.get(t);n||(n=[],this.eventListeners.set(t,n)),n.push(e)}removeEventListener(t,e){let n=this.eventListeners.get(t);if(!n)return;let o=n.indexOf(e);o!==-1&&n.splice(o,1)}fireEvent(t,e){(this.eventListeners.get(t)||[]).forEach(n=>n(this,e))}suspendReconnectUntil(t){this.suspendReconnectPromise=t}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(t=!1){if(this.socket){if(!t){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(t,e){return this.subscribeMessage(t,Ei(e))}ping(){return this.sendMessagePromise(Ci())}sendMessage(t,e){if(!this.connected)throw 3;if(zt&&console.log("Sending",t),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(t)});return}e||(e=this._genCmdId()),t.id=e,this.socket.send(JSON.stringify(t))}sendMessagePromise(t){return new Promise((e,n)=>{if(this._queuedMessages){this._queuedMessages.push({reject:n,resolve:async()=>{try{e(await this.sendMessagePromise(t))}catch(i){n(i)}}});return}let o=this._genCmdId();this.commands.set(o,{resolve:e,reject:n}),this.sendMessage(t,o)})}async subscribeMessage(t,e,n){if(this._queuedMessages&&await new Promise((i,r)=>{this._queuedMessages.push({resolve:i,reject:r})}),n?.preCheck&&!await n.preCheck())throw new Error("Pre-check failed");let o;return await new Promise((i,r)=>{let a=this._genCmdId();o={resolve:i,reject:r,callback:t,subscribe:n?.resubscribe!==!1?()=>this.subscribeMessage(t,e,n):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(os(a)),this.commands.delete(a)}},this.commands.set(a,o);try{this.sendMessage(e,a)}catch{}}),()=>o.unsubscribe()}_genCmdId(){return++this.commandId}};var za=()=>`${location.protocol}//${location.host}/`,Ha=s=>s*1e3+Date.now();function Fa(){let{protocol:s,host:t,pathname:e,search:n}=location;return`${s}//${t}${e}${n}`}function Ua(s,t,e,n){let o=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return t!==null&&(o+=`&client_id=${encodeURIComponent(t)}`),n&&(o+=`&state=${encodeURIComponent(n)}`),o}function Wa(s,t,e,n){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=Ua(s,t,e,n)}async function Ii(s,t,e){let n=typeof location<"u"&&location;if(n&&n.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let o=new FormData;t!==null&&o.append("client_id",t),Object.keys(e).forEach(a=>{o.append(a,e[a])});let i=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:o});if(!i.ok)throw i.status===400||i.status===403?2:new Error("Unable to fetch tokens");let r=await i.json();return r.hassUrl=s,r.clientId=t,r.expires=Ha(r.expires_in),r}function Oi(s,t,e){return Ii(s,t,{code:e,grant_type:"authorization_code"})}function Ka(s){return btoa(JSON.stringify(s))}function Ga(s){return JSON.parse(atob(s))}var rs=class{constructor(t,e){this.data=t,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let t=await Ii(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});t.refresh_token=this.data.refresh_token,this.data=t,this._saveTokens&&this._saveTokens(t)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let t=new FormData;t.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:t}),this._saveTokens&&this._saveTokens(null)}};async function Bi(s={}){let t,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let n=s.clientId!==void 0?s.clientId:za(),o=s.limitHassInstance===!0;if(s.authCode&&e&&(t=await Oi(e,n,s.authCode),s.saveTokens&&s.saveTokens(t)),!t){let i=Mi(location.search.substr(1));if("auth_callback"in i){let r=Ga(i.state);if(o&&(r.hassUrl!==e||r.clientId!==n))throw 6;t=await Oi(r.hassUrl,r.clientId,i.code),s.saveTokens&&s.saveTokens(t)}}if(!t&&s.loadTokens&&(t=await s.loadTokens()),t&&(e===void 0||t.hassUrl===e))return new rs(t,s.saveTokens);if(e===void 0)throw 4;return Wa(e,n,s.redirectUrl||Fa(),Ka({hassUrl:e,clientId:n})),new Promise(()=>{})}async function Ni(s){let t=Object.assign({setupRetry:0,createSocket:Di},s),e=await t.createSocket(t);return new vn(e,t)}function W(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function We(s){let t=Math.floor(Math.round(s)/60)%24;return`${W(s)} ${t<12?"AM":"PM"}`}function zi(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function wt(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function yn(s){return s?`${wt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function as(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var Va=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),qa=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),Ya=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),Xa=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Ht(s){return new Date(`${s}T12:00:00Z`)}function Oe(s){let t=Ht(s);return`${Va.format(t)}, ${Ya.format(t)}`}function $t(s){return Xa.format(Ht(s))}function he(s){return qa.format(Ht(s))}function Be(s,t){return Math.round((Ht(t).getTime()-Ht(s).getTime())/864e5)}function Ft(s,t=new Date){let e=Ja(s);if(!e)return Ft("UTC",t);let n=e.formatToParts(t),o=i=>n.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var ji=new Map;function Ja(s){let t=ji.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return ji.set(s,t),t}function ls(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let o=Ft(e,s),i=Ft(e,t).date;return o.date===i?`at ${We(o.minutes)}`:`on ${he(o.date)} at ${We(o.minutes)}`}var re=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function Ui(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Wi(s){let t=(s??"").trim(),e=o=>{let i=o.exec(t);return i?(t=t.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var Xe="mydashlight",Qa=7,ds=3e4,Hi=3e4;function xn(s){if(s instanceof re)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new re(String(t.code??"error"),t.message)}return typeof s=="number"?new re("connection_lost","Lost the connection to Home Assistant."):new re("error",String(s))}function Fi(s,t){return new Promise((e,n)=>{let o=setTimeout(()=>n(new re("timeout","Home Assistant didn’t answer.")),t);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),n(i)})})}var Ut=class{constructor(t,e,n,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.type=e,this.onMessage=n,this.onFailed=o,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},wn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new re("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new Ut(this.conn,`${Xe}/rides/subscribe`,t=>{t.plan?this.emit(t.plan):this.fail(new re("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},ds),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await Fi(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_plan",service_data:{days:Qa},return_response:!0}),Hi);this.emit(t.response)}catch(t){this.fail(xn(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e})}catch(n){throw xn(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e,return_response:!0})}catch(o){throw xn(o)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,o,i){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:o,alike:i}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,o,i){return this.call("set_ride",i===void 0?{event:t,side:e,driver:n,scope:o}:{event:t,side:e,driver:n,scope:o,stay:i})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:as(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:as(e),scope:n})}setTakeAlong(t,e,n,o="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:o})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,o,i){return this.call("set_people",{event:t,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:n,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(t){let e=!1,n=!1,o=async()=>{try{let a=await Fi(this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:"get_chores",service_data:{},return_response:!0}),Hi);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},i=new Ut(this.conn,`${Xe}/chores/subscribe`,a=>{e||(n=!0,t(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},ds);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(t){let e=!1,n=!1,o=new Ut(this.conn,`${Xe}/lunch/subscribe`,r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});o.open();let i=setInterval(()=>{o.live||o.open()},ds);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,o){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:o})}async setChoreDone(t,e,n,o){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:Xe,service:t,service_data:e})}catch(n){throw xn(n)}}};var $n=globalThis,kn=$n.ShadowRoot&&($n.ShadyCSS===void 0||$n.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,cs=Symbol(),Ki=new WeakMap,Wt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==cs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(kn&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=Ki.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Ki.set(e,t))}return t}toString(){return this.cssText}},Gi=s=>new Wt(typeof s=="string"?s:s+"",void 0,cs),nt=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,o,i)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Wt(e,s,cs)},Vi=(s,t)=>{if(kn)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=$n.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,s.appendChild(n)}},hs=kn?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return Gi(e)})(s):s;var{is:Za,defineProperty:el,getOwnPropertyDescriptor:tl,getOwnPropertyNames:nl,getOwnPropertySymbols:sl,getPrototypeOf:il}=Object,Tn=globalThis,qi=Tn.trustedTypes,ol=qi?qi.emptyScript:"",rl=Tn.reactiveElementPolyfillSupport,Kt=(s,t)=>s,us={toAttribute(s,t){switch(t){case Boolean:s=s?ol:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Xi=(s,t)=>!Za(s,t),Yi={attribute:!0,type:String,converter:us,reflect:!1,useDefault:!1,hasChanged:Xi};Symbol.metadata??=Symbol("metadata"),Tn.litPropertyMetadata??=new WeakMap;var Ke=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Yi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&el(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:i}=tl(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Yi}static _$Ei(){if(this.hasOwnProperty(Kt("elementProperties")))return;let t=il(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Kt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Kt("properties"))){let e=this.properties,n=[...nl(e),...sl(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(hs(o))}else t!==void 0&&e.push(hs(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Vi(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:us).toAttribute(e,n.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:us;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(t,e,n,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??Xi)(i,e)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:i},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ke.elementStyles=[],Ke.shadowRootOptions={mode:"open"},Ke[Kt("elementProperties")]=new Map,Ke[Kt("finalized")]=new Map,rl?.({ReactiveElement:Ke}),(Tn.reactiveElementVersions??=[]).push("2.1.2");var fs=globalThis,Ji=s=>s,_n=fs.trustedTypes,Qi=_n?_n.createPolicy("lit-html",{createHTML:s=>s}):void 0,gs="$lit$",Ge=`lit$${Math.random().toFixed(9).slice(2)}$`,ms="?"+Ge,al=`<${ms}>`,ot=document,Vt=()=>ot.createComment(""),qt=s=>s===null||typeof s!="object"&&typeof s!="function",bs=Array.isArray,io=s=>bs(s)||typeof s?.[Symbol.iterator]=="function",ps=`[ 	
\f\r]`,Gt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zi=/-->/g,eo=/>/g,st=RegExp(`>|${ps}(?:([^\\s"'>=/]+)(${ps}*=${ps}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),to=/'/g,no=/"/g,oo=/^(?:script|style|textarea|title)$/i,vs=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),f=vs(1),le=vs(2),tu=vs(3),Ve=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),so=new WeakMap,it=ot.createTreeWalker(ot,129);function ro(s,t){if(!bs(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qi!==void 0?Qi.createHTML(t):t}var ao=(s,t)=>{let e=s.length-1,n=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Gt;for(let a=0;a<e;a++){let l=s[a],d,u,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,u=r.exec(l),u!==null);)p=r.lastIndex,r===Gt?u[1]==="!--"?r=Zi:u[1]!==void 0?r=eo:u[2]!==void 0?(oo.test(u[2])&&(o=RegExp("</"+u[2],"g")),r=st):u[3]!==void 0&&(r=st):r===st?u[0]===">"?(r=o??Gt,c=-1):u[1]===void 0?c=-2:(c=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?st:u[3]==='"'?no:to):r===no||r===to?r=st:r===Zi||r===eo?r=Gt:(r=st,o=void 0);let h=r===st&&s[a+1].startsWith("/>")?" ":"";i+=r===Gt?l+al:c>=0?(n.push(d),l.slice(0,c)+gs+l.slice(c)+Ge+h):l+Ge+(c===-2?a:h)}return[ro(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Yt=class s{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let i=0,r=0,a=t.length-1,l=this.parts,[d,u]=ao(t,e);if(this.el=s.createElement(d,n),it.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=it.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(gs)){let p=u[r++],h=o.getAttribute(c).split(Ge),m=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:m[2],strings:h,ctor:m[1]==="."?Cn:m[1]==="?"?Pn:m[1]==="@"?An:at}),o.removeAttribute(c)}else c.startsWith(Ge)&&(l.push({type:6,index:i}),o.removeAttribute(c));if(oo.test(o.tagName)){let c=o.textContent.split(Ge),p=c.length-1;if(p>0){o.textContent=_n?_n.emptyScript:"";for(let h=0;h<p;h++)o.append(c[h],Vt()),it.nextNode(),l.push({type:2,index:++i});o.append(c[p],Vt())}}}else if(o.nodeType===8)if(o.data===ms)l.push({type:2,index:i});else{let c=-1;for(;(c=o.data.indexOf(Ge,c+1))!==-1;)l.push({type:7,index:i}),c+=Ge.length-1}i++}}static createElement(t,e){let n=ot.createElement("template");return n.innerHTML=t,n}};function rt(s,t,e=s,n){if(t===Ve)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,i=qt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=rt(s,o._$AS(s,t.values),o,n)),t}var En=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??ot).importNode(e,!0);it.currentNode=o;let i=it.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new kt(i,i.nextSibling,this,t):l.type===1?d=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(d=new Mn(i,this,t)),this._$AV.push(d),l=n[++a]}r!==l?.index&&(i=it.nextNode(),r++)}return it.currentNode=ot,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},kt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=rt(this,t,e),qt(t)?t===k||t==null||t===""?(this._$AH!==k&&this._$AR(),this._$AH=k):t!==this._$AH&&t!==Ve&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):io(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==k&&qt(this._$AH)?this._$AA.nextSibling.data=t:this.T(ot.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Yt.createElement(ro(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new En(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(t){let e=so.get(t.strings);return e===void 0&&so.set(t.strings,e=new Yt(t)),e}k(t){bs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let i of t)o===e.length?e.push(n=new s(this.O(Vt()),this.O(Vt()),this,this.options)):n=e[o],n._$AI(i),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=Ji(t).nextSibling;Ji(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},at=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=k}_$AI(t,e=this,n,o){let i=this.strings,r=!1;if(i===void 0)t=rt(this,t,e,0),r=!qt(t)||t!==this._$AH&&t!==Ve,r&&(this._$AH=t);else{let a=t,l,d;for(t=i[0],l=0;l<i.length-1;l++)d=rt(this,a[n+l],e,l),d===Ve&&(d=this._$AH[l]),r||=!qt(d)||d!==this._$AH[l],d===k?t=k:t!==k&&(t+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(t)}j(t){t===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Cn=class extends at{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===k?void 0:t}},Pn=class extends at{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==k)}},An=class extends at{constructor(t,e,n,o,i){super(t,e,n,o,i),this.type=5}_$AI(t,e=this){if((t=rt(this,t,e,0)??k)===Ve)return;let n=this._$AH,o=t===k&&n!==k||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==k&&(n===k||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Mn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){rt(this,t)}},lo={M:gs,P:Ge,A:ms,C:1,L:ao,R:En,D:io,V:rt,I:kt,H:at,N:Pn,U:An,B:Cn,F:Mn},ll=fs.litHtmlPolyfillSupport;ll?.(Yt,kt),(fs.litHtmlVersions??=[]).push("3.3.3");var co=(s,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let i=e?.renderBefore??null;n._$litPart$=o=new kt(t.insertBefore(Vt(),i),i,void 0,e??{})}return o._$AI(s),o};var ys=globalThis,Le=class extends Ke{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=co(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ve}};Le._$litElement$=!0,Le.finalized=!0,ys.litElementHydrateSupport?.({LitElement:Le});var dl=ys.litElementPolyfillSupport;dl?.({LitElement:Le});(ys.litElementVersions??=[]).push("4.2.2");var ho={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},uo=s=>(...t)=>({_$litDirective$:s,values:t}),Sn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:cl}=lo,po=s=>s;var fo=()=>document.createComment(""),Tt=(s,t,e)=>{let n=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=n.insertBefore(fo(),o),r=n.insertBefore(fo(),o);e=new cl(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=po(l).nextSibling;po(n).insertBefore(l,o),l=d}}}return e},Je=(s,t,e=s)=>(s._$AI(t,e),s),hl={},go=(s,t=hl)=>s._$AH=t,mo=s=>s._$AH,Ln=s=>{s._$AR(),s._$AA.remove()};var bo=(s,t,e)=>{let n=new Map;for(let o=t;o<=e;o++)n.set(s[o],o);return n},Ne=uo(class extends Sn{constructor(s){if(super(s),s.type!==ho.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let o=[],i=[],r=0;for(let a of s)o[r]=n?n(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let o=mo(s),{values:i,keys:r}=this.dt(t,e,n);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,u,c=0,p=o.length-1,h=0,m=i.length-1;for(;c<=p&&h<=m;)if(o[c]===null)c++;else if(o[p]===null)p--;else if(a[c]===r[h])l[h]=Je(o[c],i[h]),c++,h++;else if(a[p]===r[m])l[m]=Je(o[p],i[m]),p--,m--;else if(a[c]===r[m])l[m]=Je(o[c],i[m]),Tt(s,l[m+1],o[c]),c++,m--;else if(a[p]===r[h])l[h]=Je(o[p],i[h]),Tt(s,o[c],o[p]),p--,h++;else if(d===void 0&&(d=bo(r,h,m),u=bo(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=u.get(r[h]),w=v!==void 0?o[v]:null;if(w===null){let C=Tt(s,o[c]);Je(C,i[h]),l[h]=C}else l[h]=Je(w,i[h]),Tt(s,o[c],w),o[v]=null;h++}else Ln(o[p]),p--;else Ln(o[c]),c++;for(;h<=m;){let v=Tt(s,l[m+1]);Je(v,i[h]),l[h++]=v}for(;c<=p;){let v=o[c++];v!==null&&Ln(v)}return this.ut=r,go(s,l),Ve}});var Dn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function de(s){return Dn[(s%Dn.length+Dn.length)%Dn.length]}var Rn="#23272E",xs="35,39,46";function _t(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function yo(s,t,e){let n=[],o={};for(let i of s.outside?.days[t.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||t.from!=null&&i.end<=t.from)continue;let a=_t(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;n.push(ul(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:n,items:o}}function ul(s,t,e,n){let o={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function xo(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(o=>e.includes(o)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function On(s,t,e,n){return s?.outside?.days[t]?.find(o=>o.feed===e&&o.key===n)??null}function Xt(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function vo(s,t,e){let n=t?s.was_date:s.date,o=t?s.was_start:s.start,i=e?`${he(n)} `:"";return o==null?he(n):`${i}${W(o)}`}function wo(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${vo(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${vo(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function $o(s){let t=[s.date!==s.was_date?`${he(s.date)} ${s.start==null?"":W(s.start)}`.trim():s.start==null?"":W(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var ws=3,Zt=36,$s=12,In=8,ko=30,je=16,Jt=100,Ct=60,pl=120,To=44,_o=20,fl=45,gl=30,Eo=20,_s=10,Nn=30,Es=10,ml=150,bl=150,zn=1;function Ro(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??Zt}function vl(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var yl=26,Oo=4;function Ps(s,t){let e=Math.max(ml,bl/zn);return Math.ceil(Ct+Math.max(0,s-1)*_s+Nn+Math.max(0,t-1)*Es+e*(s+zn*t))}function we(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function ae(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Io(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let o=e.filter(r=>r!==n),i=we(s);return o.length&&(t.own!=null||o.some(r=>i.includes(r)))?o:null}function $e(s){return new Map(we(s).map((t,e)=>[t,de(e)]))}function xe(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function ue(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function As(s,t){return t==="none"?"Not needed":ae(s).includes(t)?ue(s,t):t}function xl(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${W(s.leave_by)}`:""}function Hn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${W(s.end)}`;if(s.end>=1440)return`From ${W(s.start)}`}return`${W(s.start)}–${W(s.end)}`}function Pt(s,t){return t.own?ue(s,t.own):xe(s,t.kid)}var ze={color:Rn,rgb:xs,ink:Rn};function Bo(s,t){return t.own?ze:$e(s).get(t.kid)??de(0)}function wl(s,t){let e=we(s);return t.along.map(n=>e.includes(n)?xe(s,n):ue(s,n))}function At(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function $l(s,t){let e=we(s),n=ae(s).filter(a=>t.includes(a)),o=e.filter(a=>t.includes(a)),i=e.length>1&&o.length===e.length;if(i&&n.length===ae(s).length)return"Everyone";let r=[...n.map(a=>ue(s,a)),...i?["the kids"]:o.map(a=>xe(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function kl(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function jn(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function ks(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(jn(t,n.from)),e.push(jn(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(jn(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Tl(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],o=-1/0,i=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=o&&(i(),o=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),t}function _l(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.t)return o.t===n.t?n.y:Math.round(n.y+(t-n.t)/(o.t-n.t)*(o.y-n.y))}return s[s.length-1].y}function El(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],o=s[e+1];if(t<=o.y)return o.y===n.y?n.t:n.t+(t-n.y)/(o.y-n.y)*(o.t-n.t)}return s[s.length-1].t}function No(s,t){return _l(s.anchors,t)}function Ms(s,t){return El(s.anchors,t)}function Cl(s,t){let e=we(s),n=ae(s),o=Math.max(t,Ps(e.length,n.length)),r=(o-Ct-Math.max(0,e.length-1)*_s-Nn-Math.max(0,n.length-1)*Es)/(e.length+zn*n.length||1),a=Math.floor(r),l=Math.floor(r*zn),d=s.whole_week??s.days,u=new Map;for(let v of d)for(let w of v.events)for(let C of w.own?w.along:[w.kid]){let b=u.get(C)??[];b.some(y=>y.event_id===w.event_id&&y.calendar_id===w.calendar_id)||b.push(w),u.set(C,b)}let c=$e(s),p=[],h=Ct;e.forEach((v,w)=>{let C=u.get(v)??[],b=s.days.some(y=>y.events.some(I=>I.kid===v&&(I.sides.includes("drop")&&I.drop===""||I.sides.includes("pick")&&I.pick==="")));p.push({id:v,kind:"kid",x:h,w:a,name:xe(s,v),dot:c.get(v).color,rgb:c.get(v).rgb,sub:b?"Needs a ride":`${C.length} this week`,subWarn:b}),h+=a+(w<e.length-1?_s:0)});let m=h+Nn/2;return h+=Nn,n.forEach((v,w)=>{let C=0,b=0;for(let y of d){let I=y.drivers[v];I&&(C+=I.outings.length,b+=I.drive??0)}p.push({id:v,kind:"driver",x:h,w:l,name:ue(s,v),dot:Rn,rgb:xs,sub:`${C} ${C===1?"trip":"trips"} this week · ${wt(b)} driving`,subWarn:!1}),h+=l+(w<n.length-1?Es:0)}),{columns:p,sepX:m,width:o}}function Pl(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(t.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Co(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${W(s.start)}`:e||!t?`${s.title} until ${W(s.end)}`:`${s.title} ${W(s.start)}–${W(s.end)}`}function Ss(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Ls(s,t){let e=Be(t,s);return e===0?"Today":e===1?"Tomorrow":""}function ye(s,t=0){return s==null||!Number.isFinite(s)?t:s}var Cs=null;function jo(s){Cs=s}var Bn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',dt={title:`800 14.5px ${Bn}`,time:`400 12px ${Bn}`,line:`600 12px ${Bn}`,stop:`400 12px ${Bn}`};function Al(s,t,e){let n=Math.max(8,Math.floor(t/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=n?i+=1+a:(o++,i=a);i>n;)o++,i-=n}return o}function Ml(s,t,e,n){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=n(l,e);if(d==null)return null;if(d<=t){r=l;continue}r&&i++;let u=n(a,e);if(u==null)return null;u>t&&(i+=Math.ceil(u/t)-1),r=a}return i}function Et(s,t,e=7,n){if(n&&Cs){let o=Ml(s,t-.5,n,Cs);if(o!=null)return o}return Al(s,t,e)}var zo=25,Sl=15,Ho=3;function Po(s){return Math.max(0,Math.min(Ho,Math.floor((s-zo)/Sl)))}var Ll=zo+2,Ao=20;function Mo(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function Ts(s,t,e,n){let o=t.drivers[e],i=o?.home;if(!i)return s;let r=n==null?void 0:o.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var Qt="🚗";function So(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var Lo={muted:0,normal:1,pending:2,problem:3};function Dl(s){let{drop:t,pick:e}=s,n=t?So(t.text,"drop"):null,o=e?So(e.text,"pick"):null;if(t&&!n||e&&!o||!n&&!o)return s;let i=[t,e].reduce((l,d)=>d&&(Lo[d.tone]??1)>(Lo[l]??1)?d.tone:l,(t??e).tone);if(n==="needed"&&o==="needed")return{drop:{text:`${Qt} No rides yet`,tone:i},pick:null};if(n&&o&&n!=="needed"&&o!=="needed"&&n.who===o.who&&!n.extra&&!o.extra){let l=`${Qt} ${n.who}${n.stays?" stays":""}`;return!n.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!n.at||!o.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${Qt} ${a.join(" · ")}`,tone:i},pick:null}}function Rl(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Ol=5,Il=13;function Bl(s,t,e={}){let n=e.clash?4:2,o=t-n-13-9,i=n+2*Ol;i+=Et(s.title,o-(e.noted?Il:0),9,dt.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+Et(r,o,6.6,s.inline?dt.line:dt.time)*16,s.drop&&!s.inline&&(i+=1+Et(s.drop.text,o,7,dt.line)*16),s.pick&&(i+=2+Et(s.pick.text,o,7,dt.line)*16),s.flag&&(i+=2+Et(s.flag.text,o,7,dt.line)*16),Math.ceil(i)+1}function Do(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function Nl(s,t){let e=s.reduce((n,o)=>n+Et(o,t-20,7,dt.stop),0);return 28+s.length+e*16+1}function Fo(s,t,e,n){let o=t==="compact",{columns:i,sepX:r,width:a}=Cl(s,e),l=new Map(i.map(b=>[b.id,b])),d=we(s),u=ae(s),c=[...d,...u],p=$e(s),h=kl(s),m=b=>xe(s,b),v=b=>ue(s,b),w={mode:t,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},C=0;return s.days.forEach((b,y)=>{let I=y*1440,K=yo(s,b,d),J=K.events.length?{...b,events:[...b.events,...K.events],kids:Object.fromEntries([...new Set([...Object.keys(b.kids),...Object.keys(K.items)])].map(g=>[g,{name:b.kids[g]?.name??xe(s,g),items:[...b.kids[g]?.items??[],...K.items[g]??[]]}]))}:b,T=new Map(J.events.map(g=>[g.id,g])),A=g=>g&&T.has(g)?{day:b.date,event:g}:null,x=Ss(b),P=b.events.length,E=Ls(b.date,n.date),D=Oe(b.date),H=(P?`${P} ${P===1?"activity":"activities"}${b.done?" left":""}`:b.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),V=Gl(s,b,p,a,a-vl(D,E,H));w.dayHeads.push({date:b.date,y:C,label:D,tag:E,sub:H,warn:x>0,h:Zt+(V&&V.h?V.h+Oo+2:0),allDay:V?.chips??[],inline:V?.inline??0}),w.anchors.push({t:I,y:C});let Q=w.dayHeads[w.dayHeads.length-1],X=C+Q.h+$s,U=u.flatMap(g=>b.drivers[g]?.outings??[]);if(!P&&!U.length&&!K.events.length){w.empties.push({key:b.date,y:X,text:b.done?"Nothing else today":"Nothing planned"}),C=X+40,w.anchors.push({t:I+1439,y:C});return}let Z=(g,M,R=g.kid)=>{let $=!!g.own&&R===g.own,j=!!g.own&&R!==g.own,z=$?v(R):m(R),B=j?{drop:{text:`${M?`${Qt} `:""}With ${v(g.own)}`,tone:g.attending===!1?"muted":"normal"},pick:null}:M&&!g.own&&!g.outside?Dl(g.lines):g.lines,ne=$?wl(s,g):[],F=(g.takes!=null?`${g.takes} min, any time ${W(g.start)}–${W(g.end)}`:Hn(g)+(g.arrive_by!=null?` · arrive ${W(g.arrive_by)}`:"")+xl(g))+(ne.length?` · with ${At(ne)}`:""),fe=Xt(s,g);return{who:z,mine:$,title:g.outside?g.title:Pl(g.title,z),time:F,drop:B.drop,pick:B.pick,inline:M&&Rl(B,g.attending===!1),flag:fe?wo(fe):null}},be=(g,M,R,$)=>Bl(Z(g,!0,R),M,{noted:!!g.notes,clash:$}),Ce=(g,M,R,$,j,z,B,ne=g.kid)=>{let F=Z(g,B,ne),fe=F.mine?ze:p.get(ne)??de(0),se=F.who,S={drop:F.drop,pick:F.pick};return{key:`${b.date}|card|${g.id}`+(g.own?`|${ne}`:""),x:M,y:R,w:$,h:j,target:{day:b.date,event:g.id},event:g,color:fe,kidName:se,clash:z,stayed:!g.own&&g.stay&&u.includes(g.drop),skipped:g.attending===!1,title:F.title,time:F.time,drop:S.drop,pick:S.pick,showDrop:!!S.drop&&(B||j>=56),showPick:!!S.pick&&(B||j>=74),wrap:B,inline:F.inline,flag:F.flag??null,outside:!!g.outside,aria:`${se}, ${g.title} ${g.takes!=null?`any time from ${W(g.start)} to ${W(g.end)}`:Hn(g).replace("–"," to ")}. `+(g.attending===!1&&!S.drop?"Not attending. ":"")+[S.drop,S.pick].filter(ee=>!!ee).map(ee=>ee.text).join(". ")}},Ie=g=>{let M=b.rides[g];return M?(b.drivers[M.driver]?.segments??[]).filter($=>$.type!=="home"&&$.kids.includes(M.kid)&&ye($.start)>=ye(M.start)&&ye($.end)<=ye(M.end)):[]},Fe=g=>{let M=b.rides[g];if(!M)return null;let R=M.serves.find($=>T.get($)?.kid===M.kid);return A(R??M.serves[0])},te=(g,M)=>{if(M.event)return M;let R=b.events.find($=>$.own&&$.own!==g&&$.along.includes(g)&&$.title===M.title);return R?{...M,title:`${M.title} with ${v(R.own)}`}:M},Ae=g=>{if(g.takes==null)return[g.start,g.end];let M=g.planned??g.start;return[M,M+g.takes]},Ue=new Map;for(let g of b.issues)g.level!=="problem"||!g.event||(g.kind==="late"&&Ue.set(g.event,`${Math.round(ye(g.minutes))} min late`),g.kind==="waiting"&&Ue.set(`${g.event}|pick`,`Waits ${Math.round(ye(g.minutes))} min`));if(!o){let g=1/0,M=-1/0;for(let S of J.events)S.start<=0&&S.end>=1440||(S.start>0?g=Math.min(g,S.start-20,S.arrive_by!=null?S.arrive_by-10:1/0):g=Math.min(g,S.end-30),S.end<1440?M=Math.max(M,S.end+20):M=Math.max(M,S.start+30));for(let S of U)S.start!=null&&(g=Math.min(g,S.start)),S.end!=null&&(M=Math.max(M,S.end));let R=b.from;R!=null&&Number.isFinite(g)&&g<R+60?g=R-15:b.date===n.date&&Number.isFinite(g)&&n.minutes>g-60&&n.minutes<M&&(g=Math.min(g,n.minutes-15));let $=Number.isFinite(g)?Math.floor((g-5)/30)*30:900,j=Math.max(Number.isFinite(M)?Math.ceil((M+5)/30)*30:960,$+60),z=S=>R!=null&&ye(S)<=$,B=S=>R!=null&&ye(S)<$,ne=zl(jl(J,u,Ae,b.date===n.date?n.minutes:null),$,j),F=S=>Math.round(X+Hl(Math.max($,Math.min(j,S))-$,ne,$));w.anchors.push({t:I+$,y:F($)});for(let S of ne)w.anchors.push({t:I+S.from,y:F(S.from)},{t:I+S.to,y:F(S.to)}),w.folds.push({key:`${b.date}|fold|${S.from}`,y:F(S.from),h:F(S.to)-F(S.from),from:S.from,to:S.to,label:Fl(S.to-S.from)});w.anchors.push({t:I+j,y:F(j)});let fe=(S,ee)=>ne.some(q=>ee?S>=q.from&&S<=q.to:S>q.from&&S<q.to);for(let S of d){let ee=l.get(S),q=p.get(S),Re=(J.kids[S]?.items??[]).filter(O=>O.start!=null&&O.end!=null&&!z(O.end)).map(O=>({item:O,s:ye(O.start),en:ye(O.end)})),ke=[];for(let O of Tl(Re)){let G=ee.w/O.cols,Y=Math.round(ee.x+O.col*G),ie=Math.round(G-(O.cols>1?4:0)),ge=F(O.s),oe=O.item;if(oe.type==="act"){let Pe=T.get(oe.event??"");if(!Pe)continue;let mn=Math.max(30,F(O.en)-ge),yt=Ce(Pe,Y,ge,ie,mn,oe.clash,!1,S);if(yt.layer=Jt,yt.cut=B(O.s),w.cards.push(yt),Pe.arrive_by!=null&&Pe.start-Pe.arrive_by>=5&&!yt.cut){let ss=F(Pe.arrive_by),ki={key:`${b.date}|prep|${Pe.id}`,x:Y,y:ss,w:ie,h:ge-ss+je,color:q,label:`Arrive by ${W(Pe.arrive_by)}`,layer:Jt-1};w.preps.push(ki),ke.push({s:Pe.arrive_by,en:O.en,top:ss,bottom:ge+mn,x:Y,w:ie,prep:ki,card:yt})}else ke.push({s:O.s,en:O.en,top:ge,bottom:ge+mn,x:Y,w:ie,card:yt});let wi=Ue.get(Pe.id);wi&&w.marks.push({key:`${b.date}|late|${Pe.id}`,x:Y+ie-4,y:ge+4,text:wi,right:!0});let $i=Ue.get(`${Pe.id}|pick`);$i&&w.marks.push({key:`${b.date}|wait|${Pe.id}`,x:Y+4,y:ge+mn+2,text:$i,right:!1});continue}let ce=b.rides[oe.ride??-1];if(!ce)continue;let me=Math.max(22,F(O.en)-ge),tt=ks(Ie(ce.index),Ts(h,b,ce.driver,ce.start??void 0)),jt=v(ce.driver),yi={key:`${b.date}|ride|${ce.index}`,x:Y,y:ge,w:ie,h:me,target:Fe(ce.index),l1:`${ce.own?"In":"Along in"} ${jt}’s car`,l2:tt.join(" → "),show2:Po(me)>0,lines2:Po(me),dashed:!ce.own,clash:oe.clash,aria:`${m(S)} ${ce.own?"in":"riding along in"} ${jt}’s car, ${W(ye(ce.start))} to ${W(ye(ce.end))}: ${tt.join(" to ")}`};w.rides.push(yi);let xi=l.get(ce.driver),ns=null;xi&&(ns={key:`${b.date}|band|${ce.index}`,x:Y+ie,y:ge,w:Math.max(0,xi.x+8-(Y+ie)),h:me,color:q},w.bands.push(ns)),ke.push({s:O.s,en:O.en,top:ge,bottom:ge+me,x:Y,w:ie,ride:yi,band:ns})}let gn=O=>O.ride?.layer??(O.prep?Jt-1:Jt),Nt=(O,G,Y,ie)=>{Y>je&&w.links.push({key:`${O.key}|link`,x:O.x,y:G,w:O.w,h:Y,color:q,layer:ie})},N=(O,G)=>{if(!(G.x<O.x||G.x+G.w>O.x+O.w)&&(O.x=G.x,O.w=G.w,O.ride.x=G.x,O.ride.w=G.w,O.band)){let Y=O.band.x+O.band.w;O.band.x=G.x+G.w,O.band.w=Math.max(0,Y-O.band.x)}},ve=new Set;for(let O of[...ke].sort((G,Y)=>Y.s-G.s)){let G=O.ride;if(!G)continue;let Y=ke.filter(oe=>oe!==O&&oe.s>=O.en&&oe.s-O.en<=ko&&oe.top>=O.bottom).sort((oe,ce)=>oe.s-ce.s||oe.top-ce.top)[0];if(!Y)continue;ve.add(O),N(O,Y);let ie=gn(Y),ge=Y.top-O.bottom;Nt(G,O.bottom,ge+je,ie-1),G.layer=ie-(ge>0?2:1),G.h+=je,G.tuckBottom=je}for(let O of[...ke].sort((G,Y)=>G.s-Y.s)){let G=O.ride;if(!G||ve.has(O))continue;let Y=ke.filter(oe=>oe!==O&&oe.en<=O.s&&O.s-oe.en<=ko&&oe.bottom<=O.top&&(oe.card||oe.ride?.layer!=null)).sort((oe,ce)=>ce.en-oe.en||ce.bottom-oe.bottom)[0];if(!Y)continue;N(O,Y);let ie=Y.ride?.layer??Jt,ge=O.top-Y.bottom;Nt(G,Y.bottom-je,ge+je,ie-1),G.layer=ie-(ge>0?2:1),G.y-=je,G.h+=je,G.tuckTop=je}}for(let S of u){let ee=l.get(S),q=b.drivers[S];if(!q)continue;let Re=[],ke=null;for(let N of q.segments)if(!(N.start==null||N.end==null)){if(N.type==="home"){ke=null;continue}if(N.type==="stay"){ke=null,Re.push({type:"stay",g:N,s:N.start,en:N.end});continue}ke&&ke.en===N.start?(ke.en=N.end,ke.legs.push(N)):(ke={type:"trip",s:N.start,en:N.end,legs:[N]},Re.push(ke))}let gn=new Set,Nt=(N,ve,O,G)=>{gn.add(N.id);let Y=F(ve),ie=Ce(N,ee.x+8,Y,ee.w-16,Math.max(30,F(O)-Y),!1,!1,S);ie.cut=B(ve),G&&ie.drop?.tone==="normal"&&(ie.drop=null,ie.showDrop=!1),w.cards.push(ie)};for(let N of Re){if(z(N.en))continue;let ve=F(N.s),O=Math.max(24,F(N.en)-ve);if(N.type==="stay"){let me=T.get(N.g.event??N.g.serves??"");if(me?.own===S){Nt(me,N.s,N.en,!0);continue}let tt=me?p.get(me.kid)??de(0):de(0),jt=N.g.kids.map(m);w.stays.push({cut:B(N.s),key:`${b.date}|stay|${S}|${N.s}`,x:ee.x+8,y:ve,w:ee.w-16,h:O,target:A(me?.id),color:tt,l1:me?`At ${me.title} with ${m(me.kid)}`:"Staying",l2:`until ${W(N.en)}`+(jt.length?` · ${jt.join(" and ")} too`:"")});continue}let G=N.legs[0],Y=N.legs[N.legs.length-1],ie=[];for(let me of N.legs)for(let tt of me.kids)ie.includes(tt)||ie.push(tt);let ge=Y.type==="drive"&&Y.to==="home",oe=Ts(h,b,S,N.s),ce=ks(N.legs,oe);w.trips.push({key:`${b.date}|trip|${S}|${N.s}`,x:ee.x+8,y:ve,w:ee.w-16,h:O,target:A(N.legs.find(me=>me.serves)?.serves),l1:G.type==="drive"&&G.from==="home"?`Leave ${W(N.s)}`:`From ${jn(h,G.from??G.place)} ${W(N.s)}`,l2:ce.join(" → "),show2:O>=36,l3:ge?`${oe.get("home")??"Home"} ${W(N.en)}`:"",show3:ge&&O>=62,stops:null,kids:ie.map(me=>(p.get(me)??de(0)).color),bad:N.legs.some(me=>me.overlaps_busy),aria:`${v(S)} drives ${ce.join(" to ")}, ${W(N.s)} to ${W(N.en)}`})}for(let N of q.segments)if(!(!N.overlaps_busy||N.start==null||N.end==null))for(let ve of q.busy){let O=Math.max(N.start,ve.start),G=Math.min(N.end,ve.end);G<=O||z(G)||w.overlaps.push({key:`${b.date}|overlap|${S}|${O}`,x:ee.x+6,y:F(O)-2,w:ee.w-12,h:Math.max(8,F(G)-F(O)+4)})}for(let N of b.events)if(N.own===S&&(!gn.has(N.id)&&!z(Ae(N)[1])&&Nt(N,...Ae(N),!1),N.takes!=null&&N.attending!==!1&&!z(N.end))){let ve=F(N.start);w.windows.push({key:`${b.date}|window|${N.id}`,x:ee.x+4,y:ve,w:ee.w-8,h:Math.max(24,F(N.end)-ve),label:`${N.title} · any time ${W(N.start)}–${W(N.end)}`})}for(let N of q.busy){if(N.event||N.end<=$||N.start>=j)continue;let ve=te(S,N),O=F(ve.start),G=F(ve.end);w.busy.push({key:`${b.date}|busy|${S}|${ve.start}`,x:ee.x+1,y:O,w:ee.w-2,h:G-O,labelY:8,label:Co(ve,!1)})}}let se=-1/0;for(let S=$;S<=j;S+=30)fe(S,!0)||w.grid.push({key:`${b.date}|grid|${S}`,y:F(S),strong:S%60===0}),(ne.some(q=>q.from===S||q.to===S)||S%60===0&&!fe(S,!1))&&F(S)-se>=22&&(w.hours.push({key:`${b.date}|hour|${S}`,y:F(S)-8,label:S%60===0?zi(S):We(S)}),se=F(S));b.date===n.date&&n.minutes>$&&n.minutes<j&&(w.now={y:F(n.minutes),label:`Now ${W(n.minutes)}`}),C=F(j)+$s;return}let pe=[];for(let g of d){let M=l.get(g);for(let R of J.kids[g]?.items??[])if(R.start!=null){if(R.type==="act"){let $=T.get(R.event??"");if(!$)continue;pe.push({col:g,s:R.start,h:be($,M.w,g,R.clash),kind:"act",item:R})}else if(!b.rides[R.ride??-1]?.own){let $=b.rides[R.ride??-1],j=$?b.drivers[$.driver]?.outings.find(z=>z.start!=null&&z.start<=ye($.start)&&ye($.start)<=ye(z.end,z.start)):void 0;pe.push({col:g,s:j?.start??R.start,h:Ll,kind:"along",item:R})}}}for(let g of u){let M=b.drivers[g];if(!M)continue;for(let $ of M.busy)$.event||pe.push({col:g,s:$.start,h:32,kind:"busy",busy:te(g,$)});let R=l.get(g).w;for(let $ of b.events)$.own!==g||!$.busy_only&&$.attending!==!1&&($.takes==null||$.planned!=null)||pe.push({col:g,s:Ae($)[0],h:be($,R-16,g,!1),kind:"own",event:$});for(let $ of M.outings){if($.start==null)continue;let j=(Mo($.lines,$.home)?$.lines.slice(0,-1):$.lines).map(z=>Do(z,$.home));pe.push({col:g,s:$.start,h:Nl([...j,...$.warn?[$.warn]:[]],R-16),kind:"out",out:$})}}pe.sort((g,M)=>g.s-M.s||c.indexOf(g.col)-c.indexOf(M.col));let Me=new Map,Ee=[],Se=new Map,_=X-Ao;for(let g=0;g<pe.length;){let M=g,R=_+Ao;for(;M<pe.length&&pe[M].s===pe[g].s;M++){let j=Me.get(pe[M].col);j!=null&&(R=Math.max(R,j+In))}let $=new Set;for(let j=g;j<M;j++){let z=pe[j],B=$.has(z.col)?Me.get(z.col)+In:R;$.add(z.col),Me.set(z.col,B+z.h)}Se.set(pe[g].s,R),pe[g].s>0&&w.hours.push({key:`${b.date}|hour|${pe[g].s}`,y:R+2,label:We(pe[g].s)}),_=R,g=M}Me.clear(),pe.forEach((g,M)=>{let R=Me.get(g.col),$=Math.max(R!=null?R+In:X,Se.get(g.s));Me.set(g.col,$+g.h);let j=g.kind==="busy"?g.busy.end:g.kind==="act"?T.get(g.item.event??"")?.end??null:g.kind==="own"?Ae(g.event)[1]:null;Ee.push({col:g.col,s:g.s,end:j,y:$,h:g.h,box:null}),w.anchors.push({t:I+g.s,y:$});let z=l.get(g.col);if(g.kind==="busy"){let B={key:`${b.date}|busy|${g.col}|${M}`,x:z.x+1,y:$,w:z.w-2,h:g.h,labelY:8,label:Co(g.busy,!0)};w.busy.push(B),Ee[Ee.length-1].box=B}else if(g.kind==="out"){let B=g.out,ne=Mo(B.lines,B.home),F=ne?B.lines.slice(0,-1):B.lines;w.trips.push({key:`${b.date}|trip|${g.col}|${M}`,x:z.x+8,y:$,w:z.w-16,h:g.h,target:A(B.target),l1:ne?`${B.lead} · ${B.home&&B.home!=="Home"?B.home:"home"} ${ne}`:B.lead,l2:"",show2:!1,l3:"",show3:!1,stops:[...F.map(fe=>({text:Do(fe,B.home),warn:!1})),...B.warn?[{text:B.warn,warn:!0}]:[]],kids:B.kids.map(fe=>(p.get(fe)??de(0)).color),bad:!!B.warn,aria:`${v(g.col)}: ${B.lead}. ${B.lines.join(". ")}${B.warn?`. ${B.warn}`:""}`})}else if(g.kind==="own"){let B=Ce(g.event,z.x+8,$,z.w-16,g.h,!1,!0,g.col);w.cards.push(B),Ee[Ee.length-1].box=B}else if(g.kind==="act"){let B=T.get(g.item.event??""),ne=Ce(B,z.x,$,z.w,g.h,g.item.clash,!0,g.col);w.cards.push(ne),Ee[Ee.length-1].box=ne}else{let B=b.rides[g.item.ride??-1],ne=ks(Ie(B.index),Ts(h,b,B.driver,B.start??void 0)),F=v(B.driver);w.rides.push({key:`${b.date}|ride|${B.index}`,x:z.x,y:$,w:z.w,h:g.h,target:Fe(B.index),l1:`${Qt} with ${F}`,l2:ne.join(" → "),show2:!1,lines2:Ho,dashed:!0,clash:g.item.clash,aria:`${m(g.col)} riding along with ${F}, ${W(ye(B.start))} to ${W(ye(B.end))}: ${ne.join(" to ")}`})}});let L=X;for(let g of Me.values())L=Math.max(L,g);for(let g of Ee){if(!g.box||g.end==null)continue;let M=g.y+g.h;for(let R of Ee)R.col!==g.col&&R.s>=g.s&&R.s<g.end&&(M=Math.max(M,R.y+R.h));g.end>=1440&&(M=L);for(let R of Ee)R.col===g.col&&R.y>g.y&&(M=Math.min(M,R.y-In));M=Math.min(M,L),M>g.y+g.h&&(g.box.h=M-g.y)}C=L+$s+6,w.anchors.push({t:I+1439,y:C})}),w.height=C,w}function jl(s,t,e,n){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-_o,Math.min(a,r+fl)+Eo],[Math.max(r,a-gl)-_o,a+Eo])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return n!=null&&o.push([n-30,n+30]),o}function zl(s,t,e){let n=s.map(([l,d])=>[Math.max(t,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=t,r=(l,d)=>{let u=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-u>=pl&&o.push({from:u,to:c})},a=!1;for(let[l,d]of n)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function Hl(s,t,e){let n=s*ws,o=e+s;for(let i of t){let r=i.to-i.from;o>=i.to?n-=r*ws-To:o>i.from&&(n-=(o-i.from)*ws-(o-i.from)/r*To)}return n}function Fl(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var Ul=["","¼","½","¾"];function lt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return wt(n);let o=Math.round(n*4),i=Math.floor(o/4),r=Ul[o%4];return`${i||!r?i:""}${r} min`})}function Uo(s){let t=e=>e?{...e,text:lt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,o])=>[n,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(lt),warn:i.warn==null?i.warn:lt(i.warn)}))}])),issues:e.issues.map(n=>({...n,title:lt(n.title),body:lt(n.body),note:n.note==null?n.note:lt(n.note),...n.suggestions?{suggestions:n.suggestions.map(o=>({...o,note:lt(o.note)}))}:{}}))}))}}var Wl=2,Kl=48;function Wo(s,t,e=Kl){let n=[],o=new Set(ae(s)),i=we(s).map(p=>xe(s,p)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,u=0,c=t.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let h=p.waiting_first;n.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${h?`. The first is ${h.title}, ${he(h.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let h=Be(t.date,p.date),m=h===0?"":`${he(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),w=y=>y&&v.has(y)?{day:p.date,event:y}:null,C=(y,I)=>h*1440+(y??v.get(I??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!C(y.at,y.event)){d++,y.kind==="unassigned"&&u++;continue}a++,y.kind==="unassigned"&&l++,n.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:m+y.title,body:y.body,target:w(y.event),suggestions:(y.suggestions??[]).map(I=>({id:I.id,label:I.label,note:I.note}))})}if(p.clashes.forEach((y,I)=>{if(!C(y.a.start,y.a.event)){d++;return}a++;let K=v.get(y.a.event??""),J=xe(s,y.kid),T=(x,P)=>{let E=w(P);return E?{text:x,target:E}:x},A=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");K&&x&&(A=[T(K.title,K.id),` ${W(K.start)}–${W(K.end)} and `,T(x.title,x.id),` ${W(x.start)}–${W(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];K&&x&&(A=[`${J} is in `,T(`${ue(s,x.driver)}’s car`,x.serves[0]),` ${W(ye(y.b.start))}–${W(ye(y.b.end))}, during `,T(K.title,K.id),"."])}n.push({key:`${p.date}|clash|${I}`,tone:"problem",title:`${m}${J} is double-booked`,body:A.map(x=>typeof x=="string"?x:x.text).join(""),parts:A,target:null,suggestions:[]})}),h>=0&&h<Wl)for(let y of p.issues)y.level!=="heads_up"||!C(y.at,y.event)||n.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:m+y.title,body:y.body,target:w(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!C(y.at)){d++;continue}a++;let I=y.people.map(J=>o.has(J)?ue(s,J):xe(s,J)),K=y.from_notes?"The For line in its notes":"Its title";n.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${m}${W(y.at)} ${y.title}: ${Ko(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${K} names “${y.word}”, who isn’t anyone in the family, so ${I.length?`it’s only in ${At(I)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let b=new Set;for(let y of p.events){let I=Xt(s,y);if(!I||!I.gone&&!I.offer||b.has(y.event_id)||!C(y.start))continue;b.add(y.event_id),a++;let K=`${Pt(s,y)}’s ${y.title}`,J=T=>`outside|${T}|${y.event_id}`;if(I.gone)n.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${m}${I.feed_name} dropped ${K}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:w(y.id),suggestions:[{id:J("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:J("keep"),label:"Keep it",note:"Stops asking"}]});else if(I.offer){let T=$o(I.offer);n.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${m}${I.feed_name} changed ${K}`,body:`They have it ${T||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:w(y.id),suggestions:[{id:J("theirs"),label:"Use theirs",note:T?`Moves it to ${T}`:"Takes their change"},{id:J("ours"),label:"Keep ours",note:`Stays at ${W(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!C(y.start)||n.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${m}Check the notes on ${Pt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:w(y.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:d,laterUnassigned:u}}function Ko(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function Gl(s,t,e,n,o=0){let i=new Set(ae(s)),r=m=>{let v=m[0];return v==null?null:i.has(v)?ze:e.get(v)??null},a=[...(t.all_day??[]).map(m=>{let v=m.days>1?`Day ${m.day_number} of ${m.days}`:"";return{key:`${t.date}|allday|${m.id}`,title:m.stay?`🏨 ${m.title}`:m.title,note:m.stay?[$l(s,m.people),v].filter(Boolean).join(" · "):v,color:r(m.people),cancelled:m.cancelled,warn:!1,pick:null,stay:m.stay&&!m.cancelled?m.id:null,canStay:!m.stay&&m.can_stay?m.id:null,notes:m.notes??""}}),...(t.unplaced??[]).map(m=>({key:`${t.date}|unplaced|${m.id}`,title:`${W(m.at)} ${m.title}`,note:Ko(m),color:null,cancelled:!1,warn:!0,pick:m.id,stay:null,canStay:null,notes:m.notes??""})),...xo(s,t,we(s)).map(m=>({key:`${t.date}|outside|${m.feed}|${m.key}`,title:m.all_day?m.title:`${W(m.start)} ${m.title}`,note:_t(s,m.feed),color:r(m.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:m.feed,key:m.key}}))];if(!a.length)return null;let l=Math.max(120,n-Ct),d=(m,v=7)=>30+v*m.title.length+(m.note?Math.min(v,5.6)*(m.note.length+2):0)+(m.notes?16:0)+(m.stay?12:0),u=0,c=0;for(;u<a.length&&c+d(a[u],6.4)<=o;)c+=d(a[u++],6.4);let p=0;c=0;for(let m of a.slice(u)){let v=Math.min(l,d(m));(!p||c+v>l)&&(p++,c=0),c+=v}let h=p?p*yl+(p-1)*Oo:0;return{key:`${t.date}|allday`,h,chips:a,inline:u}}function Go(s,t){let e=$e(s),n=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Be(t.date,i.date);if(!(r<0))for(let a of ae(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ye(l.end,l.start)<=t.minutes)continue;let c=d-t.minutes,p={driver:a,name:ue(s,a),date:i.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(h=>e.get(h)??de(0)),warn:l.warn,target:l.target&&i.events.some(h=>h.id===l.target)?{day:i.date,event:l.target}:null};(!n||o(p)<o(n)||o(p)===o(n)&&p.inMinutes<n.inMinutes)&&(n=p)}}return n}function Os(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function qo(s,t){let e=[s.done_at?er(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function ht(s){return s.state==="done"||s.state==="late"||Mt(s.state)}function Mt(s){return s==="skipped"||s==="excused"}var Yo=780;function Is(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function Vl(s,t,e){return s.state==="open"&&Is(s,t)&&e<Yo}function Xo(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function Jo(s,t){return s.chores.map(e=>Vl(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=Yo&&Xo(e,s.today)?{...e,state:"overdue"}:e)}function ql(s,t){return s.state==="overdue"&&s.for_day===t}function Qo(s){return s.state==="open"||s.state==="overdue"}function Zo(s,t){if(ht(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Fn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(ht(s)){let n=s.done_at?er(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Ds(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Ds(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let o=Be(t,s.due);return`By ${o===1?"tomorrow":o<7?he(s.due):Rs(s.due)}`}if(Is(s,t))return`Tonight · for ${Ds(s.for_day,t)}`;if(Xo(s,t))return"For school today";if(s.due&&s.due>t){let n=Be(t,s.due);return n===1?"By tomorrow":`By ${n<7?he(s.due):Rs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Ds(s,t){let e=Be(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?he(s):Rs(s)}function Rs(s){return $t(s)}function er(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let o=Yl(e),i=o.day.format(n),r=o.time.format(n);return i===t?r:`${he(i)} ${r}`}var Vo=new Map;function Yl(s){let t=Vo.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Vo.set(s,t),t}function tr(s,t,e=1440){let n=Jo(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=n.filter(u=>u.kid===o.id),a=new Map;for(let u of r){if(u.state!=="upcoming")continue;let c=u.shows_from??u.due??s.today;a.set(c,[...a.get(c)??[],u])}let l=r.filter(u=>u.state==="overdue"),d=r.filter(u=>u.state==="open");return{kid:o.id,name:o.name,color:t?.get(o.id)??de(i),overdue:l,now:d,done:r.filter(ht),later:[...a.entries()].sort(([u],[c])=>u.localeCompare(c)).map(([u,c])=>({date:u,chores:c})),left:l.length+d.length}})}function nr(s,t=1440){return Jo(s,t).filter(e=>e.state==="overdue"&&!ql(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Is(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Bs(s){return!s.chores.length&&!s.templates.length}var ct=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function en(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[o,i]=n.split("-").map(r=>ct.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function Ns(s){let t=[...new Set(s)].sort((n,o)=>n-o);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let o=e.at(-1);o&&o.at(-1)===n-1?o.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${ct[n[0]]}-${ct[n.at(-1)]}`]:n.map(o=>ct[o])).join(", ")}var ut="none";function tn(s){return s==="daily"||s==="school"?"":"Any"}function sr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function ir(s){let t=s.days??tn(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function js(s){return s.title.trim()?s.who.length?s.days===ut?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function or(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function zs(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function Hs(s,t,e=1,n=!1,o=!1){if(s==="school"){let u=t.trim().replace(/-/g,"–"),c=o?u?`${u} Bring lunch days`:"Bring lunch days":u?`${u} school days`:"Every school day";return n?`${c}, the night before`:c}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(u=>{let c=u.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${zs(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function Fs(s,t,e=!1){let n=s.map(i=>t.find(r=>r.id===i)?.name??i);if(!n.length)return"Nobody yet";let o=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${o} take turns`:o}function Us(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function qe(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function Ws(s,t){return!!s?.points?.leaders.includes(t)}function rr(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function Xl(s){let t=Math.max(1,s.every??1),e=(s.days??tn(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?en(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(en(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function ar(s,t,e=1){let n=Object.fromEntries(t.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*Xl(o);for(let r of o.who)r in n&&(n[r]=n[r]+i)}for(let o of t)n[o]=Math.round(n[o]*2)/2;return n}function Un(s,t){return`${s}|${t}`}function St(s,t){let[e,n,o]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,o+t)).toISOString().slice(0,10)}function Wn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function lr(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function dr(s,t){return Wn(t)<5&&!lr(s,t)}function nn(s,t,e=new Map){if(!dr(s,t))return null;let n=Un(s.id,t);if(e.has(n)){let i=e.get(n);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[t];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Lt(s,t){return dr(s,t)?s.menus?.[t]??null:null}var Jl="From the school's menu feed.";function Ql(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Jl);return t.length?t.join(`
`):null}function De(s){return s.slice(0,7)}function Kn(s){let[t,e]=s.split("-").map(Number);return new Date(Date.UTC(t,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function Ks(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function cr(s){let t=[];for(let e=De(s.first);e<=De(s.last);e=Ks(e))t.push(e);return t}function hr(s,t,e,n=new Map){let o=`${e}-01`,i=St(o,-Wn(o)),r=[];for(;De(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=St(i,l),u=De(d)!==e,c=u?null:lr(t,d),p=u?null:nn(t,d,n);a.push({date:d,day:Number(d.slice(8)),outside:u,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:u?null:Lt(t,d)?.dish??null,sides:u?null:Ql(Lt(t,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=St(i,7)}return r}function ur(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function pr(s,t=!1){let e=0,n=0;for(let o of s.flat())o.outside||o.past&&!t||!o.lunch||(o.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function fr(s,t,e,n=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=St(t,i),a=nn(s,r,n);if(!a)continue;let l=Be(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":he(r),date:r,menu:Lt(s,r)?.dish??null}}return null}var Zl={timeline:"timeline",full:"timeline",compact:"compact"};function pt(s){let t=new URLSearchParams(s),e={},n=Zl[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(t.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var ed=["auth_callback","code","state"];function Gs(s){let t=new URLSearchParams(s);for(let n of ed)t.delete(n);let e=t.toString();return e?`?${e}`:""}function Vs(s,t=0){return s==null||!Number.isFinite(s)?t:s}function td(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let o of n.segments)o.type==="home"||o.end==null||(o.serves===t.id||o.event===t.id)&&(e=Math.max(e,o.end));return e}function nd(s,t){let e=[],n=[],o=()=>{let i=n[n.length-1];i&&Vs(i.end)>t&&e.push(...n),n=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>t&&e.push(i);continue}let r=n[n.length-1];r&&r.end!==i.start&&o(),n.push(i)}return o(),e}function sd(s,t){let e=new Set(s.events.filter(i=>td(s,i)<=t).map(i=>i.id)),n=i=>Vs(s.rides[i??-1]?.end,-1)<=t,o=i=>i.type==="act"?e.has(i.event??""):n(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:nd(r.segments,t),outings:r.outings.filter(a=>a.start==null||Vs(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:t}}function gr(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?sd(e,t.minutes):e)}}var mr=nt`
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
`;function id(s,t,e,n,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=t.h<=i,l=t.h<=r,d=n?a||!l&&i>r:!l&&(a||i>r),u=d?s.top-o-t.h:s.bottom+o,c=Math.max(8,Math.min(u,e.h-8-t.h)),p=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(p),top:Math.round(c),above:d}}function sn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Gn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?sn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=sn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:o,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&sn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=sn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&sn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,o){let i=t.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=id(e,a,l,n,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;jo((e,n)=>{let o=`${n}|${e}`,i=t.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(o,i),i):null})})();var Ic=6e3,Bc=1800,ra="mydashlight.rides.view",Nc=1100,jc=440,zc=700,Hc=3*6e4,Jr=1200,Fc=450,Uc=110;function Wc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ts=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Qr=le`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,Kc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Zr=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Gc=new URL("emoji.json",import.meta.url).href,ea=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],ta=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,na=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Vc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,qc=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,an={bring:"Bring",buy:"Buy"};function Yc(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function Te(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function pi(s){return $t(s)}function Xc(s,t){return Ls(s,t)||Oe(s).split(",")[0]}function Jc(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function Qc(){try{return localStorage.getItem(ra)==="timeline"?"timeline":"compact"}catch{return"compact"}}function Zc(s){try{localStorage.setItem(ra,s)}catch{}}function dn(s,t){return ae(s).includes(t)?ue(s,t):xe(s,t)}function sa(s,t,e){let n=t.map(i=>dn(s,i)),o=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function eh(s){let t=`${he(s.first)} ${$t(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${he(s.last)} ${$t(s.last)}`:`${t} · all day`:`${t} · ${W(s.start)}–${W(s.end)}`}function th(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=aa(s,t),n=l=>(l??[]).filter(d=>t.people.includes(d)&&d!==e),o=n(t.ownWay),i=n(t.ownBack),r=t.people.find(l=>ae(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function aa(s,t){if(t.driver==="none")return null;let e=ae(s).filter(o=>t.people.includes(o)),n=t.people.filter(o=>e.includes(o));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function ln(s){return s.days.every(t=>!t.events.length)}var cn=class extends Le{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=pt(location.search).view;this.urlPage=pt(location.search).page;this.urlPast=pt(location.search).past;this.urlDayPicker=pt(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let o=e.clientX-n.x,i=e.clientY-n.y;if(!n.moved){if(Math.abs(o)+Math.abs(i)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-i,n.el.scrollLeft=n.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Hc))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Qc(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Ic),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Gn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!nn(l,a))&&n.delete(o)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let o of e.chores){let i=n.get(o.id);i===void 0||!ia(o,i)||(n.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of n.keys())e.chores.some(i=>i.id===o)||n.delete(o);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Uo(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Bc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Nc)return!1;let e=this.plan;return!e||this.width-jc>=Ps(we(e).length,ae(e).length)}today(){return Ft(this.plan?.time_zone??Wc())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),o=`${n.date}|${n.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==o)&&(this.shownFor={plan:e,key:o,shown:gr(e,n)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),o=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Fo(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,n,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(u=>u.date===this.pinDay)?.h??Zt,a=Ms(e,i.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(u=>u.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,n);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,n){let o=this.board,i=o.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(i,No(o,e)-Ro(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),o=Math.max(0,this.dayIndexOf(n.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let u of d.outings)u.start!=null&&(l=Math.min(l,u.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,o=this.board.dayHeads[0];for(let l of this.board.dayHeads)l.y<=n+1&&(o=l);this.pinDay!==o.date&&(this.pinDay=o.date);let i=null,r=this.nowSpot(),a=this.today().date;if(r){let l=n-Math.min(this.topFor(r.t,r.date),e.scrollHeight-e.clientHeight),d=l>0?"up":"down";this.board.dayHeads.some(u=>u.date===a)&&o.date!==a?i=`${d}|Today`:this.mode==="timeline"&&Math.abs(l)>e.clientHeight*.6&&(i=`${d}|${o.date===a?"Now":"Today"}`)}this.away!==i&&(this.away=i)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,n&&n!==e.kid?n:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof re?a:new re("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,n=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return k;let r=o.leaders.includes(e),a=qe(i),l=n?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${qe(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${qe(l)}</span>`:k}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?ht(e):n!==!1}editMenu(e,n){let o=this.lunch?.kids??[],i=Lt(e,n),r=o.filter(a=>a.id===e.id||i&&Lt(a,n)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...n,busy:!1};let i=o instanceof re?o:new re("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,n,o){if(!this.backend||!n.length)return;let i=new Map(this.lunchDraft);for(let r of n)i.set(Un(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,n,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of n)a.delete(Un(e,d));this.lunchDraft=a;let l=r instanceof re?r:new re("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?ir(e):sr(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(Xr(),Yr))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||js(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(or(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let o=n instanceof re?n:new re("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let o=n instanceof re?n:new re("error",String(n));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??Zt;this.keepAt=n&&this.board?Ms(this.board,n.scrollTop+o+4):null,this.mode=e,this.urlView||Zc(e)}findUnplaced(e,n){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===n)??null}openForPick(e,n){let o=this.findUnplaced(e,n),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...we(i),...ae(i)]);this.forPick={day:e,id:n,placed:!1,label:`${W(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...we(o),...ae(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||ae(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,n,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:n.date,id:o.id,placed:!0,label:`${W(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,o){let i=this.plan,r=On(i,e,n,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...we(i),...ae(i)]);this.outsideAdd={day:e,feed:n,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,o=this.backend,i=e&&On(n,e.day,e.feed,e.key);if(!e||!n||!o||!i)return;let r=(e.name??sa(n,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,o=this.plan;if(!n||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=_t(o,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,o=On(n,e.day,e.feed,e.key),i=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=m=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...m})},l=m=>a({people:e.people.includes(m)?e.people.filter(v=>v!==m):[...e.people,m]}),d=$e(n),u=we(n),c=_t(n,o.feed),p=e.name??sa(n,e.people,o.title),h=(m,v,w,C)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${w.color};--rgb:${w.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(m)}
    >
      <span class="avatar ${C?"driver":""}" aria-hidden="true">${Te(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${eh(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?f`<p class="field-hint outside-notes">${o.notes}</p>`:k}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${u.map(m=>h(m,xe(n,m),d.get(m)??de(0),!1))}
          ${ae(n).map(m=>h(m,ue(n,m),ze,!0))}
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
          </div>`:k}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(m=>u.includes(m))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,o=this.plan,i=this.backend;if(!n||!o||!i||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await i.setPeople(n.id,null,"this",void 0,!1):await i.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?th(o,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(u=>dn(o,u)),d=ae(o).filter(u=>r.includes(u));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${At(d.map(u=>ue(o,u)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${At(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(n.id,null,"this",void 0,null).catch(u=>this.showToast(`Couldn’t undo that. ${String(u)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,o=e.stay?n?.days.some(y=>y.date===e.day&&y.all_day?.some(I=>I.id===e.id&&(I.stay||I.can_stay))):e.placed?n?.days.some(y=>y.date===e.day&&y.events.some(I=>I.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!o&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(I=>I!==y):[...e.people,y]}),u=$e(n),c=we(n),p=c.length>1&&c.every(y=>e.people.includes(y)),m=[...c,...ae(n)].filter(y=>e.people.includes(y)),v=m.map(y=>dn(n,y)),w=!!e.stay&&!m.some(y=>ae(n).includes(y)),C=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,b=(y,I,K,J)=>f`<button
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
          <span class="ed-meta">${Oe(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?f`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?f`<p class="field-hint">Guessed from the names at the start of the title.</p>`:k}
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
          </div>`:k}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>b(y,xe(n,y),u.get(y)??de(0),!1))}
        </div>
        ${c.length>1?f`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${p?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:p?e.people.filter(y=>!c.includes(y)):[...c,...e.people.filter(y=>!c.includes(y))]})}
            >
              All the kids
            </button>`:k}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${ae(n).map(y=>b(y,ue(n,y),ze,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!w?this.renderStayDrive(n,e,l):k}
      <p class="field-hint">
        ${e.stay?f`${e.timed?f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${m.length?f` Saved in the event’s notes as <strong>For: ${C}</strong>.`:k}`:m.length?f`Saved in the event’s notes as <strong>For: ${C}</strong>, so its title stays as it is. It shows in ${m.length>1?"their lanes":`${v[0]}’s lane`}${m.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:k}
      ${e.stay&&!e.maybe?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:k}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!m.length||w} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":w?"Pick a parent too":m.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,o){let i=n.people.filter(c=>ae(e).includes(c)),r=aa(e,n),a=n.people.filter(c=>c!==r),l=$e(e),d=we(e),u=(c,p)=>{let h=n[p]??[],m=!d.includes(c),v=m?ze:l.get(c)??de(0),w=dn(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${h.includes(c)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>o({[p]:h.includes(c)?h.filter(C=>C!==c):[...h,c]})}
      >
        <span class="avatar ${m?"driver":""}" aria-hidden="true">${Te(w)}</span>${w}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:c})}>
              ${ue(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${ue(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>u(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>u(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:k}
      ${n.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:k}`}renderForLine(e,n,o){let i=e.who?.[o.event_id];if(!i)return k;let r=$e(e);return f`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??ze,d=dn(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Te(d)}</span>${d}</span
        >`})}${i.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(i=>i.date===e.day),o=n?.events.find(i=>i.id===e.event);return n&&o?{day:n,event:o}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),o=this.dayIndexOf(e.day);!n||o<0||this.scrollToTime(o*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,o){if(!this.pending){this.pending={key:e,value:n};try{await o()}catch(i){let r=i instanceof re?i:new re("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope,!1));return}this.save(`${n}`,o,()=>r.setRide(e.id,n,o,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let o=this.backend,i=this.plan,r=!n&&i?Io(i,e):null;if(r&&i){let a=Pt(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",n,()=>o.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,o){if(!this.backend)return;let i=this.backend;if(n&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",n,()=>i.setStay(e.id,n,this.scope))}toggleAlong(e,n,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let o=this.backend;this.save("takes",n,()=>o.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Jr)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+n);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Jr)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let o=this.findEvent(n);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Uc)},Fc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),o=this.shownPlan(),i=o?Wo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?nr(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",u=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<zc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${c?this.renderBanner(e):k}
          <main>
            ${c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?ln(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&o&&!ln(o)?this.renderDayRail(o):k}
                  ${n&&this.away?this.renderBackToToday(this.away):k}
                </section>`:this.page==="lunch"?f`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:f`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?f`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${u}`:k}
          </main>
        </div>
        ${r?u:k}
        ${this.toast?f`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?f`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:k}
            </div>`:k}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,o){let i=n.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,h=`Plan from ${ls(new Date(e.updated),new Date,p)}`;if(this.error){let m=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Ui(this.error),detail:m?null:this.error.message,age:h}}else e.status&&!e.status.ok?l={...Wi(e.status.error),age:h}:this.backend?.live||(a=`Updated ${ls(new Date(e.updated),new Date,p)}`)}let d=(p,h,m)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${m}<span class="seg-label">${h}</span>
      </button>
    `,u=We(r.minutes),c=!!e&&ln(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${le`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:k}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Oe(r.date)}, ${u}`}>
            <span class="hm">${u.slice(0,-3)}</span><span class="ampm">${u.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Oe(r.date)}${a?f`<span class="status"> · ${a}</span>`:k}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,Go(e,r),n):k}
        <div class="controls">
          ${this.wide||c&&!o?k:f`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?k:d("lunch","Lunch",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):k}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?le`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:le`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return f`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${le`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${n}</span>
      </button>
    </div>`}renderProblem(e){let n=f`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return f`<p class="problem-row" role="status">${n}</p>`;let o=this.problemOpen;return f`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${n}${o?f`<span class="problem-detail">${e.detail}</span>`:f`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,n,o){if(!n){let d=this.today().date,u=o.unassigned,c=o.laterUnassigned;if(u){let h=f`<span class="next-eyebrow">No trips planned yet</span>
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
      </div>`}let i;n.ongoing?i="On the road now":n.ahead===0?i=n.inMinutes<180?`Next trip · in ${wt(n.inMinutes)}`:"Next trip · later today":n.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${he(n.date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=f`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Te(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${n.warn?f`<span class="next-stop warn">${n.warn}</span>`:n.stop?f`<span class="next-stop">${n.stop}</span>`:k}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?f`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return k;let n=this.today().date,o=$e(e),i=this.railShown;return f`<div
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
        ${e.days.map(r=>{let a=Ss(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?ze.color:o.get(c.kid)?.color??de(0).color),u=`${Oe(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${u}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":he(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:k}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[n,o]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${le`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=we(e),o=ae(e),i=$e(e),r=n.map(a=>xe(e,a));return f`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>le`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Jc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=i.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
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
      </div>`;let n=e?.unavailable_calendars.length??0;return n?f`<div class="notice-bar" role="status">
      Couldn’t read ${n===1?"one calendar":`${n} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:k}renderEmpty(){return this.error?f`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:f`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,n=!1){return f`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${n?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?f`<span class="tag">${e.tag}</span>`:k}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?f`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,n))}</div>`:k}
      </div>
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${Ct}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,n))}
          </div>`:k}`}renderStripChip(e,n,o){let i=f`<span class="strip-title">${n.title}</span>${n.note?f`<span class="strip-note">${n.note}</span>`:k}${n.notes?Qr:k}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?f`<button
        type="button"
        class="strip-chip outside ${n.color?"":"plain"}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${n.title}, from ${n.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${i}
      </button>`:a?f`<button
        type="button"
        class="strip-chip ${n.stay?"hotel":"maybe"} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${n.notes||k}
        aria-label=${`${n.title}: ${n.note}. ${n.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?f`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${n.notes||k}
          aria-label=${`${n.title}: ${n.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:f`<span
          class="strip-chip ${n.warn?"warn":""} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
          style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
          tabindex=${n.notes&&!o?0:k}
          data-note=${n.notes||k}
          >${i}</span
        >`}renderBoard(e){let n=this.sel,o=n?this.findEvent(n):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(h=>!h.own&&h.event_id===o.event.event_id).map(h=>h.id):[]),r=h=>!!h&&!!n&&h.day===n.day&&i.has(h.event),a=e.dayHeads.find(h=>h.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],u=Math.max(e.height+8,192),c=100,p=[...e.links.map(h=>({t:"link",x:h,z:h.layer??0})),...e.preps.map(h=>({t:"prep",x:h,z:h.layer??c-1})),...e.cards.map(h=>({t:"card",x:h,z:h.layer??c})),...e.rides.map(h=>({t:"ride",x:h,z:h.layer??c+1}))].sort((h,m)=>h.z-m.z);return f`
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
          ${e.columns.map(h=>f`<div class="col-head ${h.kind} ${Ws(this.chores,h.id)?"leader":""}" style="left:${h.x}px;width:${h.w}px;--c:${h.dot};--rgb:${h.rgb}">
              <span class="avatar ${h.kind}" aria-hidden="true">${Te(h.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${h.name}</span>${this.renderScore(h.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${h.subWarn?"warn":""}">${h.sub}</span>${h.kind==="kid"?this.renderLunchChip(h.id,!0):k}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?f`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:k}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(h=>f`<div
                class="col-bg ${h.kind}"
                style="left:${h.x}px;width:${h.w}px;height:${u}px;--rgb:${h.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${u}px"></span>
          ${d?f`<span class="empty board-end" style="top:${u+14}px">That’s everything through ${d.label}.</span>`:k}
          ${e.dayHeads.map(h=>f`<div class="day-head" style="top:${h.y}px;width:${l}px;height:${h.h}px">${this.renderHead(h)}</div>`)}
          ${e.empties.map(h=>f`<span class="empty" style="top:${h.y}px">${h.text}</span>`)}
          ${e.grid.map(h=>f`<div class="grid ${h.strong?"strong":""}" style="top:${h.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(h=>f`<span class="hour" style="top:${h.y}px">${h.label}</span>`)}
          ${Ne(e.bands,h=>h.key,h=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;background:rgba(${h.color.rgb},0.10);border-color:rgba(${h.color.rgb},0.45)"
              ></div>`)}
          ${Ne(e.busy,h=>h.key,h=>f`<div class="busy" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span style="top:${h.labelY}px">${h.label}</span>
              </div>`)}
          ${Ne(e.windows,h=>h.key,h=>f`<div class="window" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span>${h.label}</span>
              </div>`)}
          ${Ne(p,h=>h.x.key,h=>{if(h.t==="link"){let b=h.x;return f`<div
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
                  <span class="l1">${b.l1}</span>${b.show2?f`<span class="l2" style="-webkit-line-clamp:${b.lines2}">${b.l2}</span>`:k}
                </button>`}let m=h.x,v=m.color,w=m.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:m.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,C=m.outside?m.event.outside:void 0;return f`<button
                type="button"
                class="card ${m.wrap?"wrap":""} ${r(m.target)?"sel":""} ${m.clash?"clash":""} ${m.skipped?"skipped":""} ${m.cut?"cut":""} ${m.event.notes?"noted":""} ${C?"outside":""}"
                aria-label=${C?`${m.aria}. From ${C.name}, not on your calendar. Tap to add it`:m.aria}
                data-note=${m.event.notes||k}
                style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;${C?"":`background:${w};`}border-color:${m.clash?"var(--bad)":`rgba(${v.rgb},${C?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>C?this.openOutside(m.target.day,C.feed,C.key):this.open(m.target)}
              >
                ${m.event.notes?Qr:k}
                <span class="top">
                  <span class="title">${m.title}</span>
                  <span class="time">${m.time}${m.inline&&m.drop?f`<span class="line tone-${m.drop.tone} inline"> · ${m.drop.text}</span>`:k}</span>
                  ${m.showDrop&&m.drop&&!m.inline?f`<span class="line tone-${m.drop.tone}">${m.drop.text}</span>`:k}
                </span>
                ${m.showPick&&m.pick?f`<span class="line tone-${m.pick.tone}">${m.pick.text}</span>`:k}
                ${m.flag?f`<span class="line flag tone-${m.flag.tone}">${m.flag.text}</span>`:k}
              </button>`})}
          ${Ne(e.stays,h=>h.key,h=>f`<button
                type="button"
                class="stay ${h.cut?"cut":""}"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;border-color:${h.color.color};background:repeating-linear-gradient(135deg, rgba(${h.color.rgb},0.28) 0px, rgba(${h.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1" style="color:${h.color.ink}">${h.l1}</span><span class="l2">${h.l2}</span>
              </button>`)}
          ${Ne(e.trips,h=>h.key,h=>f`<button
                type="button"
                class="trip ${h.bad?"bad":""} ${h.stops?"list":""} ${h.h>=120?"tall":""}"
                aria-label=${h.aria}
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1">${h.l1}${h.kids.map(m=>f`<span class="kid-dot" style="background:${m}"></span>`)}</span>
                ${h.show2?f`<span class="l2">${h.l2}</span>`:k}
                ${h.stops?h.stops.map(m=>f`<span class="stop ${m.warn?"warn":""}">${m.text}</span>`):k}
                ${h.show3?f`<span class="l3">${h.l3}</span>`:k}
              </button>`)}
          ${Ne(e.overlaps,h=>h.key,h=>f`<div class="overlap" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"></div>`)}
          ${Ne(e.marks,h=>h.key,h=>f`<span class="mark" style="left:${h.x}px;top:${h.y}px;${h.right?"transform:translateX(-100%)":""}">${h.text}</span>`)}
          ${Ne(e.folds,h=>h.key,h=>f`<div class="fold" style="top:${h.y}px;width:${l-60}px;height:${h.h}px" aria-hidden="true">
                ${nh(l-60,h.h)}
              </div>
              <span class="fold-label" style="top:${h.y+h.h/2-9}px" title="${We(h.from)} to ${We(h.to)}">${h.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:k}
        </div>
      </div>
    `}renderAttention(e,n){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+n.length,d=this.chores,u=!!d&&!Bs(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?k:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${u?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?f`<div class="attn-chores">${n.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${le`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${ln(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:k}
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
              </div>`:k}
        </div>`)}
      ${this.wide&&a&&!ln(a)&&this.page==="rides"?this.renderLegend():k}
    `}kidColorOf(e){let n=this.plan?$e(this.plan).get(e):void 0;if(n)return n;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return de(Math.max(0,o))}renderLunchChip(e,n=!1){let o=this.lunch,i=o?.kids.find(u=>u.id===e);if(!o||!i)return k;this.tick;let r=this.today(),a=fr(i,r.date,r.minutes,this.lunchDraft);if(!a)return k;let l=an[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${d}
      >${a.lunch==="bring"?ta:na}<span class="lunch-chip-text"
        >${l}${n?k:` ${a.when}`}${!n&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:k}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=cr(e),o=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:De(e.today),i=n.indexOf(o),r=u=>{let c=n[i+u];c&&(this.lunchMonth=c)},a=e.kids.some(u=>u.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(u=>u.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:k;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Kn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=n.length-1} @click=${()=>r(1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<De(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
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
    </div>`}renderLunchCard(e,n,o,i){let r=this.kidColorOf(n.id),a=hr(e,n,o,this.lunchDraft),l=o<De(e.today),d=pr(a,l),u=a.flat(),c=u.filter(w=>!w.outside&&!w.past&&w.lunch),p=n.days_off.filter(w=>De(w.first)<=o&&o<=De(w.last)),h=w=>c.filter(C=>Wn(C.date)===w),m=w=>{let C=h(w);if(!C.length)return;let b=C.every(y=>y.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,C.map(y=>y.date),b)},v=d.bring+d.buy?`${d.bring} Bring · ${d.buy} Buy${o===De(e.today)?" left this month":""}`:l?"No school days this month":"No school days left this month";return f`<section class="chore-col lunch-card ${i?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Te(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${v}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${an[n.default]} unless picked</span>
          ${e.kids.length<2?k:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:n.id}
              >
                ${i?qc:Vc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:k}
      <div class="lunch-grid ${l?"over":""}" role="grid" aria-label=${`${n.name}, ${Kn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((w,C)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!h(C).length}
            aria-label=${`${h(C).every(b=>b.lunch==="bring")?"Buy":"Bring"} every ${w} left in ${Kn(o)} for ${n.name}`}
            @click=${()=>m(C)}
          >
            ${w}
          </button>`)}
        ${u.map(w=>this.renderLunchCell(n,w,i))}
      </div>
      ${p.length?f`<p class="lunch-offs">
            No school:
            ${p.map(w=>{let C=w.first<`${o}-01`?`${o}-01`:w.first,b=De(w.last)>o?St(`${Ks(o)}-01`,-1):w.last;return`${C===b?pi(C):`${pi(C)}–${pi(b)}`} ${ur(w.title)}`}).join(" · ")}
          </p>`:k}
    </section>`}renderLunchCell(e,n,o=!1){if(n.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return f`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=n.lunch,r=i==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),u=l?`${e.name}, ${Oe(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Oe(n.date)}: ${an[i]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${an[r]}.`;return f`<button
      type="button"
      class="lunch-day ${i} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${u}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${i==="bring"?ta:na}${an[i]}</span>
      ${n.menu?f`<span class="lunch-menu">${n.menu}</span>${o&&n.sides?f`<span class="lunch-sides">${n.sides}</span>`:k}`:l?f`<span class="lunch-menu add">${ts} Menu</span>`:k}
    </button>`}renderChoreRow(e,n=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(I=>I.id===e.kid),a=(this.plan?$e(this.plan).get(e.kid):void 0)??de(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),u=d===void 0||ia(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=i&&u.done_by&&u.done_by!==e.kid?o.people?.find(I=>I.id===u.done_by)?.name??u.done_by_name??null:null,p=`${Fn(u,o.today,o.time_zone)}${c?` · by ${c}`:""}`,h=i||Qo(e),m=i?this.pointsFlash.get(e.id):void 0,v=!i&&Zo(e,Date.now()),w=`${n?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${m?`Earned ${qe(m)}. `:""}${i?"Done.":"Tap when it’s done."}`,C=f`<span class="box" aria-hidden="true"
        >${i?le`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Mt(u.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:k}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:k}
      <span class="chore-text">
        <span class="chore-title">${n?f`<span class="chore-kid">${l}</span> · `:k}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:k}</span>`:k}
      </span>
      ${m?f`<span class="pts-flash" aria-hidden="true">+${qe(m)}</span>`:k}`,b=`chore ${i?"done":""} ${Mt(u.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${h?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return h?f`<button type="button" class=${b} style=${y} aria-pressed=${i?"true":"false"} aria-label=${w} @click=${()=>this.tapChore(e)}>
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
      </div>`;if(this.manage)return this.renderManage(e);if(Bs(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ts} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),o=n.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:k;this.tick;let i=tr(e,this.plan?$e(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${Kc} Points this week`}</button>`:k}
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
    </div>`}renderChoreList(e,n){return f`<div class="chore-list">
            ${n.overdue.length?f`<h3 class="chore-group overdue">Missed</h3>
                  ${n.overdue.map(o=>this.renderChoreRow(o))}`:k}
            ${n.now.length?f`<h3 class="chore-group">To do</h3>
                  ${n.now.map(o=>this.renderChoreRow(o))}`:k}
            ${n.done.length?f`<h3 class="chore-group">Done</h3>
                  ${n.done.map(o=>this.renderChoreRow(o))}`:k}
            ${n.later.map(o=>f`<h3 class="chore-group">${o.date===e.today?"Later today":Xc(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?f`<p class="chore-none">No chores this week.</p>`:k}
          </div>`}renderPointsLog(e,n){let o=Os(e,n);return f`<div class="points-log">
      ${o.length?o.map(i=>f`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?f`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${qo(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${qe(i.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=ar(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?$e(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??de(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Te(i.name)}</span>${i.name} <strong>${qe(n[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,o=n.kids,i=this.plan?$e(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(Us).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${Fs(e.who,o,e.take_turns)} · ${Hs(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${oa(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:k}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(c=>c.id===l),u=i?.get(l)??de(Math.max(0,d));return f`<span class="kid-dot" style="background:${u.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ts} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):k}
      ${e.templates.length?n.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?f`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:k}):f`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return f``;let o=n.kids,i=this.plan?$e(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(v=>v.id===e.template):void 0,l=js(e),d=(a?.problems??[]).filter(v=>v!=="who:"),u=(v,w,C,b=!1)=>f`<button type="button" class="choice ${b?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${C}>${w}</button>`,c=(v,w,C,b)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${b??k} ?disabled=${r} @click=${C}>${w}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??tn(v):tn(v)})},h=v=>{let w=e.who.includes(v)?e.who.filter(C=>C!==v):o.filter(C=>C.id===v||e.who.includes(C.id)).map(C=>C.id);this.changeDraft({who:w})},m;if(e.repeats==="school"){let v=e.days===ut?new Set:e.days===""?new Set([0,1,2,3,4]):en(e.days)??new Set,w=C=>{let b=new Set(v);b.has(C)?b.delete(C):b.add(C),this.changeDraft({days:b.size===5?"":b.size?Ns(b):ut})};m=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${ct.slice(0,5).map((C,b)=>c(v.has(b),C.slice(0,2),()=>w(b),C))}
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
          ${C?u(!0,v,()=>{}):k}
        </div>
        ${w!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||w<=1} @click=${()=>this.changeDraft({days:String(w-1)})}>−</button>
                <span class="arrive-value">${zs(w)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||w>=31} @click=${()=>this.changeDraft({days:String(w+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":C?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")m=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",w=e.days===ut?new Set:v?new Set:en(e.days)??new Set,C=b=>{let y=new Set(w);y.has(b)?y.delete(b):y.add(b),this.changeDraft({days:y.size?Ns(y)||"Mon-Sun":ut})};m=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${u(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${u(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${ct.map((b,y)=>c(w.has(y),b.slice(0,2),()=>C(y),b))}
              </div>
              <div class="chips">
                ${c(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${c(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:k}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?Fs(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===ut?"No days picked":Hs(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(Us).join(". ")}. Saving fixes it.</p>`:k}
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
          ${e.icon&&!ea.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):k}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${Gc}
              @emoji-click=${v=>{let w=v.detail.unicode;w&&this.changeDraft({icon:w}),this.iconMore=!1}}
            ></emoji-picker>`:k}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((v,w)=>{let C=i?.get(v.id)??de(w),b=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${C.color};--rgb:${C.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${r} @click=${()=>h(v.id)}>
              <span class="avatar" aria-hidden="true">${Te(v.name)}</span>${v.name}
            </button>`})}
        </div>
        ${e.who.length>1?f`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${u(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${u(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:k}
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
      ${e.repeats==="school"?k:f`<div class="field arrive every-row">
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
          placeholder=${String(n.points?.default??1)}
          .value=${e.points===null?"":String(e.points)}
          ?disabled=${r}
          @input=${v=>{let w=v.target,C=rr(w.value);w.value=C===null?"":String(C),this.changeDraft({points:C})}}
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
            </button>`:k}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return f``;let o=e.busy,i=u=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...u})},r=u=>i({kids:e.kids.includes(u)?e.kids.filter(c=>c!==u):[...e.kids,u]}),a=n.kids.filter(u=>nn(u,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Oe(e.date)}</span>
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
              <span class="avatar" aria-hidden="true">${Te(u.name)}</span>${u.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?f`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:k}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!d} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return f``;if(this.choreDone(e))return this.renderDoneChore(e,n);let o=n.people?.length?n.people:n.kids.map(c=>({...c,role:"kid"})),i=n.kids.findIndex(c=>c.id===e.kid),r=n.kids[i],a=this.plan?$e(this.plan):void 0,l=a?.get(e.kid)??de(Math.max(0,i)),d=o.filter(c=>c.id!==e.kid),u=c=>{let p=n.kids.findIndex(h=>h.id===c.id);return p>=0?(a?.get(c.id)??de(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:k}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Fn(e,n.today,n.time_zone)}</span>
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
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${u(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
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
    `}renderDoneChore(e,n){let o=n.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Fn(e,n.today,n.time_zone)}${i?` · by ${i}`:""}`,a=!Mt(e.state)&&e.earned!=null?` · ${oa(e.earned)}`:"";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:k}${e.title}</span>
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
    </div>`}ownHint(e,n){let o=Pt(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${W(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${W(n.start)} to ${W(n.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=n.along.map(r=>ae(e).includes(r)?ue(e,r):xe(e,r));return`${o} drives there and back${i.length?`, with ${At(i)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return f``;let{day:o,event:i}=n,r=ae(e),a=Bo(e,i),l=Pt(e,i),d=!!this.pending,u=$=>this.pending?.key===$?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let $ of e.days)for(let j of $.events)for(let z of[j.drop,j.pick])z&&z!=="none"&&!r.includes(z)&&!c.some(B=>B.toLowerCase()===z.toLowerCase())&&c.push(z);let p=new Set(e.days.flatMap($=>$.events.filter(j=>j.title===i.title).flatMap(j=>[j.drop,j.pick].map(z=>(z??"").toLowerCase()))));c.sort(($,j)=>Number(p.has(j.toLowerCase()))-Number(p.has($.toLowerCase())));let h=$=>{if(!i.sides.includes($))return k;let j=u($)??u("both"),z=$==="drop"?i.drop:i.pick,B=j!==void 0?String(j):i.no_ride_unless_named&&z==="none"?"":z,ne=B===""&&!(j===void 0&&i.no_ride_unless_named),F=B&&B!=="none"&&!r.includes(B)?B:"",fe=q=>{this.otherOpen=null,this.setRide(i,$,B===q?"":q,r)},se=[...r.map(q=>[q,As(e,q)]),["none","Not needed"]],S=`${i.id}|${$}`,ee=this.otherOpen===S;return f`<div class="field ride-box">
        <span class="field-label">${$==="drop"?"Drop-off":"Pick-up"} ${ne?f`<span class="nobody">· nobody yet</span>`:k}</span>
        <div role="group" aria-label=${$==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${se.length+1}, minmax(0, 1fr))">
          ${se.map(([q,Re])=>f`<button type="button" class="choice" aria-pressed=${B===q?"true":"false"} ?disabled=${d} @click=${()=>fe(q)}>
                ${Re}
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
        ${ee?f`${c.length?f`<div role="group" aria-label=${$==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(q=>f`<button type="button" class="chip" aria-pressed=${B.toLowerCase()===q.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>fe(q)}>
                    ${q}
                  </button>`)}
            </div>`:k}
        <input
          type="text"
          .value=${F&&!c.some(q=>q.toLowerCase()===F.toLowerCase())?F:""}
          ?disabled=${d}
          aria-label=${$==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${q=>{let Re=q.target.value.trim();Re&&Re!==B&&fe(Re)}}
          @keydown=${q=>{q.key==="Enter"&&q.target.blur()}}
        />`:k}
        ${!b&&B!==""&&B!=="none"?m($,B):k}
      </div>`},m=($,j)=>{let z=u(`along-${$}`),B=z!==void 0?z:$==="pick"?i.pick_along??[]:i.along,ne=new Set(o.events.filter(se=>se.event_id===i.event_id&&!se.own).map(se=>se.kid)),F=[...we(e).filter(se=>se!==i.kid&&!ne.has(se)),...r.filter(se=>se!==j)];return F.length?f`<div class="field-sub">
        <span class="field-label">${$==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${$==="pick"?"Coming home too. Anyone already there just gets in.":$==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${$==="drop"?"Riding along on the drop-off":$==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${F.map(se=>{let S=r.includes(se),ee=S?ue(e,se):xe(e,se),q=S?ze:$e(e).get(se)??de(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${q.color};--rgb:${q.rgb}"
              aria-pressed=${B.includes(se)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,se,$)}
            >
              <span class="avatar ${S?"driver":""}" aria-hidden="true">${Te(ee)}</span>${ee}
            </button>`})}
        </div>
      </div>`:k},v=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",w=i.drop===i.pick&&r.includes(i.drop),C=u("stay"),b=C!==void 0?!!C:i.stay&&w,y=u("along"),I=y!==void 0?y:i.along,K=i.own?[...we(e),...r.filter($=>$!==i.own)]:[],J=i.own!=null&&i.takes!=null,T=i.own!=null&&!J,A=u("takes"),x=A!==void 0?A:i.takes??null,P=u("arrive"),E=this.arriveDraft!==void 0?this.arriveDraft:P!==void 0?P:i.arrive_by,D=u("leave"),H=this.leaveDraft!==void 0?this.leaveDraft:D!==void 0?D:i.leave_by??null,V=($,j)=>{let z=$==="arrive",B=z?i.start:i.end,ne=fe=>()=>z?this.nudgeArrive(i,fe):this.nudgeLeave(i,fe),F=(fe,se,S,ee)=>f`<button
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
      </div>`},Q=i.sides.includes("pick")||i.own!=null,X=E!=null||this.timesOpen.arrive,U=Q&&(H!=null||this.timesOpen.leave),Z=$=>()=>{this.timesOpen={...this.timesOpen,[$]:!0}},be=()=>f`${X?V("arrive",E??i.start):k}
      ${U?V("leave",H??i.end):k}
      ${!X||!U&&Q?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${X?k:f`<button type="button" class="chip" ?disabled=${d} @click=${Z("arrive")}>Arrive early or late</button>`}
              ${!U&&Q?f`<button type="button" class="chip" ?disabled=${d} @click=${Z("leave")}>Leave early or late</button>`:k}
            </div>
          </div>`:k}`,Ce=i.sides.includes("drop")&&i.sides.includes("pick"),Ie=Ce&&(b||this.stayDraft===i.id),Fe=()=>{let $=Ce?f`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Ie?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Ie?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(i,!0,v):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:k;if(!Ie)return f`${$} ${h("drop")} ${h("pick")}`;let j=b&&w?i.drop:"";return f`${$}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${j?k:f`<span class="nobody">· nobody yet</span>`}</span>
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
          ${j?m("both",j):k}
        </div>`},te=[],Ae=$=>$==="none"?"Not needed":As(e,$),Ue=$=>r.includes($)?ue(e,$):xe(e,$),pe=($,j,z)=>{j===""&&!z.length||te.push(`${$}: ${[j===""?"TBD":Ae(j),...z.map(Ue)].join(", ")}`)},Me=$=>i.no_ride_unless_named&&$==="none"?"":$;i.own||pe("Drop-off",Me(i.drop),i.along),i.own||pe("Pick-up",Me(i.pick),i.pick_along??[]),!i.own&&i.stay&&te.push("Stay: yes"),J&&te.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&te.push(`Take along: ${i.along.map(Ue).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&te.push(`Arrive: ${yn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&te.push(`Leave: ${yn(i.leave_by-i.end)}`);let Ee=u("attending"),Se=Ee!==void 0?!!Ee:i.attending!==!1;i.attending===!1&&te.splice(0,te.length,"Attending: no");let _=Xt(e,i);_&&te.push(`From: ${_.feed_name}`);let L=this.renderAddedFrom(e,_),g=o.date===this.today().date?"":`${he(o.date)} · `,M=Hn(i),R=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${g}${J?"any time ":""}${M}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let $=i.place_name&&i.place_name!==i.title?i.place_name:"",j=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${R}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:k}
        ${$?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${$}</span></div>`:k}
        <p class="field-hint">
          ${Se?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${j}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!Se)}>
          ${Se?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:k}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],..._?[`From: ${_.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${L}`}return i.where==="home"?f`${R}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${L}`:f`
      ${R}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:k}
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
          </div>`:k}
      ${Se?f`${i.where==="anywhere"?f`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:k}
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
                </span>`:k}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,x!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${x!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:k}
      ${T&&K.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${K.map($=>f`<button type="button" class="chip" aria-pressed=${I.includes($)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,$)}>
                  ${r.includes($)?ue(e,$):xe(e,$)}
                </button>`)}
            </div>
          </div>`:k}
      ${J?k:be()}
`:f`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!Se)}>
        ${Se?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:k}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${te.length?te.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${Se&&!i.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:k}
      ${L}
    `}renderAddedFrom(e,n){if(!n)return k;let o=e.outside?.feeds.find(l=>l.id===n.feed),i=o?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${n.feed_name}`}
          </button>`:k}
    </div>`}};cn.styles=mr,cn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",cn);function nh(s,t){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let u=+(d*i).toFixed(1);r.push(`${u},${d%2?5:0}`),a.push(`${u},${t-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${le`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function ia(s,t){return t===!1?!ht(s):t===!0?ht(s)&&!Mt(s.state):s.state===t}function sh(s){return`${s} ${s===1?"chore":"chores"} done`}function oa(s){return`${qe(s)} ${s===1?"point":"points"}`}function ih(){let s=[document];for(let t of document.querySelectorAll("*"))t.shadowRoot&&s.push(t.shadowRoot);return s}function la(s=3e3){let t=new CSSStyleSheet;t.replaceSync("*, *::before, *::after { cursor: none !important; }"),t.disabled=!0;let e,n=i=>{if(i)for(let r of ih())r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,t]);t.disabled=!i},o=i=>{if(clearTimeout(e),i.pointerType==="touch"){n(!0);return}n(!1),e=setTimeout(()=>n(!0),s)};window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("pointerdown",o,{passive:!0}),e=setTimeout(()=>n(!0),s)}function da(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function ca(s,t,e){if(!t)return()=>{};let n=e.everyMs??6e5,o=e.retryMs??3e4,i=e.idleMs??12e4,r=null,a=null,l=0,d=!1,u=m=>{if(d||a)return;let v=e.idleFor();if(v>=i){e.reload(m);return}a=setTimeout(()=>{a=null,u(m)},i-v)},c=async()=>{try{let m=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=m["kiosk.js"];!d&&v&&v!==t&&u(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},o)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let h=setInterval(()=>void c(),n);return()=>{d=!0,clearInterval(h),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function ha(s,t=6e4,e=15e3){let n=null,o=setInterval(()=>{if(!s.connected||n)return;let i=!1;n=setTimeout(()=>{n=null,!i&&s.connected&&s.reconnect(!0)},e);let r=()=>{i=!0,n&&clearTimeout(n),n=null};s.ping().then(r,r)},t);return()=>{clearInterval(o),n&&clearTimeout(n),n=null}}var ua=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],pa=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function fa(s,t,e,n){let o=Math.max(0,Math.min(t,s.length)),i=Math.max(o,Math.min(e,s.length));return{value:s.slice(0,o)+n+s.slice(i),caret:o+n.length}}function ga(s,t,e){let n=Math.max(0,Math.min(t,s.length)),o=Math.max(n,Math.min(e,s.length));if(n!==o)return{value:s.slice(0,n)+s.slice(o),caret:n};if(n===0)return{value:s,caret:0};let i=Array.from(s.slice(0,n));i.pop();let r=i.join("");return{value:r+s.slice(n),caret:r.length}}function ma(s,t){return t===0||/\s$/.test(s.slice(0,t))}var oh=new Set(["text","search","email","url","tel","number","password"]);function ba(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&oh.has(s.type)&&!s.readOnly&&!s.disabled}var rh={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},ah={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},hn=class extends Le{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=n=>n.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let n=e.selectionStart,o=e.selectionEnd;if(n!==null&&o!==null)return[n,o]}catch{}return[e.value.length,e.value.length]}apply(e,n,o){e.value=n;try{e.setSelectionRange(o,o)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=ma(this.field.value,e)}press(e){let n=this.field;if(n){switch(e){case"hide":n.blur();return;case"done":this.commit(),n.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),n.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[o,i]=this.selection(n),r=ga(n.value,o,i);this.apply(n,r.value,r.caret);break}default:{let o=e==="space"?" ":this.shift?e.toUpperCase():e,[i,r]=this.selection(n),a=fa(n.value,i,r,o);this.apply(n,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let n=e.length>1,o=e==="layout"?this.layout==="letters"?"123":"ABC":rh[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":n?"wide":""}
      aria-label=${ah[e]??o}
      aria-pressed=${e==="shift"?String(this.shift):k}
      @click=${()=>this.press(e)}
    >
      ${o}
    </button>`}render(){let e=this.layout==="letters"?ua:pa;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(n=>f`<div class="row">${n.map(o=>this.key(o))}</div>`)}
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
  `,hn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",hn);function lh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function va(s){let t=new WeakSet,e=r=>{let a=r.composedPath();i(a);let l=a[0];ba(l)&&s.attach(l)},n=()=>{setTimeout(()=>{let r=lh();!s.target||r===s.target||(ba(r)?s.attach(r):s.detach())},0)},o=r=>{t.has(r)||(t.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",n))},i=r=>{for(let a of r)a instanceof ShadowRoot&&o(a)};o(document),document.addEventListener("pointerdown",r=>i(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var fi="mydashlight",dh=`/api/${fi}/pair`,ch=`/api/${fi}/pair/poll`,gi=`/${fi}`,mi="pair";function ya(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function xa(s,t){return`${s}${gi}?${mi}=${encodeURIComponent(t)}`}function hh(s,t,e=Date.now()){return{hassUrl:s,clientId:t.client_id,access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in,expires:e+t.expires_in*1e3}}var vt=class extends Error{constructor(t,e=!1){super(t),this.busy=e}};async function wa(s=fetch){let t=await s(dh,{method:"POST",cache:"no-store"});if(t.status===429)throw new vt("Too many screens are asking to pair right now.",!0);if(!t.ok)throw new vt(`Home Assistant answered ${t.status}.`);return await t.json()}async function $a(s,t,e=fetch){let n=await e(ch,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(n.status===404)return{status:"expired"};if(!n.ok)throw new vt(`Home Assistant answered ${n.status}.`);let o=await n.json();return o.status==="paired"&&o.auth?{status:"paired",auth:hh(t,o.auth)}:{status:"pending"}}var Bt=function(s,t){let o=s,i=un[t],r=null,a=0,l=null,d=[],u={},c=function(T,A){a=o*4+17,r=(function(x){let P=new Array(x);for(let E=0;E<x;E+=1){P[E]=new Array(x);for(let D=0;D<x;D+=1)P[E][D]=null}return P})(a),p(0,0),p(a-7,0),p(0,a-7),v(),m(),C(T,A),o>=7&&w(T),l==null&&(l=I(o,i,d)),b(l,A)},p=function(T,A){for(let x=-1;x<=7;x+=1)if(!(T+x<=-1||a<=T+x))for(let P=-1;P<=7;P+=1)A+P<=-1||a<=A+P||(0<=x&&x<=6&&(P==0||P==6)||0<=P&&P<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=P&&P<=4?r[T+x][A+P]=!0:r[T+x][A+P]=!1)},h=function(){let T=0,A=0;for(let x=0;x<8;x+=1){c(!0,x);let P=Ze.getLostPoint(u);(x==0||T>P)&&(T=P,A=x)}return A},m=function(){for(let T=8;T<a-8;T+=1)r[T][6]==null&&(r[T][6]=T%2==0);for(let T=8;T<a-8;T+=1)r[6][T]==null&&(r[6][T]=T%2==0)},v=function(){let T=Ze.getPatternPosition(o);for(let A=0;A<T.length;A+=1)for(let x=0;x<T.length;x+=1){let P=T[A],E=T[x];if(r[P][E]==null)for(let D=-2;D<=2;D+=1)for(let H=-2;H<=2;H+=1)D==-2||D==2||H==-2||H==2||D==0&&H==0?r[P+D][E+H]=!0:r[P+D][E+H]=!1}},w=function(T){let A=Ze.getBCHTypeNumber(o);for(let x=0;x<18;x+=1){let P=!T&&(A>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=P}for(let x=0;x<18;x+=1){let P=!T&&(A>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=P}},C=function(T,A){let x=i<<3|A,P=Ze.getBCHTypeInfo(x);for(let E=0;E<15;E+=1){let D=!T&&(P>>E&1)==1;E<6?r[E][8]=D:E<8?r[E+1][8]=D:r[a-15+E][8]=D}for(let E=0;E<15;E+=1){let D=!T&&(P>>E&1)==1;E<8?r[8][a-E-1]=D:E<9?r[8][15-E-1+1]=D:r[8][15-E-1]=D}r[a-8][8]=!T},b=function(T,A){let x=-1,P=a-1,E=7,D=0,H=Ze.getMaskFunction(A);for(let V=a-1;V>0;V-=2)for(V==6&&(V-=1);;){for(let Q=0;Q<2;Q+=1)if(r[P][V-Q]==null){let X=!1;D<T.length&&(X=(T[D]>>>E&1)==1),H(P,V-Q)&&(X=!X),r[P][V-Q]=X,E-=1,E==-1&&(D+=1,E=7)}if(P+=x,P<0||a<=P){P-=x,x=-x;break}}},y=function(T,A){let x=0,P=0,E=0,D=new Array(A.length),H=new Array(A.length);for(let U=0;U<A.length;U+=1){let Z=A[U].dataCount,be=A[U].totalCount-Z;P=Math.max(P,Z),E=Math.max(E,be),D[U]=new Array(Z);for(let te=0;te<D[U].length;te+=1)D[U][te]=255&T.getBuffer()[te+x];x+=Z;let Ce=Ze.getErrorCorrectPolynomial(be),Fe=pn(D[U],Ce.getLength()-1).mod(Ce);H[U]=new Array(Ce.getLength()-1);for(let te=0;te<H[U].length;te+=1){let Ae=te+Fe.getLength()-H[U].length;H[U][te]=Ae>=0?Fe.getAt(Ae):0}}let V=0;for(let U=0;U<A.length;U+=1)V+=A[U].totalCount;let Q=new Array(V),X=0;for(let U=0;U<P;U+=1)for(let Z=0;Z<A.length;Z+=1)U<D[Z].length&&(Q[X]=D[Z][U],X+=1);for(let U=0;U<E;U+=1)for(let Z=0;Z<A.length;Z+=1)U<H[Z].length&&(Q[X]=H[Z][U],X+=1);return Q},I=function(T,A,x){let P=ka.getRSBlocks(T,A),E=Ta();for(let H=0;H<x.length;H+=1){let V=x[H];E.put(V.getMode(),4),E.put(V.getLength(),Ze.getLengthInBits(V.getMode(),T)),V.write(E)}let D=0;for(let H=0;H<P.length;H+=1)D+=P[H].dataCount;if(E.getLengthInBits()>D*8)throw"code length overflow. ("+E.getLengthInBits()+">"+D*8+")";for(E.getLengthInBits()+4<=D*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=D*8||(E.put(236,8),E.getLengthInBits()>=D*8));)E.put(17,8);return y(E,P)};u.addData=function(T,A){A=A||"Byte";let x=null;switch(A){case"Numeric":x=uh(T);break;case"Alphanumeric":x=ph(T);break;case"Byte":x=fh(T);break;case"Kanji":x=gh(T);break;default:throw"mode:"+A}d.push(x),l=null},u.isDark=function(T,A){if(T<0||a<=T||A<0||a<=A)throw T+","+A;return r[T][A]},u.getModuleCount=function(){return a},u.make=function(){if(o<1){let T=1;for(;T<40;T++){let A=ka.getRSBlocks(T,i),x=Ta();for(let E=0;E<d.length;E++){let D=d[E];x.put(D.getMode(),4),x.put(D.getLength(),Ze.getLengthInBits(D.getMode(),T)),D.write(x)}let P=0;for(let E=0;E<A.length;E++)P+=A[E].dataCount;if(x.getLengthInBits()<=P*8)break}o=T}c(!1,h())},u.createTableTag=function(T,A){T=T||2,A=typeof A>"u"?T*4:A;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+A+"px;",x+='">',x+="<tbody>";for(let P=0;P<u.getModuleCount();P+=1){x+="<tr>";for(let E=0;E<u.getModuleCount();E+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+T+"px;",x+=" height: "+T+"px;",x+=" background-color: ",x+=u.isDark(P,E)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},u.createSvgTag=function(T,A,x,P){let E={};typeof arguments[0]=="object"&&(E=arguments[0],T=E.cellSize,A=E.margin,x=E.alt,P=E.title),T=T||2,A=typeof A>"u"?T*4:A,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-title":null;let D=u.getModuleCount()*T+A*2,H,V,Q,X,U="",Z;for(Z="l"+T+",0 0,"+T+" -"+T+",0 0,-"+T+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=E.scalable?"":' width="'+D+'px" height="'+D+'px"',U+=' viewBox="0 0 '+D+" "+D+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=P.text||x.text?' role="img" aria-labelledby="'+K([P.id,x.id].join(" ").trim())+'"':"",U+=">",U+=P.text?'<title id="'+K(P.id)+'">'+K(P.text)+"</title>":"",U+=x.text?'<description id="'+K(x.id)+'">'+K(x.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',Q=0;Q<u.getModuleCount();Q+=1)for(X=Q*T+A,H=0;H<u.getModuleCount();H+=1)u.isDark(Q,H)&&(V=H*T+A,U+="M"+V+","+X+Z);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},u.createDataURL=function(T,A){T=T||2,A=typeof A>"u"?T*4:A;let x=u.getModuleCount()*T+A*2,P=A,E=x-A;return yh(x,x,function(D,H){if(P<=D&&D<E&&P<=H&&H<E){let V=Math.floor((D-P)/T),Q=Math.floor((H-P)/T);return u.isDark(Q,V)?0:1}else return 1})},u.createImgTag=function(T,A,x){T=T||2,A=typeof A>"u"?T*4:A;let P=u.getModuleCount()*T+A*2,E="";return E+="<img",E+=' src="',E+=u.createDataURL(T,A),E+='"',E+=' width="',E+=P,E+='"',E+=' height="',E+=P,E+='"',x&&(E+=' alt="',E+=K(x),E+='"'),E+="/>",E};let K=function(T){let A="";for(let x=0;x<T.length;x+=1){let P=T.charAt(x);switch(P){case"<":A+="&lt;";break;case">":A+="&gt;";break;case"&":A+="&amp;";break;case'"':A+="&quot;";break;default:A+=P;break}}return A},J=function(T){T=typeof T>"u"?2:T;let x=u.getModuleCount()*1+T*2,P=T,E=x-T,D,H,V,Q,X,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},Z={"██":"▀","█ ":"▀"," █":" ","  ":" "},be="";for(D=0;D<x;D+=2){for(V=Math.floor((D-P)/1),Q=Math.floor((D+1-P)/1),H=0;H<x;H+=1)X="█",P<=H&&H<E&&P<=D&&D<E&&u.isDark(V,Math.floor((H-P)/1))&&(X=" "),P<=H&&H<E&&P<=D+1&&D+1<E&&u.isDark(Q,Math.floor((H-P)/1))?X+=" ":X+="█",be+=T<1&&D+1>=E?Z[X]:U[X];be+=`
`}return x%2&&T>0?be.substring(0,be.length-x-1)+Array(x+1).join("▀"):be.substring(0,be.length-1)};return u.createASCII=function(T,A){if(T=T||1,T<2)return J(A);T-=1,A=typeof A>"u"?T*2:A;let x=u.getModuleCount()*T+A*2,P=A,E=x-A,D,H,V,Q,X=Array(T+1).join("██"),U=Array(T+1).join("  "),Z="",be="";for(D=0;D<x;D+=1){for(V=Math.floor((D-P)/T),be="",H=0;H<x;H+=1)Q=1,P<=H&&H<E&&P<=D&&D<E&&u.isDark(V,Math.floor((H-P)/T))&&(Q=0),be+=Q?X:U;for(V=0;V<T;V+=1)Z+=be+`
`}return Z.substring(0,Z.length-1)},u.renderTo2dContext=function(T,A){A=A||2;let x=u.getModuleCount();for(let P=0;P<x;P++)for(let E=0;E<x;E++)T.fillStyle=u.isDark(P,E)?"black":"white",T.fillRect(E*A,P*A,A,A)},u};Bt.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Bt.createStringToBytes=function(s,t){let e=(function(){let o=bh(s),i=function(){let l=o.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=i(),u=i(),c=i(),p=String.fromCharCode(l<<8|d),h=u<<8|c;a[p]=h,r+=1}if(r!=t)throw r+" != "+t;return a})(),n=63;return function(o){let i=[];for(let r=0;r<o.length;r+=1){let a=o.charCodeAt(r);if(a<128)i.push(a);else{let l=e[o.charAt(r)];typeof l=="number"?(l&255)==l?i.push(l):(i.push(l>>>8),i.push(l&255)):i.push(n)}}return i}};var _e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},un={L:1,M:0,Q:3,H:2},Qe={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ze=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,o={},i=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return o.getBCHTypeInfo=function(r){let a=r<<10;for(;i(a)-i(t)>=0;)a^=t<<i(a)-i(t);return(r<<10|a)^n},o.getBCHTypeNumber=function(r){let a=r<<12;for(;i(a)-i(e)>=0;)a^=e<<i(a)-i(e);return r<<12|a},o.getPatternPosition=function(r){return s[r-1]},o.getMaskFunction=function(r){switch(r){case Qe.PATTERN000:return function(a,l){return(a+l)%2==0};case Qe.PATTERN001:return function(a,l){return a%2==0};case Qe.PATTERN010:return function(a,l){return l%3==0};case Qe.PATTERN011:return function(a,l){return(a+l)%3==0};case Qe.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Qe.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Qe.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Qe.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){let a=pn([1],0);for(let l=0;l<r;l+=1)a=a.multiply(pn([1,et.gexp(l)],0));return a},o.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case _e.MODE_NUMBER:return 10;case _e.MODE_ALPHA_NUM:return 9;case _e.MODE_8BIT_BYTE:return 8;case _e.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case _e.MODE_NUMBER:return 12;case _e.MODE_ALPHA_NUM:return 11;case _e.MODE_8BIT_BYTE:return 16;case _e.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case _e.MODE_NUMBER:return 14;case _e.MODE_ALPHA_NUM:return 13;case _e.MODE_8BIT_BYTE:return 16;case _e.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},o.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let h=0,m=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let w=-1;w<=1;w+=1)p+w<0||a<=p+w||v==0&&w==0||m==r.isDark(c+v,p+w)&&(h+=1);h>5&&(l+=3+h-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let h=0;r.isDark(c,p)&&(h+=1),r.isDark(c+1,p)&&(h+=1),r.isDark(c,p+1)&&(h+=1),r.isDark(c+1,p+1)&&(h+=1),(h==0||h==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let u=Math.abs(100*d/a/a-50)/5;return l+=u*10,l},o})(),et=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),pn=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let o=0;for(;o<s.length&&s[o]==0;)o+=1;let i=new Array(s.length-o+t);for(let r=0;r<s.length-o;r+=1)i[r]=s[r+o];return i})(),n={};return n.getAt=function(o){return e[o]},n.getLength=function(){return e.length},n.multiply=function(o){let i=new Array(n.getLength()+o.getLength()-1);for(let r=0;r<n.getLength();r+=1)for(let a=0;a<o.getLength();a+=1)i[r+a]^=et.gexp(et.glog(n.getAt(r))+et.glog(o.getAt(a)));return pn(i,0)},n.mod=function(o){if(n.getLength()-o.getLength()<0)return n;let i=et.glog(n.getAt(0))-et.glog(o.getAt(0)),r=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)r[a]=n.getAt(a);for(let a=0;a<o.getLength();a+=1)r[a]^=et.gexp(et.glog(o.getAt(a))+i);return pn(r,0).mod(o)},n},ka=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(o,i){let r={};return r.totalCount=o,r.dataCount=i,r},e={},n=function(o,i){switch(i){case un.L:return s[(o-1)*4+0];case un.M:return s[(o-1)*4+1];case un.Q:return s[(o-1)*4+2];case un.H:return s[(o-1)*4+3];default:return}};return e.getRSBlocks=function(o,i){let r=n(o,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+i;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let u=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let h=0;h<u;h+=1)l.push(t(c,p))}return l},e})(),Ta=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let o=Math.floor(n/8);return(s[o]>>>7-n%8&1)==1},e.put=function(n,o){for(let i=0;i<o;i+=1)e.putBit((n>>>o-i-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let o=Math.floor(t/8);s.length<=o&&s.push(0),n&&(s[o]|=128>>>t%8),t+=1},e},uh=function(s){let t=_e.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(o(a.substring(l,l+1)),4):a.length-l==2&&r.put(o(a.substring(l,l+2)),7))};let o=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+i(r.charAt(l));return a},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return n},ph=function(s){let t=_e.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(i){return e.length},n.write=function(i){let r=e,a=0;for(;a+1<r.length;)i.put(o(r.charAt(a))*45+o(r.charAt(a+1)),11),a+=2;a<r.length&&i.put(o(r.charAt(a)),6)};let o=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return n},fh=function(s){let t=_e.MODE_8BIT_BYTE,e=s,n=Bt.stringToBytes(s),o={};return o.getMode=function(){return t},o.getLength=function(i){return n.length},o.write=function(i){for(let r=0;r<n.length;r+=1)i.put(n[r],8)},o},gh=function(s){let t=_e.MODE_KANJI,e=s,n=Bt.stringToBytes;(function(r,a){let l=n(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=n(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return~~(o.length/2)},i.write=function(r){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},i},_a=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,o){n=n||0,o=o||e.length;for(let i=0;i<o;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},mh=function(){let s=0,t=0,e=0,n="",o={},i=function(a){n+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(s=s<<8|a&255,t+=8,e+=1;t>=6;)i(s>>>t-6),t-=6},o.flush=function(){if(t>0&&(i(s<<6-t),s=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},o.toString=function(){return n},o},bh=function(s){let t=s,e=0,n=0,o=0,i={};i.read=function(){for(;o<8;){if(e>=t.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=t.charAt(e);if(e+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;n=n<<6|r(l.charCodeAt(0)),o+=6}let a=n>>>o-8&255;return o-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return i},vh=function(s,t){let e=s,n=t,o=new Array(s*t),i={};i.setPixel=function(d,u,c){o[u*e+d]=c},i.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(n),d.writeByte(0);let u=2,c=a(u);d.writeByte(u);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let u=d,c=0,p=0,h={};return h.write=function(m,v){if(m>>>v)throw"length over";for(;c+v>=8;)u.writeByte(255&(m<<c|p)),v-=8-c,m>>>=8-c,p=0,c=0;p=m<<c|p,c=c+v},h.flush=function(){c>0&&u.writeByte(p)},h},a=function(d){let u=1<<d,c=(1<<d)+1,p=d+1,h=l();for(let b=0;b<u;b+=1)h.add(String.fromCharCode(b));h.add(String.fromCharCode(u)),h.add(String.fromCharCode(c));let m=_a(),v=r(m);v.write(u,p);let w=0,C=String.fromCharCode(o[w]);for(w+=1;w<o.length;){let b=String.fromCharCode(o[w]);w+=1,h.contains(C+b)?C=C+b:(v.write(h.indexOf(C),p),h.size()<4095&&(h.size()==1<<p&&(p+=1),h.add(C+b)),C=b)}return v.write(h.indexOf(C),p),v.write(c,p),v.flush(),m.toByteArray()},l=function(){let d={},u=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=u,u+=1},c.size=function(){return u},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return i},yh=function(s,t,e){let n=vh(s,t);for(let a=0;a<t;a+=1)for(let l=0;l<s;l+=1)n.setPixel(l,a,e(l,a));let o=_a();n.write(o);let i=mh(),r=o.toByteArray();for(let a=0;a<r.length;a+=1)i.writeByte(r[a]);return i.flush(),"data:image/gif;base64,"+i},Ea=Bt,fp=Bt.stringToBytes;function Ca(s){let t=Ea(0,"M");t.addData(s),t.make();let e=t.getModuleCount(),n="";for(let o=0;o<e;o++)for(let i=0;i<e;i++)t.isDark(o,i)&&(n+=`M${i} ${o}h1v1h-1z`);return{size:e,d:n}}var xh=1e4,fn=class extends Le{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,n){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,n))}async newCode(){try{let e=await wa();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof vt&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),xh)}}async poll(e){let n=this.secret;if(n)try{let o=await $a(n,location.origin);if(!this.running||n!==this.secret)return;if(this.problem=null,o.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:o.auth}));return}if(o.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return k;let{size:e,d:n}=Ca(xa(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${le`<path d=${n} fill="#1c1e22" />`}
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
  `,fn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",fn);var bi="hassTokens";function Pa(){try{let s=localStorage.getItem(bi);return s?JSON.parse(s):null}catch{return null}}function vi(s){try{s?localStorage.setItem(bi,JSON.stringify(s)):localStorage.removeItem(bi)}catch{}}function wh(s){let t=document.getElementById("problem");t&&(t.hidden=!1,t.querySelector("p").textContent=s)}function $h(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(t=>{let e=n=>{s.stop(),s.hidden=!0,t(n)};s.addEventListener("paired",n=>e(n.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function kh(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let t=location.search.includes("auth_callback");if(!t&&!Pa()){let e=await $h();e&&vi(e)}try{let e=await Bi({hassUrl:location.origin,loadTokens:async()=>Pa(),saveTokens:vi});t&&history.replaceState(null,"",location.pathname+Gs(location.search));let n=await Ni({auth:e});s.backend=new wn(n),ha(n),ca(n,da(import.meta.url),{reload:Th,idleFor:()=>Date.now()-La}),n.addEventListener("reconnect-error",(o,i)=>{i===2&&Ma()})}catch(e){if(e===2){Ma();return}wh(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var La=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>La=Date.now(),{capture:!0,passive:!0});var Aa="mydashlight-reloaded-for";function Th(s){try{if(sessionStorage.getItem(Aa)===s)return;sessionStorage.setItem(Aa,s)}catch{}location.reload()}function Ma(){vi(null),location.replace(location.pathname+Gs(location.search))}var Da=pt(location.search),Sa=document.querySelector("mydashlight-keyboard");Sa&&Da.keyboard!==!1&&va(Sa);Da.cursor!=="show"&&la();kh();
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
