var Ha=Object.defineProperty;var ls=(s,t)=>()=>(s&&(t=s(s=0)),t);var Fa=(s,t)=>{for(var e in t)Ha(s,e,{get:t[e],enumerable:!0})};function Jn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function to(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function kd(s,t){let e=new Set,n=[];for(let i of s){let o=t(i);e.has(o)||(e.add(o),n.push(i))}return n}function _r(s){return kd(s,t=>t.unicode)}function Td(s){function t(e,n,i){let o=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(i)for(let[r,[a,l]]of Object.entries(i))o.createIndex(r,a,{multiEntry:l});return o}t(jt),t(xt,bd,{[Cr]:[md,!0],[Ar]:[[vd,yd]],[Mr]:[xd,!0]}),t(io,void 0,{[Pr]:[""]})}function Sr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function _d(s){let t=await new Promise((e,n)=>{let i=indexedDB.open(s,fd);so[s]=i,i.onupgradeneeded=o=>{o.oldVersion<gd&&Td(i.result)},Sr(e,n,i)});return t.onclose=()=>ao(s),t}function Ed(s){return Zn[s]||(Zn[s]=_d(s)),Zn[s]}function Je(s,t,e,n){return new Promise((i,o)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(d=>r.objectStore(d)),l;n(a,r,d=>{l=d}),r.oncomplete=()=>i(l),r.onerror=()=>o(r.error)})}function ao(s){let t=so[s],e=t&&t.result;if(e){e.close();let n=ts[s];if(n)for(let i of n)i()}delete so[s],delete Zn[s],delete ts[s]}function Cd(s){return new Promise((t,e)=>{ao(s);let n=indexedDB.deleteDatabase(s);Sr(t,e,n)})}function Pd(s,t){let e=ts[s];e||(e=ts[s]=[]),e.push(t)}function Nt(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||Ad.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Lr(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=Md)}function Sd(s){return s.map(({annotation:e,emoticon:n,group:i,order:o,shortcodes:r,skins:a,tags:l,emoji:d,version:h})=>{let c=[...new Set(Lr([...(r||[]).map(Nt).flat(),...(l||[]).map(Nt).flat(),...Nt(e),n]))].sort(),p={annotation:e,group:i,order:o,tags:l,tokens:c,unicode:d,version:h};if(n&&(p.emoticon=n),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:u,emoji:g,version:v}of a)p.skinTones.push(u),p.skinUnicodes.push(g),p.skinVersions.push(v)}return p})}function Dr(s,t,e,n){s[t](e).onsuccess=i=>n&&n(i.target.result)}function yt(s,t,e){Dr(s,"get",t,e)}function Rr(s,t,e){Dr(s,"getAll",t,e)}function lo(s){s.commit&&s.commit()}function Ld(s,t){let e=s[0];for(let n=1;n<s.length;n++){let i=s[n];t(e)>t(i)&&(e=i)}return e}function Or(s,t){let e=Ld(s,i=>i.length),n=[];for(let i of e)s.some(o=>o.findIndex(r=>t(r)===t(i))===-1)||n.push(i);return n}async function Dd(s){return!await co(s,jt,es)}async function Rd(s,t,e){let[n,i]=await Promise.all([no,es].map(o=>co(s,jt,o)));return n===e&&i===t}async function Od(s,t){return Je(s,xt,Ht,(n,i,o)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let h of d)if(r=h.unicode,t(h))return o(h);if(d.length<50)return o();a()}};a()})}async function Ir(s,t,e,n){try{let i=Sd(t);await Je(s,[xt,jt],ro,([o,r],a)=>{let l,d,h=0;function c(){++h===2&&p()}function p(){if(!(l===n&&d===e)){o.clear();for(let u of i)o.put(u);r.put(n,no),r.put(e,es),lo(a)}}yt(r,no,u=>{l=u,c()}),yt(r,es,u=>{d=u,c()})})}finally{}}async function Id(s,t){return Je(s,xt,Ht,(e,n,i)=>{let o=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);Rr(e.index(Ar),o,i)})}async function Br(s,t){let e=Lr(Nt(t));return e.length?Je(s,xt,Ht,(n,i,o)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Or(r,h=>h.unicode);o(d.sort((h,c)=>h.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let h=e[d],c=d===e.length-1?IDBKeyRange.bound(h,h+"￿",!1,!0):IDBKeyRange.only(h);Rr(n.index(Cr),c,p=>{r.push(p),a()})}}):[]}async function Bd(s,t){let e=await Br(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(o=>o.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Od(s,i=>(i.shortcodes||[]).includes(t.toLowerCase()))||null}async function Nd(s,t){return Je(s,xt,Ht,(e,n,i)=>yt(e,t,o=>{if(o)return i(o);yt(e.index(Mr),t,r=>i(r||null))}))}function co(s,t,e){return Je(s,t,Ht,(n,i,o)=>yt(n,e,o))}function jd(s,t,e,n){return Je(s,t,ro,(i,o)=>{i.put(n,e),lo(o)})}function zd(s,t){return Je(s,io,ro,(e,n)=>yt(e,t,i=>{e.put((i||0)+1,t),lo(n)}))}function Hd(s,t,e){return e===0?[]:Je(s,[io,xt],Ht,([n,i],o,r)=>{let a=[];n.index(Pr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function h(u){if(a.push(u),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=t.byName(c);if(p)return h(p);yt(i,c,u=>{if(u)return h(u);d.continue()})}})}function Fd(s,t){let e=new Map;for(let i of s){let o=t(i);for(let r of o){let a=e;for(let d=0;d<r.length;d++){let h=r.charAt(d),c=a.get(h);c||(c=new Map,a.set(h,c)),a=c}let l=a.get(Qn);l||(l=[],a.set(Qn,l)),l.push(i)}}return(i,o)=>{let r=e;for(let d=0;d<i.length;d++){let h=i.charAt(d),c=r.get(h);if(c)r=c;else return[]}if(o)return r.get(Qn)||[];let a=[],l=[r];for(;l.length;){let h=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of h)c===Qn?a.push(...p):l.push(p)}return a}}function Wd(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Ud.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function Er(s){Wd(s);let t=(p,u)=>p.name.toLowerCase()<u.name.toLowerCase()?-1:1,e=s.sort(t),i=Fd(s,p=>{let u=new Set;if(p.shortcodes)for(let g of p.shortcodes)for(let v of Nt(g))u.add(v);return u}),o=p=>i(p,!0),r=p=>i(p,!1),a=p=>{let u=Nt(p),g=u.map((v,w)=>(w<u.length-1?o:r)(v));return Or(g,v=>v.name).sort(t)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let u of p.shortcodes||[])l.set(u.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function hn(s){if(!s)return s;if(Kd&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Nr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Vd(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||Gd.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function jr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function qd(s){let t=await fetch(s,{method:"HEAD"});jr(t,s);let e=t.headers.get("etag");return Nr(e),e}async function oo(s){let t=await fetch(s);jr(t,s);let e=t.headers.get("etag");Nr(e);let n=await t.json();return Vd(n),[e,n]}function Yd(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,i=-1;++i<n;)t+=String.fromCharCode(e[i]);return t}function Xd(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),i=-1;++i<t;)n[i]=s.charCodeAt(i);return e}async function zr(s){let t=JSON.stringify(s),e=Xd(t),n=await crypto.subtle.digest("SHA-1",e),i=Yd(n);return btoa(i)}async function Jd(s,t){let e,n=await qd(t);if(!n){let i=await oo(t);n=i[0],e=i[1],n||(n=await zr(e))}await Rd(s,t,n)||(e||(e=(await oo(t))[1]),await Ir(s,e,t,n))}async function Qd(s,t){let[e,n]=await oo(t);e||(e=await zr(n)),await Ir(s,n,t,e)}async function Zd(s,t){try{await Jd(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var fd,gd,xt,jt,io,md,Cr,bd,Pr,vd,yd,Ar,no,es,Tr,Ht,ro,Mr,xd,wd,$d,so,Zn,ts,Ad,Md,Qn,Ud,Kd,Gd,zt,ho=ls(()=>{fd=1,gd=1,xt="emoji",jt="keyvalue",io="favorites",md="tokens",Cr="tokens",bd="unicode",Pr="count",vd="group",yd="order",Ar="group-order",no="eTag",es="url",Tr="skinTone",Ht="readonly",ro="readwrite",Mr="skinUnicodes",xd="skinUnicodes",wd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",$d="en";so={},Zn={},ts={};Ad=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);Md=2;Qn="";Ud=["name","url"];Kd=typeof wrappedJSObject<"u";Gd=["annotation","emoji","group","order","version"];zt=class{constructor({dataSource:t=wd,locale:e=$d,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Er(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await Ed(this._dbName);Pd(this._dbName,this._clear);let e=this.dataSource;await Dd(t)?await Qd(t,e):this._lazyUpdate=Zd(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return to(t),await this.ready(),_r(await Id(this._db,t)).map(hn)}async getEmojiBySearchQuery(t){Jn(t),await this.ready();let e=this._custom.search(t),n=_r(await Br(this._db,t)).map(hn);return[...e,...n]}async getEmojiByShortcode(t){Jn(t),await this.ready();let e=this._custom.byShortcode(t);return e||hn(await Bd(this._db,t))}async getEmojiByUnicodeOrName(t){Jn(t),await this.ready();let e=this._custom.byName(t);return e||hn(await Nd(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await co(this._db,jt,Tr)||0}async setPreferredSkinTone(t){return to(t),await this.ready(),jd(this._db,jt,Tr,t)}async incrementFavoriteEmojiCount(t){return Jn(t),await this.ready(),zd(this._db,t)}async getTopFavoriteEmoji(t){return to(t),await this.ready(),(await Hd(this._db,this._custom,t)).map(hn)}set customEmoji(t){this._custom=Er(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await ao(this._dbName)}async delete(){await this._shutdown(),await Cd(this._dbName)}}});function Fr(s){return s.unicode.includes("‍")}function lc(s){let t=Ur(s,"#000"),e=Ur(s,"#fff");return t&&e&&ac(t,e)}function dc(){let s=Object.entries(tc);try{for(let[t,e]of s)if(lc(t))return e}catch{}finally{}return s[0][1]}function gc(s,t){if(t===0)return s;let e=s.indexOf(uc);return e!==-1?s.substring(0,e)+String.fromCodePoint(pc+t-1)+s.substring(e):(s.endsWith(cc)&&(s=s.substring(0,s.length-1)),s+hc+String.fromCodePoint(fc+t-1))}function Ue(s){s.preventDefault(),s.stopPropagation()}function go(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function Qr(s,t){let e=new Set,n=[];for(let i of s){let o=t(i);e.has(o)||(e.add(o),n.push(i))}return n}function mc(s,t){let e=n=>{let i={};for(let o of n)typeof o.tone=="number"&&o.version<=t&&(i[o.tone]=o.unicode);return i};return s.map(({unicode:n,skins:i,shortcodes:o,url:r,name:a,category:l,annotation:d})=>({unicode:n,name:a,shortcodes:o,url:r,category:l,annotation:d,id:n||a,skins:i&&e(i)}))}function vc(s,t,e){let n;bc?(n=new ResizeObserver(e),n.observe(s)):ss(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function Wr(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function Kr(s,t,e){let n=Wr(t);if(!n){if(!wt){wt=e.cloneNode(!0);let i=getComputedStyle(e);for(let o of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])wt.style.setProperty(o,i.getPropertyValue(o),"important")}try{return document.body.appendChild(wt),wt.firstChild.nodeValue=s,Wr(wt)}finally{wt.remove()}}return n}function xc(s,t,e){let n=!0;for(let i of s){let o=e(i);if(!o)continue;typeof mo>"u"&&(mo=Kr(yc,t,t));let a=Kr(i.unicode,o,t)/1.8<mo;xo.set(i.unicode,a),a||(n=!1)}return n}function wc(s){return Qr(s,t=>t)}function $c(s){s&&(s.scrollTop=0)}function un(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function Gr(s){return""+s}function kc(s){let t=document.createElement("template");return t.innerHTML=s,t}function Pc(s,t){Cc?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function Ac(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function Mc(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,i=!1;n?i=Ac(n,s):(i=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),i&&Pc(n,s)}function Sc(s,t){for(let e of t){let{targetNode:n,currentExpression:i,binding:{expressionIndex:o,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[o];if(i!==d)if(e.currentExpression=d,r)if(d===null)n.removeAttribute(r);else{let h=a+Gr(d)+l;n.setAttribute(r,h)}else{let h;Array.isArray(d)?Mc(d,e):d instanceof Element?(h=d,n.replaceWith(h)):n.nodeValue=Gr(d),h&&(e.targetNode=h)}}}function Lc(s){let t="",e=!1,n=!1,i=-1,o=new Map,r=[],a=0;for(let d=0,h=s.length;d<h;d++){let c=s[d];if(t+=c.slice(a),d===h-1)break;for(let b=0;b<c.length;b++)switch(c.charAt(b)){case"<":{c.charAt(b+1)==="/"?r.pop():(e=!0,r.push(++i));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let p=r[r.length-1],u=un(o,p,()=>[]),g,v,w;if(n){let b=/(\S+)="?([^"=]*)$/.exec(c);g=b[1],v=b[2];let y=/^([^">]*)("?)/.exec(s[d+1]);w=y[1],t=t.slice(0,-1*b[0].length),a=y[0].length}else a=0;let E={attributeName:g,attributeValuePre:v,attributeValuePost:w,expressionIndex:d};u.push(E),!e&&!n&&(t+=" ")}return{template:kc(t),elementsToBindings:o}}function Vr(s,t,e){for(let n=0;n<s.length;n++){let i=s[n],o=i.attributeName?t:t.firstChild,r={binding:i,targetNode:o,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Dc(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))Vr(n,s,e);else{let i=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),o=s,r=-1;do{let a=t.get(++r);a&&Vr(a,o,e)}while(o=i.nextNode())}return e}function Rc(s){let{template:t,elementsToBindings:e}=un(Tc,s,()=>Lc(s)),n=t.cloneNode(!0).content.firstElementChild,i=Dc(n,e);return function(r){return Sc(r,i),n}}function Oc(s){let t=un(_c,s,()=>new Map),e=Ec;function n(o,...r){let a=un(t,o,()=>new Map);return un(a,e,()=>Rc(o))(r)}function i(o,r,a){return o.map((l,d)=>{let h=e;e=a(l);try{return r(l,d)}finally{e=h}})}return{map:i,html:n}}function Ic(s,t,e,n,i,o,r,a,l){let{labelWithSkin:d,titleForEmoji:h,unicodeWithSkin:c}=e,{html:p,map:u}=Oc(t);function g(b,y,B){return u(b,(V,te)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?te===t.activeSearchItem:null}" aria-label="${d(V,t.currentSkinTone)}" title="${h(V)}" class="${"emoji"+(y&&te===t.activeSearchItem?" active":"")+(V.unicode?"":" custom-emoji")}" id="${`${B}-${V.id}`}" style="${V.unicode?null:`--custom-emoji-background: url(${JSON.stringify(V.url)})`}">${V.unicode?c(V,t.currentSkinTone):""}</button>`,V=>`${B}-${V.id}`)}let w=p`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${u(t.skinTones,(b,y)=>p`<div id="skintone-${y}" class="emoji ${y===t.activeSkinTone?"active":""}" aria-selected="${y===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[y]}" aria-label="${t.i18n.skinTones[y]}">${b}</div>`,b=>b)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${u(t.groups,b=>p`<button role="tab" class="nav-button" aria-controls="tab-${b.id}" aria-label="${t.i18n.categories[b.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===b.id}" title="${t.i18n.categories[b.name]}" data-group-id="${b.id}"><div class="nav-emoji emoji">${b.emoji}</div></button>`,b=>b.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${u(t.currentEmojisWithCategories,(b,y)=>p`<div><div id="menu-label-${y}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:b.category?b.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(b.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${t.searchMode?"search-results":null}">${g(b.emojis,t.searchMode,"emo")}</div></div>`,b=>b.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,E=(b,y)=>{for(let B of s.querySelectorAll(`[${b}]`))y(B,B.getAttribute(b))};if(l){s.appendChild(w);for(let b of["click","focusout","input","keydown","keyup"])E(`data-on-${b}`,(y,B)=>{y.addEventListener(b,n[B])});E("data-ref",(b,y)=>{o[y]=b}),r.addEventListener("abort",()=>{s.removeChild(w)})}E("data-action",(b,y)=>{let B=a.get(y);B||a.set(y,B=new WeakSet),B.has(b)||(B.add(b),i[y](b))})}function Bc(s){let t=!1,e,n=new Map,i=new Set,o,r=()=>{if(t)return;let d=[...i];i.clear();try{for(let h of d)h()}finally{o=!1,i.size&&(o=!0,os(r))}},a=new Proxy({},{get(d,h){if(e){let c=n.get(h);c||(c=new Set,n.set(h,c)),c.add(e)}return d[h]},set(d,h,c){if(d[h]!==c){d[h]=c;let p=n.get(h);if(p){for(let u of p)i.add(u);o||(o=!0,os(r))}}return!0}}),l=d=>{let h=()=>{let c=e;e=h;try{return d()}finally{e=c}};return h()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function bo(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function Nc(s,t,e){{let n=s.closest(".tabpanel"),i=qr.get(n);i||(i=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),qr.set(n,i),t.addEventListener("abort",()=>{i.disconnect()})),i.observe(s)}}function jc(s,t){let e={},n=new AbortController,i=n.signal,{state:o,createEffect:r}=Bc(i),a=new Map;ns(o,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ns(o,t),ns(o,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:oc,isRtl:!1,currentGroupIndex:0,groups:uo,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{o.currentGroup!==o.groups[o.currentGroupIndex]&&(o.currentGroup=o.groups[o.currentGroupIndex])});let l=T=>{s.getElementById(T).focus()},d=T=>s.getElementById(`emo-${T.id}`),h=(T,D)=>{e.rootElement.dispatchEvent(new CustomEvent(T,{detail:D,bubbles:!0,composed:!0}))},c=(T,D)=>T.id===D.id,p=(T,D)=>{let{category:K,emojis:X}=T,{category:ae,emojis:R}=D;return K!==ae?!1:bo(X,R,c)},u=T=>{bo(o.currentEmojis,T,c)||(o.currentEmojis=T)},g=T=>{o.searchMode!==T&&(o.searchMode=T)},v=T=>{bo(o.currentEmojisWithCategories,T,p)||(o.currentEmojisWithCategories=T)},w=(T,D)=>D&&T.skins&&T.skins[D]||T.unicode,y={labelWithSkin:(T,D)=>wc([T.name||w(T,D),T.annotation,...T.shortcodes||vo].filter(Boolean)).join(", "),titleForEmoji:T=>T.annotation||(T.shortcodes||vo).join(", "),unicodeWithSkin:w},B={onClickSkinToneButton:Ke,onEmojiClick:We,onNavClick:se,onNavKeydown:we,onSearchKeydown:U,onSkinToneOptionsClick:Re,onSkinToneOptionsFocusOut:Ae,onSkinToneOptionsKeydown:Tt,onSkinToneOptionsKeyup:xe,onSearchInput:Se},V={calculateEmojiGridStyle:P,updateOnIntersection:x},te=!0;r(()=>{Ic(s,o,y,B,V,e,i,a,te),te=!1}),o.emojiVersion||fo().then(T=>{T||(o.message=o.i18n.emojiUnsupportedMessage)}),r(()=>{async function T(){let D=!1,K=setTimeout(()=>{D=!0,o.message=o.i18n.loadingMessage},nc);try{await o.database.ready(),o.databaseLoaded=!0}catch(X){console.error(X),o.message=o.i18n.networkErrorMessage}finally{clearTimeout(K),D&&(D=!1,o.message="")}}o.database&&T()}),r(()=>{o.pickerStyle=`
      --num-groups: ${o.groups.length}; 
      --indicator-opacity: ${o.searchMode?0:1}; 
      --num-skintones: ${Hr};`}),r(()=>{o.customEmoji&&o.database&&k()}),r(()=>{o.customEmoji&&o.customEmoji.length?o.groups!==yo&&(o.groups=yo):o.groups!==uo&&(o.currentGroupIndex&&o.currentGroupIndex--,o.groups=uo)}),r(()=>{async function T(){o.databaseLoaded&&(o.currentSkinTone=await o.database.getPreferredSkinTone())}T()}),r(()=>{o.skinTones=Array(Hr).fill().map((T,D)=>gc(o.skinToneEmoji,D))}),r(()=>{o.skinToneButtonText=o.skinTones[o.currentSkinTone]}),r(()=>{o.skinToneButtonLabel=o.i18n.skinToneLabel.replace("{skinTone}",o.i18n.skinTones[o.currentSkinTone])}),r(()=>{async function T(){let{database:D}=o,K=(await Promise.all(ic.map(X=>D.getEmojiByUnicodeOrName(X)))).filter(Boolean);o.defaultFavoriteEmojis=K}o.databaseLoaded&&T()});function k(){let{customEmoji:T,database:D}=o,K=T||vo;D.customEmoji!==K&&(D.customEmoji=K)}r(()=>{async function T(){k();let{database:D,defaultFavoriteEmojis:K,numColumns:X}=o,ae=await D.getTopFavoriteEmoji(X),R=await Y(Qr([...ae,...K],G=>G.unicode||G.name).slice(0,X));o.currentFavorites=R}o.databaseLoaded&&o.defaultFavoriteEmojis&&T()});function P(T){vc(T,i,()=>{{let D=getComputedStyle(e.rootElement),K=parseInt(D.getPropertyValue("--num-columns"),10),X=D.getPropertyValue("direction")==="rtl";o.numColumns=K,o.isRtl=X}})}function x(T){Nc(T,i,D=>{for(let{target:K,isIntersecting:X}of D)K.classList.toggle("onscreen",X)})}r(()=>{async function T(){let{searchText:D,currentGroup:K,databaseLoaded:X,customEmoji:ae}=o;if(!X)o.currentEmojis=[],o.searchMode=!1;else if(D.length>=ec){let R=await Z(D);o.searchText===D&&(u(R),g(!0))}else{let{id:R}=K;if(R!==-1||ae&&ae.length){let G=await ne(R);o.currentGroup.id===R&&(u(G),g(!1))}}}T()});let C=()=>{ss(()=>$c(e.tabpanelElement))};r(()=>{let{currentEmojis:T,emojiVersion:D}=o,K=T.filter(X=>X.unicode).filter(X=>Fr(X)&&!xo.has(X.unicode));if(!D&&K.length)u(T),ss(()=>_(K));else{let X=D?T:T.filter(O);u(X),C()}});function _(T){xc(T,e.baselineEmoji,d)?C():o.currentEmojis=[...o.currentEmojis]}function O(T){return!T.unicode||!Fr(T)||xo.get(T.unicode)}async function z(T){let D=o.emojiVersion||await fo();return T.filter(({version:K})=>!K||K<=D)}async function Y(T){return mc(T,o.emojiVersion||await fo())}async function ne(T){let D=T===-1?o.customEmoji:await o.database.getEmojiByGroup(T);return Y(await z(D))}async function Z(T){return Y(await z(await o.database.getEmojiBySearchQuery(T)))}r(()=>{}),r(()=>{function T(){let{searchMode:K,currentEmojis:X}=o;if(K)return[{category:"",emojis:X}];let ae=new Map;for(let R of X){let G=R.category||"",m=ae.get(G);m||(m=[],ae.set(G,m)),m.push(R)}return[...ae.entries()].map(([R,G])=>({category:R,emojis:G})).sort((R,G)=>o.customCategorySorting(R.category,G.category))}let D=T();v(D)}),r(()=>{o.activeSearchItemId=o.activeSearchItem!==-1&&o.currentEmojis[o.activeSearchItem].id}),r(()=>{let{rawSearchText:T}=o;Xr(()=>{o.searchText=(T||"").trim(),o.activeSearchItem=-1})});function U(T){if(!o.searchMode||!o.currentEmojis.length)return;let D=K=>{Ue(T),o.activeSearchItem=go(K,o.activeSearchItem,o.currentEmojis)};switch(T.key){case"ArrowDown":return D(!1);case"ArrowUp":return D(!0);case"Enter":if(o.activeSearchItem===-1)o.activeSearchItem=0;else return Ue(T),Ne(o.currentEmojis[o.activeSearchItem].id)}}function se(T){let{target:D}=T,K=D.closest(".nav-button");if(!K)return;let X=parseInt(K.dataset.groupId,10);e.searchElement.value="",o.rawSearchText="",o.searchText="",o.activeSearchItem=-1,o.currentGroupIndex=o.groups.findIndex(ae=>ae.id===X)}function we(T){let{target:D,key:K}=T,X=ae=>{ae&&(Ue(T),ae.focus())};switch(K){case"ArrowLeft":return X(D.previousElementSibling);case"ArrowRight":return X(D.nextElementSibling);case"Home":return X(D.parentElement.firstElementChild);case"End":return X(D.parentElement.lastElementChild)}}async function Le(T){let D=await o.database.getEmojiByUnicodeOrName(T),K=[...o.currentEmojis,...o.currentFavorites].find(ae=>ae.id===T),X=K.unicode&&w(K,o.currentSkinTone);return await o.database.incrementFavoriteEmojiCount(T),{emoji:D,skinTone:o.currentSkinTone,...X&&{unicode:X},...K.name&&{name:K.name}}}async function Ne(T){let D=Le(T);h("emoji-click-sync",D),h("emoji-click",await D)}function We(T){let{target:D}=T;if(!D.classList.contains("emoji"))return;Ue(T);let K=D.id.substring(4);Ne(K)}function ie(T){o.currentSkinTone=T,o.skinTonePickerExpanded=!1,l("skintone-button"),h("skin-tone-change",{skinTone:T}),o.database.setPreferredSkinTone(T)}function Re(T){let{target:{id:D}}=T,K=D&&D.match(/^skintone-(\d)/);if(!K)return;Ue(T);let X=parseInt(K[1],10);ie(X)}function Ke(T){o.skinTonePickerExpanded=!o.skinTonePickerExpanded,o.activeSkinTone=o.currentSkinTone,o.skinTonePickerExpanded&&(Ue(T),ss(()=>l("skintone-list")))}r(()=>{o.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{o.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):o.skinTonePickerExpandedAfterAnimation=!1});function Tt(T){if(!o.skinTonePickerExpanded)return;let D=async K=>{Ue(T),o.activeSkinTone=K};switch(T.key){case"ArrowUp":return D(go(!0,o.activeSkinTone,o.skinTones));case"ArrowDown":return D(go(!1,o.activeSkinTone,o.skinTones));case"Home":return D(0);case"End":return D(o.skinTones.length-1);case"Enter":return Ue(T),ie(o.activeSkinTone);case"Escape":return Ue(T),o.skinTonePickerExpanded=!1,l("skintone-button")}}function xe(T){if(o.skinTonePickerExpanded)switch(T.key){case" ":return Ue(T),ie(o.activeSkinTone)}}async function Ae(T){let{relatedTarget:D}=T;(!D||D.id!=="skintone-list")&&(o.skinTonePickerExpanded=!1)}function Se(T){o.rawSearchText=T.target.value}return{$set(T){ns(o,T)},$destroy(){n.abort()}}}function Yr(s){s instanceof $t||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var yo,uo,ec,Hr,Xr,tc,nc,sc,oc,ic,Jr,rc,Ur,ac,po,fo,xo,cc,hc,uc,pc,fc,ss,bc,yc,mo,wt,Tc,_c,Ec,Cc,os,qr,vo,ns,zc,Hc,Fc,Uc,Zr,Wc,$t,ea,ta=ls(()=>{ho();yo=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),uo=yo.slice(1),ec=2,Hr=6,Xr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;tc={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},nc=1e3,sc="🖐️",oc=8,ic=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],Jr='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',rc=(s,t)=>s<t?-1:s>t?1:0,Ur=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${Jr}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},ac=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};fo=()=>(po||(po=new Promise(s=>Xr(()=>s(dc())))),po),xo=new Map,cc="️",hc="\uD83C",uc="‍",pc=127995,fc=57339;ss=requestAnimationFrame,bc=typeof ResizeObserver=="function";yc="😀";Tc=new WeakMap,_c=new WeakMap,Ec=Symbol("un-keyed"),Cc="replaceChildren"in Element.prototype;os=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);qr=new WeakMap;vo=[],{assign:ns}=Object;zc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Hc="en",Fc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Uc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Zr=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Wc=`:host{--emoji-font-family:${Jr}}`,$t=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Uc+Wc,this.shadowRoot.appendChild(e),this._ctx={locale:Hc,dataSource:zc,skinToneEmoji:sc,customCategorySorting:rc,customEmoji:null,i18n:Fc,emojiVersion:null,...t};for(let n of Zr)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Yr(this),this._cmp||(this._cmp=jc(this.shadowRoot,this._ctx))}disconnectedCallback(){Yr(this),os(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(i,o)=>o.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new zt({locale:t,dataSource:e}))}_dbFlush(){os(()=>this._dbCreate())}},ea={};for(let s of Zr)ea[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties($t.prototype,ea);customElements.get("emoji-picker")||customElements.define("emoji-picker",$t)});var na={};Fa(na,{Database:()=>zt,Picker:()=>$t});var sa=ls(()=>{ta();ho()});function Lo(s){return{type:"auth",access_token:s}}function Do(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function Ro(s){let t={type:"subscribe_events"};return s&&(t.event_type=s),t}function ds(s){return{type:"unsubscribe_events",subscription:s}}function Oo(){return{type:"ping"}}function Io(s,t){return{type:"result",success:!1,error:{code:s,message:t}}}function No(s){let t={},e=s.split("&");for(let n=0;n<e.length;n++){let i=e[n].split("="),o=decodeURIComponent(i[0]),r=i.length>1?decodeURIComponent(i[1]):void 0;t[o]=r}return t}var jo=(s,t,e,n)=>{let[i,o,r]=s.split(".",3);return Number(i)>t||Number(i)===t&&(n===void 0?Number(o)>=e:Number(o)>e)||n!==void 0&&Number(i)===t&&Number(o)===e&&Number(r)>=n};var kn=!1,Wa="auth_required",Ka="auth_invalid",Ga="auth_ok";function Ho(s){if(!s.auth)throw 4;let t=s.auth,e=t.expired?t.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,n=t.wsUrl;kn&&console.log("[Auth phase] Initializing",n);function i(o,r,a){kn&&console.log("[Auth Phase] New connection",n);let l=new WebSocket(n),d=!1,h=()=>{if(l.removeEventListener("close",h),d){a(2);return}if(o===0){a(1);return}let u=o===-1?-1:o-1;setTimeout(()=>i(u,r,a),1e3)},c=async u=>{try{t.expired&&await(e||t.refreshAccessToken()),l.send(JSON.stringify(Lo(t.accessToken)))}catch(g){d=g===2,l.close()}},p=async u=>{let g=JSON.parse(u.data);switch(kn&&console.log("[Auth phase] Received",g),g.type){case Ka:d=!0,l.close();break;case Ga:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",h),l.removeEventListener("error",h),l.haVersion=g.ha_version,jo(l.haVersion,2022,9)&&l.send(JSON.stringify(Do())),r(l);break;default:kn&&g.type!==Wa&&console.warn("[Auth phase] Unhandled message",g)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",h),l.addEventListener("error",h)}return new Promise((o,r)=>i(s.setupRetry,o,r))}var Kt=!1,Tn=class{constructor(t,e){this._handleMessage=n=>{let i=JSON.parse(n.data);Array.isArray(i)||(i=[i]),i.forEach(o=>{Kt&&console.log("Received",o);let r=this.commands.get(o.id);switch(o.type){case"event":r?r.callback(o.event):(console.warn(`Received event for unknown subscription ${o.id}. Unsubscribing.`),this.sendMessagePromise(ds(o.id)).catch(a=>{Kt&&console.warn(` Error unsubsribing from unknown subscription ${o.id}`,a)}));break;case"result":r&&(o.success?(r.resolve(o.result),"subscribe"in r||this.commands.delete(o.id)):(r.reject(o.error),this.commands.delete(o.id)));break;case"pong":r?(r.resolve(),this.commands.delete(o.id)):console.warn(`Received unknown pong response ${o.id}`);break;default:Kt&&console.warn("Unhandled message",o)}})},this._handleClose=async()=>{let n=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,n.forEach(r=>{"subscribe"in r||r.reject(Io(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let i=Object.assign(Object.assign({},this.options),{setupRetry:0}),o=r=>{setTimeout(async()=>{if(!this.closeRequested){Kt&&console.log("Trying to reconnect");try{let a=await i.createSocket(i);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):o(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),o(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(t)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(t){this.socket=t,this.haVersion=t.haVersion,t.addEventListener("message",this._handleMessage),t.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(i=>{"subscribe"in i&&i.subscribe&&i.subscribe().then(o=>{i.unsubscribe=o,i.resolve()})}));let n=this._queuedMessages;if(n){this._queuedMessages=void 0;for(let i of n)i.resolve()}this.fireEvent("ready")}addEventListener(t,e){let n=this.eventListeners.get(t);n||(n=[],this.eventListeners.set(t,n)),n.push(e)}removeEventListener(t,e){let n=this.eventListeners.get(t);if(!n)return;let i=n.indexOf(e);i!==-1&&n.splice(i,1)}fireEvent(t,e){(this.eventListeners.get(t)||[]).forEach(n=>n(this,e))}suspendReconnectUntil(t){this.suspendReconnectPromise=t}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(t=!1){if(this.socket){if(!t){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(t,e){return this.subscribeMessage(t,Ro(e))}ping(){return this.sendMessagePromise(Oo())}sendMessage(t,e){if(!this.connected)throw 3;if(Kt&&console.log("Sending",t),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(t)});return}e||(e=this._genCmdId()),t.id=e,this.socket.send(JSON.stringify(t))}sendMessagePromise(t){return new Promise((e,n)=>{if(this._queuedMessages){this._queuedMessages.push({reject:n,resolve:async()=>{try{e(await this.sendMessagePromise(t))}catch(o){n(o)}}});return}let i=this._genCmdId();this.commands.set(i,{resolve:e,reject:n}),this.sendMessage(t,i)})}async subscribeMessage(t,e,n){if(this._queuedMessages&&await new Promise((o,r)=>{this._queuedMessages.push({resolve:o,reject:r})}),n?.preCheck&&!await n.preCheck())throw new Error("Pre-check failed");let i;return await new Promise((o,r)=>{let a=this._genCmdId();i={resolve:o,reject:r,callback:t,subscribe:n?.resubscribe!==!1?()=>this.subscribeMessage(t,e,n):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(ds(a)),this.commands.delete(a)}},this.commands.set(a,i);try{this.sendMessage(e,a)}catch{}}),()=>i.unsubscribe()}_genCmdId(){return++this.commandId}};var Va=()=>`${location.protocol}//${location.host}/`,qa=s=>s*1e3+Date.now();function Ya(){let{protocol:s,host:t,pathname:e,search:n}=location;return`${s}//${t}${e}${n}`}function Xa(s,t,e,n){let i=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return t!==null&&(i+=`&client_id=${encodeURIComponent(t)}`),n&&(i+=`&state=${encodeURIComponent(n)}`),i}function Ja(s,t,e,n){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=Xa(s,t,e,n)}async function Wo(s,t,e){let n=typeof location<"u"&&location;if(n&&n.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let i=new FormData;t!==null&&i.append("client_id",t),Object.keys(e).forEach(a=>{i.append(a,e[a])});let o=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:i});if(!o.ok)throw o.status===400||o.status===403?2:new Error("Unable to fetch tokens");let r=await o.json();return r.hassUrl=s,r.clientId=t,r.expires=qa(r.expires_in),r}function Uo(s,t,e){return Wo(s,t,{code:e,grant_type:"authorization_code"})}function Qa(s){return btoa(JSON.stringify(s))}function Za(s){return JSON.parse(atob(s))}var cs=class{constructor(t,e){this.data=t,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let t=await Wo(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});t.refresh_token=this.data.refresh_token,this.data=t,this._saveTokens&&this._saveTokens(t)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let t=new FormData;t.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:t}),this._saveTokens&&this._saveTokens(null)}};async function Ko(s={}){let t,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let n=s.clientId!==void 0?s.clientId:Va(),i=s.limitHassInstance===!0;if(s.authCode&&e&&(t=await Uo(e,n,s.authCode),s.saveTokens&&s.saveTokens(t)),!t){let o=No(location.search.substr(1));if("auth_callback"in o){let r=Za(o.state);if(i&&(r.hassUrl!==e||r.clientId!==n))throw 6;t=await Uo(r.hassUrl,r.clientId,o.code),s.saveTokens&&s.saveTokens(t)}}if(!t&&s.loadTokens&&(t=await s.loadTokens()),t&&(e===void 0||t.hassUrl===e))return new cs(t,s.saveTokens);if(e===void 0)throw 4;return Ja(e,n,s.redirectUrl||Ya(),Qa({hassUrl:e,clientId:n})),new Promise(()=>{})}async function Go(s){let t=Object.assign({setupRetry:0,createSocket:Ho},s),e=await t.createSocket(t);return new Tn(e,t)}function W(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function Ge(s){let t=Math.floor(Math.round(s)/60)%24;return`${W(s)} ${t<12?"AM":"PM"}`}function qo(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function Ct(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function _n(s){return s?`${Ct(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function hs(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var el=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),tl=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),nl=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),sl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Gt(s){return new Date(`${s}T12:00:00Z`)}function Be(s){let t=Gt(s);return`${el.format(t)}, ${nl.format(t)}`}function Pt(s){return sl.format(Gt(s))}function me(s){return tl.format(Gt(s))}function je(s,t){return Math.round((Gt(t).getTime()-Gt(s).getTime())/864e5)}function Vt(s,t=new Date){let e=ol(s);if(!e)return Vt("UTC",t);let n=e.formatToParts(t),i=o=>n.find(r=>r.type===o)?.value??"0";return{date:`${i("year")}-${i("month")}-${i("day")}`,minutes:Number(i("hour"))*60+Number(i("minute"))}}var Vo=new Map;function ol(s){let t=Vo.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return Vo.set(s,t),t}function us(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let i=Vt(e,s),o=Vt(e,t).date;return i.date===o?`at ${Ge(i.minutes)}`:`on ${me(i.date)} at ${Ge(i.minutes)}`}var de=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function Jo(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function Qo(s){let t=(s??"").trim(),e=i=>{let o=i.exec(t);return o?(t=t.slice(o[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var et="mydashlight",il=7,ps=3e4,Yo=3e4;function En(s){if(s instanceof de)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new de(String(t.code??"error"),t.message)}return typeof s=="number"?new de("connection_lost","Lost the connection to Home Assistant."):new de("error",String(s))}function Xo(s,t){return new Promise((e,n)=>{let i=setTimeout(()=>n(new de("timeout","Home Assistant didn’t answer.")),t);s.then(o=>{clearTimeout(i),e(o)},o=>{clearTimeout(i),n(o)})})}var qt=class{constructor(t,e,n,i){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.type=e,this.onMessage=n,this.onFailed=i,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},Cn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new de("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new qt(this.conn,`${et}/rides/subscribe`,t=>{t.plan?this.emit(t.plan):this.fail(new de("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},ps),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await Xo(this.conn.sendMessagePromise({type:"call_service",domain:et,service:"get_plan",service_data:{days:il},return_response:!0}),Yo);this.emit(t.response)}catch(t){this.fail(En(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:et,service:t,service_data:e})}catch(n){throw En(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:et,service:t,service_data:e,return_response:!0})}catch(i){throw En(i)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,i,o){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:i,alike:o}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,i,o){return this.call("set_ride",o===void 0?{event:t,side:e,driver:n,scope:i}:{event:t,side:e,driver:n,scope:i,stay:o})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:hs(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:hs(e),scope:n})}setTakeAlong(t,e,n,i="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:i})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,i,o){return this.call("set_people",{event:t,...e?{people:e}:{},...o!==void 0?{overnight:o}:{},scope:n,...i?{driver:i.driver,riders:i.riders,back_riders:i.backRiders}:{}})}watchChores(t){let e=!1,n=!1,i=async()=>{try{let a=await Xo(this.conn.sendMessagePromise({type:"call_service",domain:et,service:"get_chores",service_data:{},return_response:!0}),Yo);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},o=new qt(this.conn,`${et}/chores/subscribe`,a=>{e||(n=!0,t(a.chores))},()=>void i());o.open();let r=setInterval(()=>{o.live||o.open()},ps);return()=>{e=!0,clearInterval(r),o.close()}}watchLunch(t){let e=!1,n=!1,i=new qt(this.conn,`${et}/lunch/subscribe`,r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});i.open();let o=setInterval(()=>{i.live||i.open()},ps);return()=>{e=!0,clearInterval(o),i.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,i){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:i})}async setChoreDone(t,e,n,i){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&i?{skip:i}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:et,service:t,service_data:e})}catch(n){throw En(n)}}};var Pn=globalThis,An=Pn.ShadowRoot&&(Pn.ShadyCSS===void 0||Pn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fs=Symbol(),Zo=new WeakMap,Yt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==fs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(An&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=Zo.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Zo.set(e,t))}return t}toString(){return this.cssText}},ei=s=>new Yt(typeof s=="string"?s:s+"",void 0,fs),at=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,i,o)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[o+1],s[0]);return new Yt(e,s,fs)},ti=(s,t)=>{if(An)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=Pn.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,s.appendChild(n)}},gs=An?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return ei(e)})(s):s;var{is:rl,defineProperty:al,getOwnPropertyDescriptor:ll,getOwnPropertyNames:dl,getOwnPropertySymbols:cl,getPrototypeOf:hl}=Object,Mn=globalThis,ni=Mn.trustedTypes,ul=ni?ni.emptyScript:"",pl=Mn.reactiveElementPolyfillSupport,Xt=(s,t)=>s,ms={toAttribute(s,t){switch(t){case Boolean:s=s?ul:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},oi=(s,t)=>!rl(s,t),si={attribute:!0,type:String,converter:ms,reflect:!1,useDefault:!1,hasChanged:oi};Symbol.metadata??=Symbol("metadata"),Mn.litPropertyMetadata??=new WeakMap;var Ve=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=si){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&al(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:o}=ll(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let a=i?.call(this);o?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??si}static _$Ei(){if(this.hasOwnProperty(Xt("elementProperties")))return;let t=hl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Xt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Xt("properties"))){let e=this.properties,n=[...dl(e),...cl(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(gs(i))}else t!==void 0&&e.push(gs(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ti(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:ms).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ms;this._$Em=i;let a=r.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,n,i=!1,o){if(t!==void 0){let r=this.constructor;if(i===!1&&(o=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??oi)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:o},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:r}=o,a=this[i];r!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ve.elementStyles=[],Ve.shadowRootOptions={mode:"open"},Ve[Xt("elementProperties")]=new Map,Ve[Xt("finalized")]=new Map,pl?.({ReactiveElement:Ve}),(Mn.reactiveElementVersions??=[]).push("2.1.2");var vs=globalThis,ii=s=>s,Sn=vs.trustedTypes,ri=Sn?Sn.createPolicy("lit-html",{createHTML:s=>s}):void 0,ys="$lit$",qe=`lit$${Math.random().toFixed(9).slice(2)}$`,xs="?"+qe,fl=`<${xs}>`,ct=document,Qt=()=>ct.createComment(""),Zt=s=>s===null||typeof s!="object"&&typeof s!="function",ws=Array.isArray,ui=s=>ws(s)||typeof s?.[Symbol.iterator]=="function",bs=`[ 	
\f\r]`,Jt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ai=/-->/g,li=/>/g,lt=RegExp(`>|${bs}(?:([^\\s"'>=/]+)(${bs}*=${bs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),di=/'/g,ci=/"/g,pi=/^(?:script|style|textarea|title)$/i,$s=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),f=$s(1),he=$s(2),cu=$s(3),Ye=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),hi=new WeakMap,dt=ct.createTreeWalker(ct,129);function fi(s,t){if(!ws(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return ri!==void 0?ri.createHTML(t):t}var gi=(s,t)=>{let e=s.length-1,n=[],i,o=t===2?"<svg>":t===3?"<math>":"",r=Jt;for(let a=0;a<e;a++){let l=s[a],d,h,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,h=r.exec(l),h!==null);)p=r.lastIndex,r===Jt?h[1]==="!--"?r=ai:h[1]!==void 0?r=li:h[2]!==void 0?(pi.test(h[2])&&(i=RegExp("</"+h[2],"g")),r=lt):h[3]!==void 0&&(r=lt):r===lt?h[0]===">"?(r=i??Jt,c=-1):h[1]===void 0?c=-2:(c=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?lt:h[3]==='"'?ci:di):r===ci||r===di?r=lt:r===ai||r===li?r=Jt:(r=lt,i=void 0);let u=r===lt&&s[a+1].startsWith("/>")?" ":"";o+=r===Jt?l+fl:c>=0?(n.push(d),l.slice(0,c)+ys+l.slice(c)+qe+u):l+qe+(c===-2?a:u)}return[fi(s,o+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},en=class s{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let o=0,r=0,a=t.length-1,l=this.parts,[d,h]=gi(t,e);if(this.el=s.createElement(d,n),dt.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=dt.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(ys)){let p=h[r++],u=i.getAttribute(c).split(qe),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:o,name:g[2],strings:u,ctor:g[1]==="."?Dn:g[1]==="?"?Rn:g[1]==="@"?On:ut}),i.removeAttribute(c)}else c.startsWith(qe)&&(l.push({type:6,index:o}),i.removeAttribute(c));if(pi.test(i.tagName)){let c=i.textContent.split(qe),p=c.length-1;if(p>0){i.textContent=Sn?Sn.emptyScript:"";for(let u=0;u<p;u++)i.append(c[u],Qt()),dt.nextNode(),l.push({type:2,index:++o});i.append(c[p],Qt())}}}else if(i.nodeType===8)if(i.data===xs)l.push({type:2,index:o});else{let c=-1;for(;(c=i.data.indexOf(qe,c+1))!==-1;)l.push({type:7,index:o}),c+=qe.length-1}o++}}static createElement(t,e){let n=ct.createElement("template");return n.innerHTML=t,n}};function ht(s,t,e=s,n){if(t===Ye)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=Zt(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(s),i._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=ht(s,i._$AS(s,t.values),i,n)),t}var Ln=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??ct).importNode(e,!0);dt.currentNode=i;let o=dt.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new At(o,o.nextSibling,this,t):l.type===1?d=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(d=new In(o,this,t)),this._$AV.push(d),l=n[++a]}r!==l?.index&&(o=dt.nextNode(),r++)}return dt.currentNode=ct,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},At=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ht(this,t,e),Zt(t)?t===$||t==null||t===""?(this._$AH!==$&&this._$AR(),this._$AH=$):t!==this._$AH&&t!==Ye&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ui(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==$&&Zt(this._$AH)?this._$AA.nextSibling.data=t:this.T(ct.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=en.createElement(fi(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new Ln(i,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=hi.get(t.strings);return e===void 0&&hi.set(t.strings,e=new en(t)),e}k(t){ws(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of t)i===e.length?e.push(n=new s(this.O(Qt()),this.O(Qt()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=ii(t).nextSibling;ii(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ut=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,o){this.type=1,this._$AH=$,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=$}_$AI(t,e=this,n,i){let o=this.strings,r=!1;if(o===void 0)t=ht(this,t,e,0),r=!Zt(t)||t!==this._$AH&&t!==Ye,r&&(this._$AH=t);else{let a=t,l,d;for(t=o[0],l=0;l<o.length-1;l++)d=ht(this,a[n+l],e,l),d===Ye&&(d=this._$AH[l]),r||=!Zt(d)||d!==this._$AH[l],d===$?t=$:t!==$&&(t+=(d??"")+o[l+1]),this._$AH[l]=d}r&&!i&&this.j(t)}j(t){t===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Dn=class extends ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===$?void 0:t}},Rn=class extends ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==$)}},On=class extends ut{constructor(t,e,n,i,o){super(t,e,n,i,o),this.type=5}_$AI(t,e=this){if((t=ht(this,t,e,0)??$)===Ye)return;let n=this._$AH,i=t===$&&n!==$||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==$&&(n===$||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},In=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ht(this,t)}},mi={M:ys,P:qe,A:xs,C:1,L:gi,R:Ln,D:ui,V:ht,I:At,H:ut,N:Rn,U:On,B:Dn,F:In},gl=vs.litHtmlPolyfillSupport;gl?.(en,At),(vs.litHtmlVersions??=[]).push("3.3.3");var bi=(s,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new At(t.insertBefore(Qt(),o),o,void 0,e??{})}return i._$AI(s),i};var ks=globalThis,Oe=class extends Ve{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=bi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ye}};Oe._$litElement$=!0,Oe.finalized=!0,ks.litElementHydrateSupport?.({LitElement:Oe});var ml=ks.litElementPolyfillSupport;ml?.({LitElement:Oe});(ks.litElementVersions??=[]).push("4.2.2");var vi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},yi=s=>(...t)=>({_$litDirective$:s,values:t}),Bn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:bl}=mi,xi=s=>s;var wi=()=>document.createComment(""),Mt=(s,t,e)=>{let n=s._$AA.parentNode,i=t===void 0?s._$AB:t._$AA;if(e===void 0){let o=n.insertBefore(wi(),i),r=n.insertBefore(wi(),i);e=new bl(o,r,s,s.options)}else{let o=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(o!==i||a){let l=e._$AA;for(;l!==o;){let d=xi(l).nextSibling;xi(n).insertBefore(l,i),l=d}}}return e},tt=(s,t,e=s)=>(s._$AI(t,e),s),vl={},$i=(s,t=vl)=>s._$AH=t,ki=s=>s._$AH,Nn=s=>{s._$AR(),s._$AA.remove()};var Ti=(s,t,e)=>{let n=new Map;for(let i=t;i<=e;i++)n.set(s[i],i);return n},ze=yi(class extends Bn{constructor(s){if(super(s),s.type!==vi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let i=[],o=[],r=0;for(let a of s)i[r]=n?n(a,r):r,o[r]=e(a,r),r++;return{values:o,keys:i}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let i=ki(s),{values:o,keys:r}=this.dt(t,e,n);if(!Array.isArray(i))return this.ut=r,o;let a=this.ut??=[],l=[],d,h,c=0,p=i.length-1,u=0,g=o.length-1;for(;c<=p&&u<=g;)if(i[c]===null)c++;else if(i[p]===null)p--;else if(a[c]===r[u])l[u]=tt(i[c],o[u]),c++,u++;else if(a[p]===r[g])l[g]=tt(i[p],o[g]),p--,g--;else if(a[c]===r[g])l[g]=tt(i[c],o[g]),Mt(s,l[g+1],i[c]),c++,g--;else if(a[p]===r[u])l[u]=tt(i[p],o[u]),Mt(s,i[c],i[p]),p--,u++;else if(d===void 0&&(d=Ti(r,u,g),h=Ti(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=h.get(r[u]),w=v!==void 0?i[v]:null;if(w===null){let E=Mt(s,i[c]);tt(E,o[u]),l[u]=E}else l[u]=tt(w,o[u]),Mt(s,i[c],w),i[v]=null;u++}else Nn(i[p]),p--;else Nn(i[c]),c++;for(;u<=g;){let v=Mt(s,l[g+1]);tt(v,o[u]),l[u++]=v}for(;c<=p;){let v=i[c++];v!==null&&Nn(v)}return this.ut=r,$i(s,l),Ye}});var jn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function pe(s){return jn[(s%jn.length+jn.length)%jn.length]}var zn="#23272E",Ts="35,39,46";function St(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function Ei(s,t,e){let n=[],i={};for(let o of s.outside?.days[t.date]??[]){let r=o.people.filter(l=>e.includes(l));if(o.all_day||!r.length||t.from!=null&&o.end<=t.from)continue;let a=St(s,o.feed);for(let l of r){let d=`outside|${o.feed}|${o.key}|${l}`;n.push(yl(o,d,l,a)),(i[l]??=[]).push({type:"act",start:o.start,end:o.end,clash:!1,event:d})}}return{events:n,items:i}}function yl(s,t,e,n){let i={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:i,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function Ci(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(i=>e.includes(i)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function Hn(s,t,e,n){return s?.outside?.days[t]?.find(i=>i.feed===e&&i.key===n)??null}function tn(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function _i(s,t,e){let n=t?s.was_date:s.date,i=t?s.was_start:s.start,o=e?`${me(n)} `:"";return i==null?me(n):`${o}${W(i)}`}function Pi(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${_i(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${_i(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function Ai(s){let t=[s.date!==s.was_date?`${me(s.date)} ${s.start==null?"":W(s.start)}`.trim():s.start==null?"":W(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var _s=3,rn=36,Es=12,Cs=8,Mi=30,He=16,nn=100,Lt=60,xl=120,Si=44,Li=20,wl=45,$l=30,Di=20,Ss=10,Fn=30,Ls=10,kl=150,Tl=150,Wn=1;function Hi(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??rn}function _l(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var El=26,Fi=4;function Os(s,t){let e=Math.max(kl,Tl/Wn);return Math.ceil(Lt+Math.max(0,s-1)*Ss+Fn+Math.max(0,t-1)*Ls+e*(s+Wn*t))}function Te(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function ce(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Ui(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let i=e.filter(r=>r!==n),o=Te(s);return i.length&&(t.own!=null||i.some(r=>o.includes(r)))?i:null}function _e(s){return new Map(Te(s).map((t,e)=>[t,pe(e)]))}function ke(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function be(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function Is(s,t){return t==="none"?"Not needed":ce(s).includes(t)?be(s,t):t}function Cl(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${W(s.leave_by)}`:""}function Kn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${W(s.end)}`;if(s.end>=1440)return`From ${W(s.start)}`}return`${W(s.start)}–${W(s.end)}`}function Dt(s,t){return t.own?be(s,t.own):ke(s,t.kid)}var Fe={color:zn,rgb:Ts,ink:zn};function Wi(s,t){return t.own?Fe:_e(s).get(t.kid)??pe(0)}function Pl(s,t){let e=Te(s);return t.along.map(n=>e.includes(n)?ke(s,n):be(s,n))}function Rt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Al(s,t){let e=Te(s),n=ce(s).filter(a=>t.includes(a)),i=e.filter(a=>t.includes(a)),o=e.length>1&&i.length===e.length;if(o&&n.length===ce(s).length)return"Everyone";let r=[...n.map(a=>be(s,a)),...o?["the kids"]:i.map(a=>ke(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Ml(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function Un(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function Ps(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(Un(t,n.from)),e.push(Un(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(Un(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Sl(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],i=-1/0,o=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=i&&(o(),i=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),i=Math.max(i,r.en)}return o(),t}function Ll(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],i=s[e+1];if(t<=i.t)return i.t===n.t?n.y:Math.round(n.y+(t-n.t)/(i.t-n.t)*(i.y-n.y))}return s[s.length-1].y}function Dl(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],i=s[e+1];if(t<=i.y)return i.y===n.y?n.t:n.t+(t-n.y)/(i.y-n.y)*(i.t-n.t)}return s[s.length-1].t}function Ki(s,t){return Ll(s.anchors,t)}function Bs(s,t){return Dl(s.anchors,t)}function Rl(s,t){let e=Te(s),n=ce(s),i=Math.max(t,Os(e.length,n.length)),r=(i-Lt-Math.max(0,e.length-1)*Ss-Fn-Math.max(0,n.length-1)*Ls)/(e.length+Wn*n.length||1),a=Math.floor(r),l=Math.floor(r*Wn),d=s.whole_week??s.days,h=new Map;for(let v of d)for(let w of v.events)for(let E of w.own?w.along:[w.kid]){let b=h.get(E)??[];b.some(y=>y.event_id===w.event_id&&y.calendar_id===w.calendar_id)||b.push(w),h.set(E,b)}let c=_e(s),p=[],u=Lt;e.forEach((v,w)=>{let E=h.get(v)??[],b=s.days.some(y=>y.events.some(B=>B.kid===v&&(B.sides.includes("drop")&&B.drop===""||B.sides.includes("pick")&&B.pick==="")));p.push({id:v,kind:"kid",x:u,w:a,name:ke(s,v),dot:c.get(v).color,rgb:c.get(v).rgb,sub:b?"Needs a ride":`${E.length} this week`,subWarn:b}),u+=a+(w<e.length-1?Ss:0)});let g=u+Fn/2;return u+=Fn,n.forEach((v,w)=>{let E=0,b=0;for(let y of d){let B=y.drivers[v];B&&(E+=B.outings.length,b+=B.drive??0)}p.push({id:v,kind:"driver",x:u,w:l,name:be(s,v),dot:zn,rgb:Ts,sub:`${E} ${E===1?"trip":"trips"} this week · ${Ct(b)} driving`,subWarn:!1}),u+=l+(w<n.length-1?Ls:0)}),{columns:p,sepX:g,width:i}}function Ol(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let i=e.slice(t.length),o=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(i);if(!o)return e;let r=i.slice(o[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Ri(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${W(s.start)}`:e||!t?`${s.title} until ${W(s.end)}`:`${s.title} ${W(s.start)}–${W(s.end)}`}function Ns(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function js(s,t){let e=je(t,s);return e===0?"Today":e===1?"Tomorrow":""}function fe(s,t=0){return s==null||!Number.isFinite(s)?t:s}var Ds=null;function Gi(s){Ds=s}var sn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',nt={title:`800 14.5px ${sn}`,time:`400 12px ${sn}`,line:`600 12px ${sn}`,stop:`400 12px ${sn}`,lead:`700 13px ${sn}`};function Il(s,t,e){let n=Math.max(8,Math.floor(t/e)),i=1,o=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(o===0?o=a:o+1+a<=n?o+=1+a:(i++,o=a);o>n;)i++,o-=n}return i}function Bl(s,t,e,n){let i=s.split(/[ \t\n]+/).filter(Boolean),o=1,r="";for(let a of i){let l=r?`${r} ${a}`:a,d=n(l,e);if(d==null)return null;if(d<=t){r=l;continue}r&&o++;let h=n(a,e);if(h==null)return null;h>t&&(o+=Math.ceil(h/t)-1),r=a}return o}function ft(s,t,e=7,n){if(n&&Ds){let i=Bl(s,t-.5,n,Ds);if(i!=null)return i}return Il(s,t,e)}var Vi=25,Nl=15,qi=3;function Oi(s){return Math.max(0,Math.min(qi,Math.floor((s-Vi)/Nl)))}var jl=Vi+2,As=14,zl=6;function Rs(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function Ii(s){let t=s.home??"Home";if(!Rs(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Ms(s,t,e,n){let i=t.drivers[e],o=i?.home;if(!o)return s;let r=n==null?void 0:i.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(o.place,o.name).set("home",r?.home??o.name)}var on="🚗";function Bi(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(i,o,r,a=!1)=>({at:i,who:o,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var Ni={muted:0,normal:1,pending:2,problem:3};function Hl(s){let{drop:t,pick:e}=s,n=t?Bi(t.text,"drop"):null,i=e?Bi(e.text,"pick"):null;if(t&&!n||e&&!i||!n&&!i)return s;let o=[t,e].reduce((l,d)=>d&&(Ni[d.tone]??1)>(Ni[l]??1)?d.tone:l,(t??e).tone);if(n==="needed"&&i==="needed")return{drop:{text:`${on} No rides yet`,tone:o},pick:null};if(n&&i&&n!=="needed"&&i!=="needed"&&n.who===i.who&&!n.extra&&!i.extra){let l=`${on} ${n.who}${n.stays?" stays":""}`;return!n.at&&!i.at?{drop:{text:`${l} both ways`,tone:o},pick:null}:!n.at||!i.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${i.at}`}`,tone:o},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${i.at}`.trimEnd(),tone:o},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,i?r(i,"↑"):null].filter(Boolean);return{drop:{text:`${on} ${a.join(" · ")}`,tone:o},pick:null}}function Fl(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Ul=5,Wl=13;function Kl(s,t,e={}){let n=e.clash?4:2,i=t-n-13-9,o=n+2*Ul;o+=ft(s.title,i-(e.noted?Wl:0),9,nt.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return o+=1+ft(r,i,6.6,s.inline?nt.line:nt.time)*16,s.drop&&!s.inline&&(o+=1+ft(s.drop.text,i,7,nt.line)*16),s.pick&&(o+=2+ft(s.pick.text,i,7,nt.line)*16),s.flag&&(o+=2+ft(s.flag.text,i,7,nt.line)*16),Math.ceil(o)+1}function ji(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function zi(s,t,e="Home"){let n=i=>i.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var Gl=15;function Vl(s,t,e="",n=0){let i=s.reduce((r,a)=>r+ft(a,t-20,7,nt.stop),0);return 12+(e?ft(e,t-20-n*Gl,7.5,nt.lead):1)*16+s.length+i*16+1}function Yi(s,t,e,n){let i=t==="compact",{columns:o,sepX:r,width:a}=Rl(s,e),l=new Map(o.map(b=>[b.id,b])),d=Te(s),h=ce(s),c=[...d,...h],p=_e(s),u=Ml(s),g=b=>ke(s,b),v=b=>be(s,b),w={mode:t,width:a,height:0,columns:o,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},E=0;return s.days.forEach((b,y)=>{let B=y*1440,V=Ei(s,b,d),te=V.events.length?{...b,events:[...b.events,...V.events],kids:Object.fromEntries([...new Set([...Object.keys(b.kids),...Object.keys(V.items)])].map(m=>[m,{name:b.kids[m]?.name??ke(s,m),items:[...b.kids[m]?.items??[],...V.items[m]??[]]}]))}:b,k=new Map(te.events.map(m=>[m.id,m])),P=m=>m&&k.has(m)?{day:b.date,event:m}:null,x=Ns(b),C=b.events.length,_=js(b.date,n.date),O=Be(b.date),z=(C?`${C} ${C===1?"activity":"activities"}${b.done?" left":""}`:b.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),Y=td(s,b,p,a,a-_l(O,_,z));w.dayHeads.push({date:b.date,y:E,label:O,tag:_,sub:z,warn:x>0,h:rn+(Y&&Y.h?Y.h+Fi+2:0),allDay:Y?.chips??[],inline:Y?.inline??0}),w.anchors.push({t:B,y:E});let ne=w.dayHeads[w.dayHeads.length-1],Z=E+ne.h+Es,U=h.flatMap(m=>b.drivers[m]?.outings??[]);if(!C&&!U.length&&!V.events.length){w.empties.push({key:b.date,y:Z,text:b.done?"Nothing else today":"Nothing planned"}),E=Z+40,w.anchors.push({t:B+1439,y:E});return}let se=(m,S,F=m.kid)=>{let A=!!m.own&&F===m.own,H=!!m.own&&F!==m.own,M=A?v(F):g(F),J=H?{drop:{text:`${S?`${on} `:""}With ${v(m.own)}`,tone:m.attending===!1?"muted":"normal"},pick:null}:S&&!m.own&&!m.outside?Hl(m.lines):m.lines,ee=A?Pl(s,m):[],j=(m.takes!=null?`${m.takes} min, any time ${W(m.start)}–${W(m.end)}`:Kn(m)+(m.arrive_by!=null?` · arrive ${W(m.arrive_by)}`:"")+Cl(m))+(ee.length?` · with ${Rt(ee)}`:""),Me=tn(s,m);return{who:M,mine:A,title:m.outside?m.title:Ol(m.title,M),time:j,drop:J.drop,pick:J.pick,inline:S&&Fl(J,m.attending===!1),flag:Me?Pi(Me):null}},we=(m,S,F,A)=>Kl(se(m,!0,F),S,{noted:!!m.notes,clash:A}),Le=(m,S,F,A,H,M,J,ee=m.kid)=>{let j=se(m,J,ee),Me=j.mine?Fe:p.get(ee)??pe(0),Qe=j.who,L={drop:j.drop,pick:j.pick};return{key:`${b.date}|card|${m.id}`+(m.own?`|${ee}`:""),x:S,y:F,w:A,h:H,target:{day:b.date,event:m.id},event:m,color:Me,kidName:Qe,clash:M,stayed:!m.own&&m.stay&&h.includes(m.drop),skipped:m.attending===!1,title:j.title,time:j.time,drop:L.drop,pick:L.pick,showDrop:!!L.drop&&(J||H>=56),showPick:!!L.pick&&(J||H>=74),wrap:J,inline:j.inline,flag:j.flag??null,outside:!!m.outside,aria:`${Qe}, ${m.title} ${m.takes!=null?`any time from ${W(m.start)} to ${W(m.end)}`:Kn(m).replace("–"," to ")}. `+(m.attending===!1&&!L.drop?"Not attending. ":"")+[L.drop,L.pick].filter(oe=>!!oe).map(oe=>oe.text).join(". ")}},Ne=m=>{let S=b.rides[m];return S?(b.drivers[S.driver]?.segments??[]).filter(A=>A.type!=="home"&&A.kids.includes(S.kid)&&fe(A.start)>=fe(S.start)&&fe(A.end)<=fe(S.end)):[]},We=m=>{let S=b.rides[m];if(!S)return null;let F=S.serves.find(A=>k.get(A)?.kid===S.kid);return P(F??S.serves[0])},ie=(m,S)=>{if(S.event)return S;let F=b.events.find(A=>A.own&&A.own!==m&&A.along.includes(m)&&A.title===S.title);return F?{...S,title:`${S.title} with ${v(F.own)}`}:S},Re=m=>{if(m.takes==null)return[m.start,m.end];let S=m.planned??m.start;return[S,S+m.takes]},Ke=new Map;for(let m of b.issues)m.level!=="problem"||!m.event||(m.kind==="late"&&Ke.set(m.event,`${Math.round(fe(m.minutes))} min late`),m.kind==="waiting"&&Ke.set(`${m.event}|pick`,`Waits ${Math.round(fe(m.minutes))} min`));if(!i){let m=1/0,S=-1/0;for(let L of te.events)L.start<=0&&L.end>=1440||(L.start>0?m=Math.min(m,L.start-20,L.arrive_by!=null?L.arrive_by-10:1/0):m=Math.min(m,L.end-30),L.end<1440?S=Math.max(S,L.end+20):S=Math.max(S,L.start+30));for(let L of U)L.start!=null&&(m=Math.min(m,L.start)),L.end!=null&&(S=Math.max(S,L.end));let F=b.from;F!=null&&Number.isFinite(m)&&m<F+60?m=F-15:b.date===n.date&&Number.isFinite(m)&&n.minutes>m-60&&n.minutes<S&&(m=Math.min(m,n.minutes-15));let A=Number.isFinite(m)?Math.floor((m-5)/30)*30:900,H=Math.max(Number.isFinite(S)?Math.ceil((S+5)/30)*30:960,A+60),M=L=>F!=null&&fe(L)<=A,J=L=>F!=null&&fe(L)<A,ee=Yl(ql(te,h,Re,b.date===n.date?n.minutes:null),A,H),j=L=>Math.round(Z+Xl(Math.max(A,Math.min(H,L))-A,ee,A));w.anchors.push({t:B+A,y:j(A)});for(let L of ee)w.anchors.push({t:B+L.from,y:j(L.from)},{t:B+L.to,y:j(L.to)}),w.folds.push({key:`${b.date}|fold|${L.from}`,y:j(L.from),h:j(L.to)-j(L.from),from:L.from,to:L.to,label:Jl(L.to-L.from)});w.anchors.push({t:B+H,y:j(H)});let Me=(L,oe)=>ee.some(ue=>oe?L>=ue.from&&L<=ue.to:L>ue.from&&L<ue.to);for(let L of d){let oe=l.get(L),ue=p.get(L),Ze=(te.kids[L]?.items??[]).filter(I=>I.start!=null&&I.end!=null&&!M(I.end)).map(I=>({item:I,s:fe(I.start),en:fe(I.end)})),Ee=[];for(let I of Sl(Ze)){let q=oe.w/I.cols,Q=Math.round(oe.x+I.col*q),re=Math.round(q-(I.cols>1?4:0)),ve=j(I.s),le=I.item;if(le.type==="act"){let De=k.get(le.event??"");if(!De)continue;let $n=Math.max(30,j(I.en)-ve),_t=Le(De,Q,ve,re,$n,le.clash,!1,L);if(_t.layer=nn,_t.cut=J(I.s),w.cards.push(_t),De.arrive_by!=null&&De.start-De.arrive_by>=5&&!_t.cut){let as=j(De.arrive_by),So={key:`${b.date}|prep|${De.id}`,x:Q,y:as,w:re,h:ve-as+He,color:ue,label:`Arrive by ${W(De.arrive_by)}`,layer:nn-1};w.preps.push(So),Ee.push({s:De.arrive_by,en:I.en,top:as,bottom:ve+$n,x:Q,w:re,prep:So,card:_t})}else Ee.push({s:I.s,en:I.en,top:ve,bottom:ve+$n,x:Q,w:re,card:_t});let Ao=Ke.get(De.id);Ao&&w.marks.push({key:`${b.date}|late|${De.id}`,x:Q+re-4,y:ve+4,text:Ao,right:!0});let Mo=Ke.get(`${De.id}|pick`);Mo&&w.marks.push({key:`${b.date}|wait|${De.id}`,x:Q+4,y:ve+$n+2,text:Mo,right:!1});continue}let ge=b.rides[le.ride??-1];if(!ge)continue;let ye=Math.max(22,j(I.en)-ve),rt=Ps(Ne(ge.index),Ms(u,b,ge.driver,ge.start??void 0)),Wt=v(ge.driver),Co={key:`${b.date}|ride|${ge.index}`,x:Q,y:ve,w:re,h:ye,target:We(ge.index),l1:`${ge.own?"In":"Along in"} ${Wt}’s car`,l2:rt.join(" → "),show2:Oi(ye)>0,lines2:Oi(ye),dashed:!ge.own,clash:le.clash,aria:`${g(L)} ${ge.own?"in":"riding along in"} ${Wt}’s car, ${W(fe(ge.start))} to ${W(fe(ge.end))}: ${rt.join(" to ")}`};w.rides.push(Co);let Po=l.get(ge.driver),rs=null;Po&&(rs={key:`${b.date}|band|${ge.index}`,x:Q+re,y:ve,w:Math.max(0,Po.x+8-(Q+re)),h:ye,color:ue},w.bands.push(rs)),Ee.push({s:I.s,en:I.en,top:ve,bottom:ve+ye,x:Q,w:re,ride:Co,band:rs})}let wn=I=>I.ride?.layer??(I.prep?nn-1:nn),Ut=(I,q,Q,re)=>{Q>He&&w.links.push({key:`${I.key}|link`,x:I.x,y:q,w:I.w,h:Q,color:ue,layer:re})},N=(I,q)=>{if(!(q.x<I.x||q.x+q.w>I.x+I.w)&&(I.x=q.x,I.w=q.w,I.ride.x=q.x,I.ride.w=q.w,I.band)){let Q=I.band.x+I.band.w;I.band.x=q.x+q.w,I.band.w=Math.max(0,Q-I.band.x)}},$e=new Set;for(let I of[...Ee].sort((q,Q)=>Q.s-q.s)){let q=I.ride;if(!q)continue;let Q=Ee.filter(le=>le!==I&&le.s>=I.en&&le.s-I.en<=Mi&&le.top>=I.bottom).sort((le,ge)=>le.s-ge.s||le.top-ge.top)[0];if(!Q)continue;$e.add(I),N(I,Q);let re=wn(Q),ve=Q.top-I.bottom;Ut(q,I.bottom,ve+He,re-1),q.layer=re-(ve>0?2:1),q.h+=He,q.tuckBottom=He}for(let I of[...Ee].sort((q,Q)=>q.s-Q.s)){let q=I.ride;if(!q||$e.has(I))continue;let Q=Ee.filter(le=>le!==I&&le.en<=I.s&&I.s-le.en<=Mi&&le.bottom<=I.top&&(le.card||le.ride?.layer!=null)).sort((le,ge)=>ge.en-le.en||ge.bottom-le.bottom)[0];if(!Q)continue;N(I,Q);let re=Q.ride?.layer??nn,ve=I.top-Q.bottom;Ut(q,Q.bottom-He,ve+He,re-1),q.layer=re-(ve>0?2:1),q.y-=He,q.h+=He,q.tuckTop=He}}for(let L of h){let oe=l.get(L),ue=b.drivers[L];if(!ue)continue;let Ze=[],Ee=null;for(let N of ue.segments)if(!(N.start==null||N.end==null)){if(N.type==="home"){Ee=null;continue}if(N.type==="stay"){Ee=null,Ze.push({type:"stay",g:N,s:N.start,en:N.end});continue}Ee&&Ee.en===N.start?(Ee.en=N.end,Ee.legs.push(N)):(Ee={type:"trip",s:N.start,en:N.end,legs:[N]},Ze.push(Ee))}let wn=new Set,Ut=(N,$e,I,q)=>{wn.add(N.id);let Q=j($e),re=Le(N,oe.x+8,Q,oe.w-16,Math.max(30,j(I)-Q),!1,!1,L);re.cut=J($e),q&&re.drop?.tone==="normal"&&(re.drop=null,re.showDrop=!1),w.cards.push(re)};for(let N of Ze){if(M(N.en))continue;let $e=j(N.s),I=Math.max(24,j(N.en)-$e);if(N.type==="stay"){let ye=k.get(N.g.event??N.g.serves??"");if(ye?.own===L){Ut(ye,N.s,N.en,!0);continue}let rt=ye?p.get(ye.kid)??pe(0):pe(0),Wt=N.g.kids.map(g);w.stays.push({cut:J(N.s),key:`${b.date}|stay|${L}|${N.s}`,x:oe.x+8,y:$e,w:oe.w-16,h:I,target:P(ye?.id),color:rt,l1:ye?`At ${ye.title} with ${g(ye.kid)}`:"Staying",l2:`until ${W(N.en)}`+(Wt.length?` · ${Wt.join(" and ")} too`:"")});continue}let q=N.legs[0],Q=N.legs[N.legs.length-1],re=[];for(let ye of N.legs)for(let rt of ye.kids)re.includes(rt)||re.push(rt);let ve=Q.type==="drive"&&Q.to==="home",le=Ms(u,b,L,N.s),ge=Ps(N.legs,le);w.trips.push({key:`${b.date}|trip|${L}|${N.s}`,x:oe.x+8,y:$e,w:oe.w-16,h:I,target:P(N.legs.find(ye=>ye.serves)?.serves),l1:q.type==="drive"&&q.from==="home"?`Leave ${W(N.s)}`:`From ${Un(u,q.from??q.place)} ${W(N.s)}`,l2:ge.join(" → "),show2:I>=36,l3:ve?`${le.get("home")??"Home"} ${W(N.en)}`:"",show3:ve&&I>=62,stops:null,kids:re.map(ye=>(p.get(ye)??pe(0)).color),bad:N.legs.some(ye=>ye.overlaps_busy),aria:`${v(L)} drives ${ge.join(" to ")}, ${W(N.s)} to ${W(N.en)}`})}for(let N of ue.segments)if(!(!N.overlaps_busy||N.start==null||N.end==null))for(let $e of ue.busy){let I=Math.max(N.start,$e.start),q=Math.min(N.end,$e.end);q<=I||M(q)||w.overlaps.push({key:`${b.date}|overlap|${L}|${I}`,x:oe.x+6,y:j(I)-2,w:oe.w-12,h:Math.max(8,j(q)-j(I)+4)})}for(let N of b.events)if(N.own===L&&(!wn.has(N.id)&&!M(Re(N)[1])&&Ut(N,...Re(N),!1),N.takes!=null&&N.attending!==!1&&!M(N.end))){let $e=j(N.start);w.windows.push({key:`${b.date}|window|${N.id}`,x:oe.x+4,y:$e,w:oe.w-8,h:Math.max(24,j(N.end)-$e),label:`${N.title} · any time ${W(N.start)}–${W(N.end)}`})}for(let N of ue.busy){if(N.event||N.end<=A||N.start>=H)continue;let $e=ie(L,N),I=j($e.start),q=j($e.end);w.busy.push({key:`${b.date}|busy|${L}|${$e.start}`,x:oe.x+1,y:I,w:oe.w-2,h:q-I,labelY:8,label:Ri($e,!1)})}}let Qe=-1/0;for(let L=A;L<=H;L+=30)Me(L,!0)||w.grid.push({key:`${b.date}|grid|${L}`,y:j(L),strong:L%60===0}),(ee.some(ue=>ue.from===L||ue.to===L)||L%60===0&&!Me(L,!1))&&j(L)-Qe>=22&&(w.hours.push({key:`${b.date}|hour|${L}`,y:j(L)-8,label:L%60===0?qo(L):Ge(L)}),Qe=j(L));b.date===n.date&&n.minutes>A&&n.minutes<H&&(w.now={y:j(n.minutes),label:`Now ${W(n.minutes)}`}),E=j(H)+Es;return}let Tt=(m,S,F)=>{let A=b.rides.find(M=>M.kid===m&&M.serves.includes(S)&&fe(M.start)<=F),H=A?b.drivers[A.driver]?.outings.find(M=>M.start!=null&&M.start<=fe(A.start)&&fe(A.start)<=fe(M.end,M.start)):void 0;return Math.min(F,H?.start??F)},xe=[];for(let m of d){let S=l.get(m);for(let F of te.kids[m]?.items??[])if(F.start!=null){if(F.type==="act"){let A=k.get(F.event??"");if(!A)continue;xe.push({col:m,s:Tt(m,A.id,F.start),h:we(A,S.w,m,F.clash),kind:"act",item:F})}else if(!b.rides[F.ride??-1]?.own){let A=b.rides[F.ride??-1],H=A?b.drivers[A.driver]?.outings.find(M=>M.start!=null&&M.start<=fe(A.start)&&fe(A.start)<=fe(M.end,M.start)):void 0;xe.push({col:m,s:H?.start??F.start,h:jl,kind:"along",item:F})}}}for(let m of h){let S=b.drivers[m];if(!S)continue;for(let A of S.busy)A.event||xe.push({col:m,s:A.start,h:32,kind:"busy",busy:ie(m,A)});let F=l.get(m).w;for(let A of b.events)A.own!==m||!A.busy_only&&A.attending!==!1&&(A.takes==null||A.planned!=null)||xe.push({col:m,s:Re(A)[0],h:we(A,F-16,m,!1),kind:"own",event:A});for(let A of S.outings){if(A.start==null)continue;let H=Ii(A).map(M=>ji(M,A.home));xe.push({col:m,s:A.start,h:Vl([...H,...A.warn?[A.warn]:[]],F-16,zi(A.lead,Rs(A.lines,A.home),A.home),A.kids.length),kind:"out",out:A})}}xe.sort((m,S)=>m.s-S.s||c.indexOf(m.col)-c.indexOf(S.col));let Ae=new Map,Se=m=>{Ae.clear();let S=[],F=new Map,A=Z-As;for(let H=0;H<xe.length;){let M=H,J=A+As,ee=-1/0;for(;M<xe.length&&xe[M].s===xe[H].s;M++){let oe=Ae.get(xe[M].col);oe!=null&&(ee=Math.max(ee,oe+Cs))}let j=m?.get(xe[H].s);j&&(J=Math.max(J,F.get(j.anchor)+j.at));let Me=ee>J||!S.length;J=Math.max(J,ee);let Qe=new Set,L=0;for(let oe=H;oe<M;oe++){let ue=xe[oe],Ze=Qe.has(ue.col)?Ae.get(ue.col)+Cs:J;Qe.add(ue.col),Ae.set(ue.col,Ze+ue.h),L=Math.max(L,Ze+ue.h-J)}S.push({s:xe[H].s,pushed:Me,tall:L}),F.set(xe[H].s,J),A=J,H=M}return{rows:S,tops:F,end:Math.max(Z,...Ae.values())}},{rows:T,end:D}=Se(null),K=new Map;for(let m=0;m<T.length;){let S=m+1;for(;S<T.length&&!T[S].pushed;)S++;let F=S-m-1,A=H=>{for(let M=1;M<=F;M++)K.set(T[m+M].s,{anchor:T[m].s,at:Math.max(As*M,H*T[m].tall*M/(F+1))})};if(A(1),F&&Se(K).end>D+.01){let H=0,M=1;for(let J=0;J<8;J++){let ee=(H+M)/2;A(ee),Se(K).end>D+.01?M=ee:H=ee}A(H)}m=S}let X=Se(K).tops;for(let[m,S]of X)w.hours.push({key:`${b.date}|start|${m}`,y:S+zl,label:Ge(m)});Ae.clear();let ae=[],R=m=>(m.kind==="busy"?m.busy.end:m.kind==="own"?Re(m.event)[1]:m.kind==="act"?k.get(m.item.event??"")?.end??0:0)>=1439;xe.forEach((m,S)=>{let F=Ae.get(m.col),A=Math.max(F!=null?F+Cs:Z,X.get(m.s));Ae.set(m.col,A+m.h),w.anchors.push({t:B+m.s,y:X.get(m.s)});let H=l.get(m.col);if(m.kind==="busy"){let M={key:`${b.date}|busy|${m.col}|${S}`,x:H.x+1,y:A,w:H.w-2,h:m.h,labelY:8,label:Ri(m.busy,!0)};w.busy.push(M),R(m)&&ae.push({col:m.col,box:M})}else if(m.kind==="out"){let M=m.out,J=Rs(M.lines,M.home),ee=Ii(M);w.trips.push({key:`${b.date}|trip|${m.col}|${S}`,x:H.x+8,y:A,w:H.w-16,h:m.h,target:P(M.target),l1:zi(M.lead,J,M.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...ee.map(j=>({text:ji(j,M.home),warn:!1})),...M.warn?[{text:M.warn,warn:!0}]:[]],kids:M.kids.map(j=>(p.get(j)??pe(0)).color),bad:!!M.warn,aria:`${v(m.col)}: ${M.lead}. ${M.lines.join(". ")}${M.warn?`. ${M.warn}`:""}`})}else if(m.kind==="own"){let M=Le(m.event,H.x+8,A,H.w-16,m.h,!1,!0,m.col);w.cards.push(M),R(m)&&ae.push({col:m.col,box:M})}else if(m.kind==="act"){let M=k.get(m.item.event??""),J=Le(M,H.x,A,H.w,m.h,m.item.clash,!0,m.col);w.cards.push(J),R(m)&&ae.push({col:m.col,box:J})}else{let M=b.rides[m.item.ride??-1],J=Ps(Ne(M.index),Ms(u,b,M.driver,M.start??void 0)),ee=v(M.driver);w.rides.push({key:`${b.date}|ride|${M.index}`,x:H.x,y:A,w:H.w,h:m.h,target:We(M.index),l1:`${on} with ${ee}`,l2:J.join(" → "),show2:!1,lines2:qi,dashed:!0,clash:m.item.clash,aria:`${g(m.col)} riding along with ${ee}, ${W(fe(M.start))} to ${W(fe(M.end))}: ${J.join(" to ")}`})}});let G=Z;for(let m of Ae.values())G=Math.max(G,m);for(let{col:m,box:S}of ae)Ae.get(m)===S.y+S.h&&(S.h=Math.max(S.h,G-S.y));E=G+Es+6,w.anchors.push({t:B+1439,y:E})}),w.height=E,w}function ql(s,t,e,n){let i=[],o=(r,a)=>{r==null||a==null||i.push([r-Li,Math.min(a,r+wl)+Di],[Math.max(r,a-$l)-Li,a+Di])};for(let r of s.events)r.own?(o(...e(r)),r.takes!=null&&o(r.start,r.end)):o(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])o(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&o(l.start,l.end);for(let l of a.outings)o(l.start,l.end);for(let l of a.busy)o(l.start,l.end)}}return n!=null&&i.push([n-30,n+30]),i}function Yl(s,t,e){let n=s.map(([l,d])=>[Math.max(t,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),i=[],o=t,r=(l,d)=>{let h=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-h>=xl&&i.push({from:h,to:c})},a=!1;for(let[l,d]of n)a&&l>o&&r(o,l),o=a?Math.max(o,d):d,a=!0;return i}function Xl(s,t,e){let n=s*_s,i=e+s;for(let o of t){let r=o.to-o.from;i>=o.to?n-=r*_s-Si:i>o.from&&(n-=(i-o.from)*_s-(i-o.from)/r*Si)}return n}function Jl(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var Ql=["","¼","½","¾"];function pt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return Ct(n);let i=Math.round(n*4),o=Math.floor(i/4),r=Ql[i%4];return`${o||!r?o:""}${r} min`})}function Xi(s){let t=e=>e?{...e,text:pt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,i])=>[n,{...i,outings:i.outings.map(o=>({...o,lines:o.lines.map(pt),warn:o.warn==null?o.warn:pt(o.warn)}))}])),issues:e.issues.map(n=>({...n,title:pt(n.title),body:pt(n.body),note:n.note==null?n.note:pt(n.note),...n.suggestions?{suggestions:n.suggestions.map(i=>({...i,note:pt(i.note)}))}:{}}))}))}}var Zl=2,ed=48;function Ji(s,t,e=ed){let n=[],i=new Set(ce(s)),o=Te(s).map(p=>ke(s,p)),r=o.length>1?o.slice(0,2):[o[0]??"Ava","Ben"],a=0,l=0,d=0,h=0,c=t.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let u=p.waiting_first;n.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${u?`. The first is ${u.title}, ${me(u.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let u=je(t.date,p.date),g=u===0?"":`${me(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),w=y=>y&&v.has(y)?{day:p.date,event:y}:null,E=(y,B)=>u*1440+(y??v.get(B??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!E(y.at,y.event)){d++,y.kind==="unassigned"&&h++;continue}a++,y.kind==="unassigned"&&l++,n.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:g+y.title,body:y.body,target:w(y.event),suggestions:(y.suggestions??[]).map(B=>({id:B.id,label:B.label,note:B.note}))})}if(p.clashes.forEach((y,B)=>{if(!E(y.a.start,y.a.event)){d++;return}a++;let V=v.get(y.a.event??""),te=ke(s,y.kid),k=(x,C)=>{let _=w(C);return _?{text:x,target:_}:x},P=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");V&&x&&(P=[k(V.title,V.id),` ${W(V.start)}–${W(V.end)} and `,k(x.title,x.id),` ${W(x.start)}–${W(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];V&&x&&(P=[`${te} is in `,k(`${be(s,x.driver)}’s car`,x.serves[0]),` ${W(fe(y.b.start))}–${W(fe(y.b.end))}, during `,k(V.title,V.id),"."])}n.push({key:`${p.date}|clash|${B}`,tone:"problem",title:`${g}${te} is double-booked`,body:P.map(x=>typeof x=="string"?x:x.text).join(""),parts:P,target:null,suggestions:[]})}),u>=0&&u<Zl)for(let y of p.issues)y.level!=="heads_up"||!E(y.at,y.event)||n.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:g+y.title,body:y.body,target:w(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!E(y.at)){d++;continue}a++;let B=y.people.map(te=>i.has(te)?be(s,te):ke(s,te)),V=y.from_notes?"The For line in its notes":"Its title";n.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${g}${W(y.at)} ${y.title}: ${Qi(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${V} names “${y.word}”, who isn’t anyone in the family, so ${B.length?`it’s only in ${Rt(B)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let b=new Set;for(let y of p.events){let B=tn(s,y);if(!B||!B.gone&&!B.offer||b.has(y.event_id)||!E(y.start))continue;b.add(y.event_id),a++;let V=`${Dt(s,y)}’s ${y.title}`,te=k=>`outside|${k}|${y.event_id}`;if(B.gone)n.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${g}${B.feed_name} dropped ${V}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:w(y.id),suggestions:[{id:te("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:te("keep"),label:"Keep it",note:"Stops asking"}]});else if(B.offer){let k=Ai(B.offer);n.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${g}${B.feed_name} changed ${V}`,body:`They have it ${k||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:w(y.id),suggestions:[{id:te("theirs"),label:"Use theirs",note:k?`Moves it to ${k}`:"Takes their change"},{id:te("ours"),label:"Keep ours",note:`Stays at ${W(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!E(y.start)||n.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${g}Check the notes on ${Dt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:w(y.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:d,laterUnassigned:h}}function Qi(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function td(s,t,e,n,i=0){let o=new Set(ce(s)),r=g=>{let v=g[0];return v==null?null:o.has(v)?Fe:e.get(v)??null},a=[...(t.all_day??[]).map(g=>{let v=g.days>1?`Day ${g.day_number} of ${g.days}`:"";return{key:`${t.date}|allday|${g.id}`,title:g.stay?`🏨 ${g.title}`:g.title,note:g.stay?[Al(s,g.people),v].filter(Boolean).join(" · "):v,color:r(g.people),cancelled:g.cancelled,warn:!1,pick:null,stay:g.stay&&!g.cancelled?g.id:null,canStay:!g.stay&&g.can_stay?g.id:null,notes:g.notes??""}}),...(t.unplaced??[]).map(g=>({key:`${t.date}|unplaced|${g.id}`,title:`${W(g.at)} ${g.title}`,note:Qi(g),color:null,cancelled:!1,warn:!0,pick:g.id,stay:null,canStay:null,notes:g.notes??""})),...Ci(s,t,Te(s)).map(g=>({key:`${t.date}|outside|${g.feed}|${g.key}`,title:g.all_day?g.title:`${W(g.start)} ${g.title}`,note:St(s,g.feed),color:r(g.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:g.feed,key:g.key}}))];if(!a.length)return null;let l=Math.max(120,n-Lt),d=(g,v=7)=>30+v*g.title.length+(g.note?Math.min(v,5.6)*(g.note.length+2):0)+(g.notes?16:0)+(g.stay?12:0),h=0,c=0;for(;h<a.length&&c+d(a[h],6.4)<=i;)c+=d(a[h++],6.4);let p=0;c=0;for(let g of a.slice(h)){let v=Math.min(l,d(g));(!p||c+v>l)&&(p++,c=0),c+=v}let u=p?p*El+(p-1)*Fi:0;return{key:`${t.date}|allday`,h:u,chips:a,inline:h}}function Zi(s,t){let e=_e(s),n=null,i=o=>o.ahead>0?2:o.ongoing?1:0;for(let o of s.days){let r=je(t.date,o.date);if(!(r<0))for(let a of ce(s))for(let l of o.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+fe(l.end,l.start)<=t.minutes)continue;let c=d-t.minutes,p={driver:a,name:be(s,a),date:o.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(u=>e.get(u)??pe(0)),warn:l.warn,target:l.target&&o.events.some(u=>u.id===l.target)?{day:o.date,event:l.target}:null};(!n||i(p)<i(n)||i(p)===i(n)&&p.inMinutes<n.inMinutes)&&(n=p)}}return n}function Fs(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function tr(s,t){let e=[s.done_at?ar(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function mt(s){return s.state==="done"||s.state==="late"||Ot(s.state)}function Ot(s){return s==="skipped"||s==="excused"}var nr=780;function Us(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function nd(s,t,e){return s.state==="open"&&Us(s,t)&&e<nr}function sr(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function or(s,t){return s.chores.map(e=>nd(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=nr&&sr(e,s.today)?{...e,state:"overdue"}:e)}function sd(s,t){return s.state==="overdue"&&s.for_day===t}function ir(s){return s.state==="open"||s.state==="overdue"}function rr(s,t){if(mt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Gn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(mt(s)){let n=s.done_at?ar(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${zs(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${zs(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let i=je(t,s.due);return`By ${i===1?"tomorrow":i<7?me(s.due):Hs(s.due)}`}if(Us(s,t))return`Tonight · for ${zs(s.for_day,t)}`;if(sr(s,t))return"For school today";if(s.due&&s.due>t){let n=je(t,s.due);return n===1?"By tomorrow":`By ${n<7?me(s.due):Hs(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function zs(s,t){let e=je(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?me(s):Hs(s)}function Hs(s){return Pt(s)}function ar(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let i=od(e),o=i.day.format(n),r=i.time.format(n);return o===t?r:`${me(o)} ${r}`}var er=new Map;function od(s){let t=er.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},er.set(s,t),t}function lr(s,t,e=1440){let n=or(s,e).sort((i,o)=>i.order-o.order);return s.kids.map((i,o)=>{let r=n.filter(h=>h.kid===i.id),a=new Map;for(let h of r){if(h.state!=="upcoming")continue;let c=h.shows_from??h.due??s.today;a.set(c,[...a.get(c)??[],h])}let l=r.filter(h=>h.state==="overdue"),d=r.filter(h=>h.state==="open");return{kid:i.id,name:i.name,color:t?.get(i.id)??pe(o),overdue:l,now:d,done:r.filter(mt),later:[...a.entries()].sort(([h],[c])=>h.localeCompare(c)).map(([h,c])=>({date:h,chores:c})),left:l.length+d.length}})}function dr(s,t=1440){return or(s,t).filter(e=>e.state==="overdue"&&!sd(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Us(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Ws(s){return!s.chores.length&&!s.templates.length}var gt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function an(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[i,o]=n.split("-").map(r=>gt.indexOf(r.trim()));if(i===void 0||i<0||o!==void 0&&o<0)return null;if(o===void 0)e.add(i);else for(let r=0;r<=(o-i+7)%7;r++)e.add((i+r)%7)}return e}function Ks(s){let t=[...new Set(s)].sort((n,i)=>n-i);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let i=e.at(-1);i&&i.at(-1)===n-1?i.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${gt[n[0]]}-${gt[n.at(-1)]}`]:n.map(i=>gt[i])).join(", ")}var bt="none";function ln(s){return s==="daily"||s==="school"?"":"Any"}function cr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function hr(s){let t=s.days??ln(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function Gs(s){return s.title.trim()?s.who.length?s.days===bt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function ur(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function Vs(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function qs(s,t,e=1,n=!1,i=!1){if(s==="school"){let h=t.trim().replace(/-/g,"–"),c=i?h?`${h} Bring lunch days`:"Bring lunch days":h?`${h} school days`:"Every school day";return n?`${c}, the night before`:c}let o={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${o}s`:`each ${o}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(h=>{let c=h.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${Vs(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function Ys(s,t,e=!1){let n=s.map(o=>t.find(r=>r.id===o)?.name??o);if(!n.length)return"Nobody yet";let i=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${i} take turns`:i}function Xs(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function Xe(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function Js(s,t){return!!s?.points?.leaders.includes(t)}function pr(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function id(s){let t=Math.max(1,s.every??1),e=(s.days??ln(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?an(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(an(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function fr(s,t,e=1){let n=Object.fromEntries(t.map(i=>[i,0]));for(let i of s){if(i.paused||i.problems.length)continue;let o=(i.points??e)*id(i);for(let r of i.who)r in n&&(n[r]=n[r]+o)}for(let i of t)n[i]=Math.round(n[i]*2)/2;return n}function Vn(s,t){return`${s}|${t}`}function It(s,t){let[e,n,i]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,i+t)).toISOString().slice(0,10)}function qn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function gr(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function mr(s,t){return qn(t)<5&&!gr(s,t)}function dn(s,t,e=new Map){if(!mr(s,t))return null;let n=Vn(s.id,t);if(e.has(n)){let o=e.get(n);return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}let i=s.picks[t];return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}function Bt(s,t){return mr(s,t)?s.menus?.[t]??null:null}var rd="From the school's menu feed.";function ad(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==rd);return t.length?t.join(`
`):null}function Ie(s){return s.slice(0,7)}function Yn(s){let[t,e]=s.split("-").map(Number);return new Date(Date.UTC(t,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function Qs(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function br(s){let t=[];for(let e=Ie(s.first);e<=Ie(s.last);e=Qs(e))t.push(e);return t}function vr(s,t,e,n=new Map){let i=`${e}-01`,o=It(i,-qn(i)),r=[];for(;Ie(o)<=e;){let a=[];for(let l=0;l<5;l++){let d=It(o,l),h=Ie(d)!==e,c=h?null:gr(t,d),p=h?null:dn(t,d,n);a.push({date:d,day:Number(d.slice(8)),outside:h,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:h?null:Bt(t,d)?.dish??null,sides:h?null:ad(Bt(t,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),o=It(o,7)}return r}function yr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function xr(s,t=!1){let e=0,n=0;for(let i of s.flat())i.outside||i.past&&!t||!i.lunch||(i.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function wr(s,t,e,n=new Map){let i=e<780?0:1;for(let o=i;o<8;o++){let r=It(t,o),a=dn(s,r,n);if(!a)continue;let l=je(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":me(r),date:r,menu:Bt(s,r)?.dish??null}}return null}var ld={timeline:"timeline",full:"timeline",compact:"compact"};function vt(s){let t=new URLSearchParams(s),e={},n=ld[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let i=(t.get("page")??"").trim().toLowerCase();return(i==="rides"||i==="chores"||i==="lunch")&&(e.page=i),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var dd=["auth_callback","code","state"];function Zs(s){let t=new URLSearchParams(s);for(let n of dd)t.delete(n);let e=t.toString();return e?`?${e}`:""}function eo(s,t=0){return s==null||!Number.isFinite(s)?t:s}function cd(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let i of n.segments)i.type==="home"||i.end==null||(i.serves===t.id||i.event===t.id)&&(e=Math.max(e,i.end));return e}function hd(s,t){let e=[],n=[],i=()=>{let o=n[n.length-1];o&&eo(o.end)>t&&e.push(...n),n=[]};for(let o of s){if(o.start==null||o.end==null)continue;if(o.type==="home"||o.type==="stay"){i(),o.end>t&&e.push(o);continue}let r=n[n.length-1];r&&r.end!==o.start&&i(),n.push(o)}return i(),e}function ud(s,t){let e=new Set(s.events.filter(o=>cd(s,o)<=t).map(o=>o.id)),n=o=>eo(s.rides[o??-1]?.end,-1)<=t,i=o=>o.type==="act"?e.has(o.event??""):n(o.ride);return{...s,events:s.events.filter(o=>!e.has(o.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([o,r])=>[o,{...r,items:r.items.filter(a=>!i(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([o,r])=>[o,{...r,segments:hd(r.segments,t),outings:r.outings.filter(a=>a.start==null||eo(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(o=>!i(o.a)&&!i(o.b)),issues:s.issues.filter(o=>!o.event||!e.has(o.event)),done:e.size,from:t}}function $r(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?ud(e,t.minutes):e)}}var kr=at`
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
`;function pd(s,t,e,n,i=14){let o=s.top-i-8,r=e.h-s.bottom-i-8,a=t.h<=o,l=t.h<=r,d=n?a||!l&&o>r:!l&&(a||o>r),h=d?s.top-i-t.h:s.bottom+i,c=Math.max(8,Math.min(h,e.h-8-t.h)),p=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(p),top:Math.round(c),above:d}}function cn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Xn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?cn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=cn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},i=setTimeout(()=>{let o=this.press;!o||o.el!==e||!e.isConnected||(o.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:i,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&cn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=cn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&cn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,i){let o=t.dataset.note;if(!o)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=o,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=pd(e,a,l,n,i);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;Gi((e,n)=>{let i=`${n}|${e}`,o=t.get(i);if(o!==void 0)return o;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,o=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(i,o),o):null})})();var Kc=6e3,Gc=1800,pa="mydashlight.rides.view",Vc=1100,qc=440,Yc=700,Xc=3*6e4,oa=1200,Jc=450,Qc=110;function Zc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var is=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,ia=he`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,eh=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,ra=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,th=new URL("emoji.json",import.meta.url).href,aa=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],la=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,da=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,nh=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,sh=he`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,pn={bring:"Bring",buy:"Buy"};function oh(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function Ce(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function wo(s){return Pt(s)}function ih(s,t){return js(s,t)||Be(s).split(",")[0]}function rh(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function ah(){try{return localStorage.getItem(pa)==="timeline"?"timeline":"compact"}catch{return"compact"}}function lh(s){try{localStorage.setItem(pa,s)}catch{}}function gn(s,t){return ce(s).includes(t)?be(s,t):ke(s,t)}function ca(s,t,e){let n=t.map(o=>gn(s,o)),i=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!i||e.toLowerCase().startsWith(`${i.toLowerCase()} `)?e:`${i} ${e}`}function dh(s){let t=`${me(s.first)} ${Pt(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${me(s.last)} ${Pt(s.last)}`:`${t} · all day`:`${t} · ${W(s.start)}–${W(s.end)}`}function ch(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=fa(s,t),n=l=>(l??[]).filter(d=>t.people.includes(d)&&d!==e),i=n(t.ownWay),o=n(t.ownBack),r=t.people.find(l=>ce(s).includes(l));if(!e||e===r&&!i.length&&!o.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(i),backRiders:a(o)}}function fa(s,t){if(t.driver==="none")return null;let e=ce(s).filter(i=>t.people.includes(i)),n=t.people.filter(i=>e.includes(i));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function fn(s){return s.days.every(t=>!t.events.length)}var mn=class extends Oe{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=vt(location.search).view;this.urlPage=vt(location.search).page;this.urlPast=vt(location.search).past;this.urlDayPicker=vt(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let i=e.clientX-n.x,o=e.clientY-n.y;if(!n.moved){if(Math.abs(i)+Math.abs(o)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-o,n.el.scrollLeft=n.left-i};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Xc))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??ah(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Kc),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Xn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[i,o]of this.lunchDraft){let[r,a]=i.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===o||!dn(l,a))&&n.delete(i)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let i of e.chores){let o=n.get(i.id);o===void 0||!ha(i,o)||(n.delete(i.id),o===!0&&i.earned&&this.flashPoints(i.id,i.earned))}for(let i of n.keys())e.chores.some(o=>o.id===i)||n.delete(i);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Xi(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:Gc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Vc)return!1;let e=this.plan;return!e||this.width-qc>=Os(Te(e).length,ce(e).length)}today(){return Vt(this.plan?.time_zone??Zc())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),i=`${n.date}|${n.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==i)&&(this.shownFor={plan:e,key:i,shown:$r(e,n)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),i=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||i!==this.boardKey){let o=this.board,r=this.boardPlan;this.board=Yi(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=i,o&&r&&this.keepPlace(o,r,e)}return this.board}keepPlace(e,n,i){let o=this.scroller;if(!o||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||o.scrollTop<=0)return;let r=e.dayHeads.find(h=>h.date===this.pinDay)?.h??rn,a=Bs(e,o.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,d=l?i.days.findIndex(h=>h.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,i=!1){let o=this.scroller;if(!o||!this.board)return;let r=this.topFor(e,n);Math.abs(o.scrollTop-r)>=2&&(i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?o.scrollTo({top:r,behavior:"smooth"}):o.scrollTop=r),this.syncDay()}topFor(e,n){let i=this.board,o=i.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(o,Ki(i,e)-Hi(i,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),i=Math.max(0,this.dayIndexOf(n.date));return{t:i*1440+(this.mode==="timeline"&&i===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[i]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let i=this.boardPlan;if(!i)return;let o=this.today();if(e===o.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=i.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let h of d.outings)h.start!=null&&(l=Math.min(l,h.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,i=this.board.dayHeads[0];for(let h of this.board.dayHeads)h.y<=n+1&&(i=h);this.pinDay!==i.date&&(this.pinDay=i.date);let o=this.board.dayHeads[this.board.dayHeads.indexOf(i)+1],r=o?Math.min(0,o.y-n-i.h):0;e.style.setProperty("--pin-push",`${r}px`);let a=null,l=this.nowSpot(),d=this.today().date;if(l){let h=n-Math.min(this.topFor(l.t,l.date),e.scrollHeight-e.clientHeight),c=h>0?"up":"down";this.board.dayHeads.some(p=>p.date===d)&&i.date!==d?a=`${c}|Today`:this.mode==="timeline"&&Math.abs(h)>e.clientHeight*.6&&(a=`${c}|${i.date===d?"Now":"Today"}`)}this.away!==a&&(this.away=a)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,i){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let o=i!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,i??o),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,o,n&&n!==e.kid?n:void 0,i)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof de?a:new de("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let i=new Map(this.pointsFlash);i.delete(e),this.pointsFlash=i},2600)}renderScore(e,n=!1){let i=this.chores?.points,o=i?.scores[e];if(!i||o===void 0)return $;let r=i.leaders.includes(e),a=Xe(o),l=n?i.possible?.[e]:void 0,d=`${a} ${o===1?"point":"points"}${l!==void 0?` out of ${Xe(l)}`:""} in the last ${i.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${Xe(l)}</span>`:$}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?mt(e):n!==!1}editMenu(e,n){let i=this.lunch?.kids??[],o=Bt(e,n),r=i.filter(a=>a.id===e.id||o&&Bt(a,n)?.dish===o.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:o?.dish??"",details:o?.details??"",kids:r,had:!!o,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(i){this.menuEdit={...n,busy:!1};let o=i instanceof de?i:new de("error",String(i));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async saveLunch(e,n,i){if(!this.backend||!n.length)return;let o=new Map(this.lunchDraft);for(let r of n)o.set(Vn(e,r),i);this.lunchDraft=o;try{await this.backend.setLunch(e,n,i)}catch(r){let a=new Map(this.lunchDraft);for(let d of n)a.delete(Vn(e,d));this.lunchDraft=a;let l=r instanceof de?r:new de("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?hr(e):cr(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(sa(),na))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||Gs(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(ur(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let i=n instanceof de?n:new de("error",String(n));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let i=n instanceof de?n:new de("error",String(n));this.showToast(i.code==="preview"?i.message:`Couldn’t remove that. ${i.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,i=this.board?.dayHeads.find(o=>o.date===this.pinDay)?.h??rn;this.keepAt=n&&this.board?Bs(this.board,n.scrollTop+i+4):null,this.mode=e,this.urlView||lh(e)}findUnplaced(e,n){return this.plan?.days.find(i=>i.date===e)?.unplaced?.find(i=>i.id===n)??null}openForPick(e,n){let i=this.findUnplaced(e,n),o=this.plan;if(!i||!o)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...Te(o),...ce(o)]);this.forPick={day:e,id:n,placed:!1,label:`${W(i.at)} ${i.title}`,recurring:!!i.recurring,word:i.reason==="unknown"?i.word:null,fromNotes:!!i.from_notes,people:i.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let i=this.plan,o=i?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!i||!o)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...Te(i),...ce(i)]),a=l=>o.driver&&o.driver!=="none"?o.people.filter(d=>r.has(d)&&d!==o.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${o.title}`,recurring:!1,word:null,fromNotes:!!o.from_notes,people:o.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!o.timed,driver:o.driver==="none"||ce(i).includes(o.driver??"")?o.driver??"":"",ownWay:a(o.riders),ownBack:a(o.back_riders??o.riders),noAddress:!!o.no_address,maybe:!o.stay}}changeForPick(e,n,i){let o=e.who?.[i.event_id],r=o?.people??[i.own??i.kid];this.closeEditor(),this.forPick={day:n.date,id:i.id,placed:!0,label:`${W(i.start)} ${i.title}`,recurring:i.recurring,word:null,fromNotes:!!o?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,i){let o=this.plan,r=Hn(o,e,n,i);if(!o||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...Te(o),...ce(o)]);this.outsideAdd={day:e,feed:n,key:i,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,i=this.backend,o=e&&Hn(n,e.day,e.feed,e.key);if(!e||!n||!i||!o)return;let r=(e.name??ca(n,e.people,o.title)).trim()||o.title;this.outsideAdd={...e,busy:!0};try{let a=await i.addOutside(e.feed,e.key,e.people,r,e.every&&o.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof de?a:new de("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,i=this.plan;if(!n||!i)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let o=St(i,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${o}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,i=Hn(n,e.day,e.feed,e.key),o=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!i)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${o}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=g=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...g})},l=g=>a({people:e.people.includes(g)?e.people.filter(v=>v!==g):[...e.people,g]}),d=_e(n),h=Te(n),c=St(n,i.feed),p=e.name??ca(n,e.people,i.title),u=(g,v,w,E)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${w.color};--rgb:${w.rgb}"
      aria-pressed=${e.people.includes(g)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(g)}
    >
      <span class="avatar ${E?"driver":""}" aria-hidden="true">${Ce(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i.title}</span>
          <span class="ed-meta">${dh(i)}${i.place?` · ${i.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${o}
      </div>
      ${i.notes?f`<p class="field-hint outside-notes">${i.notes}</p>`:$}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${h.map(g=>u(g,ke(n,g),d.get(g)??pe(0),!1))}
          ${ce(n).map(g=>u(g,be(n,g),Fe,!0))}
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
          @input=${g=>a({name:g.target.value})}
        />
      </div>
      ${i.alike>1?f`<div class="field">
            <span class="field-label">Add</span>
            <div role="group" aria-label="Which ones to add" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.every?"false":"true"} ?disabled=${r} @click=${()=>a({every:!1})}>
                Just this one
              </button>
              <button type="button" class="choice" aria-pressed=${e.every?"true":"false"} ?disabled=${r} @click=${()=>a({every:!0})}>
                All ${i.alike} like it
              </button>
            </div>
          </div>`:$}
      <p class="field-hint">
        It goes on your calendar like any event${!i.all_day&&e.people.some(g=>h.includes(g))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&i.alike>1?`Add all ${i.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,i=this.plan,o=this.backend;if(!n||!i||!o||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await o.setPeople(n.id,null,"this",void 0,!1):await o.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?ch(i,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(h=>gn(i,h)),d=ce(i).filter(h=>r.includes(h));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${Rt(d.map(h=>be(i,h)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Rt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void o.setPeople(n.id,null,"this",void 0,null).catch(h=>this.showToast(`Couldn’t undo that. ${String(h)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof de?a:new de("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,i=e.stay?n?.days.some(y=>y.date===e.day&&y.all_day?.some(B=>B.id===e.id&&(B.stay||B.can_stay))):e.placed?n?.days.some(y=>y.date===e.day&&y.events.some(B=>B.id===e.id)):!!this.findUnplaced(e.day,e.id),o=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!i&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${o}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(B=>B!==y):[...e.people,y]}),h=_e(n),c=Te(n),p=c.length>1&&c.every(y=>e.people.includes(y)),g=[...c,...ce(n)].filter(y=>e.people.includes(y)),v=g.map(y=>gn(n,y)),w=!!e.stay&&!g.some(y=>ce(n).includes(y)),E=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,b=(y,B,V,te)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${V.color};--rgb:${V.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${te?"driver":""}" aria-hidden="true">${Ce(B)}</span>${B}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o}</span>
          <span class="ed-meta">${Be(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?f`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?f`<p class="field-hint">Guessed from the names at the start of the title.</p>`:$}
      ${e.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${me(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:$}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>b(y,ke(n,y),h.get(y)??pe(0),!1))}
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
          ${ce(n).map(y=>b(y,be(n,y),Fe,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!w?this.renderStayDrive(n,e,l):$}
      <p class="field-hint">
        ${e.stay?f`${e.timed?f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${g.length?f` Saved in the event’s notes as <strong>For: ${E}</strong>.`:$}`:g.length?f`Saved in the event’s notes as <strong>For: ${E}</strong>, so its title stays as it is. It shows in ${g.length>1?"their lanes":`${v[0]}’s lane`}${g.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:$}
      ${e.stay&&!e.maybe?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!g.length||w} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":w?"Pick a parent too":g.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,n,i){let o=n.people.filter(c=>ce(e).includes(c)),r=fa(e,n),a=n.people.filter(c=>c!==r),l=_e(e),d=Te(e),h=(c,p)=>{let u=n[p]??[],g=!d.includes(c),v=g?Fe:l.get(c)??pe(0),w=gn(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${u.includes(c)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>i({[p]:u.includes(c)?u.filter(E=>E!==c):[...u,c]})}
      >
        <span class="avatar ${g?"driver":""}" aria-hidden="true">${Ce(w)}</span>${w}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${o.length+1},1fr)">
          ${o.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${n.busy} @click=${()=>i({driver:c})}>
              ${be(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>i({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${be(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>h(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>h(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:$}
      ${n.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:$}`}renderForLine(e,n,i){let o=e.who?.[i.event_id];if(!o)return $;let r=_e(e);return f`<span class="ed-for"
      >${o.people.map(a=>{let l=r.get(a)??Fe,d=gn(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Ce(d)}</span>${d}</span
        >`})}${o.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,i)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(o=>o.date===e.day),i=n?.events.find(o=>o.id===e.event);return n&&i?{day:n,event:i}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),i=this.dayIndexOf(e.day);!n||i<0||this.scrollToTime(i*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,i){if(!this.pending){this.pending={key:e,value:n};try{await i()}catch(o){let r=o instanceof de?o:new de("error",String(o));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,i,o){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&o.includes(e.drop)){o.includes(i)?this.save("both",i,()=>r.setRide(e.id,"both",i,this.scope)):this.save(`${n}`,i,()=>r.setRide(e.id,n,i,this.scope,!1));return}this.save(`${n}`,i,()=>r.setRide(e.id,n,i,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let i=this.backend,o=this.plan,r=!n&&o?Ui(o,e):null;if(r&&o){let a=Dt(o,e),l=o.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await i.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>i.setPeople(d,l,"this")):null)});return}this.save("attending",n,()=>i.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,i){if(!this.backend)return;let o=this.backend;if(n&&(e.drop!==i||e.pick!==i)){this.save("stay",!0,()=>o.setRide(e.id,"both",i,this.scope,!0));return}this.save("stay",n,()=>o.setStay(e.id,n,this.scope))}toggleAlong(e,n,i="drop"){if(!this.backend)return;let o=this.backend,r=i==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${i}`,a,()=>o.setTakeAlong(e.id,a,this.scope,i))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let i=this.backend;this.save("takes",n,()=>i.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let o=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=o===e.start?null:o,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),oa)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let i=this.findEvent(n);if(!i||i.event.arrive_by===e){this.arriveDraft=void 0;return}let o=this.backend,r=i.event.id,a=this.scope;this.save("arrive",e,()=>o.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let i=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,o=Math.max(e.start+5,(i??e.end)+n);this.leaveDraft=o===e.end?null:o,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),oa)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let i=this.findEvent(n);if(!i||(i.event.leave_by??null)===e){this.leaveDraft=void 0;return}let o=this.backend,r=i.event.id,a=this.scope;this.save("leave",e,()=>o.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Qc)},Jc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,i=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let o=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),i=this.shownPlan(),o=i?Ji(i,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?dr(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",h=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(o,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<Yc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,o,a.length)} ${c?this.renderBanner(e):$}
          <main>
            ${c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?fn(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&i&&!fn(i)?this.renderDayRail(i):$}
                  ${n&&this.away?this.renderBackToToday(this.away):$}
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
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,i){let o=n.problems+i;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,u=`Plan from ${us(new Date(e.updated),new Date,p)}`;if(this.error){let g=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:Jo(this.error),detail:g?null:this.error.message,age:u}}else e.status&&!e.status.ok?l={...Qo(e.status.error),age:u}:this.backend?.live||(a=`Updated ${us(new Date(e.updated),new Date,p)}`)}let d=(p,u,g)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${g}<span class="seg-label">${u}</span>
      </button>
    `,h=Ge(r.minutes),c=!!e&&fn(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${he`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:$}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Be(r.date)}, ${h}`}>
            <span class="hm">${h.slice(0,-3)}</span><span class="ampm">${h.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Be(r.date)}${a?f`<span class="status"> · ${a}</span>`:$}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,Zi(e,r),n):$}
        <div class="controls">
          ${this.wide||c&&!i?$:f`<button type="button" class="attn-btn ${o?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${o}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",he`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",he`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?$:d("lunch","Lunch",he`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):$}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",i=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",o=e?he`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:he`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return f`<div class="corner">
      <button type="button" class="view-toggle" title=${i} aria-label=${i} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${he`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${o}</svg>`}
        <span class="vt-label">${n}</span>
      </button>
    </div>`}renderProblem(e){let n=f`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return f`<p class="problem-row" role="status">${n}</p>`;let i=this.problemOpen;return f`<button
      type="button"
      class="problem-row ${i?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${i?"true":"false"}
      @click=${()=>this.problemOpen=!i}
    >
      ${n}${i?f`<span class="problem-detail">${e.detail}</span>`:f`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,n,i){if(!n){let d=this.today().date,h=i.unassigned,c=i.laterUnassigned;if(h){let u=f`<span class="next-eyebrow">No trips planned yet</span>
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
      </div>`}let o;n.ongoing?o="On the road now":n.ahead===0?o=n.inMinutes<180?`Next trip · in ${Ct(n.inMinutes)}`:"Next trip · later today":n.ahead===1?o="Next trip · tomorrow":o=`Next trip · ${me(n.date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=f`
      <span class="next-eyebrow">${o}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Ce(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${n.warn?f`<span class="next-stop warn">${n.warn}</span>`:n.stop?f`<span class="next-stop">${n.stop}</span>`:$}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?f`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return $;let n=this.today().date,i=_e(e),o=this.railShown;return f`<div
      class="rail-wrap ${o?"out":""}"
      @pointerenter=${()=>{this.railHeld=!0}}
      @pointerleave=${()=>{this.railHeld=!1}}
    >
      <button
        type="button"
        class="rail-tab"
        aria-label="Show the days of the week"
        aria-expanded=${o?"true":"false"}
        tabindex=${o?-1:0}
        @click=${()=>this.showRail(4e3)}
      >
        <span aria-hidden="true"></span>
      </button>
      <nav class="rail" aria-label="Days" ?inert=${!o}>
        ${e.days.map(r=>{let a=Ns(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?Fe.color:i.get(c.kid)?.color??pe(0).color),h=`${Be(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${h}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":me(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:$}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[n,i]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${he`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${i==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=Te(e),i=ce(e),o=_e(e),r=n.map(a=>ke(e,a));return f`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>he`<circle cx=${50+l*30} cy="80" r="11" fill=${o.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${rh(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=o.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Ce(ke(e,a))}</span>
            <span class="qw-name">${ke(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${i.map(a=>f`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Ce(be(e,a))}</span>
            <span class="qw-name">${be(e,a)}</span>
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
    </div>`:$}renderEmpty(){return this.error?f`<div class="empty-state">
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
          <span class="label">${e.label}</span>${e.tag?f`<span class="tag">${e.tag}</span>`:$}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?f`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(i=>this.renderStripChip(e,i,n))}</div>`:$}
      </div>
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${Lt}px">
            ${e.allDay.slice(e.inline).map(i=>this.renderStripChip(e,i,n))}
          </div>`:$}`}renderStripChip(e,n,i){let o=f`<span class="strip-title">${n.title}</span>${n.note?f`<span class="strip-note">${n.note}</span>`:$}${n.notes?ia:$}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?f`<button
        type="button"
        class="strip-chip outside ${n.color?"":"plain"}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${i?-1:0}
        aria-label=${`${n.title}, from ${n.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${o}
      </button>`:a?f`<button
        type="button"
        class="strip-chip ${n.stay?"hotel":"maybe"} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
        style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
        tabindex=${i?-1:0}
        data-note=${n.notes||$}
        aria-label=${`${n.title}: ${n.note}. ${n.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${o}
      </button>`:r?f`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${i?-1:0}
          data-note=${n.notes||$}
          aria-label=${`${n.title}: ${n.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${o}
        </button>`:f`<span
          class="strip-chip ${n.warn?"warn":""} ${n.cancelled?"skipped":""} ${n.color?"":"plain"} ${n.notes?"noted":""}"
          style=${n.color?`--c:${n.color.color};--rgb:${n.color.rgb};--ink:${n.color.ink}`:""}
          tabindex=${n.notes&&!i?0:$}
          data-note=${n.notes||$}
          >${o}</span
        >`}renderBoard(e){let n=this.sel,i=n?this.findEvent(n):null,o=new Set(i?i.event.own?[i.event.id]:i.day.events.filter(u=>!u.own&&u.event_id===i.event.event_id).map(u=>u.id):[]),r=u=>!!u&&!!n&&u.day===n.day&&o.has(u.event),a=e.dayHeads.find(u=>u.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],h=Math.max(e.height+8,192),c=100,p=[...e.links.map(u=>({t:"link",x:u,z:u.layer??0})),...e.preps.map(u=>({t:"prep",x:u,z:u.layer??c-1})),...e.cards.map(u=>({t:"card",x:u,z:u.layer??c})),...e.rides.map(u=>({t:"ride",x:u,z:u.layer??c+1}))].sort((u,g)=>u.z-g.z);return f`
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
          ${e.columns.map(u=>f`<div class="col-head ${u.kind} ${Js(this.chores,u.id)?"leader":""}" style="left:${u.x}px;width:${u.w}px;--c:${u.dot};--rgb:${u.rgb}">
              <span class="avatar ${u.kind}" aria-hidden="true">${Ce(u.name)}</span>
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
          ${ze(e.bands,u=>u.key,u=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;background:rgba(${u.color.rgb},0.10);border-color:rgba(${u.color.rgb},0.45)"
              ></div>`)}
          ${ze(e.busy,u=>u.key,u=>f`<div class="busy" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span style="top:${u.labelY}px">${u.label}</span>
              </div>`)}
          ${ze(e.windows,u=>u.key,u=>f`<div class="window" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span>${u.label}</span>
              </div>`)}
          ${ze(p,u=>u.x.key,u=>{if(u.t==="link"){let b=u.x;return f`<div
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
                </button>`}let g=u.x,v=g.color,w=g.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:g.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,E=g.outside?g.event.outside:void 0;return f`<button
                type="button"
                class="card ${g.wrap?"wrap":""} ${r(g.target)?"sel":""} ${g.clash?"clash":""} ${g.skipped?"skipped":""} ${g.cut?"cut":""} ${g.event.notes?"noted":""} ${E?"outside":""}"
                aria-label=${E?`${g.aria}. From ${E.name}, not on your calendar. Tap to add it`:g.aria}
                data-note=${g.event.notes||$}
                style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;${E?"":`background:${w};`}border-color:${g.clash?"var(--bad)":`rgba(${v.rgb},${E?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>E?this.openOutside(g.target.day,E.feed,E.key):this.open(g.target)}
              >
                ${g.event.notes?ia:$}
                <span class="top">
                  <span class="title">${g.title}</span>
                  <span class="time">${g.time}${g.inline&&g.drop?f`<span class="line tone-${g.drop.tone} inline"> · ${g.drop.text}</span>`:$}</span>
                  ${g.showDrop&&g.drop&&!g.inline?f`<span class="line tone-${g.drop.tone}">${g.drop.text}</span>`:$}
                </span>
                ${g.showPick&&g.pick?f`<span class="line tone-${g.pick.tone}">${g.pick.text}</span>`:$}
                ${g.flag?f`<span class="line flag tone-${g.flag.tone}">${g.flag.text}</span>`:$}
              </button>`})}
          ${ze(e.stays,u=>u.key,u=>f`<button
                type="button"
                class="stay ${u.cut?"cut":""}"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;border-color:${u.color.color};background:repeating-linear-gradient(135deg, rgba(${u.color.rgb},0.28) 0px, rgba(${u.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1" style="color:${u.color.ink}">${u.l1}</span><span class="l2">${u.l2}</span>
              </button>`)}
          ${ze(e.trips,u=>u.key,u=>f`<button
                type="button"
                class="trip ${u.bad?"bad":""} ${u.stops?"list":""} ${u.h>=120?"tall":""}"
                aria-label=${u.aria}
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1">${u.l1}${u.kids.map(g=>f`<span class="kid-dot" style="background:${g}"></span>`)}</span>
                ${u.show2?f`<span class="l2">${u.l2}</span>`:$}
                ${u.stops?u.stops.map(g=>f`<span class="stop ${g.warn?"warn":""}">${g.text}</span>`):$}
                ${u.show3?f`<span class="l3">${u.l3}</span>`:$}
              </button>`)}
          ${ze(e.overlaps,u=>u.key,u=>f`<div class="overlap" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"></div>`)}
          ${ze(e.marks,u=>u.key,u=>f`<span class="mark" style="left:${u.x}px;top:${u.y}px;${u.right?"transform:translateX(-100%)":""}">${u.text}</span>`)}
          ${ze(e.folds,u=>u.key,u=>f`<div class="fold" style="top:${u.y}px;width:${l-60}px;height:${u.h}px" aria-hidden="true">
                ${hh(l-60,u.h)}
              </div>
              <span class="fold-label" style="top:${u.y+u.h/2-9}px" title="${Ge(u.from)} to ${Ge(u.to)}">${u.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:$}
        </div>
      </div>
    `}renderAttention(e,n){let{items:i,problems:o,later:r}=e,a=this.plan,l=o+n.length,d=this.chores,h=!!d&&!Ws(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?$:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${h?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?f`<div class="attn-chores">${n.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!o?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${he`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${fn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:$}
      ${i.map(c=>f`<div class="issue ${c.tone}">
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
      ${this.wide&&a&&!fn(a)&&this.page==="rides"?this.renderLegend():$}
    `}kidColorOf(e){let n=this.plan?_e(this.plan).get(e):void 0;if(n)return n;let i=this.lunch?.kids.findIndex(o=>o.id===e)??-1;return pe(Math.max(0,i))}renderLunchChip(e,n=!1){let i=this.lunch,o=i?.kids.find(h=>h.id===e);if(!i||!o)return $;this.tick;let r=this.today(),a=wr(o,r.date,r.minutes,this.lunchDraft);if(!a)return $;let l=pn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${d}
      >${a.lunch==="bring"?la:da}<span class="lunch-chip-text"
        >${l}${n?$:` ${a.when}`}${!n&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:$}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=br(e),i=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:Ie(e.today),o=n.indexOf(i),r=h=>{let c=n[o+h];c&&(this.lunchMonth=c)},a=e.kids.some(h=>h.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(h=>h.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:$;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${o<=0} @click=${()=>r(-1)}>
            ${he`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Yn(i)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${o<0||o>=n.length-1} @click=${()=>r(1)}>
            ${he`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":i<Ie(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":f`${ra} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${l.map(h=>this.renderLunchCard(e,h,i,a!==null))}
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
    </div>`}renderLunchCard(e,n,i,o){let r=this.kidColorOf(n.id),a=vr(e,n,i,this.lunchDraft),l=i<Ie(e.today),d=xr(a,l),h=a.flat(),c=h.filter(w=>!w.outside&&!w.past&&w.lunch),p=n.days_off.filter(w=>Ie(w.first)<=i&&i<=Ie(w.last)),u=w=>c.filter(E=>qn(E.date)===w),g=w=>{let E=u(w);if(!E.length)return;let b=E.every(y=>y.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,E.map(y=>y.date),b)},v=d.bring+d.buy?`${d.bring} Bring · ${d.buy} Buy${i===Ie(e.today)?" left this month":""}`:l?"No school days this month":"No school days left this month";return f`<section class="chore-col lunch-card ${o?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Ce(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${v}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${pn[n.default]} unless picked</span>
          ${e.kids.length<2?$:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${o?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=o?null:n.id}
              >
                ${o?sh:nh}${o?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:$}
      <div class="lunch-grid ${l?"over":""}" role="grid" aria-label=${`${n.name}, ${Yn(i)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((w,E)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!u(E).length}
            aria-label=${`${u(E).every(b=>b.lunch==="bring")?"Buy":"Bring"} every ${w} left in ${Yn(i)} for ${n.name}`}
            @click=${()=>g(E)}
          >
            ${w}
          </button>`)}
        ${h.map(w=>this.renderLunchCell(n,w,o))}
      </div>
      ${p.length?f`<p class="lunch-offs">
            No school:
            ${p.map(w=>{let E=w.first<`${i}-01`?`${i}-01`:w.first,b=Ie(w.last)>i?It(`${Qs(i)}-01`,-1):w.last;return`${E===b?wo(E):`${wo(E)}–${wo(b)}`} ${yr(w.title)}`}).join(" · ")}
          </p>`:$}
    </section>`}renderLunchCell(e,n,i=!1){if(n.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return f`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let o=n.lunch,r=o==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),h=l?`${e.name}, ${Be(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Be(n.date)}: ${pn[o]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${pn[r]}.`;return f`<button
      type="button"
      class="lunch-day ${o} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${h}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${o==="bring"?la:da}${pn[o]}</span>
      ${n.menu?f`<span class="lunch-menu">${n.menu}</span>${i&&n.sides?f`<span class="lunch-sides">${n.sides}</span>`:$}`:l?f`<span class="lunch-menu add">${is} Menu</span>`:$}
    </button>`}renderChoreRow(e,n=!1){let i=this.chores,o=this.choreDone(e),r=i.kids.findIndex(B=>B.id===e.kid),a=(this.plan?_e(this.plan).get(e.kid):void 0)??pe(Math.max(0,r)),l=i.kids[r]?.name??"",d=this.choreDraft.get(e.id),h=d===void 0||ha(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=o&&h.done_by&&h.done_by!==e.kid?i.people?.find(B=>B.id===h.done_by)?.name??h.done_by_name??null:null,p=`${Gn(h,i.today,i.time_zone)}${c?` · by ${c}`:""}`,u=o||ir(e),g=o?this.pointsFlash.get(e.id):void 0,v=!o&&rr(e,Date.now()),w=`${n?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${g?`Earned ${Xe(g)}. `:""}${o?"Done.":"Tap when it’s done."}`,E=f`<span class="box" aria-hidden="true"
        >${o?he`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Ot(h.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:$}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:$}
      <span class="chore-text">
        <span class="chore-title">${n?f`<span class="chore-kid">${l}</span> · `:$}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:$}</span>`:$}
      </span>
      ${g?f`<span class="pts-flash" aria-hidden="true">+${Xe(g)}</span>`:$}`,b=`chore ${o?"done":""} ${Ot(h.state)?"skipped":""} ${e.state==="overdue"&&!o?"overdue":""} ${u?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return u?f`<button type="button" class=${b} style=${y} aria-pressed=${o?"true":"false"} aria-label=${w} @click=${()=>this.tapChore(e)}>
          ${E}
        </button>`:f`<div class=${b} style=${y}>${E}</div>`}renderChores(){let e=this.chores;if(e===void 0)return f`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return f`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return f`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Ws(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${is} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),i=n.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:$;this.tick;let o=lr(e,this.plan?_e(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${eh} Points this week`}</button>`:$}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${is} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${ra} Manage chores</button>
      </div>
      ${i}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${o.length}">
        ${o.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return f`<section class="chore-col ${Js(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Ce(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?uh(Fs(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,n){return f`<div class="chore-list">
            ${n.overdue.length?f`<h3 class="chore-group overdue">Missed</h3>
                  ${n.overdue.map(i=>this.renderChoreRow(i))}`:$}
            ${n.now.length?f`<h3 class="chore-group">To do</h3>
                  ${n.now.map(i=>this.renderChoreRow(i))}`:$}
            ${n.done.length?f`<h3 class="chore-group">Done</h3>
                  ${n.done.map(i=>this.renderChoreRow(i))}`:$}
            ${n.later.map(i=>f`<h3 class="chore-group">${i.date===e.today?"Later today":ih(i.date,e.today)}</h3>
                ${i.chores.map(o=>this.renderChoreRow(o))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?f`<p class="chore-none">No chores this week.</p>`:$}
          </div>`}renderPointsLog(e,n){let i=Fs(e,n);return f`<div class="points-log">
      ${i.length?i.map(o=>f`<div class="log-row ${o.points?"":"nothing"}">
              ${o.icon?f`<span class="chore-icon" aria-hidden="true">${o.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${o.title}</span>
                <span class="chore-note">${tr(o,e)}</span>
              </span>
              <span class="log-pts">${o.points?`+${Xe(o.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=fr(e.templates,e.kids.map(o=>o.id),e.points?.default??1),i=this.plan?_e(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((o,r)=>{let a=i?.get(o.id)??pe(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Ce(o.name)}</span>${o.name} <strong>${Xe(n[o.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,i=n.kids,o=this.plan?_e(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(Xs).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${Ys(e.who,i,e.take_turns)} · ${qs(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${ua(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:$}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=i.findIndex(c=>c.id===l),h=o?.get(l)??pe(Math.max(0,d));return f`<span class="kid-dot" style="background:${h.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${is} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):$}
      ${e.templates.length?n.map(([i,o])=>{let r=e.templates.filter(a=>a.repeats===i);return r.length?f`<section class="manage-group" aria-label=${o}>
                  <h3 class="chore-group">${o}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:$}):f`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return f``;let i=n.kids,o=this.plan?_e(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(v=>v.id===e.template):void 0,l=Gs(e),d=(a?.problems??[]).filter(v=>v!=="who:"),h=(v,w,E,b=!1)=>f`<button type="button" class="choice ${b?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${E}>${w}</button>`,c=(v,w,E,b)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${b??$} ?disabled=${r} @click=${E}>${w}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??ln(v):ln(v)})},u=v=>{let w=e.who.includes(v)?e.who.filter(E=>E!==v):i.filter(E=>E.id===v||e.who.includes(E.id)).map(E=>E.id);this.changeDraft({who:w})},g;if(e.repeats==="school"){let v=e.days===bt?new Set:e.days===""?new Set([0,1,2,3,4]):an(e.days)??new Set,w=E=>{let b=new Set(v);b.has(E)?b.delete(E):b.add(E),this.changeDraft({days:b.size===5?"":b.size?Ks(b):bt})};g=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${gt.slice(0,5).map((E,b)=>c(v.has(b),E.slice(0,2),()=>w(b),E))}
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
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),w=/^\d+$/.test(v)?Number(v):null,E=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&w===null;g=f`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${E?4:3}, minmax(0, 1fr))">
          ${h(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${h(w!==null,"On a date",()=>this.changeDraft({days:String(w??1)}))}
          ${h(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${E?h(!0,v,()=>{}):$}
        </div>
        ${w!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||w<=1} @click=${()=>this.changeDraft({days:String(w-1)})}>−</button>
                <span class="arrive-value">${Vs(w)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||w>=31} @click=${()=>this.changeDraft({days:String(w+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":E?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")g=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",w=e.days===bt?new Set:v?new Set:an(e.days)??new Set,E=b=>{let y=new Set(w);y.has(b)?y.delete(b):y.add(b),this.changeDraft({days:y.size?Ks(y)||"Mon-Sun":bt})};g=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${h(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${h(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${gt.map((b,y)=>c(w.has(y),b.slice(0,2),()=>E(y),b))}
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
          <span class="ed-meta">${e.who.length?Ys(e.who,i,e.take_turns):"Nobody yet"} · ${e.days===bt?"No days picked":qs(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(Xs).join(". ")}. Saving fixes it.</p>`:$}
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
          ${aa.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!aa.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):$}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${th}
              @emoji-click=${v=>{let w=v.detail.unicode;w&&this.changeDraft({icon:w}),this.iconMore=!1}}
            ></emoji-picker>`:$}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${i.map((v,w)=>{let E=o?.get(v.id)??pe(w),b=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${E.color};--rgb:${E.rgb}" aria-pressed=${b?"true":"false"} ?disabled=${r} @click=${()=>u(v.id)}>
              <span class="avatar" aria-hidden="true">${Ce(v.name)}</span>${v.name}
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
      ${g}
      ${e.repeats==="school"?$:f`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${oh(e.repeats,e.every)}</span>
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
          @input=${v=>{let w=v.target,E=pr(w.value);w.value=E===null?"":String(E),this.changeDraft({points:E})}}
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
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return f``;let i=e.busy,o=h=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...h})},r=h=>o({kids:e.kids.includes(h)?e.kids.filter(c=>c!==h):[...e.kids,h]}),a=n.kids.filter(h=>dn(h,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Be(e.date)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${i} @click=${()=>this.menuEdit=null}>Cancel</button>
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
          ?disabled=${i}
          @input=${h=>o({dish:h.target.value})}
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
          ?disabled=${i}
          @input=${h=>o({details:h.target.value})}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${a.map(h=>{let c=this.kidColorOf(h.id),p=e.kids.includes(h.id);return f`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${p?"true":"false"} ?disabled=${i} @click=${()=>r(h.id)}>
              <span class="avatar" aria-hidden="true">${Ce(h.name)}</span>${h.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?f`<button type="button" class="chip clear remove" ?disabled=${i||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:$}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${i||!!d} @click=${()=>void this.saveMenu()}>
          ${i?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return f``;if(this.choreDone(e))return this.renderDoneChore(e,n);let i=n.people?.length?n.people:n.kids.map(c=>({...c,role:"kid"})),o=n.kids.findIndex(c=>c.id===e.kid),r=n.kids[o],a=this.plan?_e(this.plan):void 0,l=a?.get(e.kid)??pe(Math.max(0,o)),d=i.filter(c=>c.id!==e.kid),h=c=>{let p=n.kids.findIndex(u=>u.id===c.id);return p>=0?(a?.get(c.id)??pe(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Gn(e,n.today,n.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Ce(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?f`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?f`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${h(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Ce(c.name)}</span>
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
    `}renderDoneChore(e,n){let i=n.kids.find(l=>l.id===e.kid),o=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Gn(e,n.today,n.time_zone)}${o?` · by ${o}`:""}`,a=!Ot(e.state)&&e.earned!=null?` · ${ua(e.earned)}`:"";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${i?.name??""} · ${r}${a}</span>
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
    </div>`}ownHint(e,n){let i=Dt(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${W(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${W(n.start)} to ${W(n.end)}. ${r}, around ${i}’s other trips. Errands go alone.`}let o=n.along.map(r=>ce(e).includes(r)?be(e,r):ke(e,r));return`${i} drives there and back${o.length?`, with ${Rt(o)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return f``;let{day:i,event:o}=n,r=ce(e),a=Wi(e,o),l=Dt(e,o),d=!!this.pending,h=R=>this.pending?.key===R?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let R of e.days)for(let G of R.events)for(let m of[G.drop,G.pick])m&&m!=="none"&&!r.includes(m)&&!c.some(S=>S.toLowerCase()===m.toLowerCase())&&c.push(m);let p=new Set(e.days.flatMap(R=>R.events.filter(G=>G.title===o.title).flatMap(G=>[G.drop,G.pick].map(m=>(m??"").toLowerCase()))));c.sort((R,G)=>Number(p.has(G.toLowerCase()))-Number(p.has(R.toLowerCase())));let u=R=>{if(!o.sides.includes(R))return $;let G=h(R)??h("both"),m=R==="drop"?o.drop:o.pick,S=G!==void 0?String(G):o.no_ride_unless_named&&m==="none"?"":m,F=S===""&&!(G===void 0&&o.no_ride_unless_named),A=S&&S!=="none"&&!r.includes(S)?S:"",H=j=>{this.otherOpen=null,this.setRide(o,R,S===j?"":j,r)},M=[...r.map(j=>[j,Is(e,j)]),["none","Not needed"]],J=`${o.id}|${R}`,ee=this.otherOpen===J;return f`<div class="field ride-box">
        <span class="field-label">${R==="drop"?"Drop-off":"Pick-up"} ${F?f`<span class="nobody">· nobody yet</span>`:$}</span>
        <div role="group" aria-label=${R==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${M.length+1}, minmax(0, 1fr))">
          ${M.map(([j,Me])=>f`<button type="button" class="choice" aria-pressed=${S===j?"true":"false"} ?disabled=${d} @click=${()=>H(j)}>
                ${Me}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${A?"true":"false"}
            aria-expanded=${ee?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=ee?null:J}
          >
            ${A||"Other"}
          </button>
        </div>
        ${ee?f`${c.length?f`<div role="group" aria-label=${R==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(j=>f`<button type="button" class="chip" aria-pressed=${S.toLowerCase()===j.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>H(j)}>
                    ${j}
                  </button>`)}
            </div>`:$}
        <input
          type="text"
          .value=${A&&!c.some(j=>j.toLowerCase()===A.toLowerCase())?A:""}
          ?disabled=${d}
          aria-label=${R==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${j=>{let Me=j.target.value.trim();Me&&Me!==S&&H(Me)}}
          @keydown=${j=>{j.key==="Enter"&&j.target.blur()}}
        />`:$}
        ${!b&&S!==""&&S!=="none"?g(R,S):$}
      </div>`},g=(R,G)=>{let m=h(`along-${R}`),S=m!==void 0?m:R==="pick"?o.pick_along??[]:o.along,F=new Set(i.events.filter(M=>M.event_id===o.event_id&&!M.own).map(M=>M.kid)),A=[...Te(e).filter(M=>M!==o.kid&&!F.has(M)),...r.filter(M=>M!==G)];return A.length?f`<div class="field-sub">
        <span class="field-label">${R==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${R==="pick"?"Coming home too. Anyone already there just gets in.":R==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${R==="drop"?"Riding along on the drop-off":R==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${A.map(M=>{let J=r.includes(M),ee=J?be(e,M):ke(e,M),j=J?Fe:_e(e).get(M)??pe(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${j.color};--rgb:${j.rgb}"
              aria-pressed=${S.includes(M)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(o,M,R)}
            >
              <span class="avatar ${J?"driver":""}" aria-hidden="true">${Ce(ee)}</span>${ee}
            </button>`})}
        </div>
      </div>`:$},v=r.includes(o.drop)?o.drop:r.includes(o.pick)?o.pick:"",w=o.drop===o.pick&&r.includes(o.drop),E=h("stay"),b=E!==void 0?!!E:o.stay&&w,y=h("along"),B=y!==void 0?y:o.along,V=o.own?[...Te(e),...r.filter(R=>R!==o.own)]:[],te=o.own!=null&&o.takes!=null,k=o.own!=null&&!te,P=h("takes"),x=P!==void 0?P:o.takes??null,C=h("arrive"),_=this.arriveDraft!==void 0?this.arriveDraft:C!==void 0?C:o.arrive_by,O=h("leave"),z=this.leaveDraft!==void 0?this.leaveDraft:O!==void 0?O:o.leave_by??null,Y=(R,G)=>{let m=R==="arrive",S=m?o.start:o.end,F=H=>()=>m?this.nudgeArrive(o,H):this.nudgeLeave(o,H),A=(H,M,J,ee)=>f`<button
          type="button"
          class="step"
          aria-label=${M}
          ?disabled=${d||ee}
          @pointerdown=${()=>this.startHold(F(H))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(F(H))}
        >
          ${J}
        </button>`;return f`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${m?"Arrive":"Leave"}</span>
          <span class="field-hint">${_n(G-S)}</span>
        </span>
        <span class="stepper">
          ${A(-5,"Five minutes earlier","−",!m&&G-5<=o.start)}
          <span class="arrive-value">${W(G)}</span>
          ${A(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${m?"Arrive on time":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>m?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},ne=o.sides.includes("pick")||o.own!=null,Z=_!=null||this.timesOpen.arrive,U=ne&&(z!=null||this.timesOpen.leave),se=R=>()=>{this.timesOpen={...this.timesOpen,[R]:!0}},we=()=>f`${Z?Y("arrive",_??o.start):$}
      ${U?Y("leave",z??o.end):$}
      ${!Z||!U&&ne?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${Z?$:f`<button type="button" class="chip" ?disabled=${d} @click=${se("arrive")}>Arrive early or late</button>`}
              ${!U&&ne?f`<button type="button" class="chip" ?disabled=${d} @click=${se("leave")}>Leave early or late</button>`:$}
            </div>
          </div>`:$}`,Le=o.sides.includes("drop")&&o.sides.includes("pick"),Ne=Le&&(b||this.stayDraft===o.id),We=()=>{let R=Le?f`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Ne?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,o.stay&&this.toggleStay(o,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Ne?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(o,!0,v):this.stayDraft=o.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:$;if(!Ne)return f`${R} ${u("drop")} ${u("pick")}`;let G=b&&w?o.drop:"";return f`${R}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${G?$:f`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(m=>f`<button
                type="button"
                class="choice"
                aria-pressed=${G===m?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(G===m||!this.backend)return;let S=this.backend;this.stayDraft=null,this.save("stay",!0,()=>S.setRide(o.id,"both",m,this.scope,!0))}}
              >
                ${be(e,m)}
              </button>`)}
          </div>
          ${G?g("both",G):$}
        </div>`},ie=[],Re=R=>R==="none"?"Not needed":Is(e,R),Ke=R=>r.includes(R)?be(e,R):ke(e,R),Tt=(R,G,m)=>{G===""&&!m.length||ie.push(`${R}: ${[G===""?"TBD":Re(G),...m.map(Ke)].join(", ")}`)},xe=R=>o.no_ride_unless_named&&R==="none"?"":R;o.own||Tt("Drop-off",xe(o.drop),o.along),o.own||Tt("Pick-up",xe(o.pick),o.pick_along??[]),!o.own&&o.stay&&ie.push("Stay: yes"),te&&ie.push(`Takes: ${o.takes} min`),o.own&&o.along.length&&ie.push(`Take along: ${o.along.map(Ke).join(", ")}`),o.arrive_by!=null&&o.arrive_by!==o.start&&ie.push(`Arrive: ${_n(o.arrive_by-o.start)}`),o.leave_by!=null&&o.leave_by!==o.end&&ie.push(`Leave: ${_n(o.leave_by-o.end)}`);let Ae=h("attending"),Se=Ae!==void 0?!!Ae:o.attending!==!1;o.attending===!1&&ie.splice(0,ie.length,"Attending: no");let T=tn(e,o);T&&ie.push(`From: ${T.feed_name}`);let D=this.renderAddedFrom(e,T),K=i.date===this.today().date?"":`${me(i.date)} · `,X=Kn(o),ae=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${o.title}</span>
          <span class="ed-meta">${K}${te?"any time ":""}${X}${o.place_name&&!o.place.startsWith("?")?` · ${o.place_name}`:""}</span>
          ${this.renderForLine(e,i,o)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(o.busy_only){let R=o.place_name&&o.place_name!==o.title?o.place_name:"",G=o.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":o.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${ae}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
        ${R?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${R}</span></div>`:$}
        <p class="field-hint">
          ${Se?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${G}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(o,!Se)}>
          ${Se?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${o.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${o.problems.join("; ")}</p>`:$}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...o.attending===!1?["Attending: no"]:[],...T?[`From: ${T.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${D}`}return o.where==="home"?f`${ae}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${D}`:f`
      ${ae}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
      ${o.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${me(i.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:$}
      ${Se?f`${o.where==="anywhere"?f`<p class="field-hint">
                  ${o.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:$}
            ${o.own?f`<p class="field-hint">${this.ownHint(e,o)}</p>`:We()}
      ${o.own?f`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${W(o.start)}–${W(o.end)}`:"At its set time"}</span>
            </span>
            ${x!=null?f`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||x<=5} @click=${()=>this.setTakes(o,Math.max(5,x-5))}>−</button>
                  <span class="arrive-value">${x} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||x+5>o.end-o.start} @click=${()=>this.setTakes(o,x+5)}>+</button>
                </span>`:$}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(o,x!=null?null:Math.min(10,Math.max(5,o.end-o.start)))}>
            ${x!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:$}
      ${k&&V.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${V.map(R=>f`<button type="button" class="chip" aria-pressed=${B.includes(R)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(o,R)}>
                  ${r.includes(R)?be(e,R):ke(e,R)}
                </button>`)}
            </div>
          </div>`:$}
      ${te?$:we()}
`:f`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(o,!Se)}>
        ${Se?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${o.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${o.problems.join("; ")}</p>`:$}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${ie.length?ie.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${Se&&!o.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:$}
      ${D}
    `}renderAddedFrom(e,n){if(!n)return $;let i=e.outside?.feeds.find(l=>l.id===n.feed),o=i?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${i?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${o>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${o}`:`Remove all ${o} added from ${n.feed_name}`}
          </button>`:$}
    </div>`}};mn.styles=kr,mn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",mn);function hh(s,t){let i=Math.max(1,Math.round(s/14)),o=s/i,r=[],a=[];for(let d=0;d<=i;d++){let h=+(d*o).toFixed(1);r.push(`${h},${d%2?5:0}`),a.push(`${h},${t-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${he`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function ha(s,t){return t===!1?!mt(s):t===!0?mt(s)&&!Ot(s.state):s.state===t}function uh(s){return`${s} ${s===1?"chore":"chores"} done`}function ua(s){return`${Xe(s)} ${s===1?"point":"points"}`}function ph(){let s=[document];for(let t of document.querySelectorAll("*"))t.shadowRoot&&s.push(t.shadowRoot);return s}function ga(s=3e3){let t=new CSSStyleSheet;t.replaceSync("*, *::before, *::after { cursor: none !important; }"),t.disabled=!0;let e,n=o=>{if(o)for(let r of ph())r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,t]);t.disabled=!o},i=o=>{if(clearTimeout(e),o.pointerType==="touch"){n(!0);return}n(!1),e=setTimeout(()=>n(!0),s)};window.addEventListener("pointermove",i,{passive:!0}),window.addEventListener("pointerdown",i,{passive:!0}),e=setTimeout(()=>n(!0),s)}function ma(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function ba(s,t,e){if(!t)return()=>{};let n=e.everyMs??6e5,i=e.retryMs??3e4,o=e.idleMs??12e4,r=null,a=null,l=0,d=!1,h=g=>{if(d||a)return;let v=e.idleFor();if(v>=o){e.reload(g);return}a=setTimeout(()=>{a=null,h(g)},o-v)},c=async()=>{try{let g=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=g["kiosk.js"];!d&&v&&v!==t&&h(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},i)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let u=setInterval(()=>void c(),n);return()=>{d=!0,clearInterval(u),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function va(s,t=6e4,e=15e3){let n=null,i=setInterval(()=>{if(!s.connected||n)return;let o=!1;n=setTimeout(()=>{n=null,!o&&s.connected&&s.reconnect(!0)},e);let r=()=>{o=!0,n&&clearTimeout(n),n=null};s.ping().then(r,r)},t);return()=>{clearInterval(i),n&&clearTimeout(n),n=null}}var ya=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],xa=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function wa(s,t,e,n){let i=Math.max(0,Math.min(t,s.length)),o=Math.max(i,Math.min(e,s.length));return{value:s.slice(0,i)+n+s.slice(o),caret:i+n.length}}function $a(s,t,e){let n=Math.max(0,Math.min(t,s.length)),i=Math.max(n,Math.min(e,s.length));if(n!==i)return{value:s.slice(0,n)+s.slice(i),caret:n};if(n===0)return{value:s,caret:0};let o=Array.from(s.slice(0,n));o.pop();let r=o.join("");return{value:r+s.slice(n),caret:r.length}}function ka(s,t){return t===0||/\s$/.test(s.slice(0,t))}var fh=new Set(["text","search","email","url","tel","number","password"]);function Ta(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&fh.has(s.type)&&!s.readOnly&&!s.disabled}var gh={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},mh={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},bn=class extends Oe{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=n=>n.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let n=e.selectionStart,i=e.selectionEnd;if(n!==null&&i!==null)return[n,i]}catch{}return[e.value.length,e.value.length]}apply(e,n,i){e.value=n;try{e.setSelectionRange(i,i)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=ka(this.field.value,e)}press(e){let n=this.field;if(n){switch(e){case"hide":n.blur();return;case"done":this.commit(),n.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),n.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[i,o]=this.selection(n),r=$a(n.value,i,o);this.apply(n,r.value,r.caret);break}default:{let i=e==="space"?" ":this.shift?e.toUpperCase():e,[o,r]=this.selection(n),a=wa(n.value,o,r,i);this.apply(n,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let n=e.length>1,i=e==="layout"?this.layout==="letters"?"123":"ABC":gh[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":n?"wide":""}
      aria-label=${mh[e]??i}
      aria-pressed=${e==="shift"?String(this.shift):$}
      @click=${()=>this.press(e)}
    >
      ${i}
    </button>`}render(){let e=this.layout==="letters"?ya:xa;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(n=>f`<div class="row">${n.map(i=>this.key(i))}</div>`)}
      </div>`}};bn.styles=at`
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
  `,bn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",bn);function bh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function _a(s){let t=new WeakSet,e=r=>{let a=r.composedPath();o(a);let l=a[0];Ta(l)&&s.attach(l)},n=()=>{setTimeout(()=>{let r=bh();!s.target||r===s.target||(Ta(r)?s.attach(r):s.detach())},0)},i=r=>{t.has(r)||(t.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",n))},o=r=>{for(let a of r)a instanceof ShadowRoot&&i(a)};i(document),document.addEventListener("pointerdown",r=>o(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var $o="mydashlight",vh=`/api/${$o}/pair`,yh=`/api/${$o}/pair/poll`,ko=`/${$o}`,To="pair";function Ea(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Ca(s,t){return`${s}${ko}?${To}=${encodeURIComponent(t)}`}function xh(s,t,e=Date.now()){return{hassUrl:s,clientId:t.client_id,access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in,expires:e+t.expires_in*1e3}}var kt=class extends Error{constructor(t,e=!1){super(t),this.busy=e}};async function Pa(s=fetch){let t=await s(vh,{method:"POST",cache:"no-store"});if(t.status===429)throw new kt("Too many screens are asking to pair right now.",!0);if(!t.ok)throw new kt(`Home Assistant answered ${t.status}.`);return await t.json()}async function Aa(s,t,e=fetch){let n=await e(yh,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(n.status===404)return{status:"expired"};if(!n.ok)throw new kt(`Home Assistant answered ${n.status}.`);let i=await n.json();return i.status==="paired"&&i.auth?{status:"paired",auth:xh(t,i.auth)}:{status:"pending"}}var Ft=function(s,t){let i=s,o=vn[t],r=null,a=0,l=null,d=[],h={},c=function(k,P){a=i*4+17,r=(function(x){let C=new Array(x);for(let _=0;_<x;_+=1){C[_]=new Array(x);for(let O=0;O<x;O+=1)C[_][O]=null}return C})(a),p(0,0),p(a-7,0),p(0,a-7),v(),g(),E(k,P),i>=7&&w(k),l==null&&(l=B(i,o,d)),b(l,P)},p=function(k,P){for(let x=-1;x<=7;x+=1)if(!(k+x<=-1||a<=k+x))for(let C=-1;C<=7;C+=1)P+C<=-1||a<=P+C||(0<=x&&x<=6&&(C==0||C==6)||0<=C&&C<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=C&&C<=4?r[k+x][P+C]=!0:r[k+x][P+C]=!1)},u=function(){let k=0,P=0;for(let x=0;x<8;x+=1){c(!0,x);let C=ot.getLostPoint(h);(x==0||k>C)&&(k=C,P=x)}return P},g=function(){for(let k=8;k<a-8;k+=1)r[k][6]==null&&(r[k][6]=k%2==0);for(let k=8;k<a-8;k+=1)r[6][k]==null&&(r[6][k]=k%2==0)},v=function(){let k=ot.getPatternPosition(i);for(let P=0;P<k.length;P+=1)for(let x=0;x<k.length;x+=1){let C=k[P],_=k[x];if(r[C][_]==null)for(let O=-2;O<=2;O+=1)for(let z=-2;z<=2;z+=1)O==-2||O==2||z==-2||z==2||O==0&&z==0?r[C+O][_+z]=!0:r[C+O][_+z]=!1}},w=function(k){let P=ot.getBCHTypeNumber(i);for(let x=0;x<18;x+=1){let C=!k&&(P>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=C}for(let x=0;x<18;x+=1){let C=!k&&(P>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=C}},E=function(k,P){let x=o<<3|P,C=ot.getBCHTypeInfo(x);for(let _=0;_<15;_+=1){let O=!k&&(C>>_&1)==1;_<6?r[_][8]=O:_<8?r[_+1][8]=O:r[a-15+_][8]=O}for(let _=0;_<15;_+=1){let O=!k&&(C>>_&1)==1;_<8?r[8][a-_-1]=O:_<9?r[8][15-_-1+1]=O:r[8][15-_-1]=O}r[a-8][8]=!k},b=function(k,P){let x=-1,C=a-1,_=7,O=0,z=ot.getMaskFunction(P);for(let Y=a-1;Y>0;Y-=2)for(Y==6&&(Y-=1);;){for(let ne=0;ne<2;ne+=1)if(r[C][Y-ne]==null){let Z=!1;O<k.length&&(Z=(k[O]>>>_&1)==1),z(C,Y-ne)&&(Z=!Z),r[C][Y-ne]=Z,_-=1,_==-1&&(O+=1,_=7)}if(C+=x,C<0||a<=C){C-=x,x=-x;break}}},y=function(k,P){let x=0,C=0,_=0,O=new Array(P.length),z=new Array(P.length);for(let U=0;U<P.length;U+=1){let se=P[U].dataCount,we=P[U].totalCount-se;C=Math.max(C,se),_=Math.max(_,we),O[U]=new Array(se);for(let ie=0;ie<O[U].length;ie+=1)O[U][ie]=255&k.getBuffer()[ie+x];x+=se;let Le=ot.getErrorCorrectPolynomial(we),We=yn(O[U],Le.getLength()-1).mod(Le);z[U]=new Array(Le.getLength()-1);for(let ie=0;ie<z[U].length;ie+=1){let Re=ie+We.getLength()-z[U].length;z[U][ie]=Re>=0?We.getAt(Re):0}}let Y=0;for(let U=0;U<P.length;U+=1)Y+=P[U].totalCount;let ne=new Array(Y),Z=0;for(let U=0;U<C;U+=1)for(let se=0;se<P.length;se+=1)U<O[se].length&&(ne[Z]=O[se][U],Z+=1);for(let U=0;U<_;U+=1)for(let se=0;se<P.length;se+=1)U<z[se].length&&(ne[Z]=z[se][U],Z+=1);return ne},B=function(k,P,x){let C=Ma.getRSBlocks(k,P),_=Sa();for(let z=0;z<x.length;z+=1){let Y=x[z];_.put(Y.getMode(),4),_.put(Y.getLength(),ot.getLengthInBits(Y.getMode(),k)),Y.write(_)}let O=0;for(let z=0;z<C.length;z+=1)O+=C[z].dataCount;if(_.getLengthInBits()>O*8)throw"code length overflow. ("+_.getLengthInBits()+">"+O*8+")";for(_.getLengthInBits()+4<=O*8&&_.put(0,4);_.getLengthInBits()%8!=0;)_.putBit(!1);for(;!(_.getLengthInBits()>=O*8||(_.put(236,8),_.getLengthInBits()>=O*8));)_.put(17,8);return y(_,C)};h.addData=function(k,P){P=P||"Byte";let x=null;switch(P){case"Numeric":x=wh(k);break;case"Alphanumeric":x=$h(k);break;case"Byte":x=kh(k);break;case"Kanji":x=Th(k);break;default:throw"mode:"+P}d.push(x),l=null},h.isDark=function(k,P){if(k<0||a<=k||P<0||a<=P)throw k+","+P;return r[k][P]},h.getModuleCount=function(){return a},h.make=function(){if(i<1){let k=1;for(;k<40;k++){let P=Ma.getRSBlocks(k,o),x=Sa();for(let _=0;_<d.length;_++){let O=d[_];x.put(O.getMode(),4),x.put(O.getLength(),ot.getLengthInBits(O.getMode(),k)),O.write(x)}let C=0;for(let _=0;_<P.length;_++)C+=P[_].dataCount;if(x.getLengthInBits()<=C*8)break}i=k}c(!1,u())},h.createTableTag=function(k,P){k=k||2,P=typeof P>"u"?k*4:P;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+P+"px;",x+='">',x+="<tbody>";for(let C=0;C<h.getModuleCount();C+=1){x+="<tr>";for(let _=0;_<h.getModuleCount();_+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+k+"px;",x+=" height: "+k+"px;",x+=" background-color: ",x+=h.isDark(C,_)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(k,P,x,C){let _={};typeof arguments[0]=="object"&&(_=arguments[0],k=_.cellSize,P=_.margin,x=_.alt,C=_.title),k=k||2,P=typeof P>"u"?k*4:P,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,C=typeof C=="string"?{text:C}:C||{},C.text=C.text||null,C.id=C.text?C.id||"qrcode-title":null;let O=h.getModuleCount()*k+P*2,z,Y,ne,Z,U="",se;for(se="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=_.scalable?"":' width="'+O+'px" height="'+O+'px"',U+=' viewBox="0 0 '+O+" "+O+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=C.text||x.text?' role="img" aria-labelledby="'+V([C.id,x.id].join(" ").trim())+'"':"",U+=">",U+=C.text?'<title id="'+V(C.id)+'">'+V(C.text)+"</title>":"",U+=x.text?'<description id="'+V(x.id)+'">'+V(x.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',ne=0;ne<h.getModuleCount();ne+=1)for(Z=ne*k+P,z=0;z<h.getModuleCount();z+=1)h.isDark(ne,z)&&(Y=z*k+P,U+="M"+Y+","+Z+se);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(k,P){k=k||2,P=typeof P>"u"?k*4:P;let x=h.getModuleCount()*k+P*2,C=P,_=x-P;return Ph(x,x,function(O,z){if(C<=O&&O<_&&C<=z&&z<_){let Y=Math.floor((O-C)/k),ne=Math.floor((z-C)/k);return h.isDark(ne,Y)?0:1}else return 1})},h.createImgTag=function(k,P,x){k=k||2,P=typeof P>"u"?k*4:P;let C=h.getModuleCount()*k+P*2,_="";return _+="<img",_+=' src="',_+=h.createDataURL(k,P),_+='"',_+=' width="',_+=C,_+='"',_+=' height="',_+=C,_+='"',x&&(_+=' alt="',_+=V(x),_+='"'),_+="/>",_};let V=function(k){let P="";for(let x=0;x<k.length;x+=1){let C=k.charAt(x);switch(C){case"<":P+="&lt;";break;case">":P+="&gt;";break;case"&":P+="&amp;";break;case'"':P+="&quot;";break;default:P+=C;break}}return P},te=function(k){k=typeof k>"u"?2:k;let x=h.getModuleCount()*1+k*2,C=k,_=x-k,O,z,Y,ne,Z,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},se={"██":"▀","█ ":"▀"," █":" ","  ":" "},we="";for(O=0;O<x;O+=2){for(Y=Math.floor((O-C)/1),ne=Math.floor((O+1-C)/1),z=0;z<x;z+=1)Z="█",C<=z&&z<_&&C<=O&&O<_&&h.isDark(Y,Math.floor((z-C)/1))&&(Z=" "),C<=z&&z<_&&C<=O+1&&O+1<_&&h.isDark(ne,Math.floor((z-C)/1))?Z+=" ":Z+="█",we+=k<1&&O+1>=_?se[Z]:U[Z];we+=`
`}return x%2&&k>0?we.substring(0,we.length-x-1)+Array(x+1).join("▀"):we.substring(0,we.length-1)};return h.createASCII=function(k,P){if(k=k||1,k<2)return te(P);k-=1,P=typeof P>"u"?k*2:P;let x=h.getModuleCount()*k+P*2,C=P,_=x-P,O,z,Y,ne,Z=Array(k+1).join("██"),U=Array(k+1).join("  "),se="",we="";for(O=0;O<x;O+=1){for(Y=Math.floor((O-C)/k),we="",z=0;z<x;z+=1)ne=1,C<=z&&z<_&&C<=O&&O<_&&h.isDark(Y,Math.floor((z-C)/k))&&(ne=0),we+=ne?Z:U;for(Y=0;Y<k;Y+=1)se+=we+`
`}return se.substring(0,se.length-1)},h.renderTo2dContext=function(k,P){P=P||2;let x=h.getModuleCount();for(let C=0;C<x;C++)for(let _=0;_<x;_++)k.fillStyle=h.isDark(C,_)?"black":"white",k.fillRect(_*P,C*P,P,P)},h};Ft.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Ft.createStringToBytes=function(s,t){let e=(function(){let i=Eh(s),o=function(){let l=i.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=i.read();if(l==-1)break;let d=o(),h=o(),c=o(),p=String.fromCharCode(l<<8|d),u=h<<8|c;a[p]=u,r+=1}if(r!=t)throw r+" != "+t;return a})(),n=63;return function(i){let o=[];for(let r=0;r<i.length;r+=1){let a=i.charCodeAt(r);if(a<128)o.push(a);else{let l=e[i.charAt(r)];typeof l=="number"?(l&255)==l?o.push(l):(o.push(l>>>8),o.push(l&255)):o.push(n)}}return o}};var Pe={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},vn={L:1,M:0,Q:3,H:2},st={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ot=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},o=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return i.getBCHTypeInfo=function(r){let a=r<<10;for(;o(a)-o(t)>=0;)a^=t<<o(a)-o(t);return(r<<10|a)^n},i.getBCHTypeNumber=function(r){let a=r<<12;for(;o(a)-o(e)>=0;)a^=e<<o(a)-o(e);return r<<12|a},i.getPatternPosition=function(r){return s[r-1]},i.getMaskFunction=function(r){switch(r){case st.PATTERN000:return function(a,l){return(a+l)%2==0};case st.PATTERN001:return function(a,l){return a%2==0};case st.PATTERN010:return function(a,l){return l%3==0};case st.PATTERN011:return function(a,l){return(a+l)%3==0};case st.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case st.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case st.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case st.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},i.getErrorCorrectPolynomial=function(r){let a=yn([1],0);for(let l=0;l<r;l+=1)a=a.multiply(yn([1,it.gexp(l)],0));return a},i.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case Pe.MODE_NUMBER:return 10;case Pe.MODE_ALPHA_NUM:return 9;case Pe.MODE_8BIT_BYTE:return 8;case Pe.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case Pe.MODE_NUMBER:return 12;case Pe.MODE_ALPHA_NUM:return 11;case Pe.MODE_8BIT_BYTE:return 16;case Pe.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case Pe.MODE_NUMBER:return 14;case Pe.MODE_ALPHA_NUM:return 13;case Pe.MODE_8BIT_BYTE:return 16;case Pe.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},i.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let u=0,g=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let w=-1;w<=1;w+=1)p+w<0||a<=p+w||v==0&&w==0||g==r.isDark(c+v,p+w)&&(u+=1);u>5&&(l+=3+u-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let u=0;r.isDark(c,p)&&(u+=1),r.isDark(c+1,p)&&(u+=1),r.isDark(c,p+1)&&(u+=1),r.isDark(c+1,p+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let h=Math.abs(100*d/a/a-50)/5;return l+=h*10,l},i})(),it=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),yn=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let o=new Array(s.length-i+t);for(let r=0;r<s.length-i;r+=1)o[r]=s[r+i];return o})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let o=new Array(n.getLength()+i.getLength()-1);for(let r=0;r<n.getLength();r+=1)for(let a=0;a<i.getLength();a+=1)o[r+a]^=it.gexp(it.glog(n.getAt(r))+it.glog(i.getAt(a)));return yn(o,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let o=it.glog(n.getAt(0))-it.glog(i.getAt(0)),r=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)r[a]=n.getAt(a);for(let a=0;a<i.getLength();a+=1)r[a]^=it.gexp(it.glog(i.getAt(a))+o);return yn(r,0).mod(i)},n},Ma=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,o){let r={};return r.totalCount=i,r.dataCount=o,r},e={},n=function(i,o){switch(o){case vn.L:return s[(i-1)*4+0];case vn.M:return s[(i-1)*4+1];case vn.Q:return s[(i-1)*4+2];case vn.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,o){let r=n(i,o);if(typeof r>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+o;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let h=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let u=0;u<h;u+=1)l.push(t(c,p))}return l},e})(),Sa=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let o=0;o<i;o+=1)e.putBit((n>>>i-o-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},wh=function(s){let t=Pe.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(i(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(i(a.substring(l,l+1)),4):a.length-l==2&&r.put(i(a.substring(l,l+2)),7))};let i=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+o(r.charAt(l));return a},o=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return n},$h=function(s){let t=Pe.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let r=e,a=0;for(;a+1<r.length;)o.put(i(r.charAt(a))*45+i(r.charAt(a+1)),11),a+=2;a<r.length&&o.put(i(r.charAt(a)),6)};let i=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;if("A"<=o&&o<="Z")return o.charCodeAt(0)-65+10;switch(o){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+o}};return n},kh=function(s){let t=Pe.MODE_8BIT_BYTE,e=s,n=Ft.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(o){return n.length},i.write=function(o){for(let r=0;r<n.length;r+=1)o.put(n[r],8)},i},Th=function(s){let t=Pe.MODE_KANJI,e=s,n=Ft.stringToBytes;(function(r,a){let l=n(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let i=n(s),o={};return o.getMode=function(){return t},o.getLength=function(r){return~~(i.length/2)},o.write=function(r){let a=i,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},o},La=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let o=0;o<i;o+=1)t.writeByte(e[o+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},_h=function(){let s=0,t=0,e=0,n="",i={},o=function(a){n+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return i.writeByte=function(a){for(s=s<<8|a&255,t+=8,e+=1;t>=6;)o(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(o(s<<6-t),s=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},i.toString=function(){return n},i},Eh=function(s){let t=s,e=0,n=0,i=0,o={};o.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=t.charAt(e);if(e+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|r(l.charCodeAt(0)),i+=6}let a=n>>>i-8&255;return i-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return o},Ch=function(s,t){let e=s,n=t,i=new Array(s*t),o={};o.setPixel=function(d,h,c){i[h*e+d]=c},o.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(n),d.writeByte(0);let h=2,c=a(h);d.writeByte(h);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let h=d,c=0,p=0,u={};return u.write=function(g,v){if(g>>>v)throw"length over";for(;c+v>=8;)h.writeByte(255&(g<<c|p)),v-=8-c,g>>>=8-c,p=0,c=0;p=g<<c|p,c=c+v},u.flush=function(){c>0&&h.writeByte(p)},u},a=function(d){let h=1<<d,c=(1<<d)+1,p=d+1,u=l();for(let b=0;b<h;b+=1)u.add(String.fromCharCode(b));u.add(String.fromCharCode(h)),u.add(String.fromCharCode(c));let g=La(),v=r(g);v.write(h,p);let w=0,E=String.fromCharCode(i[w]);for(w+=1;w<i.length;){let b=String.fromCharCode(i[w]);w+=1,u.contains(E+b)?E=E+b:(v.write(u.indexOf(E),p),u.size()<4095&&(u.size()==1<<p&&(p+=1),u.add(E+b)),E=b)}return v.write(u.indexOf(E),p),v.write(c,p),v.flush(),g.toByteArray()},l=function(){let d={},h=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=h,h+=1},c.size=function(){return h},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return o},Ph=function(s,t,e){let n=Ch(s,t);for(let a=0;a<t;a+=1)for(let l=0;l<s;l+=1)n.setPixel(l,a,e(l,a));let i=La();n.write(i);let o=_h(),r=i.toByteArray();for(let a=0;a<r.length;a+=1)o.writeByte(r[a]);return o.flush(),"data:image/gif;base64,"+o},Da=Ft,kp=Ft.stringToBytes;function Ra(s){let t=Da(0,"M");t.addData(s),t.make();let e=t.getModuleCount(),n="";for(let i=0;i<e;i++)for(let o=0;o<e;o++)t.isDark(i,o)&&(n+=`M${o} ${i}h1v1h-1z`);return{size:e,d:n}}var Ah=1e4,xn=class extends Oe{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,n){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,n))}async newCode(){try{let e=await Pa();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof kt&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),Ah)}}async poll(e){let n=this.secret;if(n)try{let i=await Aa(n,location.origin);if(!this.running||n!==this.secret)return;if(this.problem=null,i.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:i.auth}));return}if(i.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return $;let{size:e,d:n}=Ra(Ca(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${he`<path d=${n} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return f`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?Ea(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${ko}?${To}</span> and type the code.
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
    </div>`}};xn.styles=at`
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
  `,xn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",xn);var _o="hassTokens";function Oa(){try{let s=localStorage.getItem(_o);return s?JSON.parse(s):null}catch{return null}}function Eo(s){try{s?localStorage.setItem(_o,JSON.stringify(s)):localStorage.removeItem(_o)}catch{}}function Mh(s){let t=document.getElementById("problem");t&&(t.hidden=!1,t.querySelector("p").textContent=s)}function Sh(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(t=>{let e=n=>{s.stop(),s.hidden=!0,t(n)};s.addEventListener("paired",n=>e(n.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function Lh(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let t=location.search.includes("auth_callback");if(!t&&!Oa()){let e=await Sh();e&&Eo(e)}try{let e=await Ko({hassUrl:location.origin,loadTokens:async()=>Oa(),saveTokens:Eo});t&&history.replaceState(null,"",location.pathname+Zs(location.search));let n=await Go({auth:e});s.backend=new Cn(n),va(n),ba(n,ma(import.meta.url),{reload:Dh,idleFor:()=>Date.now()-ja}),n.addEventListener("reconnect-error",(i,o)=>{o===2&&Ba()})}catch(e){if(e===2){Ba();return}Mh(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var ja=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>ja=Date.now(),{capture:!0,passive:!0});var Ia="mydashlight-reloaded-for";function Dh(s){try{if(sessionStorage.getItem(Ia)===s)return;sessionStorage.setItem(Ia,s)}catch{}location.reload()}function Ba(){Eo(null),location.replace(location.pathname+Zs(location.search))}var za=vt(location.search),Na=document.querySelector("mydashlight-keyboard");Na&&za.keyboard!==!1&&_a(Na);za.cursor!=="show"&&ga();Lh();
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
