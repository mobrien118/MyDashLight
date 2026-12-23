var ya=Object.defineProperty;var gs=(s,n)=>()=>(s&&(n=s(s=0)),n);var xa=(s,n)=>{for(var e in n)ya(s,e,{get:n[e],enumerable:!0})};function ss(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function fi(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function Gl(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Cr(s){return Gl(s,n=>n.unicode)}function Vl(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[l,d]]of Object.entries(o))i.createIndex(r,l,{multiEntry:d});return i}n(jt),n(kt,Bl,{[Sr]:[Nl,!0],[Mr]:[[Hl,Fl]],[Dr]:[Ul,!0]}),n(vi,void 0,{[Ar]:[""]})}function Lr(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function ql(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,Il);mi[s]=o,o.onupgradeneeded=i=>{i.oldVersion<jl&&Vl(o.result)},Lr(e,t,o)});return n.onclose=()=>xi(s),n}function Yl(s){return os[s]||(os[s]=ql(s)),os[s]}function Ve(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),l=typeof n=="string"?r.objectStore(n):n.map(p=>r.objectStore(p)),d;t(l,r,p=>{d=p}),r.oncomplete=()=>o(d),r.onerror=()=>i(r.error)})}function xi(s){let n=mi[s],e=n&&n.result;if(e){e.close();let t=as[s];if(t)for(let o of t)o()}delete mi[s],delete os[s],delete as[s]}function Xl(s){return new Promise((n,e)=>{xi(s);let t=indexedDB.deleteDatabase(s);Lr(n,e,t)})}function Zl(s,n){let e=as[s];e||(e=as[s]=[]),e.push(n)}function It(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||Jl.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Rr(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=Ql)}function ed(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:l,tags:d,emoji:p,version:u})=>{let a=[...new Set(Rr([...(r||[]).map(It).flat(),...(d||[]).map(It).flat(),...It(e),t]))].sort(),h={annotation:e,group:o,order:i,tags:d,tokens:a,unicode:p,version:u};if(t&&(h.emoticon=t),r&&(h.shortcodes=r),l){h.skinTones=[],h.skinUnicodes=[],h.skinVersions=[];for(let{tone:x,emoji:b,version:w}of l)h.skinTones.push(x),h.skinUnicodes.push(b),h.skinVersions.push(w)}return h})}function Or(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function $t(s,n,e){Or(s,"get",n,e)}function zr(s,n,e){Or(s,"getAll",n,e)}function wi(s){s.commit&&s.commit()}function td(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function Ir(s,n){let e=td(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function nd(s){return!await $i(s,jt,rs)}async function sd(s,n,e){let[t,o]=await Promise.all([gi,rs].map(i=>$i(s,jt,i)));return t===e&&o===n}async function id(s,n){return Ve(s,kt,Bt,(t,o,i)=>{let r,l=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=d=>{let p=d.target.result;for(let u of p)if(r=u.unicode,n(u))return i(u);if(p.length<50)return i();l()}};l()})}async function jr(s,n,e,t){try{let o=ed(n);await Ve(s,[kt,jt],yi,([i,r],l)=>{let d,p,u=0;function a(){++u===2&&h()}function h(){if(!(d===t&&p===e)){i.clear();for(let x of o)i.put(x);r.put(t,gi),r.put(e,rs),wi(l)}}$t(r,gi,x=>{d=x,a()}),$t(r,rs,x=>{p=x,a()})})}finally{}}async function od(s,n){return Ve(s,kt,Bt,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);zr(e.index(Mr),i,o)})}async function Nr(s,n){let e=Rr(It(n));return e.length?Ve(s,kt,Bt,(t,o,i)=>{let r=[],l=()=>{r.length===e.length&&d()},d=()=>{let p=Ir(r,u=>u.unicode);i(p.sort((u,a)=>u.order<a.order?-1:1))};for(let p=0;p<e.length;p++){let u=e[p],a=p===e.length-1?IDBKeyRange.bound(u,u+"￿",!1,!0):IDBKeyRange.only(u);zr(t.index(Sr),a,h=>{r.push(h),l()})}}):[]}async function rd(s,n){let e=await Nr(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await id(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function ad(s,n){return Ve(s,kt,Bt,(e,t,o)=>$t(e,n,i=>{if(i)return o(i);$t(e.index(Dr),n,r=>o(r||null))}))}function $i(s,n,e){return Ve(s,n,Bt,(t,o,i)=>$t(t,e,i))}function ld(s,n,e,t){return Ve(s,n,yi,(o,i)=>{o.put(t,e),wi(i)})}function dd(s,n){return Ve(s,vi,yi,(e,t)=>$t(e,n,o=>{e.put((o||0)+1,n),wi(t)}))}function cd(s,n,e){return e===0?[]:Ve(s,[vi,kt],Bt,([t,o],i,r)=>{let l=[];t.index(Ar).openCursor(void 0,"prev").onsuccess=d=>{let p=d.target.result;if(!p)return r(l);function u(x){if(l.push(x),l.length===e)return r(l);p.continue()}let a=p.primaryKey,h=n.byName(a);if(h)return u(h);$t(o,a,x=>{if(x)return u(x);p.continue()})}})}function pd(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let l=e;for(let p=0;p<r.length;p++){let u=r.charAt(p),a=l.get(u);a||(a=new Map,l.set(u,a)),l=a}let d=l.get(is);d||(d=[],l.set(is,d)),d.push(o)}}return(o,i)=>{let r=e;for(let p=0;p<o.length;p++){let u=o.charAt(p),a=r.get(u);if(a)r=a;else return[]}if(i)return r.get(is)||[];let l=[],d=[r];for(;d.length;){let u=[...d.shift().entries()].sort((a,h)=>a[0]<h[0]?-1:1);for(let[a,h]of u)a===is?l.push(...h):d.push(h)}return l}}function ud(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||hd.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function Pr(s){ud(s);let n=(h,x)=>h.name.toLowerCase()<x.name.toLowerCase()?-1:1,e=s.sort(n),o=pd(s,h=>{let x=new Set;if(h.shortcodes)for(let b of h.shortcodes)for(let w of It(b))x.add(w);return x}),i=h=>o(h,!0),r=h=>o(h,!1),l=h=>{let x=It(h),b=x.map((w,v)=>(v<x.length-1?i:r)(w));return Ir(b,w=>w.name).sort(n)},d=new Map,p=new Map;for(let h of s){p.set(h.name.toLowerCase(),h);for(let x of h.shortcodes||[])d.set(x.toLowerCase(),h)}return{all:e,search:l,byShortcode:h=>d.get(h.toLowerCase()),byName:h=>p.get(h.toLowerCase())}}function un(s){if(!s)return s;if(fd&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Br(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function md(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||gd.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function Hr(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function bd(s){let n=await fetch(s,{method:"HEAD"});Hr(n,s);let e=n.headers.get("etag");return Br(e),e}async function bi(s){let n=await fetch(s);Hr(n,s);let e=n.headers.get("etag");Br(e);let t=await n.json();return md(t),[e,t]}function vd(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function yd(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function Fr(s){let n=JSON.stringify(s),e=yd(n),t=await crypto.subtle.digest("SHA-1",e),o=vd(t);return btoa(o)}async function xd(s,n){let e,t=await bd(n);if(!t){let o=await bi(n);t=o[0],e=o[1],t||(t=await Fr(e))}await sd(s,n,t)||(e||(e=(await bi(n))[1]),await jr(s,e,n,t))}async function wd(s,n){let[e,t]=await bi(n);e||(e=await Fr(t)),await jr(s,t,n,e)}async function $d(s,n){try{await xd(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var Il,jl,kt,jt,vi,Nl,Sr,Bl,Ar,Hl,Fl,Mr,gi,rs,Er,Bt,yi,Dr,Ul,Wl,Kl,mi,os,as,Jl,Ql,is,hd,fd,gd,Nt,ki=gs(()=>{Il=1,jl=1,kt="emoji",jt="keyvalue",vi="favorites",Nl="tokens",Sr="tokens",Bl="unicode",Ar="count",Hl="group",Fl="order",Mr="group-order",gi="eTag",rs="url",Er="skinTone",Bt="readonly",yi="readwrite",Dr="skinUnicodes",Ul="skinUnicodes",Wl="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Kl="en";mi={},os={},as={};Jl=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);Ql=2;is="";hd=["name","url"];fd=typeof wrappedJSObject<"u";gd=["annotation","emoji","group","order","version"];Nt=class{constructor({dataSource:n=Wl,locale:e=Kl,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Pr(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await Yl(this._dbName);Zl(this._dbName,this._clear);let e=this.dataSource;await nd(n)?await wd(n,e):this._lazyUpdate=$d(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return fi(n),await this.ready(),Cr(await od(this._db,n)).map(un)}async getEmojiBySearchQuery(n){ss(n),await this.ready();let e=this._custom.search(n),t=Cr(await Nr(this._db,n)).map(un);return[...e,...t]}async getEmojiByShortcode(n){ss(n),await this.ready();let e=this._custom.byShortcode(n);return e||un(await rd(this._db,n))}async getEmojiByUnicodeOrName(n){ss(n),await this.ready();let e=this._custom.byName(n);return e||un(await ad(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await $i(this._db,jt,Er)||0}async setPreferredSkinTone(n){return fi(n),await this.ready(),ld(this._db,jt,Er,n)}async incrementFavoriteEmojiCount(n){return ss(n),await this.ready(),dd(this._db,n)}async getTopFavoriteEmoji(n){return fi(n),await this.ready(),(await cd(this._db,this._custom,n)).map(un)}set customEmoji(n){this._custom=Pr(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await xi(this._dbName)}async delete(){await this._shutdown(),await Xl(this._dbName)}}});function Wr(s){return s.unicode.includes("‍")}function Md(s){let n=Kr(s,"#000"),e=Kr(s,"#fff");return n&&e&&Ad(n,e)}function Dd(){let s=Object.entries(Td);try{for(let[n,e]of s)if(Md(n))return e}catch{}finally{}return s[0][1]}function jd(s,n){if(n===0)return s;let e=s.indexOf(Od);return e!==-1?s.substring(0,e)+String.fromCodePoint(zd+n-1)+s.substring(e):(s.endsWith(Ld)&&(s=s.substring(0,s.length-1)),s+Rd+String.fromCodePoint(Id+n-1))}function Ne(s){s.preventDefault(),s.stopPropagation()}function Ci(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function ea(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Nd(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:l,category:d,annotation:p})=>({unicode:t,name:l,shortcodes:i,url:r,category:d,annotation:p,id:t||l,skins:o&&e(o)}))}function Hd(s,n,e){let t;Bd?(t=new ResizeObserver(e),t.observe(s)):ds(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function Gr(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function Vr(s,n,e){let t=Gr(n);if(!t){if(!Tt){Tt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])Tt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(Tt),Tt.firstChild.nodeValue=s,Gr(Tt)}finally{Tt.remove()}}return t}function Ud(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof Pi>"u"&&(Pi=Vr(Fd,n,n));let l=Vr(o.unicode,i,n)/1.8<Pi;Di.set(o.unicode,l),l||(t=!1)}return t}function Wd(s){return ea(s,n=>n)}function Kd(s){s&&(s.scrollTop=0)}function fn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function qr(s){return""+s}function Gd(s){let n=document.createElement("template");return n.innerHTML=s,n}function Zd(s,n){Xd?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function Jd(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function Qd(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=Jd(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&Zd(t,s)}function ec(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:l,attributeValuePost:d}}=e,p=s[i];if(o!==p)if(e.currentExpression=p,r)if(p===null)t.removeAttribute(r);else{let u=l+qr(p)+d;t.setAttribute(r,u)}else{let u;Array.isArray(p)?Qd(p,e):p instanceof Element?(u=p,t.replaceWith(u)):t.nodeValue=qr(p),u&&(e.targetNode=u)}}}function tc(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],l=0;for(let p=0,u=s.length;p<u;p++){let a=s[p];if(n+=a.slice(l),p===u-1)break;for(let g=0;g<a.length;g++)switch(a.charAt(g)){case"<":{a.charAt(g+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let h=r[r.length-1],x=fn(i,h,()=>[]),b,w,v;if(t){let g=/(\S+)="?([^"=]*)$/.exec(a);b=g[1],w=g[2];let m=/^([^">]*)("?)/.exec(s[p+1]);v=m[1],n=n.slice(0,-1*g[0].length),l=m[0].length}else l=0;let E={attributeName:b,attributeValuePre:w,attributeValuePost:v,expressionIndex:p};x.push(E),!e&&!t&&(n+=" ")}return{template:Gd(n),elementsToBindings:i}}function Yr(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function nc(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))Yr(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let l=n.get(++r);l&&Yr(l,i,e)}while(i=o.nextNode())}return e}function sc(s){let{template:n,elementsToBindings:e}=fn(Vd,s,()=>tc(s)),t=n.cloneNode(!0).content.firstElementChild,o=nc(t,e);return function(r){return ec(r,o),t}}function ic(s){let n=fn(qd,s,()=>new Map),e=Yd;function t(i,...r){let l=fn(n,i,()=>new Map);return fn(l,e,()=>sc(i))(r)}function o(i,r,l){return i.map((d,p)=>{let u=e;e=l(d);try{return r(d,p)}finally{e=u}})}return{map:o,html:t}}function oc(s,n,e,t,o,i,r,l,d){let{labelWithSkin:p,titleForEmoji:u,unicodeWithSkin:a}=e,{html:h,map:x}=ic(n);function b(g,m,_){return x(g,(R,G)=>h`<button role="${m?"option":"menuitem"}" aria-selected="${m?G===n.activeSearchItem:null}" aria-label="${p(R,n.currentSkinTone)}" title="${u(R)}" class="${"emoji"+(m&&G===n.activeSearchItem?" active":"")+(R.unicode?"":" custom-emoji")}" id="${`${_}-${R.id}`}" style="${R.unicode?null:`--custom-emoji-background: url(${JSON.stringify(R.url)})`}">${R.unicode?a(R,n.currentSkinTone):""}</button>`,R=>`${_}-${R.id}`)}let v=h`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${x(n.skinTones,(g,m)=>h`<div id="skintone-${m}" class="emoji ${m===n.activeSkinTone?"active":""}" aria-selected="${m===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[m]}" aria-label="${n.i18n.skinTones[m]}">${g}</div>`,g=>g)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${x(n.groups,g=>h`<button role="tab" class="nav-button" aria-controls="tab-${g.id}" aria-label="${n.i18n.categories[g.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===g.id}" title="${n.i18n.categories[g.name]}" data-group-id="${g.id}"><div class="nav-emoji emoji">${g.emoji}</div></button>`,g=>g.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${x(n.currentEmojisWithCategories,(g,m)=>h`<div><div id="menu-label-${m}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:g.category?g.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${m!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(g.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${m}" id="${n.searchMode?"search-results":null}">${b(g.emojis,n.searchMode,"emo")}</div></div>`,g=>g.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${b(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,E=(g,m)=>{for(let _ of s.querySelectorAll(`[${g}]`))m(_,_.getAttribute(g))};if(d){s.appendChild(v);for(let g of["click","focusout","input","keydown","keyup"])E(`data-on-${g}`,(m,_)=>{m.addEventListener(g,t[_])});E("data-ref",(g,m)=>{i[m]=g}),r.addEventListener("abort",()=>{s.removeChild(v)})}E("data-action",(g,m)=>{let _=l.get(m);_||l.set(m,_=new WeakSet),_.has(g)||(_.add(g),o[m](g))})}function rc(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let p=[...o];o.clear();try{for(let u of p)u()}finally{i=!1,o.size&&(i=!0,cs(r))}},l=new Proxy({},{get(p,u){if(e){let a=t.get(u);a||(a=new Set,t.set(u,a)),a.add(e)}return p[u]},set(p,u,a){if(p[u]!==a){p[u]=a;let h=t.get(u);if(h){for(let x of h)o.add(x);i||(i=!0,cs(r))}}return!0}}),d=p=>{let u=()=>{let a=e;e=u;try{return p()}finally{e=a}};return u()};return s.addEventListener("abort",()=>{n=!0}),{state:l,createEffect:d}}function Si(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function ac(s,n,e){{let t=s.closest(".tabpanel"),o=Xr.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),Xr.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function lc(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=rc(o),l=new Map;ls(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ls(i,n),ls(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Cd,isRtl:!1,currentGroupIndex:0,groups:Ti,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let d=$=>{s.getElementById($).focus()},p=$=>s.getElementById(`emo-${$.id}`),u=($,A)=>{e.rootElement.dispatchEvent(new CustomEvent($,{detail:A,bubbles:!0,composed:!0}))},a=($,A)=>$.id===A.id,h=($,A)=>{let{category:j,emojis:H}=$,{category:V,emojis:ie}=A;return j!==V?!1:Si(H,ie,a)},x=$=>{Si(i.currentEmojis,$,a)||(i.currentEmojis=$)},b=$=>{i.searchMode!==$&&(i.searchMode=$)},w=$=>{Si(i.currentEmojisWithCategories,$,h)||(i.currentEmojisWithCategories=$)},v=($,A)=>A&&$.skins&&$.skins[A]||$.unicode,m={labelWithSkin:($,A)=>Wd([$.name||v($,A),$.annotation,...$.shortcodes||Ai].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||Ai).join(", "),unicodeWithSkin:v},_={onClickSkinToneButton:Fe,onEmojiClick:Ze,onNavClick:Ye,onNavKeydown:Xe,onSearchKeydown:rt,onSkinToneOptionsClick:He,onSkinToneOptionsFocusOut:J,onSkinToneOptionsKeydown:at,onSkinToneOptionsKeyup:ge,onSearchInput:Je},R={calculateEmojiGridStyle:fe,updateOnIntersection:Z},G=!0;r(()=>{oc(s,i,m,_,R,e,o,l,G),G=!1}),i.emojiVersion||Ei().then($=>{$||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function $(){let A=!1,j=setTimeout(()=>{A=!0,i.message=i.i18n.loadingMessage},_d);try{await i.database.ready(),i.databaseLoaded=!0}catch(H){console.error(H),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(j),A&&(A=!1,i.message="")}}i.database&&$()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Ur};`}),r(()=>{i.customEmoji&&i.database&&X()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Mi&&(i.groups=Mi):i.groups!==Ti&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=Ti)}),r(()=>{async function $(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}$()}),r(()=>{i.skinTones=Array(Ur).fill().map(($,A)=>jd(i.skinToneEmoji,A))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function $(){let{database:A}=i,j=(await Promise.all(Pd.map(H=>A.getEmojiByUnicodeOrName(H)))).filter(Boolean);i.defaultFavoriteEmojis=j}i.databaseLoaded&&$()});function X(){let{customEmoji:$,database:A}=i,j=$||Ai;A.customEmoji!==j&&(A.customEmoji=j)}r(()=>{async function $(){X();let{database:A,defaultFavoriteEmojis:j,numColumns:H}=i,V=await A.getTopFavoriteEmoji(H),ie=await Ee(ea([...V,...j],he=>he.unicode||he.name).slice(0,H));i.currentFavorites=ie}i.databaseLoaded&&i.defaultFavoriteEmojis&&$()});function fe($){Hd($,o,()=>{{let A=getComputedStyle(e.rootElement),j=parseInt(A.getPropertyValue("--num-columns"),10),H=A.getPropertyValue("direction")==="rtl";i.numColumns=j,i.isRtl=H}})}function Z($){ac($,o,A=>{for(let{target:j,isIntersecting:H}of A)j.classList.toggle("onscreen",H)})}r(()=>{async function $(){let{searchText:A,currentGroup:j,databaseLoaded:H,customEmoji:V}=i;if(!H)i.currentEmojis=[],i.searchMode=!1;else if(A.length>=kd){let ie=await ke(A);i.searchText===A&&(x(ie),b(!0))}else{let{id:ie}=j;if(ie!==-1||V&&V.length){let he=await Et(ie);i.currentGroup.id===ie&&(x(he),b(!1))}}}$()});let _e=()=>{ds(()=>Kd(e.tabpanelElement))};r(()=>{let{currentEmojis:$,emojiVersion:A}=i,j=$.filter(H=>H.unicode).filter(H=>Wr(H)&&!Di.has(H.unicode));if(!A&&j.length)x($),ds(()=>xe(j));else{let H=A?$:$.filter(ot);x(H),_e()}});function xe($){Ud($,e.baselineEmoji,p)?_e():i.currentEmojis=[...i.currentEmojis]}function ot($){return!$.unicode||!Wr($)||Di.get($.unicode)}async function qe($){let A=i.emojiVersion||await Ei();return $.filter(({version:j})=>!j||j<=A)}async function Ee($){return Nd($,i.emojiVersion||await Ei())}async function Et($){let A=$===-1?i.customEmoji:await i.database.getEmojiByGroup($);return Ee(await qe(A))}async function ke($){return Ee(await qe(await i.database.getEmojiBySearchQuery($)))}r(()=>{}),r(()=>{function $(){let{searchMode:j,currentEmojis:H}=i;if(j)return[{category:"",emojis:H}];let V=new Map;for(let ie of H){let he=ie.category||"",Te=V.get(he);Te||(Te=[],V.set(he,Te)),Te.push(ie)}return[...V.entries()].map(([ie,he])=>({category:ie,emojis:he})).sort((ie,he)=>i.customCategorySorting(ie.category,he.category))}let A=$();w(A)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:$}=i;Jr(()=>{i.searchText=($||"").trim(),i.activeSearchItem=-1})});function rt($){if(!i.searchMode||!i.currentEmojis.length)return;let A=j=>{Ne($),i.activeSearchItem=Ci(j,i.activeSearchItem,i.currentEmojis)};switch($.key){case"ArrowDown":return A(!1);case"ArrowUp":return A(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Ne($),Be(i.currentEmojis[i.activeSearchItem].id)}}function Ye($){let{target:A}=$,j=A.closest(".nav-button");if(!j)return;let H=parseInt(j.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(V=>V.id===H)}function Xe($){let{target:A,key:j}=$,H=V=>{V&&(Ne($),V.focus())};switch(j){case"ArrowLeft":return H(A.previousElementSibling);case"ArrowRight":return H(A.nextElementSibling);case"Home":return H(A.parentElement.firstElementChild);case"End":return H(A.parentElement.lastElementChild)}}async function Re($){let A=await i.database.getEmojiByUnicodeOrName($),j=[...i.currentEmojis,...i.currentFavorites].find(V=>V.id===$),H=j.unicode&&v(j,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount($),{emoji:A,skinTone:i.currentSkinTone,...H&&{unicode:H},...j.name&&{name:j.name}}}async function Be($){let A=Re($);u("emoji-click-sync",A),u("emoji-click",await A)}function Ze($){let{target:A}=$;if(!A.classList.contains("emoji"))return;Ne($);let j=A.id.substring(4);Be(j)}function Oe($){i.currentSkinTone=$,i.skinTonePickerExpanded=!1,d("skintone-button"),u("skin-tone-change",{skinTone:$}),i.database.setPreferredSkinTone($)}function He($){let{target:{id:A}}=$,j=A&&A.match(/^skintone-(\d)/);if(!j)return;Ne($);let H=parseInt(j[1],10);Oe(H)}function Fe($){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Ne($),ds(()=>d("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function at($){if(!i.skinTonePickerExpanded)return;let A=async j=>{Ne($),i.activeSkinTone=j};switch($.key){case"ArrowUp":return A(Ci(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return A(Ci(!1,i.activeSkinTone,i.skinTones));case"Home":return A(0);case"End":return A(i.skinTones.length-1);case"Enter":return Ne($),Oe(i.activeSkinTone);case"Escape":return Ne($),i.skinTonePickerExpanded=!1,d("skintone-button")}}function ge($){if(i.skinTonePickerExpanded)switch($.key){case" ":return Ne($),Oe(i.activeSkinTone)}}async function J($){let{relatedTarget:A}=$;(!A||A.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Je($){i.rawSearchText=$.target.value}return{$set($){ls(i,$)},$destroy(){t.abort()}}}function Zr(s){s instanceof _t||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Mi,Ti,kd,Ur,Jr,Td,_d,Ed,Cd,Pd,Qr,Sd,Kr,Ad,_i,Ei,Di,Ld,Rd,Od,zd,Id,ds,Bd,Fd,Pi,Tt,Vd,qd,Yd,Xd,cs,Xr,Ai,ls,dc,cc,pc,hc,ta,uc,_t,na,sa=gs(()=>{ki();Mi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),Ti=Mi.slice(1),kd=2,Ur=6,Jr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;Td={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},_d=1e3,Ed="🖐️",Cd=8,Pd=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Qr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Sd=(s,n)=>s<n?-1:s>n?1:0,Kr=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${Qr}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},Ad=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};Ei=()=>(_i||(_i=new Promise(s=>Jr(()=>s(Dd())))),_i),Di=new Map,Ld="️",Rd="\uD83C",Od="‍",zd=127995,Id=57339;ds=requestAnimationFrame,Bd=typeof ResizeObserver=="function";Fd="😀";Vd=new WeakMap,qd=new WeakMap,Yd=Symbol("un-keyed"),Xd="replaceChildren"in Element.prototype;cs=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Xr=new WeakMap;Ai=[],{assign:ls}=Object;dc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",cc="en",pc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},hc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',ta=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],uc=`:host{--emoji-font-family:${Qr}}`,_t=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=hc+uc,this.shadowRoot.appendChild(e),this._ctx={locale:cc,dataSource:dc,skinToneEmoji:Ed,customCategorySorting:Sd,customEmoji:null,i18n:pc,emojiVersion:null,...n};for(let t of ta)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){Zr(this),this._cmp||(this._cmp=lc(this.shadowRoot,this._ctx))}disconnectedCallback(){Zr(this),cs(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Nt({locale:n,dataSource:e}))}_dbFlush(){cs(()=>this._dbCreate())}},na={};for(let s of ta)na[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(_t.prototype,na);customElements.get("emoji-picker")||customElements.define("emoji-picker",_t)});var ia={};xa(ia,{Database:()=>Nt,Picker:()=>_t});var oa=gs(()=>{sa();ki()});var Tn=globalThis,_n=Tn.ShadowRoot&&(Tn.ShadyCSS===void 0||Tn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ms=Symbol(),Bi=new WeakMap,Ut=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==ms)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(_n&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Bi.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Bi.set(e,n))}return n}toString(){return this.cssText}},Hi=s=>new Ut(typeof s=="string"?s:s+"",void 0,ms),dt=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Ut(e,s,ms)},Fi=(s,n)=>{if(_n)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=Tn.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},bs=_n?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Hi(e)})(s):s;var{is:wa,defineProperty:$a,getOwnPropertyDescriptor:ka,getOwnPropertyNames:Ta,getOwnPropertySymbols:_a,getPrototypeOf:Ea}=Object,En=globalThis,Ui=En.trustedTypes,Ca=Ui?Ui.emptyScript:"",Pa=En.reactiveElementPolyfillSupport,Wt=(s,n)=>s,vs={toAttribute(s,n){switch(n){case Boolean:s=s?Ca:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ki=(s,n)=>!wa(s,n),Wi={attribute:!0,type:String,converter:vs,reflect:!1,useDefault:!1,hasChanged:Ki};Symbol.metadata??=Symbol("metadata"),En.litPropertyMetadata??=new WeakMap;var Ue=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Wi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&$a(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=ka(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let l=o?.call(this);i?.call(this,r),this.requestUpdate(n,l,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Wi}static _$Ei(){if(this.hasOwnProperty(Wt("elementProperties")))return;let n=Ea(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Wt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Wt("properties"))){let e=this.properties,t=[...Ta(e),..._a(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(bs(o))}else n!==void 0&&e.push(bs(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Fi(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:vs).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:vs;this._$Em=o;let l=r.fromAttribute(e,i.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??Ki)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,l=this[o];r!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,i,l)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[Wt("elementProperties")]=new Map,Ue[Wt("finalized")]=new Map,Pa?.({ReactiveElement:Ue}),(En.reactiveElementVersions??=[]).push("2.1.2");var xs=globalThis,Gi=s=>s,Cn=xs.trustedTypes,Vi=Cn?Cn.createPolicy("lit-html",{createHTML:s=>s}):void 0,ws="$lit$",We=`lit$${Math.random().toFixed(9).slice(2)}$`,$s="?"+We,Sa=`<${$s}>`,ht=document,Gt=()=>ht.createComment(""),Vt=s=>s===null||typeof s!="object"&&typeof s!="function",ks=Array.isArray,Qi=s=>ks(s)||typeof s?.[Symbol.iterator]=="function",ys=`[ 	
\f\r]`,Kt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qi=/-->/g,Yi=/>/g,ct=RegExp(`>|${ys}(?:([^\\s"'>=/]+)(${ys}*=${ys}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xi=/'/g,Zi=/"/g,eo=/^(?:script|style|textarea|title)$/i,Ts=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),c=Ts(1),ee=Ts(2),Kc=Ts(3),Ke=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Ji=new WeakMap,pt=ht.createTreeWalker(ht,129);function to(s,n){if(!ks(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vi!==void 0?Vi.createHTML(n):n}var no=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=Kt;for(let l=0;l<e;l++){let d=s[l],p,u,a=-1,h=0;for(;h<d.length&&(r.lastIndex=h,u=r.exec(d),u!==null);)h=r.lastIndex,r===Kt?u[1]==="!--"?r=qi:u[1]!==void 0?r=Yi:u[2]!==void 0?(eo.test(u[2])&&(o=RegExp("</"+u[2],"g")),r=ct):u[3]!==void 0&&(r=ct):r===ct?u[0]===">"?(r=o??Kt,a=-1):u[1]===void 0?a=-2:(a=r.lastIndex-u[2].length,p=u[1],r=u[3]===void 0?ct:u[3]==='"'?Zi:Xi):r===Zi||r===Xi?r=ct:r===qi||r===Yi?r=Kt:(r=ct,o=void 0);let x=r===ct&&s[l+1].startsWith("/>")?" ":"";i+=r===Kt?d+Sa:a>=0?(t.push(p),d.slice(0,a)+ws+d.slice(a)+We+x):d+We+(a===-2?l:x)}return[to(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},qt=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,l=n.length-1,d=this.parts,[p,u]=no(n,e);if(this.el=s.createElement(p,t),pt.currentNode=this.el.content,e===2||e===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(o=pt.nextNode())!==null&&d.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let a of o.getAttributeNames())if(a.endsWith(ws)){let h=u[r++],x=o.getAttribute(a).split(We),b=/([.?@])?(.*)/.exec(h);d.push({type:1,index:i,name:b[2],strings:x,ctor:b[1]==="."?Sn:b[1]==="?"?An:b[1]==="@"?Mn:ft}),o.removeAttribute(a)}else a.startsWith(We)&&(d.push({type:6,index:i}),o.removeAttribute(a));if(eo.test(o.tagName)){let a=o.textContent.split(We),h=a.length-1;if(h>0){o.textContent=Cn?Cn.emptyScript:"";for(let x=0;x<h;x++)o.append(a[x],Gt()),pt.nextNode(),d.push({type:2,index:++i});o.append(a[h],Gt())}}}else if(o.nodeType===8)if(o.data===$s)d.push({type:2,index:i});else{let a=-1;for(;(a=o.data.indexOf(We,a+1))!==-1;)d.push({type:7,index:i}),a+=We.length-1}i++}}static createElement(n,e){let t=ht.createElement("template");return t.innerHTML=n,t}};function ut(s,n,e=s,t){if(n===Ke)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=Vt(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=ut(s,o._$AS(s,n.values),o,t)),n}var Pn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??ht).importNode(e,!0);pt.currentNode=o;let i=pt.nextNode(),r=0,l=0,d=t[0];for(;d!==void 0;){if(r===d.index){let p;d.type===2?p=new Pt(i,i.nextSibling,this,n):d.type===1?p=new d.ctor(i,d.name,d.strings,this,n):d.type===6&&(p=new Dn(i,this,n)),this._$AV.push(p),d=t[++l]}r!==d?.index&&(i=pt.nextNode(),r++)}return pt.currentNode=ht,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Pt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=ut(this,n,e),Vt(n)?n===y||n==null||n===""?(this._$AH!==y&&this._$AR(),this._$AH=y):n!==this._$AH&&n!==Ke&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Qi(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==y&&Vt(this._$AH)?this._$AA.nextSibling.data=n:this.T(ht.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=qt.createElement(to(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Pn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=Ji.get(n.strings);return e===void 0&&Ji.set(n.strings,e=new qt(n)),e}k(n){ks(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(Gt()),this.O(Gt()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Gi(n).nextSibling;Gi(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},ft=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=y}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=ut(this,n,e,0),r=!Vt(n)||n!==this._$AH&&n!==Ke,r&&(this._$AH=n);else{let l=n,d,p;for(n=i[0],d=0;d<i.length-1;d++)p=ut(this,l[t+d],e,d),p===Ke&&(p=this._$AH[d]),r||=!Vt(p)||p!==this._$AH[d],p===y?n=y:n!==y&&(n+=(p??"")+i[d+1]),this._$AH[d]=p}r&&!o&&this.j(n)}j(n){n===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Sn=class extends ft{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===y?void 0:n}},An=class extends ft{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==y)}},Mn=class extends ft{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=ut(this,n,e,0)??y)===Ke)return;let t=this._$AH,o=n===y&&t!==y||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==y&&(t===y||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Dn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){ut(this,n)}},so={M:ws,P:We,A:$s,C:1,L:no,R:Pn,D:Qi,V:ut,I:Pt,H:ft,N:An,U:Mn,B:Sn,F:Dn},Aa=xs.litHtmlPolyfillSupport;Aa?.(qt,Pt),(xs.litHtmlVersions??=[]).push("3.3.3");var Ln=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new Pt(n.insertBefore(Gt(),i),i,void 0,e??{})}return o._$AI(s),o};var _s=globalThis,Ce=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Ln(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ke}};Ce._$litElement$=!0,Ce.finalized=!0,_s.litElementHydrateSupport?.({LitElement:Ce});var Ma=_s.litElementPolyfillSupport;Ma?.({LitElement:Ce});(_s.litElementVersions??=[]).push("4.2.2");var St="mydashlight",ip=`/api/${St}/pair`,op=`/api/${St}/pair/poll`,rp=`/${St}`,Yt="pair";function io(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Es(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function oo(s){let n=new URLSearchParams(s);return n.has(Yt)?Es(n.get(Yt)??""):null}function Da(s){if(s<60)return"just now";let n=Math.round(s/60);return`${n} minute${n===1?"":"s"} ago`}var Xt=class extends Ce{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let t=await this.connection.sendMessagePromise({type:`${St}/pair/check`,code:e});t.found?(this.waiting=t,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(t){this.error=this.message(t),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${St}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let t=e?.code;return t==="unauthorized"?"Only a Home Assistant admin can pair a screen.":t==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":t==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return c`<form @submit=${o=>{o.preventDefault();let i=Es(this.typed);i&&this.check(i)}}>
      <h2>Pair a screen</h2>
      <p>Type the code the screen is showing.</p>
      ${this.error?c`<p class="error" role="alert">${this.error}</p>`:y}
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
    </form>`}confirm(){let e=this.waiting,t=this.step==="approving",o=e.home===!1;return c`<h2>Allow this screen?</h2>
      <p class="code">${io(e.code??"")}</p>
      ${o?c`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:y}
      <p>
        A screen at ${e.address} asked ${Da(e.age??0)}. Check the code matches the one on the screen. It will be
        signed in to Home Assistant as <b>${this.userName||"you"}</b>.
      </p>
      <p>To sign it out later, delete its entry under Refresh tokens on your Home Assistant profile’s Security tab.</p>
      <div class="actions">
        <button type="button" @click=${()=>this.close()} ?disabled=${t}>Cancel</button>
        <button type="button" class="dark" @click=${()=>void this.approve()} ?disabled=${t}>
          ${t?"Allowing…":o?"Allow anyway":"Allow"}
        </button>
      </div>`}render(){let e;return this.isAdmin?this.step==="done"?e=c`<h2>Screen paired</h2>
        <p>It will open the board in a few seconds.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Done</button></div>`:this.step==="confirm"||this.step==="approving"?e=this.confirm():e=this.enter():e=c`<h2>Pair a screen</h2>
        <p>Only a Home Assistant admin can pair a screen. Ask an admin to scan the code instead.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,c`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};Xt.styles=dt`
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
  `,Xt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",Xt);function I(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function Pe(s){let n=Math.floor(Math.round(s)/60)%24;return`${I(s)} ${n<12?"AM":"PM"}`}function ao(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function mt(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function Rn(s){return s?`${mt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Jt(s){return s?`${mt(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function On(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var La=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),Ra=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),Oa=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),za=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Zt(s){return new Date(`${s}T12:00:00Z`)}function Ae(s){let n=Zt(s);return`${La.format(n)}, ${Oa.format(n)}`}function bt(s){return za.format(Zt(s))}function se(s){return Ra.format(Zt(s))}function Cs(s,n){let e=Me(n,s);return e>=0&&e<7?se(s):`${se(s)} ${bt(s)}`}function Me(s,n){return Math.round((Zt(n).getTime()-Zt(s).getTime())/864e5)}function gt(s,n=new Date){let e=Ia(s);if(!e)return gt("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var ro=new Map;function Ia(s){let n=ro.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return ro.set(s,n),n}function Ps(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=gt(e,s),i=gt(e,n).date;return o.date===i?`at ${Pe(o.minutes)}`:`on ${se(o.date)} at ${Pe(o.minutes)}`}var te=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function po(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function ho(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var et="mydashlight",De=14,uo=7,jn=28,Ss=3e4,lo=3e4;function zn(s){if(s instanceof te)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new te(String(n.code??"error"),n.message)}return typeof s=="number"?new te("connection_lost","Lost the connection to Home Assistant."):new te("error",String(s))}function co(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new te("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Qt=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.message=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},In=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=De;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new te("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},Ss),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let n={type:`${et}/rides/subscribe`};this.days!==De&&(n.days=this.days),this.rides=new Qt(this.conn,n,e=>{e.plan?this.emit(e.plan):this.fail(new te("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(n){let e=Math.min(jn,Math.max(De,Math.round(n)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await co(this.conn.sendMessagePromise({type:"call_service",domain:et,service:"get_plan",service_data:{days:De},return_response:!0}),lo);this.emit(n.response)}catch(n){this.fail(zn(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:et,service:n,service_data:e})}catch(t){throw zn(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:et,service:n,service_data:e,return_response:!0})}catch(o){throw zn(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i,r,l){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i,...r!=null?{arrive_early:r}:{},...l!=null?{built_in:l}:{}}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setActualStart(n,e,t){return this.call("set_actual_start",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let l=await co(this.conn.sendMessagePromise({type:"call_service",domain:et,service:"get_chores",service_data:{},return_response:!0}),lo);if(e)return;t=!0,n(l.response??null)}catch{!e&&!t&&n(null)}},i=new Qt(this.conn,{type:`${et}/chores/subscribe`},l=>{e||(t=!0,n(l.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},Ss);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Qt(this.conn,{type:`${et}/lunch/subscribe`},r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},Ss);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:et,service:n,service_data:e})}catch(t){throw zn(t)}}};var fo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Nn=s=>(...n)=>({_$litDirective$:s,values:n}),At=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:ja}=so,go=s=>s;var As=(s,n)=>n===void 0?s?._$litType$!==void 0:s?._$litType$===n,bo=s=>s?._$litType$?.h!=null;var mo=()=>document.createComment(""),Ge=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(mo(),o),r=t.insertBefore(mo(),o);e=new ja(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,l=r!==s;if(l){let d;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(d=s._$AU)!==r._$AU&&e._$AP(d)}if(i!==o||l){let d=e._$AA;for(;d!==i;){let p=go(d).nextSibling;go(t).insertBefore(d,o),d=p}}}return e},tt=(s,n,e=s)=>(s._$AI(n,e),s),Na={},en=(s,n=Na)=>s._$AH=n,tn=s=>s._$AH,Bn=s=>{s._$AR(),s._$AA.remove()},vo=s=>{s._$AR()};var yo=s=>bo(s)?s._$litType$.h:s.strings,xo=Nn(class extends At{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[n]){let e=As(this.it)?yo(this.it):null,t=As(n)?yo(n):null;if(e!==null&&(t===null||e!==t)){let o=tn(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=Ln(y,r),i.setConnected(!1),this.et.set(e,i)}en(i,[o]),Ge(i,void 0,o)}if(t!==null){if(e===null||e!==t){let o=this.et.get(t);if(o!==void 0){let i=tn(o).pop();vo(s),Ge(s,void 0,i),en(s,[i])}}this.it=n}else this.it=void 0;return this.render(n)}});var wo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},Le=Nn(class extends At{constructor(s){if(super(s),s.type!==fo.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let l of s)o[r]=t?t(l,r):r,i[r]=e(l,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=tn(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let l=this.ut??=[],d=[],p,u,a=0,h=o.length-1,x=0,b=i.length-1;for(;a<=h&&x<=b;)if(o[a]===null)a++;else if(o[h]===null)h--;else if(l[a]===r[x])d[x]=tt(o[a],i[x]),a++,x++;else if(l[h]===r[b])d[b]=tt(o[h],i[b]),h--,b--;else if(l[a]===r[b])d[b]=tt(o[a],i[b]),Ge(s,d[b+1],o[a]),a++,b--;else if(l[h]===r[x])d[x]=tt(o[h],i[x]),Ge(s,o[a],o[h]),h--,x++;else if(p===void 0&&(p=wo(r,x,b),u=wo(l,a,h)),p.has(l[a]))if(p.has(l[h])){let w=u.get(r[x]),v=w!==void 0?o[w]:null;if(v===null){let E=Ge(s,o[a]);tt(E,i[x]),d[x]=E}else d[x]=tt(v,i[x]),Ge(s,o[a],v),o[w]=null;x++}else Bn(o[h]),h--;else Bn(o[a]),a++;for(;x<=b;){let w=Ge(s,d[b+1]);tt(w,i[x]),d[x++]=w}for(;a<=h;){let w=o[a++];w!==null&&Bn(w)}return this.ut=r,en(s,d),Ke}});var Hn=[{color:"#12877A",rgb:"18,135,122",ink:"var(--kid-ink-0)"},{color:"#2D5FC4",rgb:"45,95,196",ink:"var(--kid-ink-1)"},{color:"#B83E8A",rgb:"184,62,138",ink:"var(--kid-ink-2)"},{color:"#B35C00",rgb:"179,92,0",ink:"var(--kid-ink-3)"},{color:"#6B4FBB",rgb:"107,79,187",ink:"var(--kid-ink-4)"},{color:"#3F7D20",rgb:"63,125,32",ink:"var(--kid-ink-5)"}];function oe(s){return Hn[(s%Hn.length+Hn.length)%Hn.length]}var $o="var(--own-dot)",Ms="var(--own-rgb)";function Mt(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function To(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(d=>e.includes(d));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let l=`outside|${i.feed}|${i.key}`;t.push(Ba(i,l,r,Mt(s,i.feed)));for(let d of r)(o[d]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:l})}return{events:t,items:o}}function Ba(s,n,e,t){let o={text:t,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:n,kids:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:Object.fromEntries(e.map(l=>[l,{drop:o,pick:null}])),attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function _o(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function Fn(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function nn(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function ko(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${se(t)} `:"";return o==null?se(t):`${i}${I(o)}`}function Eo(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${ko(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${ko(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function Co(s){let n=[s.date!==s.was_date?`${se(s.date)} ${s.start==null?"":I(s.start)}`.trim():s.start==null?"":I(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}var Ds=3,an=36,Ls=12,Rs=8,Po=30,Ie=16,sn=100,Dt=60,Ha=120,So=44,Ao=20,Fa=45,Ua=30,Mo=20,Bs=10,Un=30,Hs=10,Wa=150,Ka=150,Kn=1;function No(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??an}function Ga(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var Va=26,Bo=4;function Ws(s,n){let e=Math.max(Wa,Ka/Kn);return Math.ceil(Dt+Math.max(0,s-1)*Bs+Un+Math.max(0,n-1)*Hs+e*(s+Kn*n))}function ye(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function ne(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Ho(s,n,e){let t=s.who?.[n.event_id]?.people??[];if(!t.includes(e))return null;let o=t.filter(r=>r!==e),i=ye(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function ve(s){return new Map(ye(s).map((n,e)=>[n,oe(e)]))}function ue(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function le(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function Ks(s,n){return n==="none"?"Not needed":ne(s).includes(n)?le(s,n):n}function Vn(s){let n=Math.min(s.actual_start??s.start,s.end),e=Math.max(n,s.actual_end??s.end),t=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:n,end:e,there:t!==n?t:null,leave:o!==e&&o>n?o:null}}function Gs(s){let n=Vn(s).there;return n!=null?` · arrive ${I(n)}`:""}function qa(s){let n=Vn(s).leave;return n!=null?` · leave ${I(n)}`:""}function Gn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${I(s.end)}`;if(s.end>=1440)return`From ${I(s.start)}`}let n=Vn(s);return`${I(n.start)}–${I(n.end)}`}function Lt(s,n,e){return n.own?le(s,e&&e!==n.own?e:n.own):e?ue(s,e):st(n.kids.map(t=>ue(s,t)))}var je={color:"var(--own)",rgb:Ms,ink:"var(--own)"};function Vs(s,n,e){return n.own?je:ve(s).get(e??n.kids[0]??"")??oe(0)}function Ya(s,n){let e=ye(s);return n.along.map(t=>e.includes(t)?ue(s,t):le(s,t))}function st(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Xa(s,n){let e=ye(s),t=ne(s).filter(l=>n.includes(l)),o=e.filter(l=>n.includes(l)),i=e.length>1&&o.length===e.length;if(i&&t.length===ne(s).length)return"Everyone";let r=[...t.map(l=>le(s,l)),...i?["the kids"]:o.map(l=>ue(s,l))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Za(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function Wn(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function Os(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(Wn(n,t.from)),e.push(Wn(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(Wn(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Ja(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,l)=>r.s-l.s||l.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let l=t.findIndex(d=>d<=r.s);l<0?(l=t.length,t.push(r.en)):t[l]=r.en,r.col=l,e.push(r),o=Math.max(o,r.en)}return i(),n}function Qa(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function el(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function Fo(s,n){return Qa(s.anchors,n)}function qs(s,n){return el(s.anchors,n)}function tl(s,n){let e=ye(s),t=ne(s),o=Math.max(n,Ws(e.length,t.length)),r=(o-Dt-Math.max(0,e.length-1)*Bs-Un-Math.max(0,t.length-1)*Hs)/(e.length+Kn*t.length||1),l=Math.floor(r),d=Math.floor(r*Kn),p=Zs(s.whole_week??s.days),u=new Set(p.map(v=>v.date)),a=new Map;for(let v of p)for(let E of v.events)for(let g of E.own?E.along:E.kids){let m=a.get(g)??[];m.some(_=>_.event_id===E.event_id&&_.calendar_id===E.calendar_id)||m.push(E),a.set(g,m)}let h=ve(s),x=[],b=Dt;e.forEach((v,E)=>{let g=a.get(v)??[],m=s.days.some(_=>u.has(_.date)&&_.events.some(R=>R.kids.includes(v)&&(R.sides.includes("drop")&&R.drop===""||R.sides.includes("pick")&&R.pick==="")));x.push({id:v,kind:"kid",x:b,w:l,name:ue(s,v),dot:h.get(v).color,rgb:h.get(v).rgb,sub:m?"Needs a ride":`${g.length} this week`,subWarn:m}),b+=l+(E<e.length-1?Bs:0)});let w=b+Un/2;return b+=Un,t.forEach((v,E)=>{let g=0,m=0;for(let _ of p){let R=_.drivers[v];R&&(g+=R.outings.length,m+=R.drive??0)}x.push({id:v,kind:"driver",x:b,w:d,name:le(s,v),dot:$o,rgb:Ms,sub:`${g} ${g===1?"trip":"trips"} this week · ${mt(m)} driving`,subWarn:!1}),b+=d+(E<t.length-1?Hs:0)}),{columns:x,sepX:w,width:o}}function nl(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Do(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${I(s.start)}`:e||!n?`${s.title} until ${I(s.end)}`:`${s.title} ${I(s.start)}–${I(s.end)}`}function Ys(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Xs(s,n){let e=Me(n,s);return e===0?"Today":e===1?"Tomorrow":""}function re(s,n=0){return s==null||!Number.isFinite(s)?n:s}var Fs=null;function Uo(s){Fs=s}var on='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',nt={title:`800 14.5px ${on}`,time:`400 12px ${on}`,line:`600 12px ${on}`,stop:`400 12px ${on}`,lead:`700 13px ${on}`};function sl(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let l=r.length;for(i===0?i=l:i+1+l<=t?i+=1+l:(o++,i=l);i>t;)o++,i-=t}return o}function il(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let l of o){let d=r?`${r} ${l}`:l,p=t(d,e);if(p==null)return null;if(p<=n){r=d;continue}r&&i++;let u=t(l,e);if(u==null)return null;u>n&&(i+=Math.ceil(u/n)-1),r=l}return i}function yt(s,n,e=7,t){if(t&&Fs){let o=il(s,n-.5,t,Fs);if(o!=null)return o}return sl(s,n,e)}var Wo=25,ol=15,Ko=3;function Lo(s){return Math.max(0,Math.min(Ko,Math.floor((s-Wo)/ol)))}var rl=Wo+2,zs=5,Is=6,js=14;function Us(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function Ro(s){let n=s.home??"Home";if(!Us(s.lines,n))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Ns(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(l=>(l.start??1/0)<=t&&t<(l.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var rn="🚗";function Oo(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,l=!1)=>({at:o,who:i,stays:l,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var zo={muted:0,normal:1,pending:2,problem:3};function al(s){let{drop:n,pick:e}=s,t=n?Oo(n.text,"drop"):null,o=e?Oo(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((d,p)=>p&&(zo[p.tone]??1)>(zo[d]??1)?p.tone:d,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${rn} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let d=`${rn} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${d} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${d} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${d} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(d,p)=>d==="needed"?`${p} needed`:`${p}${d.at?`${d.at} `:" "}${d.who}${d.stays?" stays":""}${d.extra}`,l=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${rn} ${l.join(" · ")}`,tone:i},pick:null}}function ll(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var dl=5,cl=13;function pl(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*dl;i+=yt(s.title,o-(e.noted?cl:0),9,nt.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+yt(r,o,6.6,s.inline?nt.line:nt.time)*16,s.drop&&!s.inline&&(i+=1+yt(s.drop.text,o,7,nt.line)*16),s.pick&&(i+=2+yt(s.pick.text,o,7,nt.line)*16),s.flag&&(i+=2+yt(s.flag.text,o,7,nt.line)*16),Math.ceil(i)+1}function Io(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function jo(s,n,e="Home"){let t=o=>o.replace(/ /gu," ");return n?`${t(s)} · ${t(`${e!=="Home"?e:"home"} ${n}`)}`:t(s)}var hl=15;function ul(s,n,e="",t=0){let o=s.reduce((r,l)=>r+yt(l,n-20,7,nt.stop),0);return 12+(e?yt(e,n-20-t*hl,7.5,nt.lead):1)*16+s.length+o*16+1}function Go(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:l}=tl(s,e),d=new Map(i.map(g=>[g.id,g])),p=ye(s),u=ne(s),a=[...p,...u],h=ve(s),x=Za(s),b=g=>ue(s,g),w=g=>le(s,g),v={mode:n,width:l,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},E=0;return s.days.forEach((g,m)=>{let _=m*1440,R=To(s,g,p),G=R.events.length?{...g,events:[...g.events,...R.events],kids:Object.fromEntries([...new Set([...Object.keys(g.kids),...Object.keys(R.items)])].map(f=>[f,{name:g.kids[f]?.name??ue(s,f),items:[...g.kids[f]?.items??[],...R.items[f]??[]]}]))}:g,X=new Map(G.events.map(f=>[f.id,f])),fe=f=>f&&X.has(f)?{day:g.date,event:f}:null,Z=Ys(g),_e=g.events.length,xe=Xs(g.date,t.date),ot=Ae(g.date),qe=(_e?`${_e} ${_e===1?"activity":"activities"}${g.done?" left":""}`:g.done?"All done for today":"Nothing scheduled")+(Z?` · ${Z} to sort out`:""),Ee=wl(s,g,h,l,l-Ga(ot,xe,qe));v.dayHeads.push({date:g.date,y:E,label:ot,tag:xe,sub:qe,warn:Z>0,h:an+(Ee&&Ee.h?Ee.h+Bo+2:0),allDay:Ee?.chips??[],inline:Ee?.inline??0}),v.anchors.push({t:_,y:E});let Et=v.dayHeads[v.dayHeads.length-1],ke=E+Et.h+Ls,rt=u.flatMap(f=>g.drivers[f]?.outings??[]);if(!_e&&!rt.length&&!R.events.length){v.empties.push({key:g.date,y:ke,text:g.done?"Nothing else today":"Nothing planned"}),E=ke+40,v.anchors.push({t:_+1439,y:E});return}let Ye=(f,M,L)=>{let C=!!f.own&&L===f.own,k=!!f.own&&L!==f.own,T=C?w(L):b(L),O=f.lines[L]??{drop:null,pick:null},N=k?{drop:{text:`${M?`${rn} `:""}With ${w(f.own)}`,tone:f.attending===!1?"muted":"normal"},pick:null}:M&&!f.own&&!f.outside?al(O):O,z=C?Ya(s,f):[],me=(f.takes!=null?`${f.takes} min, any time ${I(f.start)}–${I(f.end)}`:Gn(f)+Gs(f)+qa(f))+(z.length?` · with ${st(z)}`:""),F=nn(s,f);return{who:T,mine:C,title:f.outside?f.title:nl(f.title,T),time:me,drop:N.drop,pick:N.pick,inline:M&&ll(N,f.attending===!1),flag:F?Eo(F):null}},Xe=(f,M,L,C)=>pl(Ye(f,!0,L),M,{noted:!!f.notes,clash:C}),Re=(f,M,L,C,k,T,O,N)=>{let z=Ye(f,O,N),me=z.mine?je:h.get(N)??oe(0),F=z.who,P={drop:z.drop,pick:z.pick};return{key:`${g.date}|card|${f.id}|${N}`,x:M,y:L,w:C,h:k,target:{day:g.date,event:f.id,who:N},event:f,color:me,kidName:F,clash:T,stayed:!f.own&&f.stay&&u.includes(f.drop),skipped:f.attending===!1,title:z.title,time:z.time,drop:P.drop,pick:P.pick,showDrop:!!P.drop&&(O||k>=56),showPick:!!P.pick&&(O||k>=74),wrap:O,inline:z.inline,flag:z.flag??null,outside:!!f.outside,aria:`${F}, ${f.title} ${f.takes!=null?`any time from ${I(f.start)} to ${I(f.end)}`:Gn(f).replace("–"," to ")}. `+(f.attending===!1&&!P.drop?"Not attending. ":"")+[P.drop,P.pick].filter(U=>!!U).map(U=>U.text).join(". ")}},Be=f=>{let M=g.rides[f];return M?(g.drivers[M.driver]?.segments??[]).filter(C=>C.type!=="home"&&C.kids.includes(M.kid)&&re(C.start)>=re(M.start)&&re(C.end)<=re(M.end)):[]},Ze=f=>{let M=g.rides[f];if(!M)return null;let L=M.serves.find(k=>X.get(k)?.kids.includes(M.kid)),C=fe(L??M.serves[0]);return C&&{...C,who:M.kid}},Oe=(f,M)=>{if(M.event)return M;let L=g.events.find(C=>C.own&&C.own!==f&&C.along.includes(f)&&C.title===M.title);return L?{...M,title:`${M.title} with ${w(L.own)}`}:M},He=f=>{if(f.takes==null)return[f.start,f.end];let M=f.planned??f.start;return[M,M+f.takes]},Fe=new Map;for(let f of g.issues)f.level!=="problem"||!f.event||(f.kind==="late"&&Fe.set(f.event,`${Math.round(re(f.minutes))} min late`),f.kind==="waiting"&&Fe.set(`${f.event}|pick`,`Waits ${Math.round(re(f.minutes))} min`));if(!o){let f=1/0,M=-1/0;for(let P of G.events)P.start<=0&&P.end>=1440||(P.start>0?f=Math.min(f,P.start-20,P.arrive_by!=null?P.arrive_by-10:1/0):f=Math.min(f,P.end-30),P.end<1440?M=Math.max(M,P.end+20):M=Math.max(M,P.start+30));for(let P of rt)P.start!=null&&(f=Math.min(f,P.start)),P.end!=null&&(M=Math.max(M,P.end));let L=g.from;L!=null&&Number.isFinite(f)&&f<L+60?f=L-15:g.date===t.date&&Number.isFinite(f)&&t.minutes>f-60&&t.minutes<M&&(f=Math.min(f,t.minutes-15));let C=Number.isFinite(f)?Math.floor((f-5)/30)*30:900,k=Math.max(Number.isFinite(M)?Math.ceil((M+5)/30)*30:960,C+60),T=P=>L!=null&&re(P)<=C,O=P=>L!=null&&re(P)<C,N=gl(fl(G,u,He,g.date===t.date?t.minutes:null),C,k),z=P=>Math.round(ke+ml(Math.max(C,Math.min(k,P))-C,N,C));v.anchors.push({t:_+C,y:z(C)});for(let P of N)v.anchors.push({t:_+P.from,y:z(P.from)},{t:_+P.to,y:z(P.to)}),v.folds.push({key:`${g.date}|fold|${P.from}`,y:z(P.from),h:z(P.to)-z(P.from),from:P.from,to:P.to,label:bl(P.to-P.from)});v.anchors.push({t:_+k,y:z(k)});let me=(P,U)=>N.some(K=>U?P>=K.from&&P<=K.to:P>K.from&&P<K.to);for(let P of p){let U=d.get(P),K=h.get(P),q=(G.kids[P]?.items??[]).filter(S=>S.start!=null&&S.end!=null&&!T(S.end)).map(S=>({item:S,s:re(S.start),en:re(S.end)})),de=[];for(let S of Ja(q)){let B=U.w/S.cols,W=Math.round(U.x+S.col*B),Y=Math.round(B-(S.cols>1?4:0)),$e=z(S.s),Q=S.item;if(Q.type==="act"){let ze=X.get(Q.event??"");if(!ze)continue;let us=Vn(ze),wn=ze.takes!=null?S.s:Math.min(Math.max(S.s,us.start),S.en),va=ze.takes!=null?S.en:Math.max(wn,Math.min(S.en,us.end)),Qe=z(wn),$n=Math.max(30,z(va)-Qe),Ct=Re(ze,W,Qe,Y,$n,Q.clash,!1,P);Ct.layer=sn,Ct.cut=O(S.s),v.cards.push(Ct);let kn=us.there??wn;if(wn-kn>=5&&!Ct.cut){let fs=z(kn),Ni={key:`${g.date}|prep|${ze.id}`,x:W,y:fs,w:Y,h:Qe-fs+Ie,color:K,label:`Arrive by ${I(kn)}`,layer:sn-1};v.preps.push(Ni),de.push({s:kn,en:S.en,top:fs,bottom:Qe+$n,x:W,w:Y,prep:Ni,card:Ct})}else de.push({s:S.s,en:S.en,top:Qe,bottom:Qe+$n,x:W,w:Y,card:Ct});let Ii=Fe.get(ze.id);Ii&&v.marks.push({key:`${g.date}|late|${ze.id}`,x:W+Y-4,y:Qe+4,text:Ii,right:!0});let ji=Fe.get(`${ze.id}|pick`);ji&&v.marks.push({key:`${g.date}|wait|${ze.id}`,x:W+4,y:Qe+$n+2,text:ji,right:!1});continue}let ae=g.rides[Q.ride??-1];if(!ae)continue;let ce=Math.max(22,z(S.en)-$e),lt=Os(Be(ae.index),Ns(x,g,ae.driver,ae.start??void 0)),Ft=w(ae.driver),Oi={key:`${g.date}|ride|${ae.index}`,x:W,y:$e,w:Y,h:ce,target:Ze(ae.index),l1:`${ae.own?"In":"Along in"} ${Ft}’s car`,l2:lt.join(" → "),show2:Lo(ce)>0,lines2:Lo(ce),dashed:!ae.own,clash:Q.clash,aria:`${b(P)} ${ae.own?"in":"riding along in"} ${Ft}’s car, ${I(re(ae.start))} to ${I(re(ae.end))}: ${lt.join(" to ")}`};v.rides.push(Oi);let zi=d.get(ae.driver),hs=null;zi&&(hs={key:`${g.date}|band|${ae.index}`,x:W+Y,y:$e,w:Math.max(0,zi.x+8-(W+Y)),h:ce,color:K},v.bands.push(hs)),de.push({s:S.s,en:S.en,top:$e,bottom:$e+ce,x:W,w:Y,ride:Oi,band:hs})}let xn=S=>S.ride?.layer??(S.prep?sn-1:sn),Ht=(S,B,W,Y)=>{W>Ie&&v.links.push({key:`${S.key}|link`,x:S.x,y:B,w:S.w,h:W,color:K,layer:Y})},D=(S,B)=>{if(!(B.x<S.x||B.x+B.w>S.x+S.w)&&(S.x=B.x,S.w=B.w,S.ride.x=B.x,S.ride.w=B.w,S.band)){let W=S.band.x+S.band.w;S.band.x=B.x+B.w,S.band.w=Math.max(0,W-S.band.x)}},be=new Set;for(let S of[...de].sort((B,W)=>W.s-B.s)){let B=S.ride;if(!B)continue;let W=de.filter(Q=>Q!==S&&Q.s>=S.en&&Q.s-S.en<=Po&&Q.top>=S.bottom).sort((Q,ae)=>Q.s-ae.s||Q.top-ae.top)[0];if(!W)continue;be.add(S),D(S,W);let Y=xn(W),$e=W.top-S.bottom;Ht(B,S.bottom,$e+Ie,Y-1),B.layer=Y-($e>0?2:1),B.h+=Ie,B.tuckBottom=Ie}for(let S of[...de].sort((B,W)=>B.s-W.s)){let B=S.ride;if(!B||be.has(S))continue;let W=de.filter(Q=>Q!==S&&Q.en<=S.s&&S.s-Q.en<=Po&&Q.bottom<=S.top&&(Q.card||Q.ride?.layer!=null)).sort((Q,ae)=>ae.en-Q.en||ae.bottom-Q.bottom)[0];if(!W)continue;D(S,W);let Y=W.ride?.layer??sn,$e=S.top-W.bottom;Ht(B,W.bottom-Ie,$e+Ie,Y-1),B.layer=Y-($e>0?2:1),B.y-=Ie,B.h+=Ie,B.tuckTop=Ie}}for(let P of u){let U=d.get(P),K=g.drivers[P];if(!K)continue;let q=[],de=null;for(let D of K.segments)if(!(D.start==null||D.end==null)){if(D.type==="home"){de=null;continue}if(D.type==="stay"){de=null,q.push({type:"stay",g:D,s:D.start,en:D.end});continue}de&&de.en===D.start?(de.en=D.end,de.legs.push(D)):(de={type:"trip",s:D.start,en:D.end,legs:[D]},q.push(de))}let xn=new Set,Ht=(D,be,S,B)=>{xn.add(D.id);let W=z(be),Y=Re(D,U.x+8,W,U.w-16,Math.max(30,z(S)-W),!1,!1,P);Y.cut=O(be),B&&Y.drop?.tone==="normal"&&(Y.drop=null,Y.showDrop=!1),v.cards.push(Y)};for(let D of q){if(T(D.en))continue;let be=z(D.s),S=Math.max(24,z(D.en)-be);if(D.type==="stay"){let ce=X.get(D.g.event??D.g.serves??"");if(ce?.own===P){Ht(ce,D.s,D.en,!0);continue}let lt=ce?Vs(s,ce):oe(0),Ft=D.g.kids.map(b);v.stays.push({cut:O(D.s),key:`${g.date}|stay|${P}|${D.s}`,x:U.x+8,y:be,w:U.w-16,h:S,target:fe(ce?.id),color:lt,l1:ce?`At ${ce.title} with ${st(ce.kids.map(b))}`:"Staying",l2:`until ${I(D.en)}`+(Ft.length?` · ${Ft.join(" and ")} too`:"")});continue}let B=D.legs[0],W=D.legs[D.legs.length-1],Y=[];for(let ce of D.legs)for(let lt of ce.kids)Y.includes(lt)||Y.push(lt);let $e=W.type==="drive"&&W.to==="home",Q=Ns(x,g,P,D.s),ae=Os(D.legs,Q);v.trips.push({key:`${g.date}|trip|${P}|${D.s}`,x:U.x+8,y:be,w:U.w-16,h:S,target:fe(D.legs.find(ce=>ce.serves)?.serves),l1:B.type==="drive"&&B.from==="home"?`Leave ${I(D.s)}`:`From ${Wn(x,B.from??B.place)} ${I(D.s)}`,l2:ae.join(" → "),show2:S>=36,l3:$e?`${Q.get("home")??"Home"} ${I(D.en)}`:"",show3:$e&&S>=62,stops:null,kids:Y.map(ce=>(h.get(ce)??oe(0)).color),bad:D.legs.some(ce=>ce.overlaps_busy),aria:`${w(P)} drives ${ae.join(" to ")}, ${I(D.s)} to ${I(D.en)}`})}for(let D of K.segments)if(!(!D.overlaps_busy||D.start==null||D.end==null))for(let be of K.busy){let S=Math.max(D.start,be.start),B=Math.min(D.end,be.end);B<=S||T(B)||v.overlaps.push({key:`${g.date}|overlap|${P}|${S}`,x:U.x+6,y:z(S)-2,w:U.w-12,h:Math.max(8,z(B)-z(S)+4)})}for(let D of g.events)if(D.own===P&&(!xn.has(D.id)&&!T(He(D)[1])&&Ht(D,...He(D),!1),D.takes!=null&&D.attending!==!1&&!T(D.end))){let be=z(D.start);v.windows.push({key:`${g.date}|window|${D.id}`,x:U.x+4,y:be,w:U.w-8,h:Math.max(24,z(D.end)-be),label:`${D.title} · any time ${I(D.start)}–${I(D.end)}`})}for(let D of K.busy){if(D.event||D.end<=C||D.start>=k)continue;let be=Oe(P,D),S=z(be.start),B=z(be.end);v.busy.push({key:`${g.date}|busy|${P}|${be.start}`,x:U.x+1,y:S,w:U.w-2,h:B-S,labelY:8,label:Do(be,!1)})}}let F=-1/0;for(let P=C;P<=k;P+=30)me(P,!0)||v.grid.push({key:`${g.date}|grid|${P}`,y:z(P),strong:P%60===0}),(N.some(K=>K.from===P||K.to===P)||P%60===0&&!me(P,!1))&&z(P)-F>=22&&(v.hours.push({key:`${g.date}|hour|${P}`,y:z(P)-8,label:P%60===0?ao(P):Pe(P)}),F=z(P));g.date===t.date&&t.minutes>C&&t.minutes<k&&(v.now={y:z(t.minutes),label:`Now ${I(t.minutes)}`}),E=z(k)+Ls;return}let at=(f,M,L)=>{let C=g.rides.find(T=>T.kid===f&&T.serves.includes(M)&&re(T.start)<=L),k=C?g.drivers[C.driver]?.outings.find(T=>T.start!=null&&T.start<=re(C.start)&&re(C.start)<=re(T.end,T.start)):void 0;return Math.min(L,k?.start??L)},ge=[];for(let f of p){let M=d.get(f);for(let L of G.kids[f]?.items??[])if(L.start!=null){if(L.type==="act"){let C=X.get(L.event??"");if(!C)continue;ge.push({col:f,s:at(f,C.id,L.start),h:Xe(C,M.w,f,L.clash),kind:"act",item:L})}else if(!g.rides[L.ride??-1]?.own){let C=g.rides[L.ride??-1],k=C?g.drivers[C.driver]?.outings.find(T=>T.start!=null&&T.start<=re(C.start)&&re(C.start)<=re(T.end,T.start)):void 0;ge.push({col:f,s:k?.start??L.start,h:rl,kind:"along",item:L})}}}for(let f of u){let M=g.drivers[f];if(!M)continue;for(let C of M.busy)C.event||ge.push({col:f,s:C.start,h:32,kind:"busy",busy:Oe(f,C)});let L=d.get(f).w;for(let C of g.events)C.own!==f||!C.busy_only&&C.attending!==!1&&(C.takes==null||C.planned!=null)||ge.push({col:f,s:He(C)[0],h:Xe(C,L-16,f,!1),kind:"own",event:C});for(let C of M.outings){if(C.start==null)continue;let k=Ro(C).map(T=>Io(T,C.home));ge.push({col:f,s:C.start,h:ul([...k,...C.warn?[C.warn]:[]],L-16,jo(C.lead,Us(C.lines,C.home),C.home),C.kids.length),kind:"out",out:C})}}ge.sort((f,M)=>f.s-M.s||a.indexOf(f.col)-a.indexOf(M.col));let J=new Map,Je=f=>{J.clear();let M=[],L=new Map,C=ke-zs;for(let k=0;k<ge.length;){let T=k,O=C+zs,N=-1/0;for(;T<ge.length&&ge[T].s===ge[k].s;T++){let U=J.get(ge[T].col);U!=null&&(N=Math.max(N,U+Rs))}let z=f?.get(ge[k].s);z&&(O=Math.max(O,L.get(z.anchor)+z.at));let me=N>O||!M.length;O=Math.max(O,N);let F=new Set,P=0;for(let U=k;U<T;U++){let K=ge[U],q=F.has(K.col)?J.get(K.col)+Rs:O;F.add(K.col),J.set(K.col,q+K.h),P=Math.max(P,q+K.h-O)}M.push({s:ge[k].s,pushed:me,tall:P}),L.set(ge[k].s,O),C=O,k=T}return{rows:M,tops:L,end:Math.max(ke,...J.values())}},{rows:$,end:A}=Je(null),j=new Map;for(let f=0;f<$.length;){let M=f+1;for(;M<$.length&&!$[M].pushed;)M++;let L=M-f-1,C=k=>{for(let T=1;T<=L;T++)j.set($[f+T].s,{anchor:$[f].s,at:Math.max(zs*T,k*$[f].tall*T/(L+1))})};if(C(1),L&&Je(j).end>A+.01){let k=0,T=1;for(let O=0;O<8;O++){let N=(k+T)/2;C(N),Je(j).end>A+.01?T=N:k=N}C(k)}f=M}let H=Je(j).tops,V=[];for(let[f,M]of[...H].sort((L,C)=>L[1]-C[1])){let L={s:[f],want:M+Is,y:M+Is};for(let C=V.at(-1);C&&C.y+C.s.length*js>L.y;C=V.at(-1)){V.pop();let k=C.s.length,T=(C.want*k+L.want*L.s.length)/(k+L.s.length);L={s:[...C.s,...L.s],want:T,y:0},L.y=Math.max(ke+Is,T-(L.s.length-1)*js/2)}V.push(L)}for(let f of V)f.s.forEach((M,L)=>v.hours.push({key:`${g.date}|start|${M}`,y:f.y+L*js,label:Pe(M)}));J.clear();let ie=[],he=f=>(f.kind==="busy"?f.busy.end:f.kind==="own"?He(f.event)[1]:f.kind==="act"?X.get(f.item.event??"")?.end??0:0)>=1439;ge.forEach((f,M)=>{let L=J.get(f.col),C=Math.max(L!=null?L+Rs:ke,H.get(f.s));J.set(f.col,C+f.h),v.anchors.push({t:_+f.s,y:H.get(f.s)});let k=d.get(f.col);if(f.kind==="busy"){let T={key:`${g.date}|busy|${f.col}|${M}`,x:k.x+1,y:C,w:k.w-2,h:f.h,labelY:8,label:Do(f.busy,!0)};v.busy.push(T),he(f)&&ie.push({col:f.col,box:T})}else if(f.kind==="out"){let T=f.out,O=Us(T.lines,T.home),N=Ro(T);v.trips.push({key:`${g.date}|trip|${f.col}|${M}`,x:k.x+8,y:C,w:k.w-16,h:f.h,target:fe(T.target),l1:jo(T.lead,O,T.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...N.map((z,me)=>{let F=fe(T.line_events?.[me]);return{text:Io(z,T.home),warn:!1,...F&&F.event!==T.target?{target:F}:{}}}),...T.warn?[{text:T.warn,warn:!0}]:[]],kids:T.kids.map(z=>(h.get(z)??oe(0)).color),bad:!!T.warn,aria:`${w(f.col)}: ${T.lead}. ${T.lines.join(". ")}${T.warn?`. ${T.warn}`:""}`})}else if(f.kind==="own"){let T=Re(f.event,k.x+8,C,k.w-16,f.h,!1,!0,f.col);v.cards.push(T),he(f)&&ie.push({col:f.col,box:T})}else if(f.kind==="act"){let T=X.get(f.item.event??""),O=Re(T,k.x,C,k.w,f.h,f.item.clash,!0,f.col);v.cards.push(O),he(f)&&ie.push({col:f.col,box:O})}else{let T=g.rides[f.item.ride??-1],O=Os(Be(T.index),Ns(x,g,T.driver,T.start??void 0)),N=w(T.driver);v.rides.push({key:`${g.date}|ride|${T.index}`,x:k.x,y:C,w:k.w,h:f.h,target:Ze(T.index),l1:`${rn} with ${N}`,l2:O.join(" → "),show2:!1,lines2:Ko,dashed:!0,clash:f.item.clash,aria:`${b(f.col)} riding along with ${N}, ${I(re(T.start))} to ${I(re(T.end))}: ${O.join(" to ")}`})}});let Te=ke;for(let f of J.values())Te=Math.max(Te,f);for(let{col:f,box:M}of ie)J.get(f)===M.y+M.h&&(M.h=Math.max(M.h,Te-M.y));E=Te+Ls+6,v.anchors.push({t:_+1439,y:E})}),v.height=E,v}function fl(s,n,e,t){let o=[],i=(r,l)=>{r==null||l==null||o.push([r-Ao,Math.min(l,r+Fa)+Mo],[Math.max(r,l-Ua)-Ao,l+Mo])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let l of r.items??[])i(l.start,l.end);for(let r of n){let l=s.drivers[r];if(l){for(let d of l.segments)d.type!=="home"&&i(d.start,d.end);for(let d of l.outings)i(d.start,d.end);for(let d of l.busy)i(d.start,d.end)}}return t!=null&&o.push([t-30,t+30]),o}function gl(s,n,e){let t=s.map(([d,p])=>[Math.max(n,d),Math.min(e,p)]).filter(([d,p])=>p>d).sort((d,p)=>d[0]-p[0]),o=[],i=n,r=(d,p)=>{let u=Math.ceil(d/30)*30,a=Math.floor(p/30)*30;a-u>=Ha&&o.push({from:u,to:a})},l=!1;for(let[d,p]of t)l&&d>i&&r(i,d),i=l?Math.max(i,p):p,l=!0;return o}function ml(s,n,e){let t=s*Ds,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*Ds-So:o>i.from&&(t-=(o-i.from)*Ds-(o-i.from)/r*So)}return t}function bl(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var vl=["","¼","½","¾"];function vt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return mt(t);let o=Math.round(t*4),i=Math.floor(o/4),r=vl[o%4];return`${i||!r?i:""}${r} min`})}function Vo(s){let n=e=>e?{...e,text:vt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:Object.fromEntries(Object.entries(t.lines).map(([o,i])=>[o,{drop:n(i.drop),pick:n(i.pick)}]))})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(vt),warn:i.warn==null?i.warn:vt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:vt(t.title),body:vt(t.body),note:t.note==null?t.note:vt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:vt(o.note)}))}:{}}))}))}}var qn=7;function Zs(s){return s.slice(0,qn)}var yl=2,xl=48;function qo(s,n,e=xl){let t=[],o=new Set(ne(s)),i=ye(s).map(h=>ue(s,h)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],l=0,d=0,p=0,u=0,a=n.minutes+e*60;for(let h of s.outside?.feeds??[]){if(!h.waiting)continue;l++;let x=h.waiting_first;t.push({key:`outside-waiting|${h.id}`,tone:"unassigned",title:`${h.name} wants to add ${h.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${x?`. The first is ${x.title}, ${se(x.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${h.id}`,label:"Add them",note:`All ${h.waiting} go on your calendar`},{id:`outside|notnow|${h.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let h of s.days){let x=Me(n.date,h.date);if(x>=qn)break;let b=x===0?"":`${se(h.date)} · `,w=new Map(h.events.map(m=>[m.id,m])),v=m=>m&&w.has(m)?{day:h.date,event:m}:null,E=(m,_)=>x*1440+(m??w.get(_??"")?.start??0)<a;for(let m of h.issues)if(m.level==="problem"){if(!E(m.at,m.event)){p++,m.kind==="unassigned"&&u++;continue}l++,m.kind==="unassigned"&&d++,t.push({key:`${h.date}|${m.key}`,tone:m.kind==="unassigned"?"unassigned":"problem",title:b+m.title,body:m.body,target:v(m.event),suggestions:(m.suggestions??[]).map(_=>({id:_.id,label:_.label,note:_.note}))})}if(h.clashes.forEach((m,_)=>{if(!E(m.a.start,m.a.event)){p++;return}l++;let R=w.get(m.a.event??""),G=ue(s,m.kid),X=(Z,_e)=>{let xe=v(_e);return xe?{text:Z,target:xe}:Z},fe=[];if(m.b.type==="act"){let Z=w.get(m.b.event??"");R&&Z&&(fe=[X(R.title,R.id),` ${I(R.start)}–${I(R.end)} and `,X(Z.title,Z.id),` ${I(Z.start)}–${I(Z.end)} overlap.`])}else{let Z=h.rides[m.b.ride??-1];R&&Z&&(fe=[`${G} is in `,X(`${le(s,Z.driver)}’s car`,Z.serves[0]),` ${I(re(m.b.start))}–${I(re(m.b.end))}, during `,X(R.title,R.id),"."])}t.push({key:`${h.date}|clash|${_}`,tone:"problem",title:`${b}${G} is double-booked`,body:fe.map(Z=>typeof Z=="string"?Z:Z.text).join(""),parts:fe,target:null,suggestions:[]})}),x>=0&&x<yl)for(let m of h.issues)m.level!=="heads_up"||!E(m.at,m.event)||t.push({key:`${h.date}|${m.key}`,tone:"heads_up",title:b+m.title,body:m.body,target:v(m.event),suggestions:[]});for(let m of h.unplaced??[]){if(!E(m.at)){p++;continue}l++;let _=m.people.map(G=>o.has(G)?le(s,G):ue(s,G)),R=m.from_notes?"The For line in its notes":"Its title";t.push({key:`${h.date}|unplaced|${m.id}`,tone:"problem",title:`${b}${I(m.at)} ${m.title}: ${Yo(m).toLowerCase()}`,body:m.reason==="unknown"&&m.word?`${R} names “${m.word}”, who isn’t anyone in the family, so ${_.length?`it’s only in ${st(_)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:h.date,id:m.id}})}let g=new Set;for(let m of h.events){let _=nn(s,m);if(!_||!_.gone&&!_.offer||g.has(m.event_id)||!E(m.start))continue;g.add(m.event_id),l++;let R=`${Lt(s,m)}’s ${m.title}`,G=X=>`outside|${X}|${m.event_id}`;if(_.gone)t.push({key:`${h.date}|outside-gone|${m.event_id}`,tone:"unassigned",title:`${b}${_.feed_name} dropped ${R}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:v(m.id),suggestions:[{id:G("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:G("keep"),label:"Keep it",note:"Stops asking"}]});else if(_.offer){let X=Co(_.offer);t.push({key:`${h.date}|outside-offer|${m.event_id}`,tone:"unassigned",title:`${b}${_.feed_name} changed ${R}`,body:`They have it ${X||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:v(m.id),suggestions:[{id:G("theirs"),label:"Use theirs",note:X?`Moves it to ${X}`:"Takes their change"},{id:G("ours"),label:"Keep ours",note:`Stays at ${I(m.start)}`}]})}}for(let m of h.events)!m.problems.length||!E(m.start)||t.push({key:`${h.date}|notes|${m.id}`,tone:"heads_up",title:`${b}Check the notes on ${Lt(s,m)}’s ${m.title}`,body:`These lines couldn’t be read: ${m.problems.join("; ")}`,target:v(m.id),suggestions:[]})}return{items:t,problems:l,unassigned:d,later:p,laterUnassigned:u}}function Yo(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function wl(s,n,e,t,o=0){let i=new Set(ne(s)),r=b=>{let w=b[0];return w==null?null:i.has(w)?je:e.get(w)??null},l=[...(n.all_day??[]).map(b=>{let w=b.days>1?`Day ${b.day_number} of ${b.days}`:"";return{key:`${n.date}|allday|${b.id}`,title:b.stay?`🏨 ${b.title}`:b.title,note:b.stay?[Xa(s,b.people),w].filter(Boolean).join(" · "):w,color:r(b.people),cancelled:b.cancelled,warn:!1,pick:null,stay:b.stay&&!b.cancelled?b.id:null,canStay:!b.stay&&b.can_stay?b.id:null,notes:b.notes??""}}),...(n.unplaced??[]).map(b=>({key:`${n.date}|unplaced|${b.id}`,title:`${I(b.at)} ${b.title}`,note:Yo(b),color:null,cancelled:!1,warn:!0,pick:b.id,stay:null,canStay:null,notes:b.notes??""})),..._o(s,n,ye(s)).map(b=>({key:`${n.date}|outside|${b.feed}|${b.key}`,title:b.all_day?b.title:`${I(b.start)} ${b.title}`,note:Mt(s,b.feed),color:r(b.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:b.feed,key:b.key}}))];if(!l.length)return null;let d=Math.max(120,t-Dt),p=(b,w=7)=>30+w*b.title.length+(b.note?Math.min(w,5.6)*(b.note.length+2):0)+(b.notes?16:0)+(b.stay?12:0),u=0,a=0;for(;u<l.length&&a+p(l[u],6.4)<=o;)a+=p(l[u++],6.4);let h=0;a=0;for(let b of l.slice(u)){let w=Math.min(d,p(b));(!h||a+w>d)&&(h++,a=0),a+=w}let x=h?h*Va+(h-1)*Bo:0;return{key:`${n.date}|allday`,h:x,chips:l,inline:u}}function Xo(s,n){let e=ve(s),t=null,o=i=>i.late?-1:i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Me(n.date,i.date);if(!(r<0))for(let l of ne(s))for(let d of i.drivers[l]?.outings??[]){if(d.start==null)continue;let p=r*1440+d.start;if(r*1440+re(d.end,d.start)<=n.minutes)continue;let a=p-n.minutes,h={driver:l,name:le(s,l),date:i.date,ahead:r,start:d.start,inMinutes:a,ongoing:a<=0,lead:d.lead,stop:(d.lines[0]??"").replace(/\s+/g," ").trim(),kids:d.kids.map(x=>e.get(x)??oe(0)),warn:d.warn,late:!!s.not_left?.some(x=>x.driver===l&&x.date===i.date&&x.start===d.start),target:d.target&&i.events.some(x=>x.id===d.target)?{day:i.date,event:d.target}:null};(!t||o(h)<o(t)||o(h)===o(t)&&h.inMinutes<t.inMinutes)&&(t=h)}}return t}function ei(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function Jo(s,n){let e=[s.done_at?ir(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function it(s){return s.state==="done"||s.state==="late"||Rt(s.state)}function Rt(s){return s==="skipped"||s==="excused"}var Qo=780;function ti(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function $l(s,n,e){return s.state==="open"&&ti(s,n)&&e<Qo}function er(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function tr(s,n){return s.chores.map(e=>$l(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=Qo&&er(e,s.today)?{...e,state:"overdue"}:e)}function kl(s,n){return s.state==="overdue"&&s.for_day===n}function nr(s){return s.state==="open"||s.state==="overdue"}function sr(s,n){if(it(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function Yn(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(it(s)){let t=s.done_at?ir(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Js(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Js(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=Me(n,s.due);return`By ${o===1?"tomorrow":o<7?se(s.due):Qs(s.due)}`}if(ti(s,n))return`Tonight · for ${Js(s.for_day,n)}`;if(er(s,n))return"For school today";if(s.due&&s.due>n){let t=Me(n,s.due);return t===1?"By tomorrow":`By ${t<7?se(s.due):Qs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Js(s,n){let e=Me(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?se(s):Qs(s)}function Qs(s){return bt(s)}function ir(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=Tl(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${se(i)} ${r}`}var Zo=new Map;function Tl(s){let n=Zo.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Zo.set(s,n),n}function or(s,n,e=1440){let t=tr(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(u=>u.kid===o.id),l=new Map;for(let u of r){if(u.state!=="upcoming")continue;let a=u.shows_from??u.due??s.today;l.set(a,[...l.get(a)??[],u])}let d=r.filter(u=>u.state==="overdue"),p=r.filter(u=>u.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??oe(i),overdue:d,now:p,done:r.filter(it),later:[...l.entries()].sort(([u],[a])=>u.localeCompare(a)).map(([u,a])=>({date:u,chores:a})),left:d.length+p.length}})}function rr(s,n=1440){return tr(s,n).filter(e=>e.state==="overdue"&&!kl(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||ti(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function ni(s){return!s.chores.length&&!s.templates.length}var xt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function ln(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>xt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function si(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${xt[t[0]]}-${xt[t.at(-1)]}`]:t.map(o=>xt[o])).join(", ")}var wt="none";function dn(s){return s==="daily"||s==="school"?"":"Any"}function ar(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function lr(s){let n=s.days??dn(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function ii(s){return s.title.trim()?s.who.length?s.days===wt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function dr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function oi(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function ri(s,n,e=1,t=!1,o=!1){if(s==="school"){let u=n.trim().replace(/-/g,"–"),a=o?u?`${u} Bring lunch days`:"Bring lunch days":u?`${u} school days`:"Every school day";return t?`${a}, the night before`:a}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,l=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(l))return e>1?`Every day, every ${e} weeks`:"Every day";if(!l||l.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${l.replace(/-/g,"–")} ${r}`;let p=`${l.split(",").map(u=>{let a=u.trim();return a.toLowerCase()==="last"?"the last day":/^\d+$/.test(a)?`the ${oi(Number(a))}`:`the ${a}`}).join(" and ")} ${r}`;return p[0].toUpperCase()+p.slice(1)}function ai(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function li(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function pe(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function cr(s,n){if(it(s)||s.worth==null)return null;let e=s.state==="overdue"?Math.max(0,Math.min(100,n.points?.late_share??50)):100,t=Math.round(s.worth*e/10)/10;return t>0?t:null}function di(s,n){return!!s?.points?.leaders.includes(n)}function pr(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function _l(s){let n=Math.max(1,s.every??1),e=(s.days??dn(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?ln(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(ln(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function hr(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*_l(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function Xn(s,n){return`${s}|${n}`}function Ot(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function Zn(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function ur(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function fr(s,n){return Zn(n)<5&&!ur(s,n)}function cn(s,n,e=new Map){if(!fr(s,n))return null;let t=Xn(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function zt(s,n){return fr(s,n)?s.menus?.[n]??null:null}var El="From the school's menu feed.";function Cl(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==El);return n.length?n.join(`
`):null}function Se(s){return s.slice(0,7)}var Pl=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function Jn(s){let[n,e]=s.split("-").map(Number);return Pl.format(new Date(Date.UTC(n,e-1,1)))}function ci(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function gr(s){let n=[];for(let e=Se(s.first);e<=Se(s.last);e=ci(e))n.push(e);return n}function mr(s,n,e,t=new Map){let o=`${e}-01`,i=Ot(o,-Zn(o)),r=[];for(;Se(i)<=e;){let l=[];for(let d=0;d<5;d++){let p=Ot(i,d),u=Se(p)!==e,a=u?null:ur(n,p),h=u?null:cn(n,p,t);l.push({date:p,day:Number(p.slice(8)),outside:u,off:a?a.title:null,lunch:h?.lunch??null,picked:h?.picked??!1,menu:u?null:zt(n,p)?.dish??null,sides:u?null:Cl(zt(n,p)?.details??""),past:p<s.today,today:p===s.today})}l.some(d=>!d.outside)&&r.push(l),i=Ot(i,7)}return r}function br(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function vr(s,n=!1){let e=0,t=0;for(let o of s.flat())o.outside||o.past&&!n||!o.lunch||(o.lunch==="bring"?e++:t++);return{bring:e,buy:t}}function yr(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Ot(n,i),l=cn(s,r,t);if(!l)continue;let d=Me(n,r);return{lunch:l.lunch,when:d===0?"today":d===1?"tomorrow":se(r),date:r,menu:zt(s,r)?.dish??null}}return null}var Sl={timeline:"timeline",full:"timeline",compact:"compact"};function pn(s){let n=new URLSearchParams(s),e={},t=Sl[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}function pi(s,n=0){return s==null||!Number.isFinite(s)?n:s}function Al(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.includes(n.id)&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function Ml(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&pi(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function Dl(s,n){let e=new Set(s.events.filter(i=>Al(s,i)<=n).map(i=>i.id)),t=i=>pi(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(l=>!o(l))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:Ml(r.segments,n),outings:r.outings.filter(l=>l.start==null||pi(l.end,l.start)>n),busy:r.busy.filter(l=>l.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function xr(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?Dl(e,n.minutes):e)}}var wr=dt`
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
`;function Ll(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,l=n.h<=i,d=n.h<=r,p=t?l||!d&&i>r:!d&&(l||i>r),u=p?s.top-o-n.h:s.bottom+o,a=Math.max(8,Math.min(u,e.h-8-n.h)),h=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(h),top:Math.round(a),above:p}}function hn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Qn=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?hn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=hn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&hn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=hn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&hn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let l={w:r.offsetWidth,h:r.offsetHeight},d={w:window.innerWidth,h:window.innerHeight},p=Ll(e,l,d,t,o);r.style.left=`${p.left}px`,r.style.top=`${p.top}px`,r.classList.toggle("above",p.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};var Rl=new Intl.DateTimeFormat("en-US",{month:"long",timeZone:"UTC"}),Ol=new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});function es(s){return Rl.format(new Date(`${s.start}T12:00:00Z`))}function hi(s,n){let e=Ol.format(new Date(`${s}T12:00:00Z`)),t=Number(s.slice(8)),o=Number(n.slice(8));return t===o?`${e} ${t}`:`${e} ${t} – ${o}`}function $r(s){let n=Math.floor(s/1440),e=Math.floor(s%1440/60),t=s%60,o=(i,r,l)=>`${i} ${i===1?r:l}`;return n?e?`${o(n,"day","days")} ${o(e,"hr","hrs")}`:o(n,"day","days"):e?t?`${o(e,"hr","hrs")} ${t} min`:o(e,"hr","hrs"):`${t} min`}function ts(s,n){let e=new Date(s);if(Number.isNaN(e.getTime()))return"";let t=gt(n,e);return`${se(t.date)} the ${zl(Number(t.date.slice(8)))} at ${Pe(t.minutes)}`}function zl(s){let n=s%100>=11&&s%100<=13?"th":{1:"st",2:"nd",3:"rd"}[s%10]??"th";return`${s}${n}`}function kr(s,n){return Object.entries(s.scores).filter(([e])=>!s.winners.includes(e)&&n.has(e)).sort(([,e],[,t])=>t-e).map(([e,t])=>`${n.get(e)} ${pe(t)}`).join(" · ")}function ui(s,n){return n.map(e=>({kid:e,points:s.scores[e]??0})).sort((e,t)=>t.points-e.points)}function Tr(s,n,e){if(s.winners.length>1)return`${ns(s.winners,e)} share it.`;let[t,o]=ui(s,n);if(!t||!o||o.points<=0)return`${pe(t?.points??0)} points.`;let i=t.points-o.points,r=i<=2?`Close one, ${e.get(o.kid)??"everyone"}.`:"";return`By ${i<=2?"just ":""}${pe(i)} ${i===1?"point":"points"}.${r?` ${r}`:""}`}function ns(s,n){let e=s.map(t=>n.get(t)??"Someone");return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function _r(s){return`${{month:"Best month ever",week:"Best week ever","7_days":"Best 7 days ever",streak:"Longest no-miss run ever"}[s.kind]} · ${s.kind==="streak"?String(s.value):pe(s.value)}`}(()=>{if(typeof document>"u")return;let s=null,n=new Map;Uo((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var fc=6e3,gc=1800,ga="mydashlight.rides.view",ma="mydashlight.theme",mc={light:"dark",dark:"auto",auto:"light"},ra={light:"Light",dark:"Dark",auto:"Follow this device"},bc=1100,vc=440,yc=700,xc=3*6e4,wc=2e4,Li=1200,$c=450,kc=110;function Tc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ps=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,aa=ee`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,_c=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,la=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Ec=new URL("emoji.json",import.meta.url).href,da=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],ca=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,pa=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Cc=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,Pc=ee`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,gn={bring:"Bring",buy:"Buy"};function Sc(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function we(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function Ri(s){return bt(s)}function Ac(s,n){return Xs(s,n)||Ae(s).split(",")[0]}function Mc(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function Dc(){try{return localStorage.getItem(ga)==="timeline"?"timeline":"compact"}catch{return"compact"}}function Lc(){try{let s=localStorage.getItem(ma);return s==="dark"||s==="auto"?s:"light"}catch{return"light"}}function Rc(s){try{localStorage.setItem(ma,s)}catch{}}function Oc(s){try{localStorage.setItem(ga,s)}catch{}}function bn(s,n){return ne(s).includes(n)?le(s,n):ue(s,n)}function ha(s,n,e){let t=n.map(i=>bn(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function zc(s){let n=`${se(s.first)} ${bt(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${se(s.last)} ${bt(s.last)}`:`${n} · all day`:`${n} · ${I(s.start)}–${I(s.end)}`}function Ic(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=ba(s,n),t=d=>(d??[]).filter(p=>n.people.includes(p)&&p!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(d=>ne(s).includes(d));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let l=d=>n.people.filter(p=>p!==e&&!d.includes(p));return{driver:e,riders:l(o),backRiders:l(i)}}function ba(s,n){if(n.driver==="none")return null;let e=ne(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function mn(s){return s.days.every(n=>!n.events.length)}var vn=class extends Ce{constructor(){super();this.systemDark=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null;this.shownDark=null;this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=pn(location.search).view;this.urlPage=pn(location.search).page;this.urlPast=pn(location.search).past;this.urlDayPicker=pn(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.applyTheme=()=>{let e=this.theme==="dark"||this.theme==="auto"&&(this.hostDark??this.systemDark?.matches??!1);this.toggleAttribute("dark",e),e!==this.shownDark&&(this.shownDark=e,this.dispatchEvent(new CustomEvent("mydashlight-theme",{detail:{dark:e},bubbles:!0,composed:!0})))};this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.recapOpen=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==De&&this.showDays(De),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},xc))};this.onKey=e=>{e.key==="Escape"&&(this.recapOpen?this.recapOpen=!1:this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=De,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Dc(),this.theme=Lc(),this.hostDark=void 0,this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.recapOpen=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),fc),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Qn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend(),this.systemDark?.addEventListener("change",this.applyTheme),this.applyTheme()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect(),this.systemDark?.removeEventListener("change",this.applyTheme)}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend(),(e.has("theme")||e.has("hostDark"))&&this.applyTheme()}setTheme(e){this.theme=e,Rc(e)}renderThemeButton(){let e=mc[this.theme],t=`Colors: ${ra[this.theme]}. Tap for ${ra[e].replace(/^F/,"f")}.`,o=this.theme==="light"?ee`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`:this.theme==="dark"?ee`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>`:ee`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M18.08 5.92A8.6 8.6 0 0 1 5.92 18.08z"/></svg>`;return c`<div class="seg theme">
      <button type="button" class="seg-btn" title=${t} aria-label=${t} @click=${()=>this.setTheme(e)}>${o}</button>
    </div>`}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let t=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:500}):setTimeout(t,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,l]=o.split("|"),d=e.kids.find(p=>p.id===r);(!d||(d.picks[l]??null)===i||!cn(d,l))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!ua(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=Vo(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:gc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<bc)return!1;let e=this.plan;return!e||this.width-vc>=Ws(ye(e).length,ne(e).length)}today(){return gt(this.plan?.time_zone??Tc())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=this.firstWeekOnly&&e.days.length>qn,i=`${t.date}|${t.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=xr(e,t);this.shownFor={plan:e,key:i,shown:o?{...r,days:Zs(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=Go(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(u=>u.date===this.pinDay)?.h??an,l=qs(e,i.scrollTop+r+4),d=t.days[Math.floor(l/1440)]?.date,p=d?o.days.findIndex(u=>u.date===d):-1;p>=0&&(this.keepAt=p*1440+(l-Math.floor(l/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,Fo(o,e)-No(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),l=o.days[r];if(!l)return;let d=1/0;if(this.mode==="timeline"){for(let p of l.events)d=Math.min(d,p.arrive_by??p.start);for(let p of Object.values(l.drivers))for(let u of p.outings)u.start!=null&&(d=Math.min(d,u.start))}this.scrollToTime(r*1440+(Number.isFinite(d)?Math.max(0,d-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let h of this.board.dayHeads)h.y<=t+1&&(o=h);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-t-o.h):0,l=this.renderRoot.querySelector(".pinned"),d=`${r}px`;l&&l.style.getPropertyValue("--pin-push")!==d&&l.style.setProperty("--pin-push",d);let p=null,u=this.nowSpot(),a=this.today().date;if(u){let h=t-Math.min(this.topFor(u.t,u.date),e.scrollHeight-e.clientHeight),x=h>0?"up":"down";this.board.dayHeads.some(b=>b.date===a)&&o.date!==a?p=`${x}|Today`:this.mode==="timeline"&&Math.abs(h)>e.clientHeight*.6&&(p=`${x}|${o.date===a?"Now":"Today"}`)}this.away!==p&&(this.away=p)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.recapOpen=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(l){let d=new Map(this.choreDraft);d.delete(e.id),this.choreDraft=d;let p=l instanceof te?l:new te("error",String(l));this.showToast(p.code==="preview"?p.message:`Couldn’t save that. ${p.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return y;let r=o.leaders.includes(e),l=pe(i),d=t?o.possible?.[e]:void 0,p=`${l} ${i===1?"point":"points"}${d!==void 0?` out of ${pe(d)}`:""} in the last ${o.days} days${r?", the most":""}`;return c`<span class="score ${r?"lead":""}" role="img" aria-label=${p} title=${p}
      >${r?"★ ":""}${l}${d!==void 0?c`<span class="out-of">/${pe(d)}</span>`:y}</span
    >`}renderStreak(e){let t=this.chores?.points?.streaks?.[e]??0;if(!t)return y;let o=`${t} ${t===1?"chore":"chores"} in a row, none missed`;return c`<span class="streak" role="img" aria-label=${o} title=${o}>🔥${t}</span>`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?it(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=zt(e,t),r=o.filter(l=>l.id===e.id||i&&zt(l,t)?.dish===i.dish).map(l=>l.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof te?o:new te("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(Xn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let l=new Map(this.lunchDraft);for(let p of t)l.delete(Xn(e,p));this.lunchDraft=l;let d=r instanceof te?r:new te("error",String(r));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?lr(e):ar(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(oa(),ia))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||ii(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(dr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof te?t:new te("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof te?t:new te("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??an;this.keepAt=t&&this.board?qs(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||Oc(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ye(i),...ne(i)]);this.forPick={day:e,id:t,placed:!1,label:`${I(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(l=>r.has(l)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(d=>d.date===e)?.all_day?.find(d=>d.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...ye(o),...ne(o)]),l=d=>i.driver&&i.driver!=="none"?i.people.filter(p=>r.has(p)&&p!==i.driver&&!(d??[]).includes(p)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(d=>r.has(d)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||ne(o).includes(i.driver??"")?i.driver??"":"",ownWay:l(i.riders),ownBack:l(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??(o.own?[o.own]:o.kids);this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${I(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=Fn(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let l=new Set([...ye(i),...ne(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(d=>l.has(d)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&Fn(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??ha(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let l=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(l>1?`Added ${l} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(l){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let d=l instanceof te?l:new te("error",String(l));this.showToast(d.code==="preview"?d.message:`Couldn’t add it. ${d.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Mt(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=Fn(t,e.day,e.feed,e.key),i=c`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return c`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,l=b=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...b})},d=b=>l({people:e.people.includes(b)?e.people.filter(w=>w!==b):[...e.people,b]}),p=ve(t),u=ye(t),a=Mt(t,o.feed),h=e.name??ha(t,e.people,o.title),x=(b,w,v,E)=>c`<button
      type="button"
      class="who-chip"
      style="--c:${v.color};--rgb:${v.rgb}"
      aria-pressed=${e.people.includes(b)?"true":"false"}
      ?disabled=${r}
      @click=${()=>d(b)}
    >
      <span class="avatar ${E?"driver":""}" aria-hidden="true">${we(w)}</span>${w}
    </button>`;return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${zc(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${a} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?c`<p class="field-hint outside-notes">${o.notes}</p>`:y}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${u.map(b=>x(b,ue(t,b),p.get(b)??oe(0),!1))}
          ${ne(t).map(b=>x(b,le(t,b),je,!0))}
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="outside-name">Name on your calendar</label>
        <input
          id="outside-name"
          class="text-input"
          type="text"
          autocomplete="off"
          .value=${h}
          ?disabled=${r}
          @input=${b=>l({name:b.target.value})}
        />
      </div>
      ${o.all_day?y:this.outsideTimes(o,e,l)}
      ${o.alike>1?c`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.every?"false":"true"} ?disabled=${r} @click=${()=>l({every:!1})}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${e.every?"true":"false"} ?disabled=${r} @click=${()=>l({every:!0})}>
                All ${o.alike} like it
              </button>
            </div>
          </div>`:y}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(b=>u.includes(b))?", with rides planned":""}. If ${a} moves
        it, yours moves too. Its notes say <strong>From: ${a}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!h.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,t,o){let i=(l,d,p,u,a,h)=>c`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${l}</span>
        <span class="field-hint">${d}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${t.busy||u<=0} @click=${()=>o({[a]:Math.max(0,u-5)})}>
          −
        </button>
        <span class="arrive-value">${I(p)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${t.busy||u+5>h} @click=${()=>o({[a]:u+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return c`${i("Arrive",t.early?`${t.early} min early`:"on time",e.start-t.early,t.early,"early",180)}
    ${t.later||(e.built_in??0)?i("Actual start",t.later?Jt(t.later):"on time",e.start+t.later,t.later,"later",r):y}`}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?Ic(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let l=t.label.replace(/^\S+ /,""),d=r.map(u=>bn(o,u)),p=ne(o).filter(u=>r.includes(u));this.showToast(e==="notStay"?`Saved. ${l} isn’t a stay now.`:e==="clear"?`Saved. ${l} goes by the names in its title again.`:t.stay?`Saved. ${st(p.map(u=>le(o,u)))}’s rides start from ${l} now.`:`Saved. ${l} is in ${st(d)}’s ${d.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(u=>this.showToast(`Couldn’t undo that. ${String(u)}`)):null)}catch(l){this.forPick&&(this.forPick={...this.forPick,busy:!1});let d=l instanceof te?l:new te("error",String(l));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(m=>m.date===e.day&&m.all_day?.some(_=>_.id===e.id&&(_.stay||_.can_stay))):e.placed?t?.days.some(m=>m.date===e.day&&m.events.some(_=>_.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=c`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return c`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let l=e.busy,d=m=>{this.forPick&&(this.forPick={...this.forPick,...m})},p=m=>d({people:e.people.includes(m)?e.people.filter(_=>_!==m):[...e.people,m]}),u=ve(t),a=ye(t),h=a.length>1&&a.every(m=>e.people.includes(m)),b=[...a,...ne(t)].filter(m=>e.people.includes(m)),w=b.map(m=>bn(t,m)),v=!!e.stay&&!b.some(m=>ne(t).includes(m)),E=w.length<2?w.join(""):`${w.slice(0,-1).join(", ")} & ${w[w.length-1]}`,g=(m,_,R,G)=>c`<button
      type="button"
      class="who-chip"
      style="--c:${R.color};--rgb:${R.rgb}"
      aria-pressed=${e.people.includes(m)?"true":"false"}
      ?disabled=${l}
      @click=${()=>p(m)}
    >
      <span class="avatar ${G?"driver":""}" aria-hidden="true">${we(_)}</span>${_}
    </button>`;return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Ae(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?c`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?c`<p class="field-hint">Guessed from the names at the start of the title.</p>`:y}
      ${e.recurring?c`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${l} @click=${()=>d({scope:"this"})}>
                Just ${se(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${l} @click=${()=>d({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:y}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${a.map(m=>g(m,ue(t,m),u.get(m)??oe(0),!1))}
        </div>
        ${a.length>1?c`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${h?"true":"false"}
              ?disabled=${l}
              @click=${()=>d({people:h?e.people.filter(m=>!a.includes(m)):[...a,...e.people.filter(m=>!a.includes(m))]})}
            >
              All the kids
            </button>`:y}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${ne(t).map(m=>g(m,le(t,m),je,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!v?this.renderStayDrive(t,e,d):y}
      <p class="field-hint">
        ${e.stay?c`${e.timed?c`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:c`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${b.length?c` Saved in the event’s notes as <strong>For: ${E}</strong>.`:y}`:b.length?c`Saved in the event’s notes as <strong>For: ${E}</strong>, so its title stays as it is. It shows in ${b.length>1?"their lanes":`${w[0]}’s lane`}${b.some(m=>a.includes(m))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?c`<button type="button" class="chip clear" ?disabled=${l} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:y}
      ${e.stay&&!e.maybe?c`<button type="button" class="chip clear" ?disabled=${l} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${l||!b.length||v} @click=${()=>void this.saveForPick()}>
          ${l?"Saving to Google Calendar…":v?"Pick a parent too":b.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(a=>ne(e).includes(a)),r=ba(e,t),l=t.people.filter(a=>a!==r),d=ve(e),p=ye(e),u=(a,h)=>{let x=t[h]??[],b=!p.includes(a),w=b?je:d.get(a)??oe(0),v=bn(e,a);return c`<button
        type="button"
        class="who-chip"
        style="--c:${w.color};--rgb:${w.rgb}"
        aria-pressed=${x.includes(a)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[h]:x.includes(a)?x.filter(E=>E!==a):[...x,a]})}
      >
        <span class="avatar ${b?"driver":""}" aria-hidden="true">${we(v)}</span>${v}
      </button>`};return c`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(a=>c`<button type="button" class="choice" aria-pressed=${r===a?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:a})}>
              ${le(e,a)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&l.length?c`<div class="field">
              <span class="field-label">In the car there with ${le(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${l.map(a=>u(a,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${l.map(a=>u(a,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:y}
      ${t.noAddress?c`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:y}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return y;let r=ve(e);return c`<span class="ed-for"
      >${i.people.map(l=>{let d=r.get(l)??je,p=bn(e,l);return c`<span class="for-who" style="--c:${d.color};--rgb:${d.rgb}"
          ><span class="avatar ${r.has(l)?"":"driver"}" aria-hidden="true">${we(p)}</span>${p}</span
        >`})}${i.from_notes?"":c`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof te?i:new te("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t,o){if(!this.backend||e.attending!==!1===t)return;let i=this.backend,r=this.plan,l=!t&&r&&o?Ho(r,e,o):null;if(l&&r){let d=Lt(r,e,o),p=r.who?.[e.event_id]?.people??[],u=this.plan?.days.find(a=>a.events.some(h=>h.id===e.id))?.date;this.save("attending",t,async()=>{await i.setPeople(e.id,l,"this"),this.closeEditor(),this.showToast(`Saved. ${d} is off ${e.title} now.`,()=>{let a=this.plan?.days.find(h=>h.date===u)?.events.find(h=>h.event_id===e.event_id&&h.calendar_id===e.calendar_id);a&&this.save("attending",!0,()=>i.setPeople(a.id,p,"this"))})});return}this.save("attending",t,()=>i.setAttending(e.id,t,"this"))}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,l=r.includes(t)?r.filter(d=>d!==t):[...r,t];this.save(`along-${o}`,l,()=>i.setTakeAlong(e.id,l,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Li)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,l=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,l)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Li)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,l=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,l)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,t){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+t);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),Li)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,l=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,l)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,kc)},$c)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,l]=o;this.save(`fix|${e}`,e,async()=>{let d=await t.answerOutside(l,r==="add");this.showToast(r==="add"?`Added ${d} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,l]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(l,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?qo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,l=this.chores?rr(this.chores,this.today().minutes).filter(h=>!this.choreDone(h)):[],d=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,p=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",u=c`<aside class="panel" aria-label=${p}>
      ${d??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,l))}
    </aside>`,a=this.page==="rides";return c`
      <div class="app ${r?"wide":this.width<yc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,l.length)} ${a?this.renderBanner(e):y}
          <main>
            ${""}
            ${xo(a?c`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?mn(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!mn(o)?this.renderDayRail(o):y}
                  ${t&&this.away?this.renderBackToToday(this.away):y}
                </section>`:this.page==="lunch"?c`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:c`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?c`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${u}`:y}
          </main>
        </div>
        ${r?u:y}
        ${this.recapOpen&&this.page==="chores"&&this.chores?.recap?this.renderRecap(this.chores,this.chores.recap):y}
        ${this.toast?c`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?c`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:y}
            </div>`:y}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),l="",d=null;if(e){let h=e.time_zone,x=`Plan from ${Ps(new Date(e.updated),new Date,h)}`;if(this.error){let b=["connection_lost","timeout","not_running"].includes(this.error.code);d={short:po(this.error),detail:b?null:this.error.message,age:x}}else e.status&&!e.status.ok?d={...ho(e.status.error),age:x}:this.backend?.live||(l=`Updated ${Ps(new Date(e.updated),new Date,h)}`)}let p=(h,x,b)=>c`
      <button type="button" class="seg-btn" aria-pressed=${this.page===h?"true":"false"} @click=${()=>this.setPage(h)}>
        ${b}<span class="seg-label">${x}</span>${h==="chores"&&this.chores?.recap?.new?c`<span class="new-pill" title=${`${es(this.chores.recap)}’s chore recap is ready`}>New</span>`:y}
      </button>
    `,u=Pe(r.minutes),a=!!e&&mn(e);return c`
      <header>
        ${this.showMenu?c`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${ee`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:y}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ae(r.date)}, ${u}`}>
            <span class="hm">${u.slice(0,-3)}</span><span class="ampm">${u.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ae(r.date)}${l?c`<span class="status"> · ${l}</span>`:y}
          </p>
        </div>
        ${e&&!a?this.renderNext(e,Xo(e,r),t):y}
        <div class="controls">
          ${this.wide||a&&!o?y:c`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${p("rides","Rides",ee`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${p("chores","Chores",ee`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?y:p("lunch","Lunch",ee`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
          ${this.renderThemeButton()}
        </div>
      </header>
      ${d?this.renderProblem(d):y}
    `}renderViewToggle(){let e=this.mode==="compact",t=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?ee`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:ee`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return c`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${ee`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${t}</span>
      </button>
    </div>`}renderProblem(e){let t=c`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return c`<p class="problem-row" role="status">${t}</p>`;let o=this.problemOpen;return c`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${t}${o?c`<span class="problem-detail">${e.detail}</span>`:c`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,t,o){if(!t){let p=this.today().date,u=o.unassigned,a=o.laterUnassigned;if(u){let x=c`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${u} ${u===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?c`<div class="next idle needs">${x}</div>`:c`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${x}</button>`}if(a)return c`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${a} ${a===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let h=e.days.some(x=>x.date>=p&&x.events.length);return c`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${h?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${h?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;t.late?i=`Should have left at ${Pe(t.start)}`:t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${mt(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${Cs(t.date,this.today().date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,l=c`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${we(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(p=>c`<span class="kid-dot" style="background:${p.color}"></span>`)}</span>
        ${t.warn?c`<span class="next-stop warn">${t.warn}</span>`:t.stop?c`<span class="next-stop">${t.stop}</span>`:y}
      </span>
    `,d=`next ${t.late?"late":t.ongoing?"ongoing":r?"soon":""}`;return t.target?c`<button type="button" class=${d} @click=${()=>this.open(t.target)}>${l}</button>`:c`<div class=${d}>${l}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return y;let t=this.today().date,o=ve(e),i=this.railShown;return c`<div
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
        ${e.days.map(r=>{let l=Ys(r),d=r.events.length,p=r.events.slice(0,4).map(a=>a.own?je.color:o.get(a.kids[0]??"")?.color??oe(0).color),u=`${Ae(r.date)}: ${d?`${d} ${d===1?"activity":"activities"}`:"nothing planned"}${l?`, ${l} to sort out`:""}`;return c`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${u}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":se(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${p.length?p.map(a=>c`<span class="rd-dot" style="background:${a}"></span>`):c`<span class="rd-free">free</span>`}
            </span>
            ${l?c`<span class="rd-badge" aria-hidden="true">${l}</span>`:y}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,t){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<jn&&this.backend!==null;return c`<div class="board-end" style="top:${t+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?c`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+uo)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:y}
    </div>`}showDays(e){let t=Math.min(jn,Math.max(De,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=t,this.backend?.showDays(t),!((this.plan?.days.length??0)>=t)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(De,this.plan?.days.length??De)},wc))}renderBackToToday(e){let[t,o]=e.split("|");return c`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${ee`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=ye(e),o=ne(e),i=ve(e),r=t.map(l=>ue(e,l));return c`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${t.slice(0,3).map((l,d)=>ee`<circle cx=${50+d*30} cy="80" r="11" fill=${i.get(l).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Mc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(l=>{let d=i.get(l);return c`<div class="qw-person" style="--c:${d.color};--rgb:${d.rgb}">
            <span class="avatar" aria-hidden="true">${we(ue(e,l))}</span>
            <span class="qw-name">${ue(e,l)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(l=>c`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${we(le(e,l))}</span>
            <span class="qw-name">${le(e,l)}</span>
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
    </div>`}renderBanner(e){if(e?.needs_setup==="events_calendar")return c`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;let t=e?.unavailable_calendars.length??0;return t?c`<div class="notice-bar" role="status">
      Couldn’t read ${t===1?"one calendar":`${t} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:y}renderEmpty(){return this.error?c`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:c`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,t=!1){return c`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${t?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?c`<span class="tag">${e.tag}</span>`:y}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?c`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,t))}</div>`:y}
      </div>
      ${e.allDay.length>e.inline?c`<div class="day-strip" style="padding-left:${Dt}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:y}`}renderStripChip(e,t,o){let i=c`<span class="strip-title">${t.title}</span>${t.note?c`<span class="strip-note">${t.note}</span>`:y}${t.notes?aa:y}`,r=t.pick,l=t.stay??t.canStay,d=t.outside;return d?c`<button
        type="button"
        class="strip-chip outside ${t.color?"":"plain"}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${t.title}, from ${t.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,d.feed,d.key)}
      >
        ${i}
      </button>`:l?c`<button
        type="button"
        class="strip-chip ${t.stay?"hotel":"maybe"} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${t.notes||y}
        aria-label=${`${t.title}: ${t.note}. ${t.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,l)}
      >
        ${i}
      </button>`:r?c`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${t.notes||y}
          aria-label=${`${t.title}: ${t.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:c`<span
          class="strip-chip ${t.warn?"warn":""} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
          style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
          tabindex=${t.notes&&!o?0:y}
          data-note=${t.notes||y}
          >${i}</span
        >`}renderBoard(e){let t=this.sel,o=a=>!!a&&!!t&&a.day===t.day&&a.event===t.event,i=e.dayHeads.find(a=>a.date===this.pinDay)??e.dayHeads[0],r=e.width,l=e.dayHeads[e.dayHeads.length-1],d=Math.max(e.height+8,192),p=100,u=[...e.links.map(a=>({t:"link",x:a,z:a.layer??0})),...e.preps.map(a=>({t:"prep",x:a,z:a.layer??p-1})),...e.cards.map(a=>({t:"card",x:a,z:a.layer??p})),...e.rides.map(a=>({t:"ride",x:a,z:a.layer??p+1}))].sort((a,h)=>a.z-h.z);return c`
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
        <div class="heads" style="width:${r}px">
          ${this.renderViewToggle()}
          ${e.columns.map(a=>c`<div class="col-head ${a.kind} ${di(this.chores,a.id)?"leader":""}" style="left:${a.x}px;width:${a.w}px;--c:${a.dot};--rgb:${a.rgb}">
              <span class="avatar ${a.kind}" aria-hidden="true">${we(a.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${a.name}</span>${this.renderScore(a.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${a.subWarn?"warn":""}">${a.sub}</span>${a.kind==="kid"?this.renderLunchChip(a.id,!0):y}</span
                >
              </span>
            </div>`)}
        </div>
        ${i?c`<div class="pinned" aria-hidden="true" style="width:${r}px;height:${i.h}px;margin-bottom:${-i.h}px">
              ${this.renderHead(i,!0)}
            </div>`:y}
        <div class="canvas" style="width:${r}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(a=>c`<div
                class="col-bg ${a.kind}"
                style="left:${a.x}px;width:${a.w}px;height:${d}px;--rgb:${a.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${d}px"></span>
          ${l?this.renderBoardEnd(l.label,d):y}
          ${e.dayHeads.map(a=>c`<div class="day-head" style="top:${a.y}px;width:${r}px;height:${a.h}px">${this.renderHead(a)}</div>`)}
          ${e.empties.map(a=>c`<span class="empty" style="top:${a.y}px">${a.text}</span>`)}
          ${e.grid.map(a=>c`<div class="grid ${a.strong?"strong":""}" style="top:${a.y}px;width:${r-60}px"></div>`)}
          ${e.hours.map(a=>c`<span class="hour" style="top:${a.y}px">${a.label}</span>`)}
          ${Le(e.bands,a=>a.key,a=>c`<div
                class="band"
                aria-hidden="true"
                style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;background:rgba(${a.color.rgb},0.10);border-color:rgba(${a.color.rgb},0.45)"
              ></div>`)}
          ${Le(e.busy,a=>a.key,a=>c`<div class="busy" style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px">
                <span style="top:${a.labelY}px">${a.label}</span>
              </div>`)}
          ${Le(e.windows,a=>a.key,a=>c`<div class="window" aria-hidden="true" style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px">
                <span>${a.label}</span>
              </div>`)}
          ${Le(u,a=>a.x.key,a=>{if(a.t==="link"){let v=a.x;return c`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${v.x}px;top:${v.y}px;width:${v.w}px;height:${v.h}px;border-color:${v.color.color};background:linear-gradient(rgba(${v.color.rgb},0.11), rgba(${v.color.rgb},0.11)), var(--surface)"
                ></div>`}if(a.t==="prep"){let v=a.x;return c`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${v.x}px;top:${v.y}px;width:${v.w}px;height:${v.h}px;border-color:${v.color.color};background:linear-gradient(rgba(${v.color.rgb},0.11), rgba(${v.color.rgb},0.11)), var(--surface);color:${v.color.ink}"
                >
                  ${v.label}
                </div>`}if(a.t==="ride"){let v=a.x;return c`<button
                  type="button"
                  class="ride ${v.dashed?"dashed":""} ${v.clash?"clash":""} ${v.h>=120?"tall":""}"
                  aria-label=${v.aria}
                  style="left:${v.x}px;top:${v.y}px;width:${v.w}px;height:${v.h}px;padding-top:${3+(v.tuckTop??0)}px;padding-bottom:${3+(v.tuckBottom??0)}px"
                  @click=${()=>this.open(v.target)}
                >
                  <span class="l1">${v.l1}</span>${v.show2?c`<span class="l2" style="-webkit-line-clamp:${v.lines2}">${v.l2}</span>`:y}
                </button>`}let h=a.x,x=h.color,b=h.skipped?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.10) 0px, rgba(${x.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:h.stayed?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.24) 0px, rgba(${x.rgb},0.24) 6px, rgba(${x.rgb},0.08) 6px, rgba(${x.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${x.rgb},0.15), rgba(${x.rgb},0.15)), var(--surface)`,w=h.outside?h.event.outside:void 0;return c`<button
                type="button"
                class="card ${h.wrap?"wrap":""} ${o(h.target)?"sel":""} ${h.clash?"clash":""} ${h.skipped?"skipped":""} ${h.cut?"cut":""} ${h.event.notes?"noted":""} ${w?"outside":""}"
                aria-label=${w?`${h.aria}. From ${w.name}, not on your calendar. Tap to add it`:h.aria}
                data-note=${h.event.notes||y}
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;${w?"":`background:${b};`}border-color:${h.clash?"var(--bad)":`rgba(${x.rgb},${w?.6:.45})`};--c:${x.color};--rgb:${x.rgb};--ring:${x.color}"
                @click=${()=>w?this.openOutside(h.target.day,w.feed,w.key):this.open(h.target)}
              >
                ${h.event.notes?aa:y}
                <span class="top">
                  <span class="title">${h.title}</span>
                  <span class="time">${h.time}${h.inline&&h.drop?c`<span class="line tone-${h.drop.tone} inline"> · ${h.drop.text}</span>`:y}</span>
                  ${h.showDrop&&h.drop&&!h.inline?c`<span class="line tone-${h.drop.tone}">${h.drop.text}</span>`:y}
                </span>
                ${h.showPick&&h.pick?c`<span class="line tone-${h.pick.tone}">${h.pick.text}</span>`:y}
                ${h.flag?c`<span class="line flag tone-${h.flag.tone}">${h.flag.text}</span>`:y}
              </button>`})}
          ${Le(e.stays,a=>a.key,a=>c`<button
                type="button"
                class="stay ${a.cut?"cut":""}"
                style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;border-color:${a.color.color};background:repeating-linear-gradient(135deg, rgba(${a.color.rgb},0.28) 0px, rgba(${a.color.rgb},0.28) 5px, var(--surface) 5px, var(--surface) 10px)"
                @click=${()=>this.open(a.target)}
              >
                <span class="l1" style="color:${a.color.ink}">${a.l1}</span><span class="l2">${a.l2}</span>
              </button>`)}
          ${Le(e.trips,a=>a.key,a=>c`<button
                type="button"
                class="trip ${a.bad?"bad":""} ${a.stops?"list":""} ${a.h>=120?"tall":""}"
                aria-label=${a.aria}
                style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px"
                @click=${()=>this.open(a.target)}
              >
                <span class="l1">${a.l1}${a.kids.map(h=>c`<span class="kid-dot" style="background:${h}"></span>`)}</span>
                ${a.show2?c`<span class="l2">${a.l2}</span>`:y}
                ${a.stops?a.stops.map(h=>h.target?c`<span
                            class="stop link ${h.warn?"warn":""} ${o(h.target)?"sel":""}"
                            @click=${x=>{x.stopPropagation(),this.open(h.target)}}
                            >${h.text}</span
                          >`:c`<span class="stop ${h.warn?"warn":""}">${h.text}</span>`):y}
                ${a.show3?c`<span class="l3">${a.l3}</span>`:y}
              </button>`)}
          ${Le(e.overlaps,a=>a.key,a=>c`<div class="overlap" aria-hidden="true" style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px"></div>`)}
          ${Le(e.marks,a=>a.key,a=>c`<span class="mark" style="left:${a.x}px;top:${a.y}px;${a.right?"transform:translateX(-100%)":""}">${a.text}</span>`)}
          ${Le(e.folds,a=>a.key,a=>c`<div class="fold" style="top:${a.y}px;width:${r-60}px;height:${a.h}px" aria-hidden="true">
                ${jc(r-60,a.h)}
              </div>
              <span class="fold-label" style="top:${a.y+a.h/2-9}px" title="${Pe(a.from)} to ${Pe(a.to)}">${a.label}</span>`)}
          ${e.now?c`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${r-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:y}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,l=this.plan,d=i+t.length,p=this.chores,u=!!p&&!ni(p);return c`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${d?"bad":"ok"}">${d}</span>
        ${this.wide?y:c`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${u?c`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?c`<div class="attn-chores">${t.map(a=>this.renderChoreRow(a,!0))}</div>`:c`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:c`<p class="panel-sub">Rides in the next two days</p>`}
      ${l&&!i?c`<div class="all-clear">
            <span class="check" aria-hidden="true">${ee`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${mn(l)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:y}
      ${o.map(a=>c`<div class="issue ${a.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${a.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${a.pick?c`<button type="button" class="issue-title" @click=${()=>a.pick&&this.openForPick(a.pick.day,a.pick.id)}>${a.title}</button>`:a.target?c`<button type="button" class="issue-title" @click=${()=>this.open(a.target,!0)}>${a.title}</button>`:c`<strong class="issue-title">${a.title}</strong>`}
              <span class="issue-body"
                >${a.parts?a.parts.map(h=>typeof h=="string"?h:c`<button type="button" class="issue-link" @click=${()=>this.open(h.target,!0)}>${h.text}</button>`):a.body}</span
              >
            </div>
          </div>
          ${a.suggestions.length?c`<div class="fixes">
                ${a.suggestions.map(h=>c`<button
                    type="button"
                    class="fix"
                    ?disabled=${!!this.pending}
                    @click=${()=>this.apply(h.id)}
                  >
                    <span class="fix-label">${this.pending?.key===`fix|${h.id}`?"Saving…":h.label}</span>
                    <span class="fix-note">${h.note}</span>
                  </button>`)}
              </div>`:y}
        </div>`)}
      ${this.wide&&l&&!mn(l)&&this.page==="rides"?this.renderLegend():y}
    `}kidColorOf(e){let t=this.plan?ve(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return oe(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(u=>u.id===e);if(!o||!i)return y;this.tick;let r=this.today(),l=yr(i,r.date,r.minutes,this.lunchDraft);if(!l)return y;let d=gn[l.lunch],p=`${d} lunch ${l.when}${l.menu?`: ${l.menu}`:""}`;return c`<span class="lunch-chip ${l.lunch} ${t?"small":""}" title=${p}
      >${l.lunch==="bring"?ca:pa}<span class="lunch-chip-text"
        >${d}${t?y:` ${l.when}`}${!t&&l.menu?c`<span class="lunch-chip-menu"> · ${l.menu}</span>`:y}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return c`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return c`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=gr(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:Se(e.today),i=t.indexOf(o),r=u=>{let a=t[i+u];a&&(this.lunchMonth=a)},l=e.kids.some(u=>u.id===this.lunchKid)?this.lunchKid:null,d=l?e.kids.filter(u=>u.id===l):e.kids,p=e.status&&!e.status.ok?c`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:y;return c`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${ee`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Jn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${ee`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<Se(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":c`${la} Edit menus`}
        </button>
      </div>
      ${p}
      <div class="chore-cols lunch-cols ${l?"wide":""}" style="--n:${d.length}">
        ${Le(e.kids,u=>u.id,u=>this.renderLunchCard(e,u,o,u.id===l,l!==null&&u.id!==l))}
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
    </div>`}renderLunchCard(e,t,o,i,r=!1){let l=this.kidColorOf(t.id),d=mr(e,t,o,this.lunchDraft),p=o<Se(e.today),u=vr(d,p),a=d.flat(),h=a.filter(E=>!E.outside&&!E.past&&E.lunch),x=t.days_off.filter(E=>Se(E.first)<=o&&o<=Se(E.last)),b=E=>h.filter(g=>Zn(g.date)===E),w=E=>{let g=b(E);if(!g.length)return;let m=g.every(_=>_.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,g.map(_=>_.date),m)},v=u.bring+u.buy?`${u.bring} Bring · ${u.buy} Buy${o===Se(e.today)?" left this month":""}`:p?"No school days this month":"No school days left this month";return c`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${l.color};--rgb:${l.rgb};--k:${l.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${we(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${v}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${gn[t.default]} unless picked</span>
          ${e.kids.length<2?y:c`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?Pc:Cc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?c`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:y}
      <div class="lunch-grid ${p?"over":""}" role="grid" aria-label=${`${t.name}, ${Jn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((E,g)=>c`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!b(g).length}
            aria-label=${`${b(g).every(m=>m.lunch==="bring")?"Buy":"Bring"} every ${E} left in ${Jn(o)} for ${t.name}`}
            @click=${()=>w(g)}
          >
            ${E}
          </button>`)}
        ${a.map(E=>this.renderLunchCell(t,E,i))}
      </div>
      ${x.length?c`<p class="lunch-offs">
            No school:
            ${x.map(E=>{let g=E.first<`${o}-01`?`${o}-01`:E.first,m=Se(E.last)>o?Ot(`${ci(o)}-01`,-1):E.last;return`${g===m?Ri(g):`${Ri(g)}–${Ri(m)}`} ${br(E.title)}`}).join(" · ")}
          </p>`:y}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return c`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return c`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",l=t.menu?`, ${t.menu}`:"",d=this.menuMode,p=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),u=d?`${e.name}, ${Ae(t.date)}${l||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${Ae(t.date)}: ${gn[i]}${t.picked?"":" (not picked yet)"}${l}. Tap to ${gn[r]}.`;return c`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${d?"editing":""} ${p?"sel":""}"
      ?disabled=${t.past&&!d}
      aria-label=${u}
      @click=${()=>d?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?ca:pa}${gn[i]}</span>
      ${t.menu?c`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?c`<span class="lunch-sides">${t.sides}</span>`:y}`:d?c`<span class="lunch-menu add">${ps} Menu</span>`:y}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(R=>R.id===e.kid),l=(this.plan?ve(this.plan).get(e.kid):void 0)??oe(Math.max(0,r)),d=o.kids[r]?.name??"",p=this.choreDraft.get(e.id),u=p===void 0||ua(e,p)?e:{...e,state:p===!1?"open":p===!0?"done":p,done_at:p===!1?null:new Date().toISOString()},a=i&&u.done_by&&u.done_by!==e.kid?o.people?.find(R=>R.id===u.done_by)?.name??u.done_by_name??null:null,h=`${Yn(u,o.today,o.time_zone)}${a?` · by ${a}`:""}`,x=i||nr(e),b=i?this.pointsFlash.get(e.id):void 0,w=!i&&sr(e,Date.now()),v=t&&!i?cr(e,o):null,E=`${t?`${d}: `:""}${e.title}. ${h?`${h}. `:""}${w?"Up for grabs. ":""}${v?`Worth ${pe(v)}. `:""}${b?`Earned ${pe(b)}. `:""}${i?"Done.":"Tap when it’s done."}`,g=c`<span class="box" aria-hidden="true"
        >${i?ee`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Rt(u.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:y}</span
      >
      ${e.icon?c`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:y}
      <span class="chore-text">
        <span class="chore-title">${t?c`<span class="chore-kid">${d}</span> · `:y}${e.title}</span>
        ${h||w?c`<span class="chore-note">${h}${w?c`<span class="grabs">${h?" · ":""}up for grabs</span>`:y}</span>`:y}
      </span>
      ${b?c`<span class="pts-flash" aria-hidden="true">+${pe(b)}</span>`:v?c`<span class="chore-worth" aria-hidden="true">+${pe(v)}</span>`:y}`,m=`chore ${i?"done":""} ${Rt(u.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${x?"":"later"}`,_=`--c:${l.color};--rgb:${l.rgb};--k:${l.ink}`;return x?c`<button type="button" class=${m} style=${_} aria-pressed=${i?"true":"false"} aria-label=${E} @click=${()=>this.tapChore(e)}>
          ${g}
        </button>`:c`<div class=${m} style=${_}>${g}</div>`}renderRecap(e,t){let o=e.kids.map(_=>_.id),i=new Map((e.people??e.kids).map(_=>[_.id,_.name])),r=this.plan?ve(this.plan):void 0,l=_=>r?.get(_)??oe(Math.max(0,o.indexOf(_))),d=_=>{let R=l(_);return`--c:${R.color};--rgb:${R.rgb};--k:${R.ink}`},p=(_,R="sm")=>c`<span class="rc-who ${R}" style=${d(_)}
        ><span class="avatar" aria-hidden="true">${we(i.get(_)??"?")}</span><span class="rc-name">${i.get(_)??"?"}</span></span
      >`,u=es(t),a=ui(t,o),h=Math.max(1,a[0]?.points??0),x=()=>{this.recapOpen=!1},b=(_,R,G,X,fe)=>c`<div class="rc-card rc-award">
        <span class="rc-icon" aria-hidden="true">${_}</span>
        <span class="rc-award-title">${R}</span>
        ${G.length?c`<span class="rc-award-who">${G.map(Z=>p(Z.kid))}</span>
              <span class="rc-big">${X(0)}</span>
              <span class="rc-note">${fe(0)}</span>`:c`<span class="rc-note">Nobody this month.</span>`}
      </div>`,w=e.time_zone,v=t.lead[0],E=t.best_7_days[0],g=t.thief[0],m=t.no_miss[0];return c`<div class="rc-back" @click=${x}></div>
      <div class="recap" role="dialog" aria-modal="true" aria-label=${`${u} chore recap`}>
        <div class="rc-top">
          <span class="rc-trophy" aria-hidden="true">🏆</span>
          <div class="rc-titles">
            <h2>${u} recap</h2>
            <span class="rc-sub">Points from chores checked off ${hi(t.start,t.end)}</span>
          </div>
          <button type="button" class="btn dark" @click=${x}>Done</button>
        </div>
        <div class="rc-body">
          <section class="rc-card rc-hero" aria-label="Month winner">
            <span class="rc-label">Month winner</span>
            ${t.winners.length?c`<div class="rc-crown">
                  <span class="rc-crown-av">
                    ${t.winners.map(_=>c`<span class="avatar big" style=${d(_)} aria-hidden="true">${we(i.get(_)??"?")}</span>`)}
                    <span class="rc-crown-icon" aria-hidden="true">👑</span>
                  </span>
                  <div class="rc-winner">
                    ${ns(t.winners,i)} ${t.winners.length>1?"win":"wins"} ${u}!
                    <small>${Tr(t,o,i)}</small>
                  </div>
                </div>`:c`<div class="rc-winner">No kid scored in ${u}.</div>`}
            <div class="rc-rows">
              ${a.map(_=>c`<div class="rc-row" style=${d(_.kid)}>
                  ${p(_.kid,"md")}
                  <span class="rc-bar"><i style=${`width:${_.points/h*100}%`}></i></span>
                  <span class="rc-pts">${pe(_.points)}</span>
                </div>`)}
            </div>
            ${t.bests.length?c`<div class="rc-bests">
                  <span class="rc-label">New personal bests</span>
                  ${t.bests.map(_=>c`<span class="rc-best" style=${d(_.kid)}>${p(_.kid)}<span>${_r(_)}</span></span>`)}
                </div>`:y}
          </section>
          <div class="rc-right">
            <section aria-label="Weekly winners">
              <h3 class="rc-label">Weekly winners</h3>
              <div class="rc-weeks" style=${`--w:${t.weeks.length}`}>
                ${t.weeks.map((_,R)=>c`<div class="rc-card rc-week ${_.bonus?"bonus":""}">
                    <span class="rc-week-head"><b>${_.bonus?"Bonus round":`Week ${R+1}`}</b><span>${hi(_.start,_.end)}</span></span>
                    ${_.winners.length?c`<span class="rc-week-who">${_.winners.map(G=>p(G))}<span class="rc-pts">${pe(_.scores[_.winners[0]]??0)}</span></span>`:c`<span class="rc-note">No points</span>`}
                    <span class="rc-rest">${kr(_,i)}</span>
                  </div>`)}
              </div>
            </section>
            <section aria-label="Awards">
              <h3 class="rc-label">Awards</h3>
              <div class="rc-awards">
                ${b("👑","Longest in the lead",t.lead,()=>v?$r(v.minutes):"",()=>v?.from&&v.to?`Held the ★ from ${ts(v.from,w)} to ${ts(v.to,w)}`:"")}
                ${b("📈","Best 7 days",t.best_7_days,()=>E?pe(E.points):"",()=>E?.at?`The highest the 7-day points got, on ${ts(E.at,w)}`:"")}
                ${b("🦝","Biggest thief",t.thief,()=>g?`${g.chores} ${g.chores===1?"chore":"chores"}`:"",()=>g?`Grabbed ${g.chores===1?"a chore":`${g.chores} chores`} that were up for grabs, for ${pe(g.points)} ${g.points===1?"point":"points"}`:"")}
                ${b("🔥","Longest no-miss run",t.no_miss,()=>m?`${m.streak} in a row`:"",()=>"Chores done without missing one. Excused ones don’t break it.")}
              </div>
            </section>
            <div class="rc-family">
              <div class="rc-card">
                <span class="rc-label">Family total</span>
                <span class="rc-fam"><b>${pe(t.family)}</b> points, all of us</span>
              </div>
              ${t.parents?c`<div class="rc-card">
                    <span class="rc-label">Missed opportunities</span>
                    <span class="rc-tease"><span class="rc-tease-icon" aria-hidden="true">😏</span><span
                        ><b>${ns(t.parents.who,i)}</b> swooped in on <b>${t.parents.chores}</b> of your chores, worth
                        <b>${pe(t.parents.points)} ${t.parents.points===1?"point":"points"}</b>. Those could have been yours.</span
                      ></span>
                  </div>`:y}
            </div>
          </div>
        </div>
      </div>`}renderChores(){let e=this.chores;if(e===void 0)return c`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return c`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return c`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return c`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(ni(e))return c`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ps} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?c`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:y;this.tick;let i=or(e,this.plan?ve(this.plan):void 0,this.today().minutes);return c`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.recap?c`<button type="button" class="btn recap-btn" @click=${()=>{this.closeChorePanels(),this.recapOpen=!0}}><span aria-hidden="true">🏆</span> ${es(e.recap)} recap${e.recap.new?c`<span class="new-pill">New</span>`:y}</button>`:y}
        ${e.points?c`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":c`${_c} Points this week`}</button>`:y}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ps} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${la} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let l=r.overdue.filter(d=>!this.choreDone(d)).length+r.now.filter(d=>!this.choreDone(d)).length;return c`<section class="chore-col ${di(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${we(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}${this.renderStreak(r.kid)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?Nc(ei(e,r.kid).length):l?`${l} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,t){return c`<div class="chore-list">
            ${t.overdue.length?c`<h3 class="chore-group overdue">Missed</h3>
                  ${t.overdue.map(o=>this.renderChoreRow(o))}`:y}
            ${t.now.length?c`<h3 class="chore-group">To do</h3>
                  ${t.now.map(o=>this.renderChoreRow(o))}`:y}
            ${t.done.length?c`<h3 class="chore-group">Done</h3>
                  ${t.done.map(o=>this.renderChoreRow(o))}`:y}
            ${t.later.map(o=>c`<h3 class="chore-group">${o.date===e.today?"Later today":Ac(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?c`<p class="chore-none">No chores this week.</p>`:y}
          </div>`}renderPointsLog(e,t){let o=ei(e,t);return c`<div class="points-log">
      ${o.length?o.map(i=>c`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?c`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:c`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${Jo(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${pe(i.points)}`:"0"}</span>
            </div>`):c`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=hr(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?ve(this.plan):void 0;return c`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let l=o?.get(i.id)??oe(r);return c`<span class="week-kid" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar" aria-hidden="true">${we(i.name)}</span>${i.name} <strong>${pe(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?ve(this.plan):void 0,r=this.choreEdit?.template===e.id,l=e.problems.length?c`<span class="tmpl-note bad">${e.problems.map(li).join(" · ")} · tap to set up</span>`:c`<span class="tmpl-note">${ai(e.who,o,e.take_turns)} · ${ri(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${fa(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return c`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?c` <span class="tag-paused">Paused</span>`:y}</span>
        ${l}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(d=>{let p=o.findIndex(a=>a.id===d),u=i?.get(d)??oe(Math.max(0,p));return c`<span class="kid-dot" style="background:${u.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return c`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ps} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):y}
      ${e.templates.length?t.map(([o,i])=>{let r=e.templates.filter(l=>l.repeats===o);return r.length?c`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(l=>this.renderTemplateRow(l))}</div>
                </section>`:y}):c`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return c``;let o=t.kids,i=this.plan?ve(this.plan):void 0,r=this.choreBusy,l=e.template?t.templates.find(w=>w.id===e.template):void 0,d=ii(e),p=(l?.problems??[]).filter(w=>w!=="who:"),u=(w,v,E,g=!1)=>c`<button type="button" class="choice ${g?"wide":""}" aria-pressed=${w?"true":"false"} ?disabled=${r} @click=${E}>${v}</button>`,a=(w,v,E,g)=>c`<button type="button" class="chip" aria-pressed=${w?"true":"false"} aria-label=${g??y} ?disabled=${r} @click=${E}>${v}</button>`,h=w=>{w!==e.repeats&&this.changeDraft({repeats:w,days:l&&l.repeats===w?l.days??dn(w):dn(w)})},x=w=>{let v=e.who.includes(w)?e.who.filter(E=>E!==w):o.filter(E=>E.id===w||e.who.includes(E.id)).map(E=>E.id);this.changeDraft({who:v})},b;if(e.repeats==="school"){let w=e.days===wt?new Set:e.days===""?new Set([0,1,2,3,4]):ln(e.days)??new Set,v=E=>{let g=new Set(w);g.has(E)?g.delete(E):g.add(E),this.changeDraft({days:g.size===5?"":g.size?si(g):wt})};b=c`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${xt.slice(0,5).map((E,g)=>a(w.has(g),E.slice(0,2),()=>v(g),E))}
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
        </div>`}else if(e.repeats==="monthly"){let w=e.days.trim(),v=/^\d+$/.test(w)?Number(w):null,E=w&&w.toLowerCase()!=="any"&&w.toLowerCase()!=="last"&&v===null;b=c`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${E?4:3}, minmax(0, 1fr))">
          ${u(w===""||w.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${u(v!==null,"On a date",()=>this.changeDraft({days:String(v??1)}))}
          ${u(w.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${E?u(!0,w,()=>{}):y}
        </div>
        ${v!==null?c`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||v<=1} @click=${()=>this.changeDraft({days:String(v-1)})}>−</button>
                <span class="arrive-value">${oi(v)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||v>=31} @click=${()=>this.changeDraft({days:String(v+1)})}>+</button>
              </span>
            </div>`:c`<p class="field-hint">${w.toLowerCase()==="last"?"Due on the month’s last day.":E?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")b=c`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let w=e.days===""||e.days.toLowerCase()==="any",v=e.days===wt?new Set:w?new Set:ln(e.days)??new Set,E=g=>{let m=new Set(v);m.has(g)?m.delete(g):m.add(g),this.changeDraft({days:m.size?si(m)||"Mon-Sun":wt})};b=c`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${u(w,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${u(!w,"On set days",()=>this.changeDraft({days:w?"Sat":e.days}))}
        </div>
        ${w?c`<p class="field-hint">Shows all week, due on Sunday.</p>`:c`<div role="group" aria-label="Days of the week" class="day-chips">
                ${xt.map((g,m)=>a(v.has(m),g.slice(0,2),()=>E(m),g))}
              </div>
              <div class="chips">
                ${a(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${a(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?c`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?ai(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===wt?"No days picked":ri(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${p.length?c`<p class="field-hint bad">${p.map(li).join(". ")}. Saving fixes it.</p>`:y}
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
          @input=${w=>this.changeDraft({title:w.target.value})}
        />
        <div role="group" aria-label="Picture" class="icon-chips">
          ${da.map(w=>a(e.icon===w,w,()=>this.changeDraft({icon:e.icon===w?null:w}),`Picture ${w}`))}
          ${e.icon&&!da.includes(e.icon)?a(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):y}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?c`<emoji-picker
              class="emoji-more ${this.shownDark?"dark":"light"}"
              .dataSource=${Ec}
              @emoji-click=${w=>{let v=w.detail.unicode;v&&this.changeDraft({icon:v}),this.iconMore=!1}}
            ></emoji-picker>`:y}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((w,v)=>{let E=i?.get(w.id)??oe(v),g=e.who.includes(w.id);return c`<button type="button" class="who-chip" style="--c:${E.color};--rgb:${E.rgb}" aria-pressed=${g?"true":"false"} ?disabled=${r} @click=${()=>x(w.id)}>
              <span class="avatar" aria-hidden="true">${we(w.name)}</span>${w.name}
            </button>`})}
        </div>
        ${e.who.length>1?c`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${u(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${u(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:y}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${u(e.repeats==="daily","Every day",()=>h("daily"))}
          ${u(e.repeats==="weekly","Every week",()=>h("weekly"))}
          ${u(e.repeats==="monthly","Every month",()=>h("monthly"))}
          ${u(e.repeats==="school","School days",()=>h("school"))}
        </div>
      </div>
      ${b}
      ${e.repeats==="school"?y:c`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${Sc(e.repeats,e.every)}</span>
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
          @input=${w=>{let v=w.target,E=pr(v.value);v.value=E===null?"":String(E),this.changeDraft({points:E})}}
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
          @input=${w=>this.changeDraft({details:w.target.value})}
        ></textarea>
      </div>
      ${e.template?c`<div class="field">
              ${u(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!d} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":d?d.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return c``;let o=e.busy,i=u=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...u})},r=u=>i({kids:e.kids.includes(u)?e.kids.filter(a=>a!==u):[...e.kids,u]}),l=t.kids.filter(u=>cn(u,e.date)),d=e.dish.trim(),p=e.kids.length?d?null:"Type what’s served":"Pick who gets this menu";return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Ae(e.date)}</span>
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
          ${l.map(u=>{let a=this.kidColorOf(u.id),h=e.kids.includes(u.id);return c`<button type="button" class="who-chip" style="--c:${a.color};--rgb:${a.rgb}" aria-pressed=${h?"true":"false"} ?disabled=${o} @click=${()=>r(u.id)}>
              <span class="avatar" aria-hidden="true">${we(u.name)}</span>${u.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${d||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?c`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!p} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":p??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return c``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(a=>({...a,role:"kid"})),i=t.kids.findIndex(a=>a.id===e.kid),r=t.kids[i],l=this.plan?ve(this.plan):void 0,d=l?.get(e.kid)??oe(Math.max(0,i)),p=o.filter(a=>a.id!==e.kid),u=a=>{let h=t.kids.findIndex(x=>x.id===a.id);return h>=0?(l?.get(a.id)??oe(h)).color:"var(--dark)"};return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?c`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Yn(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${d.color};--rgb:${d.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${we(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?c`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?c`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${p.map(a=>c`<button type="button" class="done-by" style="--c:${u(a)}" @click=${()=>void this.toggleChore(e,a.id)}>
                  <span class="avatar ${a.role==="parent"?"driver":""}" aria-hidden="true">${we(a.name)}</span>
                  <span>${a.name}</span>
                </button>`)}
            </div>`:c`<button type="button" class="choice wide" @click=${()=>this.whoOthers=!0}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `}renderDoneChore(e,t){let o=t.kids.find(d=>d.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(d=>d.id===e.done_by)?.name??e.done_by_name:null,r=`${Yn(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,l=!Rt(e.state)&&e.earned!=null?` · ${fa(e.earned)}`:"";return c`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?c`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${o?.name??""} · ${r}${l}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${()=>void this.toggleChore(e)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${e.earned?", and takes off its points":""}.</p>
      </div>
    `}renderLegend(){return c`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`}ownHint(e,t){let o=Lt(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${I(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${I(t.start)} to ${I(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>ne(e).includes(r)?le(e,r):ue(e,r));return`${o} drives there and back${i.length?`, with ${st(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return c``;let{day:o,event:i}=t,r=ne(e),l=this.sel?.who,d=Vs(e,i,l),p=Lt(e,i,l),u=!l&&!i.own&&i.kids.length>1,a=!!this.pending,h=k=>this.pending?.key===k?this.pending.value:void 0,x=[...e.people?.carpools??[]];for(let k of e.days)for(let T of k.events)for(let O of[T.drop,T.pick])O&&O!=="none"&&!r.includes(O)&&!x.some(N=>N.toLowerCase()===O.toLowerCase())&&x.push(O);let b=new Set(e.days.flatMap(k=>k.events.filter(T=>T.title===i.title).flatMap(T=>[T.drop,T.pick].map(O=>(O??"").toLowerCase()))));x.sort((k,T)=>Number(b.has(T.toLowerCase()))-Number(b.has(k.toLowerCase())));let w=k=>{if(!i.sides.includes(k))return y;let T=h(k)??h("both"),O=k==="drop"?i.drop:i.pick,N=T!==void 0?String(T):i.no_ride_unless_named&&O==="none"?"":O,z=N===""&&!(T===void 0&&i.no_ride_unless_named),me=N&&N!=="none"&&!r.includes(N)?N:"",F=q=>{this.otherOpen=null,this.setRide(i,k,N===q?"":q,r)},P=[...r.map(q=>[q,Ks(e,q)]),["none","Not needed"]],U=`${i.id}|${k}`,K=this.otherOpen===U;return c`<div class="field ride-box">
        <span class="field-label">${k==="drop"?"Drop-off":"Pick-up"} ${z?c`<span class="nobody">· nobody yet</span>`:y}</span>
        <div role="group" aria-label=${k==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${P.length+1}, minmax(0, 1fr))">
          ${P.map(([q,de])=>c`<button type="button" class="choice" aria-pressed=${N===q?"true":"false"} ?disabled=${a} @click=${()=>F(q)}>
                ${de}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${me?"true":"false"}
            aria-expanded=${K?"true":"false"}
            ?disabled=${a}
            @click=${()=>this.otherOpen=K?null:U}
          >
            ${me||"Other"}
          </button>
        </div>
        ${K?c`${x.length?c`<div role="group" aria-label=${k==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${x.map(q=>c`<button type="button" class="chip" aria-pressed=${N.toLowerCase()===q.toLowerCase()?"true":"false"} ?disabled=${a} @click=${()=>F(q)}>
                    ${q}
                  </button>`)}
            </div>`:y}
        <input
          type="text"
          .value=${me&&!x.some(q=>q.toLowerCase()===me.toLowerCase())?me:""}
          ?disabled=${a}
          aria-label=${k==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${q=>{let de=q.target.value.trim();de&&de!==N&&F(de)}}
          @keydown=${q=>{q.key==="Enter"&&q.target.blur()}}
        />`:y}
        ${!_&&N!==""&&N!=="none"?v(k,N):y}
      </div>`},v=(k,T)=>{let O=h(`along-${k}`),N=O!==void 0?O:k==="pick"?i.pick_along??[]:i.along,z=[...ye(e).filter(F=>!i.kids.includes(F)),...r.filter(F=>F!==T)];return z.length?c`<div class="field-sub">
        <span class="field-label">${k==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${k==="pick"?"Coming home too. Anyone already there just gets in.":k==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${k==="drop"?"Riding along on the drop-off":k==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${z.map(F=>{let P=r.includes(F),U=P?le(e,F):ue(e,F),K=P?je:ve(e).get(F)??oe(0);return c`<button
              type="button"
              class="who-chip"
              style="--c:${K.color};--rgb:${K.rgb}"
              aria-pressed=${N.includes(F)?"true":"false"}
              ?disabled=${a}
              @click=${()=>this.toggleAlong(i,F,k)}
            >
              <span class="avatar ${P?"driver":""}" aria-hidden="true">${we(U)}</span>${U}
            </button>`})}
        </div>
      </div>`:y},E=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",g=i.drop===i.pick&&r.includes(i.drop),m=h("stay"),_=m!==void 0?!!m:i.stay&&g,R=h("along"),G=R!==void 0?R:i.along,X=i.own?[...ye(e),...r.filter(k=>k!==i.own)]:[],fe=i.own!=null&&i.takes!=null,Z=i.own!=null&&!fe,_e=h("takes"),xe=_e!==void 0?_e:i.takes??null,ot=h("arrive"),qe=this.arriveDraft!==void 0?this.arriveDraft:ot!==void 0?ot:i.arrive_by,Ee=h("leave"),Et=this.leaveDraft!==void 0?this.leaveDraft:Ee!==void 0?Ee:i.leave_by??null,ke=h("starts"),rt=this.startsDraft!==void 0?this.startsDraft:ke!==void 0?ke:i.actual_start??null,Ye=(k,T)=>{let O=k!=="leave",N=O?i.start:i.end,z=F=>()=>k==="arrive"?this.nudgeArrive(i,F):k==="starts"?this.nudgeStarts(i,F):this.nudgeLeave(i,F),me=(F,P,U,K)=>c`<button
          type="button"
          class="step"
          aria-label=${P}
          ?disabled=${a||K}
          @pointerdown=${()=>this.startHold(z(F))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(z(F))}
        >
          ${U}
        </button>`;return c`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${k==="arrive"?"Arrive":k==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${k==="starts"?Jt(T-N):Rn(T-N)}</span>
        </span>
        <span class="stepper">
          ${me(-5,"Five minutes earlier","−",!O&&T-5<=i.start)}
          <span class="arrive-value">${I(T)}</span>
          ${me(5,"Five minutes later","+",k==="starts"&&T+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${k==="arrive"?"Arrive on time":k==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${a}
            @click=${()=>k==="arrive"?this.clearArrive():k==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},Xe=i.sides.includes("pick")||i.own!=null,Re=qe!=null||this.timesOpen.arrive,Be=Xe&&(Et!=null||this.timesOpen.leave),Ze=rt!=null||this.timesOpen.starts,Oe=k=>()=>{this.timesOpen={...this.timesOpen,[k]:!0}},He=()=>c`${Re?Ye("arrive",qe??i.start):y}
      ${Be?Ye("leave",Et??i.end):y}
      ${Ze?Ye("starts",rt??i.start):y}
      ${!Re||!Be&&Xe||!Ze?c`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${Re?y:c`<button type="button" class="chip" ?disabled=${a} @click=${Oe("arrive")}>Arrive early or late</button>`}
              ${!Be&&Xe?c`<button type="button" class="chip" ?disabled=${a} @click=${Oe("leave")}>Leave early or late</button>`:y}
              ${Ze?y:c`<button type="button" class="chip" ?disabled=${a} @click=${Oe("starts")}>Really starts later</button>`}
            </div>
          </div>`:y}`,Fe=i.sides.includes("drop")&&i.sides.includes("pick"),at=Fe&&(_||this.stayDraft===i.id),ge=()=>{let k=Fe?c`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${at?"false":"true"}
              ?disabled=${a}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,E)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${at?"true":"false"}
              ?disabled=${a}
              @click=${()=>{E?this.toggleStay(i,!0,E):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:y;if(!at)return c`${k} ${w("drop")} ${w("pick")}`;let T=_&&g?i.drop:"";return c`${k}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${T?y:c`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(O=>c`<button
                type="button"
                class="choice"
                aria-pressed=${T===O?"true":"false"}
                ?disabled=${a}
                @click=${()=>{if(T===O||!this.backend)return;let N=this.backend;this.stayDraft=null,this.save("stay",!0,()=>N.setRide(i.id,"both",O,this.scope,!0))}}
              >
                ${le(e,O)}
              </button>`)}
          </div>
          ${T?v("both",T):y}
        </div>`},J=[],Je=k=>k==="none"?"Not needed":Ks(e,k),$=k=>r.includes(k)?le(e,k):ue(e,k),A=(k,T,O)=>{T===""&&!O.length||J.push(`${k}: ${[T===""?"TBD":Je(T),...O.map($)].join(", ")}`)},j=k=>i.no_ride_unless_named&&k==="none"?"":k;i.own||A("Drop-off",j(i.drop),i.along),i.own||A("Pick-up",j(i.pick),i.pick_along??[]),!i.own&&i.stay&&J.push("Stay: yes"),fe&&J.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&J.push(`Take along: ${i.along.map($).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&J.push(`Arrive: ${Rn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&J.push(`Leave: ${Rn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&J.push(`Actual start: ${Jt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&J.push(`Actual end: ${Jt(i.actual_end-i.end)}`);let H=h("attending"),V=H!==void 0?!!H:i.attending!==!1,ie=V?`${p} ${u?"aren’t":"isn’t"} going this time`:`${p} ${u?"are":"is"} going after all`;i.attending===!1&&J.splice(0,J.length,"Attending: no");let he=nn(e,i);he&&J.push(`From: ${he.feed_name}`);let Te=this.renderAddedFrom(e,he),f=this.today().date,M=o.date===f?"":`${Cs(o.date,f)} · `,L=Gn(i)+(fe?"":Gs(i)),C=c`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${d.color}"></span>${p} · ${i.title}</span>
          <span class="ed-meta">${M}${fe?"any time ":""}${L}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let k=i.place_name&&i.place_name!==i.title?i.place_name:"",T=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return c`${C}
        ${this.pending?c`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
        ${k?c`<div class="field"><span class="field-label">Where</span><span class="field-hint">${k}</span></div>`:y}
        <p class="field-hint">
          ${V?`This blocks ${p}’s time: ${p} can’t drive then, so a ride that needs ${p} shows as a problem.`:`Not going, so it doesn’t block ${p}’s time, and ${p} can drive then.`}
          ${T}
        </p>
        <button type="button" class="chip clear" ?disabled=${a} @click=${()=>this.setAttending(i,!V,l)}>
          ${ie}
        </button>
        ${i.problems.length?c`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...he?[`From: ${he.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${Te}`}return i.where==="home"?c`${C}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${p} can’t get home in time, the board shows it as a clash.</p>
        ${Te}`:c`
      ${C}
      ${this.pending?c`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
      ${i.recurring?c`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${se(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:y}
      ${V?c`${i.where==="anywhere"?c`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:y}
            ${i.own?c`<p class="field-hint">${this.ownHint(e,i)}</p>`:ge()}
      ${i.own?c`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${xe!=null?`Takes ${xe} min, any time ${I(i.start)}–${I(i.end)}`:"At its set time"}</span>
            </span>
            ${xe!=null?c`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${a||xe<=5} @click=${()=>this.setTakes(i,Math.max(5,xe-5))}>−</button>
                  <span class="arrive-value">${xe} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${a||xe+5>i.end-i.start} @click=${()=>this.setTakes(i,xe+5)}>+</button>
                </span>`:y}
          </div>
          <button type="button" class="chip clear" ?disabled=${a} @click=${()=>this.setTakes(i,xe!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${xe!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:y}
      ${Z&&X.length?c`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${X.map(k=>c`<button type="button" class="chip" aria-pressed=${G.includes(k)?"true":"false"} ?disabled=${a} @click=${()=>this.toggleAlong(i,k)}>
                  ${r.includes(k)?le(e,k):ue(e,k)}
                </button>`)}
            </div>
          </div>`:y}
      ${fe?y:He()}
`:c`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${p} ${u?"are":"is"} going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${a} @click=${()=>this.setAttending(i,!V,l)}>
        ${ie}
      </button>
      ${i.problems.length?c`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${J.length?J.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${V&&!i.own?c`<p class="field-hint">Tap a selected driver again to clear it.</p>`:y}
      ${Te}
    `}renderAddedFrom(e,t){if(!t)return y;let o=e.outside?.feeds.find(d=>d.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,l=this.pending?.key==="removeAll";return c`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?c`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${l?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:y}
    </div>`}};vn.styles=wr,vn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},theme:{state:!0},hostDark:{attribute:!1},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},recapOpen:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",vn);function jc(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],l=[];for(let p=0;p<=o;p++){let u=+(p*i).toFixed(1);r.push(`${u},${p%2?5:0}`),l.push(`${u},${n-(p%2?0:5)}`)}let d=`M${r.join(" L")} L${[...l].reverse().join(" L")} Z`;return c`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${ee`<path class="fold-fill" d=${d}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${l.join(" L")}`}></path>`}
  </svg>`}function ua(s,n){return n===!1?!it(s):n===!0?it(s)&&!Rt(s.state):s.state===n}function Nc(s){return`${s} ${s===1?"chore":"chores"} done`}function fa(s){return`${pe(s)} ${s===1?"point":"points"}`}var yn=class extends Ce{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=oo(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(Yt);let t=e.toString();history.replaceState(history.state,"",`${location.pathname}${t?`?${t}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new In(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return c`<mydashlight-board .backend=${this.backend} .hostDark=${this.hass?.themes?.darkMode} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?c`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:y}`}};yn.styles=dt`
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
