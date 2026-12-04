var Wa=Object.defineProperty;var ds=(s,t)=>()=>(s&&(t=s(s=0)),t);var Ka=(s,t)=>{for(var e in t)Wa(s,e,{get:t[e],enumerable:!0})};function Qn(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function oo(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function _d(s,t){let e=new Set,n=[];for(let i of s){let o=t(i);e.has(o)||(e.add(o),n.push(i))}return n}function Pr(s){return _d(s,t=>t.unicode)}function Ed(s){function t(e,n,i){let o=n?s.createObjectStore(e,{keyPath:n}):s.createObjectStore(e);if(i)for(let[r,[a,l]]of Object.entries(i))o.createIndex(r,a,{multiEntry:l});return o}t(zt),t(wt,yd,{[Mr]:[vd,!0],[Lr]:[[xd,wd]],[Dr]:[$d,!0]}),t(lo,void 0,{[Sr]:[""]})}function Rr(s,t,e){e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function Cd(s){let t=await new Promise((e,n)=>{let i=indexedDB.open(s,md);ro[s]=i,i.onupgradeneeded=o=>{o.oldVersion<bd&&Ed(i.result)},Rr(e,n,i)});return t.onclose=()=>ho(s),t}function Pd(s){return es[s]||(es[s]=Cd(s)),es[s]}function Qe(s,t,e,n){return new Promise((i,o)=>{let r=s.transaction(t,e,{durability:"relaxed"}),a=typeof t=="string"?r.objectStore(t):t.map(d=>r.objectStore(d)),l;n(a,r,d=>{l=d}),r.oncomplete=()=>i(l),r.onerror=()=>o(r.error)})}function ho(s){let t=ro[s],e=t&&t.result;if(e){e.close();let n=ns[s];if(n)for(let i of n)i()}delete ro[s],delete es[s],delete ns[s]}function Ad(s){return new Promise((t,e)=>{ho(s);let n=indexedDB.deleteDatabase(s);Rr(t,e,n)})}function Md(s,t){let e=ns[s];e||(e=ns[s]=[]),e.push(t)}function jt(s){return s.split(/[\s_]+/).map(t=>!t.match(/\w/)||Sd.has(t)?t.toLowerCase():t.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Or(s){return s.filter(Boolean).map(t=>t.toLowerCase()).filter(t=>t.length>=Ld)}function Dd(s){return s.map(({annotation:e,emoticon:n,group:i,order:o,shortcodes:r,skins:a,tags:l,emoji:d,version:u})=>{let c=[...new Set(Or([...(r||[]).map(jt).flat(),...(l||[]).map(jt).flat(),...jt(e),n]))].sort(),p={annotation:e,group:i,order:o,tags:l,tokens:c,unicode:d,version:u};if(n&&(p.emoticon=n),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:h,emoji:g,version:v}of a)p.skinTones.push(h),p.skinUnicodes.push(g),p.skinVersions.push(v)}return p})}function Ir(s,t,e,n){s[t](e).onsuccess=i=>n&&n(i.target.result)}function xt(s,t,e){Ir(s,"get",t,e)}function Br(s,t,e){Ir(s,"getAll",t,e)}function uo(s){s.commit&&s.commit()}function Rd(s,t){let e=s[0];for(let n=1;n<s.length;n++){let i=s[n];t(e)>t(i)&&(e=i)}return e}function Nr(s,t){let e=Rd(s,i=>i.length),n=[];for(let i of e)s.some(o=>o.findIndex(r=>t(r)===t(i))===-1)||n.push(i);return n}async function Od(s){return!await po(s,zt,ts)}async function Id(s,t,e){let[n,i]=await Promise.all([io,ts].map(o=>po(s,zt,o)));return n===e&&i===t}async function Bd(s,t){return Qe(s,wt,Ft,(n,i,o)=>{let r,a=()=>{n.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let u of d)if(r=u.unicode,t(u))return o(u);if(d.length<50)return o();a()}};a()})}async function jr(s,t,e,n){try{let i=Dd(t);await Qe(s,[wt,zt],co,([o,r],a)=>{let l,d,u=0;function c(){++u===2&&p()}function p(){if(!(l===n&&d===e)){o.clear();for(let h of i)o.put(h);r.put(n,io),r.put(e,ts),uo(a)}}xt(r,io,h=>{l=h,c()}),xt(r,ts,h=>{d=h,c()})})}finally{}}async function Nd(s,t){return Qe(s,wt,Ft,(e,n,i)=>{let o=IDBKeyRange.bound([t,0],[t+1,0],!1,!0);Br(e.index(Lr),o,i)})}async function zr(s,t){let e=Or(jt(t));return e.length?Qe(s,wt,Ft,(n,i,o)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=Nr(r,u=>u.unicode);o(d.sort((u,c)=>u.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let u=e[d],c=d===e.length-1?IDBKeyRange.bound(u,u+"￿",!1,!0):IDBKeyRange.only(u);Br(n.index(Mr),c,p=>{r.push(p),a()})}}):[]}async function jd(s,t){let e=await zr(s,t);return e.length?e.filter(n=>(n.shortcodes||[]).map(o=>o.toLowerCase()).includes(t.toLowerCase()))[0]||null:await Bd(s,i=>(i.shortcodes||[]).includes(t.toLowerCase()))||null}async function zd(s,t){return Qe(s,wt,Ft,(e,n,i)=>xt(e,t,o=>{if(o)return i(o);xt(e.index(Dr),t,r=>i(r||null))}))}function po(s,t,e){return Qe(s,t,Ft,(n,i,o)=>xt(n,e,o))}function Hd(s,t,e,n){return Qe(s,t,co,(i,o)=>{i.put(n,e),uo(o)})}function Fd(s,t){return Qe(s,lo,co,(e,n)=>xt(e,t,i=>{e.put((i||0)+1,t),uo(n)}))}function Ud(s,t,e){return e===0?[]:Qe(s,[lo,wt],Ft,([n,i],o,r)=>{let a=[];n.index(Sr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function u(h){if(a.push(h),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=t.byName(c);if(p)return u(p);xt(i,c,h=>{if(h)return u(h);d.continue()})}})}function Wd(s,t){let e=new Map;for(let i of s){let o=t(i);for(let r of o){let a=e;for(let d=0;d<r.length;d++){let u=r.charAt(d),c=a.get(u);c||(c=new Map,a.set(u,c)),a=c}let l=a.get(Zn);l||(l=[],a.set(Zn,l)),l.push(i)}}return(i,o)=>{let r=e;for(let d=0;d<i.length;d++){let u=i.charAt(d),c=r.get(u);if(c)r=c;else return[]}if(o)return r.get(Zn)||[];let a=[],l=[r];for(;l.length;){let u=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of u)c===Zn?a.push(...p):l.push(p)}return a}}function Gd(s){let t=s&&Array.isArray(s),e=t&&s.length&&(!s[0]||Kd.some(n=>!(n in s[0])));if(!t||e)throw new Error("Custom emojis are in the wrong format")}function Ar(s){Gd(s);let t=(p,h)=>p.name.toLowerCase()<h.name.toLowerCase()?-1:1,e=s.sort(t),i=Wd(s,p=>{let h=new Set;if(p.shortcodes)for(let g of p.shortcodes)for(let v of jt(g))h.add(v);return h}),o=p=>i(p,!0),r=p=>i(p,!1),a=p=>{let h=jt(p),g=h.map((v,w)=>(w<h.length-1?o:r)(v));return Nr(g,v=>v.name).sort(t)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let h of p.shortcodes||[])l.set(h.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function un(s){if(!s)return s;if(Vd&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let t=s.skinTones.length;s.skins=Array(t);for(let e=0;e<t;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Hr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function Yd(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||qd.some(t=>!(t in s[0])))throw new Error("Emoji data is in the wrong format")}function Fr(s,t){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+t+":  "+s.status)}async function Xd(s){let t=await fetch(s,{method:"HEAD"});Fr(t,s);let e=t.headers.get("etag");return Hr(e),e}async function ao(s){let t=await fetch(s);Fr(t,s);let e=t.headers.get("etag");Hr(e);let n=await t.json();return Yd(n),[e,n]}function Jd(s){for(var t="",e=new Uint8Array(s),n=e.byteLength,i=-1;++i<n;)t+=String.fromCharCode(e[i]);return t}function Qd(s){for(var t=s.length,e=new ArrayBuffer(t),n=new Uint8Array(e),i=-1;++i<t;)n[i]=s.charCodeAt(i);return e}async function Ur(s){let t=JSON.stringify(s),e=Qd(t),n=await crypto.subtle.digest("SHA-1",e),i=Jd(n);return btoa(i)}async function Zd(s,t){let e,n=await Xd(t);if(!n){let i=await ao(t);n=i[0],e=i[1],n||(n=await Ur(e))}await Id(s,t,n)||(e||(e=(await ao(t))[1]),await jr(s,e,t,n))}async function ec(s,t){let[e,n]=await ao(t);e||(e=await Ur(n)),await jr(s,n,t,e)}async function tc(s,t){try{await Zd(s,t)}catch(e){if(e.name!=="InvalidStateError")throw e}}var md,bd,wt,zt,lo,vd,Mr,yd,Sr,xd,wd,Lr,io,ts,Cr,Ft,co,Dr,$d,kd,Td,ro,es,ns,Sd,Ld,Zn,Kd,Vd,qd,Ht,fo=ds(()=>{md=1,bd=1,wt="emoji",zt="keyvalue",lo="favorites",vd="tokens",Mr="tokens",yd="unicode",Sr="count",xd="group",wd="order",Lr="group-order",io="eTag",ts="url",Cr="skinTone",Ft="readonly",co="readwrite",Dr="skinUnicodes",$d="skinUnicodes",kd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Td="en";ro={},es={},ns={};Sd=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);Ld=2;Zn="";Kd=["name","url"];Vd=typeof wrappedJSObject<"u";qd=["annotation","emoji","group","order","version"];Ht=class{constructor({dataSource:t=kd,locale:e=Td,customEmoji:n=[]}={}){this.dataSource=t,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Ar(n),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let t=this._db=await Pd(this._dbName);Md(this._dbName,this._clear);let e=this.dataSource;await Od(t)?await ec(t,e):this._lazyUpdate=tc(t,e)}async ready(){let t=async()=>(this._ready||(this._ready=this._init()),this._ready);await t(),this._db||await t()}async getEmojiByGroup(t){return oo(t),await this.ready(),Pr(await Nd(this._db,t)).map(un)}async getEmojiBySearchQuery(t){Qn(t),await this.ready();let e=this._custom.search(t),n=Pr(await zr(this._db,t)).map(un);return[...e,...n]}async getEmojiByShortcode(t){Qn(t),await this.ready();let e=this._custom.byShortcode(t);return e||un(await jd(this._db,t))}async getEmojiByUnicodeOrName(t){Qn(t),await this.ready();let e=this._custom.byName(t);return e||un(await zd(this._db,t))}async getPreferredSkinTone(){return await this.ready(),await po(this._db,zt,Cr)||0}async setPreferredSkinTone(t){return oo(t),await this.ready(),Hd(this._db,zt,Cr,t)}async incrementFavoriteEmojiCount(t){return Qn(t),await this.ready(),Fd(this._db,t)}async getTopFavoriteEmoji(t){return oo(t),await this.ready(),(await Ud(this._db,this._custom,t)).map(un)}set customEmoji(t){this._custom=Ar(t)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await ho(this._dbName)}async delete(){await this._shutdown(),await Ad(this._dbName)}}});function Kr(s){return s.unicode.includes("‍")}function cc(s){let t=Gr(s,"#000"),e=Gr(s,"#fff");return t&&e&&dc(t,e)}function hc(){let s=Object.entries(sc);try{for(let[t,e]of s)if(cc(t))return e}catch{}finally{}return s[0][1]}function bc(s,t){if(t===0)return s;let e=s.indexOf(fc);return e!==-1?s.substring(0,e)+String.fromCodePoint(gc+t-1)+s.substring(e):(s.endsWith(uc)&&(s=s.substring(0,s.length-1)),s+pc+String.fromCodePoint(mc+t-1))}function Ue(s){s.preventDefault(),s.stopPropagation()}function vo(s,t,e){return t+=s?-1:1,t<0?t=e.length-1:t>=e.length&&(t=0),t}function ta(s,t){let e=new Set,n=[];for(let i of s){let o=t(i);e.has(o)||(e.add(o),n.push(i))}return n}function vc(s,t){let e=n=>{let i={};for(let o of n)typeof o.tone=="number"&&o.version<=t&&(i[o.tone]=o.unicode);return i};return s.map(({unicode:n,skins:i,shortcodes:o,url:r,name:a,category:l,annotation:d})=>({unicode:n,name:a,shortcodes:o,url:r,category:l,annotation:d,id:n||a,skins:i&&e(i)}))}function xc(s,t,e){let n;yc?(n=new ResizeObserver(e),n.observe(s)):os(e),t.addEventListener("abort",()=>{n&&n.disconnect()})}function Vr(s){{let t=document.createRange();return t.selectNode(s.firstChild),t.getBoundingClientRect().width}}function qr(s,t,e){let n=Vr(t);if(!n){if(!$t){$t=e.cloneNode(!0);let i=getComputedStyle(e);for(let o of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])$t.style.setProperty(o,i.getPropertyValue(o),"important")}try{return document.body.appendChild($t),$t.firstChild.nodeValue=s,Vr($t)}finally{$t.remove()}}return n}function $c(s,t,e){let n=!0;for(let i of s){let o=e(i);if(!o)continue;typeof yo>"u"&&(yo=qr(wc,t,t));let a=qr(i.unicode,o,t)/1.8<yo;ko.set(i.unicode,a),a||(n=!1)}return n}function kc(s){return ta(s,t=>t)}function Tc(s){s&&(s.scrollTop=0)}function pn(s,t,e){let n=s.get(t);return n||(n=e(),s.set(t,n)),n}function Yr(s){return""+s}function _c(s){let t=document.createElement("template");return t.innerHTML=s,t}function Mc(s,t){Ac?s.replaceChildren(...t):(s.innerHTML="",s.append(...t))}function Sc(s,t){let e=s.firstChild,n=0;for(;e;){if(t[n]!==e)return!0;e=e.nextSibling,n++}return n!==t.length}function Lc(s,t){let{targetNode:e}=t,{targetParentNode:n}=t,i=!1;n?i=Sc(n,s):(i=!0,t.targetNode=void 0,t.targetParentNode=n=e.parentNode),i&&Mc(n,s)}function Dc(s,t){for(let e of t){let{targetNode:n,currentExpression:i,binding:{expressionIndex:o,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[o];if(i!==d)if(e.currentExpression=d,r)if(d===null)n.removeAttribute(r);else{let u=a+Yr(d)+l;n.setAttribute(r,u)}else{let u;Array.isArray(d)?Lc(d,e):d instanceof Element?(u=d,n.replaceWith(u)):n.nodeValue=Yr(d),u&&(e.targetNode=u)}}}function Rc(s){let t="",e=!1,n=!1,i=-1,o=new Map,r=[],a=0;for(let d=0,u=s.length;d<u;d++){let c=s[d];if(t+=c.slice(a),d===u-1)break;for(let m=0;m<c.length;m++)switch(c.charAt(m)){case"<":{c.charAt(m+1)==="/"?r.pop():(e=!0,r.push(++i));break}case">":{e=!1,n=!1;break}case"=":{n=!0;break}}let p=r[r.length-1],h=pn(o,p,()=>[]),g,v,w;if(n){let m=/(\S+)="?([^"=]*)$/.exec(c);g=m[1],v=m[2];let y=/^([^">]*)("?)/.exec(s[d+1]);w=y[1],t=t.slice(0,-1*m[0].length),a=y[0].length}else a=0;let E={attributeName:g,attributeValuePre:v,attributeValuePost:w,expressionIndex:d};h.push(E),!e&&!n&&(t+=" ")}return{template:_c(t),elementsToBindings:o}}function Xr(s,t,e){for(let n=0;n<s.length;n++){let i=s[n],o=i.attributeName?t:t.firstChild,r={binding:i,targetNode:o,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function Oc(s,t){let e=[],n;if(t.size===1&&(n=t.get(0)))Xr(n,s,e);else{let i=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),o=s,r=-1;do{let a=t.get(++r);a&&Xr(a,o,e)}while(o=i.nextNode())}return e}function Ic(s){let{template:t,elementsToBindings:e}=pn(Ec,s,()=>Rc(s)),n=t.cloneNode(!0).content.firstElementChild,i=Oc(n,e);return function(r){return Dc(r,i),n}}function Bc(s){let t=pn(Cc,s,()=>new Map),e=Pc;function n(o,...r){let a=pn(t,o,()=>new Map);return pn(a,e,()=>Ic(o))(r)}function i(o,r,a){return o.map((l,d)=>{let u=e;e=a(l);try{return r(l,d)}finally{e=u}})}return{map:i,html:n}}function Nc(s,t,e,n,i,o,r,a,l){let{labelWithSkin:d,titleForEmoji:u,unicodeWithSkin:c}=e,{html:p,map:h}=Bc(t);function g(m,y,N){return h(m,(q,ne)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?ne===t.activeSearchItem:null}" aria-label="${d(q,t.currentSkinTone)}" title="${u(q)}" class="${"emoji"+(y&&ne===t.activeSearchItem?" active":"")+(q.unicode?"":" custom-emoji")}" id="${`${N}-${q.id}`}" style="${q.unicode?null:`--custom-emoji-background: url(${JSON.stringify(q.url)})`}">${q.unicode?c(q,t.currentSkinTone):""}</button>`,q=>`${N}-${q.id}`)}let w=p`<section data-ref="rootElement" class="picker" aria-label="${t.i18n.regionLabel}" style="${t.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${t.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(t.searchMode&&t.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${t.activeSearchItemId?`emo-${t.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${t.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${t.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${t.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${t.skinTonePickerExpanded?"hide-focus":""}" aria-label="${t.skinToneButtonLabel}" title="${t.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${t.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${t.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${t.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${t.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${t.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${t.i18n.skinTonesLabel}" aria-activedescendant="skintone-${t.activeSkinTone}" aria-hidden="${!t.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${h(t.skinTones,(m,y)=>p`<div id="skintone-${y}" class="emoji ${y===t.activeSkinTone?"active":""}" aria-selected="${y===t.activeSkinTone}" role="option" title="${t.i18n.skinTones[y]}" aria-label="${t.i18n.skinTones[y]}">${m}</div>`,m=>m)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${t.groups.length},1fr)" aria-label="${t.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${h(t.groups,m=>p`<button role="tab" class="nav-button" aria-controls="tab-${m.id}" aria-label="${t.i18n.categories[m.name]}" aria-selected="${!t.searchMode&&t.currentGroup.id===m.id}" title="${t.i18n.categories[m.name]}" data-group-id="${m.id}"><div class="nav-emoji emoji">${m.emoji}</div></button>`,m=>m.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(t.isRtl?-1:1)*t.currentGroupIndex*100}%)"></div></div><div class="message ${t.message?"":"gone"}" role="alert" aria-live="polite">${t.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!t.databaseLoaded||t.message?"gone":""}" role="${t.searchMode?"region":"tabpanel"}" aria-label="${t.searchMode?t.i18n.searchResultsLabel:t.i18n.categories[t.currentGroup.name]}" id="${t.searchMode?null:`tab-${t.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${h(t.currentEmojisWithCategories,(m,y)=>p`<div><div id="menu-label-${y}" class="category ${t.currentEmojisWithCategories.length===1&&t.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${t.searchMode?t.i18n.searchResultsLabel:m.category?m.category:t.currentEmojisWithCategories.length>1?t.i18n.categories.custom:t.i18n.categories[t.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!t.searchMode&&t.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(m.emojis.length/t.numColumns)}`}" data-action="updateOnIntersection" role="${t.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${t.searchMode?"search-results":null}">${g(m.emojis,t.searchMode,"emo")}</div></div>`,m=>m.category)}</div></div><div class="favorites onscreen emoji-menu ${t.message?"gone":""}" role="menu" aria-label="${t.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(t.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,E=(m,y)=>{for(let N of s.querySelectorAll(`[${m}]`))y(N,N.getAttribute(m))};if(l){s.appendChild(w);for(let m of["click","focusout","input","keydown","keyup"])E(`data-on-${m}`,(y,N)=>{y.addEventListener(m,n[N])});E("data-ref",(m,y)=>{o[y]=m}),r.addEventListener("abort",()=>{s.removeChild(w)})}E("data-action",(m,y)=>{let N=a.get(y);N||a.set(y,N=new WeakSet),N.has(m)||(N.add(m),i[y](m))})}function jc(s){let t=!1,e,n=new Map,i=new Set,o,r=()=>{if(t)return;let d=[...i];i.clear();try{for(let u of d)u()}finally{o=!1,i.size&&(o=!0,is(r))}},a=new Proxy({},{get(d,u){if(e){let c=n.get(u);c||(c=new Set,n.set(u,c)),c.add(e)}return d[u]},set(d,u,c){if(d[u]!==c){d[u]=c;let p=n.get(u);if(p){for(let h of p)i.add(h);o||(o=!0,is(r))}}return!0}}),l=d=>{let u=()=>{let c=e;e=u;try{return d()}finally{e=c}};return u()};return s.addEventListener("abort",()=>{t=!0}),{state:a,createEffect:l}}function xo(s,t,e){if(s.length!==t.length)return!1;for(let n=0;n<s.length;n++)if(!e(s[n],t[n]))return!1;return!0}function zc(s,t,e){{let n=s.closest(".tabpanel"),i=Jr.get(n);i||(i=new IntersectionObserver(e,{root:n,rootMargin:"50% 0px 50% 0px",threshold:0}),Jr.set(n,i),t.addEventListener("abort",()=>{i.disconnect()})),i.observe(s)}}function Hc(s,t){let e={},n=new AbortController,i=n.signal,{state:o,createEffect:r}=jc(i),a=new Map;ss(o,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ss(o,t),ss(o,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:rc,isRtl:!1,currentGroupIndex:0,groups:go,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{o.currentGroup!==o.groups[o.currentGroupIndex]&&(o.currentGroup=o.groups[o.currentGroupIndex])});let l=T=>{s.getElementById(T).focus()},d=T=>s.getElementById(`emo-${T.id}`),u=(T,R)=>{e.rootElement.dispatchEvent(new CustomEvent(T,{detail:R,bubbles:!0,composed:!0}))},c=(T,R)=>T.id===R.id,p=(T,R)=>{let{category:K,emojis:J}=T,{category:ae,emojis:D}=R;return K!==ae?!1:xo(J,D,c)},h=T=>{xo(o.currentEmojis,T,c)||(o.currentEmojis=T)},g=T=>{o.searchMode!==T&&(o.searchMode=T)},v=T=>{xo(o.currentEmojisWithCategories,T,p)||(o.currentEmojisWithCategories=T)},w=(T,R)=>R&&T.skins&&T.skins[R]||T.unicode,y={labelWithSkin:(T,R)=>kc([T.name||w(T,R),T.annotation,...T.shortcodes||wo].filter(Boolean)).join(", "),titleForEmoji:T=>T.annotation||(T.shortcodes||wo).join(", "),unicodeWithSkin:w},N={onClickSkinToneButton:Ke,onEmojiClick:We,onNavClick:oe,onNavKeydown:$e,onSearchKeydown:F,onSkinToneOptionsClick:Re,onSkinToneOptionsFocusOut:Me,onSkinToneOptionsKeydown:_t,onSkinToneOptionsKeyup:we,onSearchInput:Se},q={calculateEmojiGridStyle:P,updateOnIntersection:x},ne=!0;r(()=>{Nc(s,o,y,N,q,e,i,a,ne),ne=!1}),o.emojiVersion||bo().then(T=>{T||(o.message=o.i18n.emojiUnsupportedMessage)}),r(()=>{async function T(){let R=!1,K=setTimeout(()=>{R=!0,o.message=o.i18n.loadingMessage},oc);try{await o.database.ready(),o.databaseLoaded=!0}catch(J){console.error(J),o.message=o.i18n.networkErrorMessage}finally{clearTimeout(K),R&&(R=!1,o.message="")}}o.database&&T()}),r(()=>{o.pickerStyle=`
      --num-groups: ${o.groups.length}; 
      --indicator-opacity: ${o.searchMode?0:1}; 
      --num-skintones: ${Wr};`}),r(()=>{o.customEmoji&&o.database&&k()}),r(()=>{o.customEmoji&&o.customEmoji.length?o.groups!==$o&&(o.groups=$o):o.groups!==go&&(o.currentGroupIndex&&o.currentGroupIndex--,o.groups=go)}),r(()=>{async function T(){o.databaseLoaded&&(o.currentSkinTone=await o.database.getPreferredSkinTone())}T()}),r(()=>{o.skinTones=Array(Wr).fill().map((T,R)=>bc(o.skinToneEmoji,R))}),r(()=>{o.skinToneButtonText=o.skinTones[o.currentSkinTone]}),r(()=>{o.skinToneButtonLabel=o.i18n.skinToneLabel.replace("{skinTone}",o.i18n.skinTones[o.currentSkinTone])}),r(()=>{async function T(){let{database:R}=o,K=(await Promise.all(ac.map(J=>R.getEmojiByUnicodeOrName(J)))).filter(Boolean);o.defaultFavoriteEmojis=K}o.databaseLoaded&&T()});function k(){let{customEmoji:T,database:R}=o,K=T||wo;R.customEmoji!==K&&(R.customEmoji=K)}r(()=>{async function T(){k();let{database:R,defaultFavoriteEmojis:K,numColumns:J}=o,ae=await R.getTopFavoriteEmoji(J),D=await X(ta([...ae,...K],V=>V.unicode||V.name).slice(0,J));o.currentFavorites=D}o.databaseLoaded&&o.defaultFavoriteEmojis&&T()});function P(T){xc(T,i,()=>{{let R=getComputedStyle(e.rootElement),K=parseInt(R.getPropertyValue("--num-columns"),10),J=R.getPropertyValue("direction")==="rtl";o.numColumns=K,o.isRtl=J}})}function x(T){zc(T,i,R=>{for(let{target:K,isIntersecting:J}of R)K.classList.toggle("onscreen",J)})}r(()=>{async function T(){let{searchText:R,currentGroup:K,databaseLoaded:J,customEmoji:ae}=o;if(!J)o.currentEmojis=[],o.searchMode=!1;else if(R.length>=nc){let D=await ee(R);o.searchText===R&&(h(D),g(!0))}else{let{id:D}=K;if(D!==-1||ae&&ae.length){let V=await se(D);o.currentGroup.id===D&&(h(V),g(!1))}}}T()});let C=()=>{os(()=>Tc(e.tabpanelElement))};r(()=>{let{currentEmojis:T,emojiVersion:R}=o,K=T.filter(J=>J.unicode).filter(J=>Kr(J)&&!ko.has(J.unicode));if(!R&&K.length)h(T),os(()=>_(K));else{let J=R?T:T.filter(O);h(J),C()}});function _(T){$c(T,e.baselineEmoji,d)?C():o.currentEmojis=[...o.currentEmojis]}function O(T){return!T.unicode||!Kr(T)||ko.get(T.unicode)}async function H(T){let R=o.emojiVersion||await bo();return T.filter(({version:K})=>!K||K<=R)}async function X(T){return vc(T,o.emojiVersion||await bo())}async function se(T){let R=T===-1?o.customEmoji:await o.database.getEmojiByGroup(T);return X(await H(R))}async function ee(T){return X(await H(await o.database.getEmojiBySearchQuery(T)))}r(()=>{}),r(()=>{function T(){let{searchMode:K,currentEmojis:J}=o;if(K)return[{category:"",emojis:J}];let ae=new Map;for(let D of J){let V=D.category||"",Z=ae.get(V);Z||(Z=[],ae.set(V,Z)),Z.push(D)}return[...ae.entries()].map(([D,V])=>({category:D,emojis:V})).sort((D,V)=>o.customCategorySorting(D.category,V.category))}let R=T();v(R)}),r(()=>{o.activeSearchItemId=o.activeSearchItem!==-1&&o.currentEmojis[o.activeSearchItem].id}),r(()=>{let{rawSearchText:T}=o;Zr(()=>{o.searchText=(T||"").trim(),o.activeSearchItem=-1})});function F(T){if(!o.searchMode||!o.currentEmojis.length)return;let R=K=>{Ue(T),o.activeSearchItem=vo(K,o.activeSearchItem,o.currentEmojis)};switch(T.key){case"ArrowDown":return R(!1);case"ArrowUp":return R(!0);case"Enter":if(o.activeSearchItem===-1)o.activeSearchItem=0;else return Ue(T),Ne(o.currentEmojis[o.activeSearchItem].id)}}function oe(T){let{target:R}=T,K=R.closest(".nav-button");if(!K)return;let J=parseInt(K.dataset.groupId,10);e.searchElement.value="",o.rawSearchText="",o.searchText="",o.activeSearchItem=-1,o.currentGroupIndex=o.groups.findIndex(ae=>ae.id===J)}function $e(T){let{target:R,key:K}=T,J=ae=>{ae&&(Ue(T),ae.focus())};switch(K){case"ArrowLeft":return J(R.previousElementSibling);case"ArrowRight":return J(R.nextElementSibling);case"Home":return J(R.parentElement.firstElementChild);case"End":return J(R.parentElement.lastElementChild)}}async function Le(T){let R=await o.database.getEmojiByUnicodeOrName(T),K=[...o.currentEmojis,...o.currentFavorites].find(ae=>ae.id===T),J=K.unicode&&w(K,o.currentSkinTone);return await o.database.incrementFavoriteEmojiCount(T),{emoji:R,skinTone:o.currentSkinTone,...J&&{unicode:J},...K.name&&{name:K.name}}}async function Ne(T){let R=Le(T);u("emoji-click-sync",R),u("emoji-click",await R)}function We(T){let{target:R}=T;if(!R.classList.contains("emoji"))return;Ue(T);let K=R.id.substring(4);Ne(K)}function re(T){o.currentSkinTone=T,o.skinTonePickerExpanded=!1,l("skintone-button"),u("skin-tone-change",{skinTone:T}),o.database.setPreferredSkinTone(T)}function Re(T){let{target:{id:R}}=T,K=R&&R.match(/^skintone-(\d)/);if(!K)return;Ue(T);let J=parseInt(K[1],10);re(J)}function Ke(T){o.skinTonePickerExpanded=!o.skinTonePickerExpanded,o.activeSkinTone=o.currentSkinTone,o.skinTonePickerExpanded&&(Ue(T),os(()=>l("skintone-list")))}r(()=>{o.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{o.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):o.skinTonePickerExpandedAfterAnimation=!1});function _t(T){if(!o.skinTonePickerExpanded)return;let R=async K=>{Ue(T),o.activeSkinTone=K};switch(T.key){case"ArrowUp":return R(vo(!0,o.activeSkinTone,o.skinTones));case"ArrowDown":return R(vo(!1,o.activeSkinTone,o.skinTones));case"Home":return R(0);case"End":return R(o.skinTones.length-1);case"Enter":return Ue(T),re(o.activeSkinTone);case"Escape":return Ue(T),o.skinTonePickerExpanded=!1,l("skintone-button")}}function we(T){if(o.skinTonePickerExpanded)switch(T.key){case" ":return Ue(T),re(o.activeSkinTone)}}async function Me(T){let{relatedTarget:R}=T;(!R||R.id!=="skintone-list")&&(o.skinTonePickerExpanded=!1)}function Se(T){o.rawSearchText=T.target.value}return{$set(T){ss(o,T)},$destroy(){n.abort()}}}function Qr(s){s instanceof kt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var $o,go,nc,Wr,Zr,sc,oc,ic,rc,ac,ea,lc,Gr,dc,mo,bo,ko,uc,pc,fc,gc,mc,os,yc,wc,yo,$t,Ec,Cc,Pc,Ac,is,Jr,wo,ss,Fc,Uc,Wc,Kc,na,Gc,kt,sa,oa=ds(()=>{fo();$o=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,t,e])=>({id:s,emoji:t,name:e})),go=$o.slice(1),nc=2,Wr=6,Zr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;sc={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},oc=1e3,ic="🖐️",rc=8,ac=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],ea='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',lc=(s,t)=>s<t?-1:s>t?1:0,Gr=(s,t)=>{let e=document.createElement("canvas");e.width=e.height=1;let n=e.getContext("2d",{willReadFrequently:!0});return n.textBaseline="top",n.font=`100px ${ea}`,n.fillStyle=t,n.scale(.01,.01),n.fillText(s,0,0),n.getImageData(0,0,1,1).data},dc=(s,t)=>{let e=[...s].join(","),n=[...t].join(",");return e===n&&!e.startsWith("0,0,0,")};bo=()=>(mo||(mo=new Promise(s=>Zr(()=>s(hc())))),mo),ko=new Map,uc="️",pc="\uD83C",fc="‍",gc=127995,mc=57339;os=requestAnimationFrame,yc=typeof ResizeObserver=="function";wc="😀";Ec=new WeakMap,Cc=new WeakMap,Pc=Symbol("un-keyed"),Ac="replaceChildren"in Element.prototype;is=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Jr=new WeakMap;wo=[],{assign:ss}=Object;Fc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Uc="en",Wc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Kc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',na=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Gc=`:host{--emoji-font-family:${ea}}`,kt=class extends HTMLElement{constructor(t){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=Kc+Gc,this.shadowRoot.appendChild(e),this._ctx={locale:Uc,dataSource:Fc,skinToneEmoji:ic,customCategorySorting:lc,customEmoji:null,i18n:Wc,emojiVersion:null,...t};for(let n of na)n!=="database"&&Object.prototype.hasOwnProperty.call(this,n)&&(this._ctx[n]=this[n],delete this[n]);this._dbFlush()}connectedCallback(){Qr(this),this._cmp||(this._cmp=Hc(this.shadowRoot,this._ctx))}disconnectedCallback(){Qr(this),is(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:t}=this._ctx;t.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(t,e,n){this._set(t.replace(/-([a-z])/g,(i,o)=>o.toUpperCase()),t==="emoji-version"?parseFloat(n):n)}_set(t,e){this._ctx[t]=e,this._cmp&&this._cmp.$set({[t]:e}),["locale","dataSource"].includes(t)&&this._dbFlush()}_dbCreate(){let{locale:t,dataSource:e,database:n}=this._ctx;(!n||n.locale!==t||n.dataSource!==e)&&this._set("database",new Ht({locale:t,dataSource:e}))}_dbFlush(){is(()=>this._dbCreate())}},sa={};for(let s of na)sa[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(t){if(s==="database")throw new Error("database is read-only");this._set(s,t)}};Object.defineProperties(kt.prototype,sa);customElements.get("emoji-picker")||customElements.define("emoji-picker",kt)});var ia={};Ka(ia,{Database:()=>Ht,Picker:()=>kt});var ra=ds(()=>{oa();fo()});function Oo(s){return{type:"auth",access_token:s}}function Io(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function Bo(s){let t={type:"subscribe_events"};return s&&(t.event_type=s),t}function cs(s){return{type:"unsubscribe_events",subscription:s}}function No(){return{type:"ping"}}function jo(s,t){return{type:"result",success:!1,error:{code:s,message:t}}}function Ho(s){let t={},e=s.split("&");for(let n=0;n<e.length;n++){let i=e[n].split("="),o=decodeURIComponent(i[0]),r=i.length>1?decodeURIComponent(i[1]):void 0;t[o]=r}return t}var Fo=(s,t,e,n)=>{let[i,o,r]=s.split(".",3);return Number(i)>t||Number(i)===t&&(n===void 0?Number(o)>=e:Number(o)>e)||n!==void 0&&Number(i)===t&&Number(o)===e&&Number(r)>=n};var Tn=!1,Va="auth_required",qa="auth_invalid",Ya="auth_ok";function Wo(s){if(!s.auth)throw 4;let t=s.auth,e=t.expired?t.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,n=t.wsUrl;Tn&&console.log("[Auth phase] Initializing",n);function i(o,r,a){Tn&&console.log("[Auth Phase] New connection",n);let l=new WebSocket(n),d=!1,u=()=>{if(l.removeEventListener("close",u),d){a(2);return}if(o===0){a(1);return}let h=o===-1?-1:o-1;setTimeout(()=>i(h,r,a),1e3)},c=async h=>{try{t.expired&&await(e||t.refreshAccessToken()),l.send(JSON.stringify(Oo(t.accessToken)))}catch(g){d=g===2,l.close()}},p=async h=>{let g=JSON.parse(h.data);switch(Tn&&console.log("[Auth phase] Received",g),g.type){case qa:d=!0,l.close();break;case Ya:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",u),l.removeEventListener("error",u),l.haVersion=g.ha_version,Fo(l.haVersion,2022,9)&&l.send(JSON.stringify(Io())),r(l);break;default:Tn&&g.type!==Va&&console.warn("[Auth phase] Unhandled message",g)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",u),l.addEventListener("error",u)}return new Promise((o,r)=>i(s.setupRetry,o,r))}var Gt=!1,_n=class{constructor(t,e){this._handleMessage=n=>{let i=JSON.parse(n.data);Array.isArray(i)||(i=[i]),i.forEach(o=>{Gt&&console.log("Received",o);let r=this.commands.get(o.id);switch(o.type){case"event":r?r.callback(o.event):(console.warn(`Received event for unknown subscription ${o.id}. Unsubscribing.`),this.sendMessagePromise(cs(o.id)).catch(a=>{Gt&&console.warn(` Error unsubsribing from unknown subscription ${o.id}`,a)}));break;case"result":r&&(o.success?(r.resolve(o.result),"subscribe"in r||this.commands.delete(o.id)):(r.reject(o.error),this.commands.delete(o.id)));break;case"pong":r?(r.resolve(),this.commands.delete(o.id)):console.warn(`Received unknown pong response ${o.id}`);break;default:Gt&&console.warn("Unhandled message",o)}})},this._handleClose=async()=>{let n=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,n.forEach(r=>{"subscribe"in r||r.reject(jo(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let i=Object.assign(Object.assign({},this.options),{setupRetry:0}),o=r=>{setTimeout(async()=>{if(!this.closeRequested){Gt&&console.log("Trying to reconnect");try{let a=await i.createSocket(i);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):o(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),o(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(t)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(t){this.socket=t,this.haVersion=t.haVersion,t.addEventListener("message",this._handleMessage),t.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(i=>{"subscribe"in i&&i.subscribe&&i.subscribe().then(o=>{i.unsubscribe=o,i.resolve()})}));let n=this._queuedMessages;if(n){this._queuedMessages=void 0;for(let i of n)i.resolve()}this.fireEvent("ready")}addEventListener(t,e){let n=this.eventListeners.get(t);n||(n=[],this.eventListeners.set(t,n)),n.push(e)}removeEventListener(t,e){let n=this.eventListeners.get(t);if(!n)return;let i=n.indexOf(e);i!==-1&&n.splice(i,1)}fireEvent(t,e){(this.eventListeners.get(t)||[]).forEach(n=>n(this,e))}suspendReconnectUntil(t){this.suspendReconnectPromise=t}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(t=!1){if(this.socket){if(!t){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(t,e){return this.subscribeMessage(t,Bo(e))}ping(){return this.sendMessagePromise(No())}sendMessage(t,e){if(!this.connected)throw 3;if(Gt&&console.log("Sending",t),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(t)});return}e||(e=this._genCmdId()),t.id=e,this.socket.send(JSON.stringify(t))}sendMessagePromise(t){return new Promise((e,n)=>{if(this._queuedMessages){this._queuedMessages.push({reject:n,resolve:async()=>{try{e(await this.sendMessagePromise(t))}catch(o){n(o)}}});return}let i=this._genCmdId();this.commands.set(i,{resolve:e,reject:n}),this.sendMessage(t,i)})}async subscribeMessage(t,e,n){if(this._queuedMessages&&await new Promise((o,r)=>{this._queuedMessages.push({resolve:o,reject:r})}),n?.preCheck&&!await n.preCheck())throw new Error("Pre-check failed");let i;return await new Promise((o,r)=>{let a=this._genCmdId();i={resolve:o,reject:r,callback:t,subscribe:n?.resubscribe!==!1?()=>this.subscribeMessage(t,e,n):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(cs(a)),this.commands.delete(a)}},this.commands.set(a,i);try{this.sendMessage(e,a)}catch{}}),()=>i.unsubscribe()}_genCmdId(){return++this.commandId}};var Xa=()=>`${location.protocol}//${location.host}/`,Ja=s=>s*1e3+Date.now();function Qa(){let{protocol:s,host:t,pathname:e,search:n}=location;return`${s}//${t}${e}${n}`}function Za(s,t,e,n){let i=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return t!==null&&(i+=`&client_id=${encodeURIComponent(t)}`),n&&(i+=`&state=${encodeURIComponent(n)}`),i}function el(s,t,e,n){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=Za(s,t,e,n)}async function Vo(s,t,e){let n=typeof location<"u"&&location;if(n&&n.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let i=new FormData;t!==null&&i.append("client_id",t),Object.keys(e).forEach(a=>{i.append(a,e[a])});let o=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:i});if(!o.ok)throw o.status===400||o.status===403?2:new Error("Unable to fetch tokens");let r=await o.json();return r.hassUrl=s,r.clientId=t,r.expires=Ja(r.expires_in),r}function Go(s,t,e){return Vo(s,t,{code:e,grant_type:"authorization_code"})}function tl(s){return btoa(JSON.stringify(s))}function nl(s){return JSON.parse(atob(s))}var hs=class{constructor(t,e){this.data=t,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let t=await Vo(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});t.refresh_token=this.data.refresh_token,this.data=t,this._saveTokens&&this._saveTokens(t)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let t=new FormData;t.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:t}),this._saveTokens&&this._saveTokens(null)}};async function qo(s={}){let t,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let n=s.clientId!==void 0?s.clientId:Xa(),i=s.limitHassInstance===!0;if(s.authCode&&e&&(t=await Go(e,n,s.authCode),s.saveTokens&&s.saveTokens(t)),!t){let o=Ho(location.search.substr(1));if("auth_callback"in o){let r=nl(o.state);if(i&&(r.hassUrl!==e||r.clientId!==n))throw 6;t=await Go(r.hassUrl,r.clientId,o.code),s.saveTokens&&s.saveTokens(t)}}if(!t&&s.loadTokens&&(t=await s.loadTokens()),t&&(e===void 0||t.hassUrl===e))return new hs(t,s.saveTokens);if(e===void 0)throw 4;return el(e,n,s.redirectUrl||Qa(),tl({hassUrl:e,clientId:n})),new Promise(()=>{})}async function Yo(s){let t=Object.assign({setupRetry:0,createSocket:Wo},s),e=await t.createSocket(t);return new _n(e,t)}function U(s){let t=Math.round(s),e=Math.floor(t/60),n=(t%60+60)%60;return`${((e+11)%12+12)%12+1}:${n<10?"0":""}${n}`}function Ve(s){let t=Math.floor(Math.round(s)/60)%24;return`${U(s)} ${t<12?"AM":"PM"}`}function Jo(s){let t=Math.floor(s/60)%24;return`${(t+11)%12+1} ${t<12?"AM":"PM"}`}function Pt(s){let t=Math.max(0,Math.round(s)),e=Math.floor(t/60),n=t%60;return e?n?`${e} hr ${n} min`:`${e} hr`:`${n} min`}function En(s){return s?`${Pt(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function us(s){let t=Math.floor(s/60)%24,e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var sl=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),ol=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),il=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),rl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Vt(s){return new Date(`${s}T12:00:00Z`)}function Be(s){let t=Vt(s);return`${sl.format(t)}, ${il.format(t)}`}function At(s){return rl.format(Vt(s))}function be(s){return ol.format(Vt(s))}function je(s,t){return Math.round((Vt(t).getTime()-Vt(s).getTime())/864e5)}function qt(s,t=new Date){let e=al(s);if(!e)return qt("UTC",t);let n=e.formatToParts(t),i=o=>n.find(r=>r.type===o)?.value??"0";return{date:`${i("year")}-${i("month")}-${i("day")}`,minutes:Number(i("hour"))*60+Number(i("minute"))}}var Xo=new Map;function al(s){let t=Xo.get(s);if(t!==void 0)return t;try{t=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{t=null}return Xo.set(s,t),t}function ps(s,t,e){let n=Math.floor((t.getTime()-s.getTime())/6e4);if(n<1)return"just now";if(n<60)return`${n} min ago`;let i=qt(e,s),o=qt(e,t).date;return i.date===o?`at ${Ve(i.minutes)}`:`on ${be(i.date)} at ${Ve(i.minutes)}`}var ce=class extends Error{constructor(t,e){super(e),this.code=t,this.name="BackendError"}};function ei(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function ti(s){let t=(s??"").trim(),e=i=>{let o=i.exec(t);return o?(t=t.slice(o[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:t||null}}var tt="mydashlight",ll=7,fs=3e4,Qo=3e4;function Cn(s){if(s instanceof ce)return s;if(s&&typeof s=="object"){let t=s;if(typeof t.message=="string")return new ce(String(t.code??"error"),t.message)}return typeof s=="number"?new ce("connection_lost","Lost the connection to Home Assistant."):new ce("error",String(s))}function Zo(s,t){return new Promise((e,n)=>{let i=setTimeout(()=>n(new ce("timeout","Home Assistant didn’t answer.")),t);s.then(o=>{clearTimeout(i),e(o)},o=>{clearTimeout(i),n(o)})})}var Yt=class{constructor(t,e,n,i){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=t,this.type=e,this.onMessage=n,this.onFailed=i,t.addEventListener?.("ready",this.onReady),t.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let t=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{t===this.gen&&(this.live=!0,this.onMessage(e))},{type:this.type},{resubscribe:!1}).then(e=>{if(t!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{t===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let t=this.unsub;this.dropped(),t&&t().catch(()=>{})}},Pn=class{constructor(t){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new ce("connection_lost","Lost the connection to Home Assistant."));this.conn=t}get live(){return this.rides?.live??!1}watch(t,e){let n={onPlan:t,onError:e};return this.listeners.add(n),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(n),this.listeners.size||this.stop()}}start(){this.refresh(),this.rides=new Yt(this.conn,`${tt}/rides/subscribe`,t=>{t.plan?this.emit(t.plan):this.fail(new ce("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},fs),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(t){for(let e of this.listeners)e.onError(t)}emit(t){for(let e of this.listeners)e.onPlan(t)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let t=await Zo(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_plan",service_data:{days:ll},return_response:!0}),Qo);this.emit(t.response)}catch(t){this.fail(Cn(t))}}async call(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e})}catch(n){throw Cn(n)}this.live||await this.refresh()}async ask(t,e){let n;try{n=await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e,return_response:!0})}catch(i){throw Cn(i)}return this.live||await this.refresh(),n.response}async addOutside(t,e,n,i,o){return(await this.ask("add_outside",{feed:t,item:e,people:n,title:i,alike:o}))?.added??0}async removeOutside(t){return(await this.ask("remove_outside",{feed:t}))?.removed??0}settleOutside(t,e){return this.call("settle_outside",{event:t,choice:e})}async answerOutside(t,e){return(await this.ask("answer_outside",{feed:t,add:e}))?.added??0}setRide(t,e,n,i,o){return this.call("set_ride",o===void 0?{event:t,side:e,driver:n,scope:i}:{event:t,side:e,driver:n,scope:i,stay:o})}setStay(t,e,n){return this.call("set_stay",{event:t,stay:e,scope:n})}setAttending(t,e,n){return this.call("set_attending",{event:t,attending:e,scope:n})}setArriveBy(t,e,n){return this.call("set_arrive_by",e==null?{event:t,scope:n}:{event:t,time:us(e),scope:n})}setLeaveBy(t,e,n){return this.call("set_leave_by",e==null?{event:t,scope:n}:{event:t,time:us(e),scope:n})}setTakeAlong(t,e,n,i="drop"){return this.call("set_take_along",{event:t,kids:e,scope:n,side:i})}setTakes(t,e,n){return this.call("set_takes",e==null?{event:t,scope:n}:{event:t,minutes:e,scope:n})}applySuggestion(t){return this.call("apply_suggestion",{suggestion:t})}setPeople(t,e,n,i,o){return this.call("set_people",{event:t,...e?{people:e}:{},...o!==void 0?{overnight:o}:{},scope:n,...i?{driver:i.driver,riders:i.riders,back_riders:i.backRiders}:{}})}watchChores(t){let e=!1,n=!1,i=async()=>{try{let a=await Zo(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_chores",service_data:{},return_response:!0}),Qo);if(e)return;n=!0,t(a.response??null)}catch{!e&&!n&&t(null)}},o=new Yt(this.conn,`${tt}/chores/subscribe`,a=>{e||(n=!0,t(a.chores))},()=>void i());o.open();let r=setInterval(()=>{o.live||o.open()},fs);return()=>{e=!0,clearInterval(r),o.close()}}watchLunch(t){let e=!1,n=!1,i=new Yt(this.conn,`${tt}/lunch/subscribe`,r=>{e||(n=!0,t(r.lunch))},()=>{!e&&!n&&t(null)});i.open();let o=setInterval(()=>{i.live||i.open()},fs);return()=>{e=!0,clearInterval(o),i.close()}}async setLunch(t,e,n){await this.choreCall("set_lunch",{kid:t,dates:e,lunch:n??"default"})}async setLunchMenu(t,e,n,i){await this.choreCall("set_lunch_menu",{kids:t,date:e,menu:n,details:i})}async setChoreDone(t,e,n,i){await this.choreCall("set_chore_done",{chore:t,done:e,...e&&n?{by:n}:{},...e&&i?{skip:i}:{}})}async saveChoreTemplate(t){await this.choreCall("save_chore_template",{...t})}async removeChoreTemplate(t){await this.choreCall("remove_chore_template",{template:t})}async choreCall(t,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:t,service_data:e})}catch(n){throw Cn(n)}}};var An=globalThis,Mn=An.ShadowRoot&&(An.ShadyCSS===void 0||An.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gs=Symbol(),ni=new WeakMap,Xt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==gs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Mn&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=ni.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ni.set(e,t))}return t}toString(){return this.cssText}},si=s=>new Xt(typeof s=="string"?s:s+"",void 0,gs),lt=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((n,i,o)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[o+1],s[0]);return new Xt(e,s,gs)},oi=(s,t)=>{if(Mn)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=An.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,s.appendChild(n)}},ms=Mn?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return si(e)})(s):s;var{is:dl,defineProperty:cl,getOwnPropertyDescriptor:hl,getOwnPropertyNames:ul,getOwnPropertySymbols:pl,getPrototypeOf:fl}=Object,Sn=globalThis,ii=Sn.trustedTypes,gl=ii?ii.emptyScript:"",ml=Sn.reactiveElementPolyfillSupport,Jt=(s,t)=>s,bs={toAttribute(s,t){switch(t){case Boolean:s=s?gl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},ai=(s,t)=>!dl(s,t),ri={attribute:!0,type:String,converter:bs,reflect:!1,useDefault:!1,hasChanged:ai};Symbol.metadata??=Symbol("metadata"),Sn.litPropertyMetadata??=new WeakMap;var qe=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ri){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&cl(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:o}=hl(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let a=i?.call(this);o?.call(this,r),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ri}static _$Ei(){if(this.hasOwnProperty(Jt("elementProperties")))return;let t=fl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Jt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Jt("properties"))){let e=this.properties,n=[...ul(e),...pl(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(ms(i))}else t!==void 0&&e.push(ms(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oi(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:bs).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:bs;this._$Em=i;let a=r.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,n,i=!1,o){if(t!==void 0){let r=this.constructor;if(i===!1&&(o=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??ai)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:o},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:r}=o,a=this[i];r!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};qe.elementStyles=[],qe.shadowRootOptions={mode:"open"},qe[Jt("elementProperties")]=new Map,qe[Jt("finalized")]=new Map,ml?.({ReactiveElement:qe}),(Sn.reactiveElementVersions??=[]).push("2.1.2");var ys=globalThis,li=s=>s,Ln=ys.trustedTypes,di=Ln?Ln.createPolicy("lit-html",{createHTML:s=>s}):void 0,xs="$lit$",Ye=`lit$${Math.random().toFixed(9).slice(2)}$`,ws="?"+Ye,bl=`<${ws}>`,ht=document,Zt=()=>ht.createComment(""),en=s=>s===null||typeof s!="object"&&typeof s!="function",$s=Array.isArray,gi=s=>$s(s)||typeof s?.[Symbol.iterator]=="function",vs=`[ 	
\f\r]`,Qt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ci=/-->/g,hi=/>/g,dt=RegExp(`>|${vs}(?:([^\\s"'>=/]+)(${vs}*=${vs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ui=/'/g,pi=/"/g,mi=/^(?:script|style|textarea|title)$/i,ks=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),f=ks(1),ue=ks(2),uu=ks(3),Xe=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),fi=new WeakMap,ct=ht.createTreeWalker(ht,129);function bi(s,t){if(!$s(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return di!==void 0?di.createHTML(t):t}var vi=(s,t)=>{let e=s.length-1,n=[],i,o=t===2?"<svg>":t===3?"<math>":"",r=Qt;for(let a=0;a<e;a++){let l=s[a],d,u,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,u=r.exec(l),u!==null);)p=r.lastIndex,r===Qt?u[1]==="!--"?r=ci:u[1]!==void 0?r=hi:u[2]!==void 0?(mi.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=dt):u[3]!==void 0&&(r=dt):r===dt?u[0]===">"?(r=i??Qt,c=-1):u[1]===void 0?c=-2:(c=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?dt:u[3]==='"'?pi:ui):r===pi||r===ui?r=dt:r===ci||r===hi?r=Qt:(r=dt,i=void 0);let h=r===dt&&s[a+1].startsWith("/>")?" ":"";o+=r===Qt?l+bl:c>=0?(n.push(d),l.slice(0,c)+xs+l.slice(c)+Ye+h):l+Ye+(c===-2?a:h)}return[bi(s,o+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},tn=class s{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let o=0,r=0,a=t.length-1,l=this.parts,[d,u]=vi(t,e);if(this.el=s.createElement(d,n),ct.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=ct.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(xs)){let p=u[r++],h=i.getAttribute(c).split(Ye),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:o,name:g[2],strings:h,ctor:g[1]==="."?Rn:g[1]==="?"?On:g[1]==="@"?In:pt}),i.removeAttribute(c)}else c.startsWith(Ye)&&(l.push({type:6,index:o}),i.removeAttribute(c));if(mi.test(i.tagName)){let c=i.textContent.split(Ye),p=c.length-1;if(p>0){i.textContent=Ln?Ln.emptyScript:"";for(let h=0;h<p;h++)i.append(c[h],Zt()),ct.nextNode(),l.push({type:2,index:++o});i.append(c[p],Zt())}}}else if(i.nodeType===8)if(i.data===ws)l.push({type:2,index:o});else{let c=-1;for(;(c=i.data.indexOf(Ye,c+1))!==-1;)l.push({type:7,index:o}),c+=Ye.length-1}o++}}static createElement(t,e){let n=ht.createElement("template");return n.innerHTML=t,n}};function ut(s,t,e=s,n){if(t===Xe)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=en(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(s),i._$AT(s,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=ut(s,i._$AS(s,t.values),i,n)),t}var Dn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??ht).importNode(e,!0);ct.currentNode=i;let o=ct.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Mt(o,o.nextSibling,this,t):l.type===1?d=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(d=new Bn(o,this,t)),this._$AV.push(d),l=n[++a]}r!==l?.index&&(o=ct.nextNode(),r++)}return ct.currentNode=ht,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},Mt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ut(this,t,e),en(t)?t===$||t==null||t===""?(this._$AH!==$&&this._$AR(),this._$AH=$):t!==this._$AH&&t!==Xe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):gi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==$&&en(this._$AH)?this._$AA.nextSibling.data=t:this.T(ht.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=tn.createElement(bi(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new Dn(i,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=fi.get(t.strings);return e===void 0&&fi.set(t.strings,e=new tn(t)),e}k(t){$s(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of t)i===e.length?e.push(n=new s(this.O(Zt()),this.O(Zt()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=li(t).nextSibling;li(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},pt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,o){this.type=1,this._$AH=$,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=$}_$AI(t,e=this,n,i){let o=this.strings,r=!1;if(o===void 0)t=ut(this,t,e,0),r=!en(t)||t!==this._$AH&&t!==Xe,r&&(this._$AH=t);else{let a=t,l,d;for(t=o[0],l=0;l<o.length-1;l++)d=ut(this,a[n+l],e,l),d===Xe&&(d=this._$AH[l]),r||=!en(d)||d!==this._$AH[l],d===$?t=$:t!==$&&(t+=(d??"")+o[l+1]),this._$AH[l]=d}r&&!i&&this.j(t)}j(t){t===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Rn=class extends pt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===$?void 0:t}},On=class extends pt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==$)}},In=class extends pt{constructor(t,e,n,i,o){super(t,e,n,i,o),this.type=5}_$AI(t,e=this){if((t=ut(this,t,e,0)??$)===Xe)return;let n=this._$AH,i=t===$&&n!==$||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==$&&(n===$||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Bn=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ut(this,t)}},yi={M:xs,P:Ye,A:ws,C:1,L:vi,R:Dn,D:gi,V:ut,I:Mt,H:pt,N:On,U:In,B:Rn,F:Bn},vl=ys.litHtmlPolyfillSupport;vl?.(tn,Mt),(ys.litHtmlVersions??=[]).push("3.3.3");var xi=(s,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new Mt(t.insertBefore(Zt(),o),o,void 0,e??{})}return i._$AI(s),i};var Ts=globalThis,Oe=class extends qe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=xi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Xe}};Oe._$litElement$=!0,Oe.finalized=!0,Ts.litElementHydrateSupport?.({LitElement:Oe});var yl=Ts.litElementPolyfillSupport;yl?.({LitElement:Oe});(Ts.litElementVersions??=[]).push("4.2.2");var wi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$i=s=>(...t)=>({_$litDirective$:s,values:t}),Nn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:xl}=yi,ki=s=>s;var Ti=()=>document.createComment(""),St=(s,t,e)=>{let n=s._$AA.parentNode,i=t===void 0?s._$AB:t._$AA;if(e===void 0){let o=n.insertBefore(Ti(),i),r=n.insertBefore(Ti(),i);e=new xl(o,r,s,s.options)}else{let o=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(o!==i||a){let l=e._$AA;for(;l!==o;){let d=ki(l).nextSibling;ki(n).insertBefore(l,i),l=d}}}return e},nt=(s,t,e=s)=>(s._$AI(t,e),s),wl={},_i=(s,t=wl)=>s._$AH=t,Ei=s=>s._$AH,jn=s=>{s._$AR(),s._$AA.remove()};var Ci=(s,t,e)=>{let n=new Map;for(let i=t;i<=e;i++)n.set(s[i],i);return n},ze=$i(class extends Nn{constructor(s){if(super(s),s.type!==wi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let i=[],o=[],r=0;for(let a of s)i[r]=n?n(a,r):r,o[r]=e(a,r),r++;return{values:o,keys:i}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,n]){let i=Ei(s),{values:o,keys:r}=this.dt(t,e,n);if(!Array.isArray(i))return this.ut=r,o;let a=this.ut??=[],l=[],d,u,c=0,p=i.length-1,h=0,g=o.length-1;for(;c<=p&&h<=g;)if(i[c]===null)c++;else if(i[p]===null)p--;else if(a[c]===r[h])l[h]=nt(i[c],o[h]),c++,h++;else if(a[p]===r[g])l[g]=nt(i[p],o[g]),p--,g--;else if(a[c]===r[g])l[g]=nt(i[c],o[g]),St(s,l[g+1],i[c]),c++,g--;else if(a[p]===r[h])l[h]=nt(i[p],o[h]),St(s,i[c],i[p]),p--,h++;else if(d===void 0&&(d=Ci(r,h,g),u=Ci(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=u.get(r[h]),w=v!==void 0?i[v]:null;if(w===null){let E=St(s,i[c]);nt(E,o[h]),l[h]=E}else l[h]=nt(w,o[h]),St(s,i[c],w),i[v]=null;h++}else jn(i[p]),p--;else jn(i[c]),c++;for(;h<=g;){let v=St(s,l[g+1]);nt(v,o[h]),l[h++]=v}for(;c<=p;){let v=i[c++];v!==null&&jn(v)}return this.ut=r,_i(s,l),Xe}});var zn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function fe(s){return zn[(s%zn.length+zn.length)%zn.length]}var Hn="#23272E",_s="35,39,46";function Lt(s,t){return s.outside?.feeds.find(e=>e.id===t)?.name??"Outside calendar"}function Ai(s,t,e){let n=[],i={};for(let o of s.outside?.days[t.date]??[]){let r=o.people.filter(l=>e.includes(l));if(o.all_day||!r.length||t.from!=null&&o.end<=t.from)continue;let a=Lt(s,o.feed);for(let l of r){let d=`outside|${o.feed}|${o.key}|${l}`;n.push($l(o,d,l,a)),(i[l]??=[]).push({type:"act",start:o.start,end:o.end,clash:!1,event:d})}}return{events:n,items:i}}function $l(s,t,e,n){let i={text:n,tone:"muted"};return{id:t,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:i,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:n}}}function Mi(s,t,e){return(s.outside?.days[t.date]??[]).filter(n=>(n.all_day||!n.people.some(i=>e.includes(i)))&&!(t.from!=null&&!n.all_day&&n.end<=t.from))}function Fn(s,t,e,n){return s?.outside?.days[t]?.find(i=>i.feed===e&&i.key===n)??null}function nn(s,t){return t.event_id&&s.outside?.copies[t.event_id]||null}function Pi(s,t,e){let n=t?s.was_date:s.date,i=t?s.was_start:s.start,o=e?`${be(n)} `:"";return i==null?be(n):`${o}${U(i)}`}function Si(s){let t=s.feed_name;if(s.gone)return{text:`Not on ${t} any more`,tone:"pending"};if(s.offer){let n=s.offer;return{text:n.date!==n.was_date||n.start!==n.was_start?`${t} says ${Pi(n,!1,n.date!==n.was_date)}`:`${t} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${t} · was ${Pi(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${t}`,tone:"pending"}:null:null}function Li(s){let t=[s.date!==s.was_date?`${be(s.date)} ${s.start==null?"":U(s.start)}`.trim():s.start==null?"":U(s.start)];return s.place&&t.push(`at ${s.place}`),t.filter(Boolean).join(" ")}var Es=3,an=36,Cs=12,Ps=8,Di=30,He=16,sn=100,Dt=60,kl=120,Ri=44,Oi=20,Tl=45,_l=30,Ii=20,Rs=10,Un=30,Os=10,El=150,Cl=150,Kn=1;function Wi(s,t){return s.dayHeads[Math.max(0,Math.floor(t/1440))]?.h??an}function Pl(s,t,e){return 10+10.2*s.length+(t?30+8*t.length:0)+8+12+6.8*e.length+12+4}var Al=26,Ki=4;function Ns(s,t){let e=Math.max(El,Cl/Kn);return Math.ceil(Dt+Math.max(0,s-1)*Rs+Un+Math.max(0,t-1)*Os+e*(s+Kn*t))}function _e(s){return s.people?s.people.kids.map(t=>t.id):s.days.length?Object.keys(s.days[0].kids):[]}function he(s){return s.people?s.people.drivers.map(t=>t.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Gi(s,t){let e=s.who?.[t.event_id]?.people??[],n=t.own??t.kid;if(!e.includes(n))return null;let i=e.filter(r=>r!==n),o=_e(s);return i.length&&(t.own!=null||i.some(r=>o.includes(r)))?i:null}function Ee(s){return new Map(_e(s).map((t,e)=>[t,fe(e)]))}function Te(s,t){let e=s.people?.kids.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.kids[t])return n.kids[t].name;return t}function ve(s,t){let e=s.people?.drivers.find(n=>n.id===t);if(e)return e.name;for(let n of s.days)if(n.drivers[t])return n.drivers[t].name;return t}function js(s,t){return t==="none"?"Not needed":he(s).includes(t)?ve(s,t):t}function Ml(s){return s.leave_by!=null&&s.leave_by>s.start&&s.leave_by!==s.end?` · leave ${U(s.leave_by)}`:""}function Gn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${U(s.end)}`;if(s.end>=1440)return`From ${U(s.start)}`}return`${U(s.start)}–${U(s.end)}`}function Rt(s,t){return t.own?ve(s,t.own):Te(s,t.kid)}var Fe={color:Hn,rgb:_s,ink:Hn};function Vi(s,t){return t.own?Fe:Ee(s).get(t.kid)??fe(0)}function Sl(s,t){let e=_e(s);return t.along.map(n=>e.includes(n)?Te(s,n):ve(s,n))}function Ot(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Ll(s,t){let e=_e(s),n=he(s).filter(a=>t.includes(a)),i=e.filter(a=>t.includes(a)),o=e.length>1&&i.length===e.length;if(o&&n.length===he(s).length)return"Everyone";let r=[...n.map(a=>ve(s,a)),...o?["the kids"]:i.map(a=>Te(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Dl(s){let t=new Map([["home","Home"]]);for(let e of s.days)for(let n of e.events)t.set(n.place,n.short_place||n.place_name||n.place);return t}function Wn(s,t){return t?s.get(t)??(t.split(",")[0]?.trim()||t):""}function As(s,t){let e=[];for(let n of s)n.type==="drive"?(e.length||e.push(Wn(t,n.from)),e.push(Wn(t,n.to))):(n.type==="wait"||n.type==="stay")&&(e.length||e.push(Wn(t,n.place)),n.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Rl(s){let t=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],n=[],i=-1/0,o=()=>{for(let r of e)r.cols=n.length;e=[],n=[]};for(let r of t){r.s>=i&&(o(),i=-1/0);let a=n.findIndex(l=>l<=r.s);a<0?(a=n.length,n.push(r.en)):n[a]=r.en,r.col=a,e.push(r),i=Math.max(i,r.en)}return o(),t}function Ol(s,t){if(!s.length)return 0;if(t<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let n=s[e],i=s[e+1];if(t<=i.t)return i.t===n.t?n.y:Math.round(n.y+(t-n.t)/(i.t-n.t)*(i.y-n.y))}return s[s.length-1].y}function Il(s,t){if(!s.length)return 0;if(t<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let n=s[e],i=s[e+1];if(t<=i.y)return i.y===n.y?n.t:n.t+(t-n.y)/(i.y-n.y)*(i.t-n.t)}return s[s.length-1].t}function qi(s,t){return Ol(s.anchors,t)}function zs(s,t){return Il(s.anchors,t)}function Bl(s,t){let e=_e(s),n=he(s),i=Math.max(t,Ns(e.length,n.length)),r=(i-Dt-Math.max(0,e.length-1)*Rs-Un-Math.max(0,n.length-1)*Os)/(e.length+Kn*n.length||1),a=Math.floor(r),l=Math.floor(r*Kn),d=s.whole_week??s.days,u=new Map;for(let v of d)for(let w of v.events)for(let E of w.own?w.along:[w.kid]){let m=u.get(E)??[];m.some(y=>y.event_id===w.event_id&&y.calendar_id===w.calendar_id)||m.push(w),u.set(E,m)}let c=Ee(s),p=[],h=Dt;e.forEach((v,w)=>{let E=u.get(v)??[],m=s.days.some(y=>y.events.some(N=>N.kid===v&&(N.sides.includes("drop")&&N.drop===""||N.sides.includes("pick")&&N.pick==="")));p.push({id:v,kind:"kid",x:h,w:a,name:Te(s,v),dot:c.get(v).color,rgb:c.get(v).rgb,sub:m?"Needs a ride":`${E.length} this week`,subWarn:m}),h+=a+(w<e.length-1?Rs:0)});let g=h+Un/2;return h+=Un,n.forEach((v,w)=>{let E=0,m=0;for(let y of d){let N=y.drivers[v];N&&(E+=N.outings.length,m+=N.drive??0)}p.push({id:v,kind:"driver",x:h,w:l,name:ve(s,v),dot:Hn,rgb:_s,sub:`${E} ${E===1?"trip":"trips"} this week · ${Pt(m)} driving`,subWarn:!1}),h+=l+(w<n.length-1?Os:0)}),{columns:p,sepX:g,width:i}}function Nl(s,t){let e=s.trim();if(!t||e.length<=t.length||e.slice(0,t.length).localeCompare(t,void 0,{sensitivity:"accent"})!==0)return e;let i=e.slice(t.length),o=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(i);if(!o)return e;let r=i.slice(o[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Bi(s,t){let e=s.start<=0,n=s.end>=1440;return e&&n?`${s.title} · all day`:n?`${s.title} from ${U(s.start)}`:e||!t?`${s.title} until ${U(s.end)}`:`${s.title} ${U(s.start)}–${U(s.end)}`}function Hs(s){return s.issues.filter(t=>t.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Fs(s,t){let e=je(t,s);return e===0?"Today":e===1?"Tomorrow":""}function ge(s,t=0){return s==null||!Number.isFinite(s)?t:s}var Is=null;function Yi(s){Is=s}var on='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',st={title:`800 14.5px ${on}`,time:`400 12px ${on}`,line:`600 12px ${on}`,stop:`400 12px ${on}`,lead:`700 13px ${on}`};function jl(s,t,e){let n=Math.max(8,Math.floor(t/e)),i=1,o=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(o===0?o=a:o+1+a<=n?o+=1+a:(i++,o=a);o>n;)i++,o-=n}return i}function zl(s,t,e,n){let i=s.split(/[ \t\n]+/).filter(Boolean),o=1,r="";for(let a of i){let l=r?`${r} ${a}`:a,d=n(l,e);if(d==null)return null;if(d<=t){r=l;continue}r&&o++;let u=n(a,e);if(u==null)return null;u>t&&(o+=Math.ceil(u/t)-1),r=a}return o}function gt(s,t,e=7,n){if(n&&Is){let i=zl(s,t-.5,n,Is);if(i!=null)return i}return jl(s,t,e)}var Xi=25,Hl=15,Ji=3;function Ni(s){return Math.max(0,Math.min(Ji,Math.floor((s-Xi)/Hl)))}var Fl=Xi+2,Ms=5,Ss=6,Ls=14;function Bs(s,t="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===t?e[1]:null}function ji(s){let t=s.home??"Home";if(!Bs(s.lines,t))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Ds(s,t,e,n){let i=t.drivers[e],o=i?.home;if(!o)return s;let r=n==null?void 0:i.outings.find(a=>(a.start??1/0)<=n&&n<(a.end??-1/0));return new Map(s).set(o.place,o.name).set("home",r?.home??o.name)}var rn="🚗";function zi(s,t){if(s===(t==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(i,o,r,a=!1)=>({at:i,who:o,stays:a,extra:r?` ·${r.slice(1)}`:""}),n;if(t==="drop"){if(n=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(n[1],n[2],n[3]);if(n=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(n[2],n[1],n[3],!0);if(n=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}else{if(n=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(n[1]??n[2],n[3],n[4]);if(n=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",n[1],n[2])}return null}var Hi={muted:0,normal:1,pending:2,problem:3};function Ul(s){let{drop:t,pick:e}=s,n=t?zi(t.text,"drop"):null,i=e?zi(e.text,"pick"):null;if(t&&!n||e&&!i||!n&&!i)return s;let o=[t,e].reduce((l,d)=>d&&(Hi[d.tone]??1)>(Hi[l]??1)?d.tone:l,(t??e).tone);if(n==="needed"&&i==="needed")return{drop:{text:`${rn} No rides yet`,tone:o},pick:null};if(n&&i&&n!=="needed"&&i!=="needed"&&n.who===i.who&&!n.extra&&!i.extra){let l=`${rn} ${n.who}${n.stays?" stays":""}`;return!n.at&&!i.at?{drop:{text:`${l} both ways`,tone:o},pick:null}:!n.at||!i.at?{drop:{text:`${l} both ways · ${n.at?`↓${n.at}`:`↑${i.at}`}`,tone:o},pick:null}:{drop:{text:`${l} ↓${n.at} ↑${i.at}`.trimEnd(),tone:o},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[n?r(n,"↓"):null,i?r(i,"↑"):null].filter(Boolean);return{drop:{text:`${rn} ${a.join(" · ")}`,tone:o},pick:null}}function Wl(s,t){return!t&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var Kl=5,Gl=13;function Vl(s,t,e={}){let n=e.clash?4:2,i=t-n-13-9,o=n+2*Kl;o+=gt(s.title,i-(e.noted?Gl:0),9,st.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return o+=1+gt(r,i,6.6,s.inline?st.line:st.time)*16,s.drop&&!s.inline&&(o+=1+gt(s.drop.text,i,7,st.line)*16),s.pick&&(o+=2+gt(s.pick.text,i,7,st.line)*16),s.flag&&(o+=2+gt(s.flag.text,i,7,st.line)*16),Math.ceil(o)+1}function Fi(s,t="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===t?`${e[1]}${t} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function Ui(s,t,e="Home"){let n=i=>i.replace(/ /gu," ");return t?`${n(s)} · ${n(`${e!=="Home"?e:"home"} ${t}`)}`:n(s)}var ql=15;function Yl(s,t,e="",n=0){let i=s.reduce((r,a)=>r+gt(a,t-20,7,st.stop),0);return 12+(e?gt(e,t-20-n*ql,7.5,st.lead):1)*16+s.length+i*16+1}function Qi(s,t,e,n){let i=t==="compact",{columns:o,sepX:r,width:a}=Bl(s,e),l=new Map(o.map(m=>[m.id,m])),d=_e(s),u=he(s),c=[...d,...u],p=Ee(s),h=Dl(s),g=m=>Te(s,m),v=m=>ve(s,m),w={mode:t,width:a,height:0,columns:o,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},E=0;return s.days.forEach((m,y)=>{let N=y*1440,q=Ai(s,m,d),ne=q.events.length?{...m,events:[...m.events,...q.events],kids:Object.fromEntries([...new Set([...Object.keys(m.kids),...Object.keys(q.items)])].map(b=>[b,{name:m.kids[b]?.name??Te(s,b),items:[...m.kids[b]?.items??[],...q.items[b]??[]]}]))}:m,k=new Map(ne.events.map(b=>[b.id,b])),P=b=>b&&k.has(b)?{day:m.date,event:b}:null,x=Hs(m),C=m.events.length,_=Fs(m.date,n.date),O=Be(m.date),H=(C?`${C} ${C===1?"activity":"activities"}${m.done?" left":""}`:m.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),X=sd(s,m,p,a,a-Pl(O,_,H));w.dayHeads.push({date:m.date,y:E,label:O,tag:_,sub:H,warn:x>0,h:an+(X&&X.h?X.h+Ki+2:0),allDay:X?.chips??[],inline:X?.inline??0}),w.anchors.push({t:N,y:E});let se=w.dayHeads[w.dayHeads.length-1],ee=E+se.h+Cs,F=u.flatMap(b=>m.drivers[b]?.outings??[]);if(!C&&!F.length&&!q.events.length){w.empties.push({key:m.date,y:ee,text:m.done?"Nothing else today":"Nothing planned"}),E=ee+40,w.anchors.push({t:N+1439,y:E});return}let oe=(b,L,B=b.kid)=>{let A=!!b.own&&B===b.own,z=!!b.own&&B!==b.own,S=A?v(B):g(B),Q=z?{drop:{text:`${L?`${rn} `:""}With ${v(b.own)}`,tone:b.attending===!1?"muted":"normal"},pick:null}:L&&!b.own&&!b.outside?Ul(b.lines):b.lines,G=A?Sl(s,b):[],W=(b.takes!=null?`${b.takes} min, any time ${U(b.start)}–${U(b.end)}`:Gn(b)+(b.arrive_by!=null?` · arrive ${U(b.arrive_by)}`:"")+Ml(b))+(G.length?` · with ${Ot(G)}`:""),Ge=nn(s,b);return{who:S,mine:A,title:b.outside?b.title:Nl(b.title,S),time:W,drop:Q.drop,pick:Q.pick,inline:L&&Wl(Q,b.attending===!1),flag:Ge?Si(Ge):null}},$e=(b,L,B,A)=>Vl(oe(b,!0,B),L,{noted:!!b.notes,clash:A}),Le=(b,L,B,A,z,S,Q,G=b.kid)=>{let W=oe(b,Q,G),Ge=W.mine?Fe:p.get(G)??fe(0),Ze=W.who,M={drop:W.drop,pick:W.pick};return{key:`${m.date}|card|${b.id}`+(b.own?`|${G}`:""),x:L,y:B,w:A,h:z,target:{day:m.date,event:b.id},event:b,color:Ge,kidName:Ze,clash:S,stayed:!b.own&&b.stay&&u.includes(b.drop),skipped:b.attending===!1,title:W.title,time:W.time,drop:M.drop,pick:M.pick,showDrop:!!M.drop&&(Q||z>=56),showPick:!!M.pick&&(Q||z>=74),wrap:Q,inline:W.inline,flag:W.flag??null,outside:!!b.outside,aria:`${Ze}, ${b.title} ${b.takes!=null?`any time from ${U(b.start)} to ${U(b.end)}`:Gn(b).replace("–"," to ")}. `+(b.attending===!1&&!M.drop?"Not attending. ":"")+[M.drop,M.pick].filter(ie=>!!ie).map(ie=>ie.text).join(". ")}},Ne=b=>{let L=m.rides[b];return L?(m.drivers[L.driver]?.segments??[]).filter(A=>A.type!=="home"&&A.kids.includes(L.kid)&&ge(A.start)>=ge(L.start)&&ge(A.end)<=ge(L.end)):[]},We=b=>{let L=m.rides[b];if(!L)return null;let B=L.serves.find(A=>k.get(A)?.kid===L.kid);return P(B??L.serves[0])},re=(b,L)=>{if(L.event)return L;let B=m.events.find(A=>A.own&&A.own!==b&&A.along.includes(b)&&A.title===L.title);return B?{...L,title:`${L.title} with ${v(B.own)}`}:L},Re=b=>{if(b.takes==null)return[b.start,b.end];let L=b.planned??b.start;return[L,L+b.takes]},Ke=new Map;for(let b of m.issues)b.level!=="problem"||!b.event||(b.kind==="late"&&Ke.set(b.event,`${Math.round(ge(b.minutes))} min late`),b.kind==="waiting"&&Ke.set(`${b.event}|pick`,`Waits ${Math.round(ge(b.minutes))} min`));if(!i){let b=1/0,L=-1/0;for(let M of ne.events)M.start<=0&&M.end>=1440||(M.start>0?b=Math.min(b,M.start-20,M.arrive_by!=null?M.arrive_by-10:1/0):b=Math.min(b,M.end-30),M.end<1440?L=Math.max(L,M.end+20):L=Math.max(L,M.start+30));for(let M of F)M.start!=null&&(b=Math.min(b,M.start)),M.end!=null&&(L=Math.max(L,M.end));let B=m.from;B!=null&&Number.isFinite(b)&&b<B+60?b=B-15:m.date===n.date&&Number.isFinite(b)&&n.minutes>b-60&&n.minutes<L&&(b=Math.min(b,n.minutes-15));let A=Number.isFinite(b)?Math.floor((b-5)/30)*30:900,z=Math.max(Number.isFinite(L)?Math.ceil((L+5)/30)*30:960,A+60),S=M=>B!=null&&ge(M)<=A,Q=M=>B!=null&&ge(M)<A,G=Jl(Xl(ne,u,Re,m.date===n.date?n.minutes:null),A,z),W=M=>Math.round(ee+Ql(Math.max(A,Math.min(z,M))-A,G,A));w.anchors.push({t:N+A,y:W(A)});for(let M of G)w.anchors.push({t:N+M.from,y:W(M.from)},{t:N+M.to,y:W(M.to)}),w.folds.push({key:`${m.date}|fold|${M.from}`,y:W(M.from),h:W(M.to)-W(M.from),from:M.from,to:M.to,label:Zl(M.to-M.from)});w.anchors.push({t:N+z,y:W(z)});let Ge=(M,ie)=>G.some(pe=>ie?M>=pe.from&&M<=pe.to:M>pe.from&&M<pe.to);for(let M of d){let ie=l.get(M),pe=p.get(M),et=(ne.kids[M]?.items??[]).filter(I=>I.start!=null&&I.end!=null&&!S(I.end)).map(I=>({item:I,s:ge(I.start),en:ge(I.end)})),Ce=[];for(let I of Rl(et)){let Y=ie.w/I.cols,te=Math.round(ie.x+I.col*Y),le=Math.round(Y-(I.cols>1?4:0)),ye=W(I.s),de=I.item;if(de.type==="act"){let De=k.get(de.event??"");if(!De)continue;let kn=Math.max(30,W(I.en)-ye),Et=Le(De,te,ye,le,kn,de.clash,!1,M);if(Et.layer=sn,Et.cut=Q(I.s),w.cards.push(Et),De.arrive_by!=null&&De.start-De.arrive_by>=5&&!Et.cut){let ls=W(De.arrive_by),Ro={key:`${m.date}|prep|${De.id}`,x:te,y:ls,w:le,h:ye-ls+He,color:pe,label:`Arrive by ${U(De.arrive_by)}`,layer:sn-1};w.preps.push(Ro),Ce.push({s:De.arrive_by,en:I.en,top:ls,bottom:ye+kn,x:te,w:le,prep:Ro,card:Et})}else Ce.push({s:I.s,en:I.en,top:ye,bottom:ye+kn,x:te,w:le,card:Et});let Lo=Ke.get(De.id);Lo&&w.marks.push({key:`${m.date}|late|${De.id}`,x:te+le-4,y:ye+4,text:Lo,right:!0});let Do=Ke.get(`${De.id}|pick`);Do&&w.marks.push({key:`${m.date}|wait|${De.id}`,x:te+4,y:ye+kn+2,text:Do,right:!1});continue}let me=m.rides[de.ride??-1];if(!me)continue;let xe=Math.max(22,W(I.en)-ye),at=As(Ne(me.index),Ds(h,m,me.driver,me.start??void 0)),Kt=v(me.driver),Mo={key:`${m.date}|ride|${me.index}`,x:te,y:ye,w:le,h:xe,target:We(me.index),l1:`${me.own?"In":"Along in"} ${Kt}’s car`,l2:at.join(" → "),show2:Ni(xe)>0,lines2:Ni(xe),dashed:!me.own,clash:de.clash,aria:`${g(M)} ${me.own?"in":"riding along in"} ${Kt}’s car, ${U(ge(me.start))} to ${U(ge(me.end))}: ${at.join(" to ")}`};w.rides.push(Mo);let So=l.get(me.driver),as=null;So&&(as={key:`${m.date}|band|${me.index}`,x:te+le,y:ye,w:Math.max(0,So.x+8-(te+le)),h:xe,color:pe},w.bands.push(as)),Ce.push({s:I.s,en:I.en,top:ye,bottom:ye+xe,x:te,w:le,ride:Mo,band:as})}let $n=I=>I.ride?.layer??(I.prep?sn-1:sn),Wt=(I,Y,te,le)=>{te>He&&w.links.push({key:`${I.key}|link`,x:I.x,y:Y,w:I.w,h:te,color:pe,layer:le})},j=(I,Y)=>{if(!(Y.x<I.x||Y.x+Y.w>I.x+I.w)&&(I.x=Y.x,I.w=Y.w,I.ride.x=Y.x,I.ride.w=Y.w,I.band)){let te=I.band.x+I.band.w;I.band.x=Y.x+Y.w,I.band.w=Math.max(0,te-I.band.x)}},ke=new Set;for(let I of[...Ce].sort((Y,te)=>te.s-Y.s)){let Y=I.ride;if(!Y)continue;let te=Ce.filter(de=>de!==I&&de.s>=I.en&&de.s-I.en<=Di&&de.top>=I.bottom).sort((de,me)=>de.s-me.s||de.top-me.top)[0];if(!te)continue;ke.add(I),j(I,te);let le=$n(te),ye=te.top-I.bottom;Wt(Y,I.bottom,ye+He,le-1),Y.layer=le-(ye>0?2:1),Y.h+=He,Y.tuckBottom=He}for(let I of[...Ce].sort((Y,te)=>Y.s-te.s)){let Y=I.ride;if(!Y||ke.has(I))continue;let te=Ce.filter(de=>de!==I&&de.en<=I.s&&I.s-de.en<=Di&&de.bottom<=I.top&&(de.card||de.ride?.layer!=null)).sort((de,me)=>me.en-de.en||me.bottom-de.bottom)[0];if(!te)continue;j(I,te);let le=te.ride?.layer??sn,ye=I.top-te.bottom;Wt(Y,te.bottom-He,ye+He,le-1),Y.layer=le-(ye>0?2:1),Y.y-=He,Y.h+=He,Y.tuckTop=He}}for(let M of u){let ie=l.get(M),pe=m.drivers[M];if(!pe)continue;let et=[],Ce=null;for(let j of pe.segments)if(!(j.start==null||j.end==null)){if(j.type==="home"){Ce=null;continue}if(j.type==="stay"){Ce=null,et.push({type:"stay",g:j,s:j.start,en:j.end});continue}Ce&&Ce.en===j.start?(Ce.en=j.end,Ce.legs.push(j)):(Ce={type:"trip",s:j.start,en:j.end,legs:[j]},et.push(Ce))}let $n=new Set,Wt=(j,ke,I,Y)=>{$n.add(j.id);let te=W(ke),le=Le(j,ie.x+8,te,ie.w-16,Math.max(30,W(I)-te),!1,!1,M);le.cut=Q(ke),Y&&le.drop?.tone==="normal"&&(le.drop=null,le.showDrop=!1),w.cards.push(le)};for(let j of et){if(S(j.en))continue;let ke=W(j.s),I=Math.max(24,W(j.en)-ke);if(j.type==="stay"){let xe=k.get(j.g.event??j.g.serves??"");if(xe?.own===M){Wt(xe,j.s,j.en,!0);continue}let at=xe?p.get(xe.kid)??fe(0):fe(0),Kt=j.g.kids.map(g);w.stays.push({cut:Q(j.s),key:`${m.date}|stay|${M}|${j.s}`,x:ie.x+8,y:ke,w:ie.w-16,h:I,target:P(xe?.id),color:at,l1:xe?`At ${xe.title} with ${g(xe.kid)}`:"Staying",l2:`until ${U(j.en)}`+(Kt.length?` · ${Kt.join(" and ")} too`:"")});continue}let Y=j.legs[0],te=j.legs[j.legs.length-1],le=[];for(let xe of j.legs)for(let at of xe.kids)le.includes(at)||le.push(at);let ye=te.type==="drive"&&te.to==="home",de=Ds(h,m,M,j.s),me=As(j.legs,de);w.trips.push({key:`${m.date}|trip|${M}|${j.s}`,x:ie.x+8,y:ke,w:ie.w-16,h:I,target:P(j.legs.find(xe=>xe.serves)?.serves),l1:Y.type==="drive"&&Y.from==="home"?`Leave ${U(j.s)}`:`From ${Wn(h,Y.from??Y.place)} ${U(j.s)}`,l2:me.join(" → "),show2:I>=36,l3:ye?`${de.get("home")??"Home"} ${U(j.en)}`:"",show3:ye&&I>=62,stops:null,kids:le.map(xe=>(p.get(xe)??fe(0)).color),bad:j.legs.some(xe=>xe.overlaps_busy),aria:`${v(M)} drives ${me.join(" to ")}, ${U(j.s)} to ${U(j.en)}`})}for(let j of pe.segments)if(!(!j.overlaps_busy||j.start==null||j.end==null))for(let ke of pe.busy){let I=Math.max(j.start,ke.start),Y=Math.min(j.end,ke.end);Y<=I||S(Y)||w.overlaps.push({key:`${m.date}|overlap|${M}|${I}`,x:ie.x+6,y:W(I)-2,w:ie.w-12,h:Math.max(8,W(Y)-W(I)+4)})}for(let j of m.events)if(j.own===M&&(!$n.has(j.id)&&!S(Re(j)[1])&&Wt(j,...Re(j),!1),j.takes!=null&&j.attending!==!1&&!S(j.end))){let ke=W(j.start);w.windows.push({key:`${m.date}|window|${j.id}`,x:ie.x+4,y:ke,w:ie.w-8,h:Math.max(24,W(j.end)-ke),label:`${j.title} · any time ${U(j.start)}–${U(j.end)}`})}for(let j of pe.busy){if(j.event||j.end<=A||j.start>=z)continue;let ke=re(M,j),I=W(ke.start),Y=W(ke.end);w.busy.push({key:`${m.date}|busy|${M}|${ke.start}`,x:ie.x+1,y:I,w:ie.w-2,h:Y-I,labelY:8,label:Bi(ke,!1)})}}let Ze=-1/0;for(let M=A;M<=z;M+=30)Ge(M,!0)||w.grid.push({key:`${m.date}|grid|${M}`,y:W(M),strong:M%60===0}),(G.some(pe=>pe.from===M||pe.to===M)||M%60===0&&!Ge(M,!1))&&W(M)-Ze>=22&&(w.hours.push({key:`${m.date}|hour|${M}`,y:W(M)-8,label:M%60===0?Jo(M):Ve(M)}),Ze=W(M));m.date===n.date&&n.minutes>A&&n.minutes<z&&(w.now={y:W(n.minutes),label:`Now ${U(n.minutes)}`}),E=W(z)+Cs;return}let _t=(b,L,B)=>{let A=m.rides.find(S=>S.kid===b&&S.serves.includes(L)&&ge(S.start)<=B),z=A?m.drivers[A.driver]?.outings.find(S=>S.start!=null&&S.start<=ge(A.start)&&ge(A.start)<=ge(S.end,S.start)):void 0;return Math.min(B,z?.start??B)},we=[];for(let b of d){let L=l.get(b);for(let B of ne.kids[b]?.items??[])if(B.start!=null){if(B.type==="act"){let A=k.get(B.event??"");if(!A)continue;we.push({col:b,s:_t(b,A.id,B.start),h:$e(A,L.w,b,B.clash),kind:"act",item:B})}else if(!m.rides[B.ride??-1]?.own){let A=m.rides[B.ride??-1],z=A?m.drivers[A.driver]?.outings.find(S=>S.start!=null&&S.start<=ge(A.start)&&ge(A.start)<=ge(S.end,S.start)):void 0;we.push({col:b,s:z?.start??B.start,h:Fl,kind:"along",item:B})}}}for(let b of u){let L=m.drivers[b];if(!L)continue;for(let A of L.busy)A.event||we.push({col:b,s:A.start,h:32,kind:"busy",busy:re(b,A)});let B=l.get(b).w;for(let A of m.events)A.own!==b||!A.busy_only&&A.attending!==!1&&(A.takes==null||A.planned!=null)||we.push({col:b,s:Re(A)[0],h:$e(A,B-16,b,!1),kind:"own",event:A});for(let A of L.outings){if(A.start==null)continue;let z=ji(A).map(S=>Fi(S,A.home));we.push({col:b,s:A.start,h:Yl([...z,...A.warn?[A.warn]:[]],B-16,Ui(A.lead,Bs(A.lines,A.home),A.home),A.kids.length),kind:"out",out:A})}}we.sort((b,L)=>b.s-L.s||c.indexOf(b.col)-c.indexOf(L.col));let Me=new Map,Se=b=>{Me.clear();let L=[],B=new Map,A=ee-Ms;for(let z=0;z<we.length;){let S=z,Q=A+Ms,G=-1/0;for(;S<we.length&&we[S].s===we[z].s;S++){let ie=Me.get(we[S].col);ie!=null&&(G=Math.max(G,ie+Ps))}let W=b?.get(we[z].s);W&&(Q=Math.max(Q,B.get(W.anchor)+W.at));let Ge=G>Q||!L.length;Q=Math.max(Q,G);let Ze=new Set,M=0;for(let ie=z;ie<S;ie++){let pe=we[ie],et=Ze.has(pe.col)?Me.get(pe.col)+Ps:Q;Ze.add(pe.col),Me.set(pe.col,et+pe.h),M=Math.max(M,et+pe.h-Q)}L.push({s:we[z].s,pushed:Ge,tall:M}),B.set(we[z].s,Q),A=Q,z=S}return{rows:L,tops:B,end:Math.max(ee,...Me.values())}},{rows:T,end:R}=Se(null),K=new Map;for(let b=0;b<T.length;){let L=b+1;for(;L<T.length&&!T[L].pushed;)L++;let B=L-b-1,A=z=>{for(let S=1;S<=B;S++)K.set(T[b+S].s,{anchor:T[b].s,at:Math.max(Ms*S,z*T[b].tall*S/(B+1))})};if(A(1),B&&Se(K).end>R+.01){let z=0,S=1;for(let Q=0;Q<8;Q++){let G=(z+S)/2;A(G),Se(K).end>R+.01?S=G:z=G}A(z)}b=L}let J=Se(K).tops,ae=[];for(let[b,L]of[...J].sort((B,A)=>B[1]-A[1])){let B={s:[b],want:L+Ss,y:L+Ss};for(let A=ae.at(-1);A&&A.y+A.s.length*Ls>B.y;A=ae.at(-1)){ae.pop();let z=A.s.length,S=(A.want*z+B.want*B.s.length)/(z+B.s.length);B={s:[...A.s,...B.s],want:S,y:0},B.y=Math.max(ee+Ss,S-(B.s.length-1)*Ls/2)}ae.push(B)}for(let b of ae)b.s.forEach((L,B)=>w.hours.push({key:`${m.date}|start|${L}`,y:b.y+B*Ls,label:Ve(L)}));Me.clear();let D=[],V=b=>(b.kind==="busy"?b.busy.end:b.kind==="own"?Re(b.event)[1]:b.kind==="act"?k.get(b.item.event??"")?.end??0:0)>=1439;we.forEach((b,L)=>{let B=Me.get(b.col),A=Math.max(B!=null?B+Ps:ee,J.get(b.s));Me.set(b.col,A+b.h),w.anchors.push({t:N+b.s,y:J.get(b.s)});let z=l.get(b.col);if(b.kind==="busy"){let S={key:`${m.date}|busy|${b.col}|${L}`,x:z.x+1,y:A,w:z.w-2,h:b.h,labelY:8,label:Bi(b.busy,!0)};w.busy.push(S),V(b)&&D.push({col:b.col,box:S})}else if(b.kind==="out"){let S=b.out,Q=Bs(S.lines,S.home),G=ji(S);w.trips.push({key:`${m.date}|trip|${b.col}|${L}`,x:z.x+8,y:A,w:z.w-16,h:b.h,target:P(S.target),l1:Ui(S.lead,Q,S.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...G.map(W=>({text:Fi(W,S.home),warn:!1})),...S.warn?[{text:S.warn,warn:!0}]:[]],kids:S.kids.map(W=>(p.get(W)??fe(0)).color),bad:!!S.warn,aria:`${v(b.col)}: ${S.lead}. ${S.lines.join(". ")}${S.warn?`. ${S.warn}`:""}`})}else if(b.kind==="own"){let S=Le(b.event,z.x+8,A,z.w-16,b.h,!1,!0,b.col);w.cards.push(S),V(b)&&D.push({col:b.col,box:S})}else if(b.kind==="act"){let S=k.get(b.item.event??""),Q=Le(S,z.x,A,z.w,b.h,b.item.clash,!0,b.col);w.cards.push(Q),V(b)&&D.push({col:b.col,box:Q})}else{let S=m.rides[b.item.ride??-1],Q=As(Ne(S.index),Ds(h,m,S.driver,S.start??void 0)),G=v(S.driver);w.rides.push({key:`${m.date}|ride|${S.index}`,x:z.x,y:A,w:z.w,h:b.h,target:We(S.index),l1:`${rn} with ${G}`,l2:Q.join(" → "),show2:!1,lines2:Ji,dashed:!0,clash:b.item.clash,aria:`${g(b.col)} riding along with ${G}, ${U(ge(S.start))} to ${U(ge(S.end))}: ${Q.join(" to ")}`})}});let Z=ee;for(let b of Me.values())Z=Math.max(Z,b);for(let{col:b,box:L}of D)Me.get(b)===L.y+L.h&&(L.h=Math.max(L.h,Z-L.y));E=Z+Cs+6,w.anchors.push({t:N+1439,y:E})}),w.height=E,w}function Xl(s,t,e,n){let i=[],o=(r,a)=>{r==null||a==null||i.push([r-Oi,Math.min(a,r+Tl)+Ii],[Math.max(r,a-_l)-Oi,a+Ii])};for(let r of s.events)r.own?(o(...e(r)),r.takes!=null&&o(r.start,r.end)):o(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])o(a.start,a.end);for(let r of t){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&o(l.start,l.end);for(let l of a.outings)o(l.start,l.end);for(let l of a.busy)o(l.start,l.end)}}return n!=null&&i.push([n-30,n+30]),i}function Jl(s,t,e){let n=s.map(([l,d])=>[Math.max(t,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),i=[],o=t,r=(l,d)=>{let u=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-u>=kl&&i.push({from:u,to:c})},a=!1;for(let[l,d]of n)a&&l>o&&r(o,l),o=a?Math.max(o,d):d,a=!0;return i}function Ql(s,t,e){let n=s*Es,i=e+s;for(let o of t){let r=o.to-o.from;i>=o.to?n-=r*Es-Ri:i>o.from&&(n-=(i-o.from)*Es-(i-o.from)/r*Ri)}return n}function Zl(s){let t=Math.floor(s/60),e=s%60>=30;return`${t}${e?"½":""} hrs`}var ed=["","¼","½","¾"];function ft(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(t,e)=>{let n=Number(e);if(n>=59.5)return Pt(n);let i=Math.round(n*4),o=Math.floor(i/4),r=ed[i%4];return`${o||!r?o:""}${r} min`})}function Zi(s){let t=e=>e?{...e,text:ft(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(n=>({...n,lines:{drop:t(n.lines.drop),pick:t(n.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([n,i])=>[n,{...i,outings:i.outings.map(o=>({...o,lines:o.lines.map(ft),warn:o.warn==null?o.warn:ft(o.warn)}))}])),issues:e.issues.map(n=>({...n,title:ft(n.title),body:ft(n.body),note:n.note==null?n.note:ft(n.note),...n.suggestions?{suggestions:n.suggestions.map(i=>({...i,note:ft(i.note)}))}:{}}))}))}}var td=2,nd=48;function er(s,t,e=nd){let n=[],i=new Set(he(s)),o=_e(s).map(p=>Te(s,p)),r=o.length>1?o.slice(0,2):[o[0]??"Ava","Ben"],a=0,l=0,d=0,u=0,c=t.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let h=p.waiting_first;n.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${h?`. The first is ${h.title}, ${be(h.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let h=je(t.date,p.date),g=h===0?"":`${be(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),w=y=>y&&v.has(y)?{day:p.date,event:y}:null,E=(y,N)=>h*1440+(y??v.get(N??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!E(y.at,y.event)){d++,y.kind==="unassigned"&&u++;continue}a++,y.kind==="unassigned"&&l++,n.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:g+y.title,body:y.body,target:w(y.event),suggestions:(y.suggestions??[]).map(N=>({id:N.id,label:N.label,note:N.note}))})}if(p.clashes.forEach((y,N)=>{if(!E(y.a.start,y.a.event)){d++;return}a++;let q=v.get(y.a.event??""),ne=Te(s,y.kid),k=(x,C)=>{let _=w(C);return _?{text:x,target:_}:x},P=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");q&&x&&(P=[k(q.title,q.id),` ${U(q.start)}–${U(q.end)} and `,k(x.title,x.id),` ${U(x.start)}–${U(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];q&&x&&(P=[`${ne} is in `,k(`${ve(s,x.driver)}’s car`,x.serves[0]),` ${U(ge(y.b.start))}–${U(ge(y.b.end))}, during `,k(q.title,q.id),"."])}n.push({key:`${p.date}|clash|${N}`,tone:"problem",title:`${g}${ne} is double-booked`,body:P.map(x=>typeof x=="string"?x:x.text).join(""),parts:P,target:null,suggestions:[]})}),h>=0&&h<td)for(let y of p.issues)y.level!=="heads_up"||!E(y.at,y.event)||n.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:g+y.title,body:y.body,target:w(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!E(y.at)){d++;continue}a++;let N=y.people.map(ne=>i.has(ne)?ve(s,ne):Te(s,ne)),q=y.from_notes?"The For line in its notes":"Its title";n.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${g}${U(y.at)} ${y.title}: ${tr(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${q} names “${y.word}”, who isn’t anyone in the family, so ${N.length?`it’s only in ${Ot(N)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let m=new Set;for(let y of p.events){let N=nn(s,y);if(!N||!N.gone&&!N.offer||m.has(y.event_id)||!E(y.start))continue;m.add(y.event_id),a++;let q=`${Rt(s,y)}’s ${y.title}`,ne=k=>`outside|${k}|${y.event_id}`;if(N.gone)n.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${g}${N.feed_name} dropped ${q}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:w(y.id),suggestions:[{id:ne("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:ne("keep"),label:"Keep it",note:"Stops asking"}]});else if(N.offer){let k=Li(N.offer);n.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${g}${N.feed_name} changed ${q}`,body:`They have it ${k||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:w(y.id),suggestions:[{id:ne("theirs"),label:"Use theirs",note:k?`Moves it to ${k}`:"Takes their change"},{id:ne("ours"),label:"Keep ours",note:`Stays at ${U(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!E(y.start)||n.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${g}Check the notes on ${Rt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:w(y.id),suggestions:[]})}return{items:n,problems:a,unassigned:l,later:d,laterUnassigned:u}}function tr(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function sd(s,t,e,n,i=0){let o=new Set(he(s)),r=g=>{let v=g[0];return v==null?null:o.has(v)?Fe:e.get(v)??null},a=[...(t.all_day??[]).map(g=>{let v=g.days>1?`Day ${g.day_number} of ${g.days}`:"";return{key:`${t.date}|allday|${g.id}`,title:g.stay?`🏨 ${g.title}`:g.title,note:g.stay?[Ll(s,g.people),v].filter(Boolean).join(" · "):v,color:r(g.people),cancelled:g.cancelled,warn:!1,pick:null,stay:g.stay&&!g.cancelled?g.id:null,canStay:!g.stay&&g.can_stay?g.id:null,notes:g.notes??""}}),...(t.unplaced??[]).map(g=>({key:`${t.date}|unplaced|${g.id}`,title:`${U(g.at)} ${g.title}`,note:tr(g),color:null,cancelled:!1,warn:!0,pick:g.id,stay:null,canStay:null,notes:g.notes??""})),...Mi(s,t,_e(s)).map(g=>({key:`${t.date}|outside|${g.feed}|${g.key}`,title:g.all_day?g.title:`${U(g.start)} ${g.title}`,note:Lt(s,g.feed),color:r(g.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:g.feed,key:g.key}}))];if(!a.length)return null;let l=Math.max(120,n-Dt),d=(g,v=7)=>30+v*g.title.length+(g.note?Math.min(v,5.6)*(g.note.length+2):0)+(g.notes?16:0)+(g.stay?12:0),u=0,c=0;for(;u<a.length&&c+d(a[u],6.4)<=i;)c+=d(a[u++],6.4);let p=0;c=0;for(let g of a.slice(u)){let v=Math.min(l,d(g));(!p||c+v>l)&&(p++,c=0),c+=v}let h=p?p*Al+(p-1)*Ki:0;return{key:`${t.date}|allday`,h,chips:a,inline:u}}function nr(s,t){let e=Ee(s),n=null,i=o=>o.ahead>0?2:o.ongoing?1:0;for(let o of s.days){let r=je(t.date,o.date);if(!(r<0))for(let a of he(s))for(let l of o.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ge(l.end,l.start)<=t.minutes)continue;let c=d-t.minutes,p={driver:a,name:ve(s,a),date:o.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(h=>e.get(h)??fe(0)),warn:l.warn,target:l.target&&o.events.some(h=>h.id===l.target)?{day:o.date,event:l.target}:null};(!n||i(p)<i(n)||i(p)===i(n)&&p.inMinutes<n.inMinutes)&&(n=p)}}return n}function Ks(s,t){return(s.points?.log??[]).filter(e=>e.by===t)}function or(s,t){let e=[s.done_at?cr(s.done_at,t.today,t.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${t.kids.find(n=>n.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function bt(s){return s.state==="done"||s.state==="late"||It(s.state)}function It(s){return s==="skipped"||s==="excused"}var ir=780;function Gs(s,t){return!!s.for_day&&(s.shows_from??s.due)===t&&!!s.due&&s.due>t}function od(s,t,e){return s.state==="open"&&Gs(s,t)&&e<ir}function rr(s,t){return s.state==="open"&&!!s.for_day&&s.for_day===t}function ar(s,t){return s.chores.map(e=>od(e,s.today,t)?{...e,state:"upcoming",shows_from:s.today}:t>=ir&&rr(e,s.today)?{...e,state:"overdue"}:e)}function id(s,t){return s.state==="overdue"&&s.for_day===t}function lr(s){return s.state==="open"||s.state==="overdue"}function dr(s,t){if(bt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&t>=e}function Vn(s,t,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(bt(s)){let n=s.done_at?cr(s.done_at,t,e):"";return s.state==="late"?`Done late${n?` · ${n}`:""}`:`Done${n?` ${n}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Us(s.due,t)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Us(s.for_day,t)}`;let n=s.shows_from??s.due;if(!s.due||!n||s.due<=n)return"";let i=je(t,s.due);return`By ${i===1?"tomorrow":i<7?be(s.due):Ws(s.due)}`}if(Gs(s,t))return`Tonight · for ${Us(s.for_day,t)}`;if(rr(s,t))return"For school today";if(s.due&&s.due>t){let n=je(t,s.due);return n===1?"By tomorrow":`By ${n<7?be(s.due):Ws(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Us(s,t){let e=je(t,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?be(s):Ws(s)}function Ws(s){return At(s)}function cr(s,t,e){let n=new Date(s);if(Number.isNaN(n.getTime()))return"";let i=rd(e),o=i.day.format(n),r=i.time.format(n);return o===t?r:`${be(o)} ${r}`}var sr=new Map;function rd(s){let t=sr.get(s);if(t)return t;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return t={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},sr.set(s,t),t}function hr(s,t,e=1440){let n=ar(s,e).sort((i,o)=>i.order-o.order);return s.kids.map((i,o)=>{let r=n.filter(u=>u.kid===i.id),a=new Map;for(let u of r){if(u.state!=="upcoming")continue;let c=u.shows_from??u.due??s.today;a.set(c,[...a.get(c)??[],u])}let l=r.filter(u=>u.state==="overdue"),d=r.filter(u=>u.state==="open");return{kid:i.id,name:i.name,color:t?.get(i.id)??fe(o),overdue:l,now:d,done:r.filter(bt),later:[...a.entries()].sort(([u],[c])=>u.localeCompare(c)).map(([u,c])=>({date:u,chores:c})),left:l.length+d.length}})}function ur(s,t=1440){return ar(s,t).filter(e=>e.state==="overdue"&&!id(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||Gs(e,s.today))).sort((e,n)=>e.state===n.state?e.order-n.order:e.state==="overdue"?-1:1)}function Vs(s){return!s.chores.length&&!s.templates.length}var mt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function ln(s){let t=s.trim();if(!t)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let n of t.split(",")){let[i,o]=n.split("-").map(r=>mt.indexOf(r.trim()));if(i===void 0||i<0||o!==void 0&&o<0)return null;if(o===void 0)e.add(i);else for(let r=0;r<=(o-i+7)%7;r++)e.add((i+r)%7)}return e}function qs(s){let t=[...new Set(s)].sort((n,i)=>n-i);if(t.length===0||t.length===7)return"";let e=[];for(let n of t){let i=e.at(-1);i&&i.at(-1)===n-1?i.push(n):e.push([n])}return e.flatMap(n=>n.length>=3?[`${mt[n[0]]}-${mt[n.at(-1)]}`]:n.map(i=>mt[i])).join(", ")}var vt="none";function dn(s){return s==="daily"||s==="school"?"":"Any"}function pr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function fr(s){let t=s.days??dn(s.repeats),e=s.repeats==="daily"&&t!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:t,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function Ys(s){return s.title.trim()?s.who.length?s.days===vt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function gr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function Xs(s){let t=s%100;return t>=11&&t<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function Js(s,t,e=1,n=!1,i=!1){if(s==="school"){let u=t.trim().replace(/-/g,"–"),c=i?u?`${u} Bring lunch days`:"Bring lunch days":u?`${u} school days`:"Every school day";return n?`${c}, the night before`:c}let o={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${o}s`:`each ${o}`,a=t.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(u=>{let c=u.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${Xs(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function Qs(s,t,e=!1){let n=s.map(o=>t.find(r=>r.id===o)?.name??o);if(!n.length)return"Nobody yet";let i=n.length===1?n[0]:`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`;return e&&n.length>1?`${i} take turns`:i}function Zs(s){let t=s.indexOf(":"),e=t<0?s:s.slice(0,t),n=t<0?"":s.slice(t+1);switch(e){case"who":return n?`“${n}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${n}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${n}” couldn’t be read`;case"take_turns":return`“Take turns: ${n}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${n}”) couldn’t be read`}}function Je(s){if(Number.isInteger(s))return String(s);let t=Math.trunc(s);return Math.abs(Math.abs(s-t)-.5)<1e-9?`${s<0?"-":""}${Math.abs(t)||""}½`:String(Math.round(s*10)/10)}function eo(s,t){return!!s?.points?.leaders.includes(t)}function mr(s){let t=/\d+/.exec(s)?.[0];return t?Math.min(1e3,Number(t.slice(0,5))):null}function ad(s){let t=Math.max(1,s.every??1),e=(s.days??dn(s.repeats)).trim(),n;return s.repeats==="daily"?n=7/t:s.repeats==="monthly"?n=12/52/t:s.repeats==="school"?n=e?ln(e)?.size??5:5:n=e===""||e.toLowerCase()==="any"?1/t:(ln(e)?.size??1)/t,s.take_turns&&s.who.length>1?n/s.who.length:n}function br(s,t,e=1){let n=Object.fromEntries(t.map(i=>[i,0]));for(let i of s){if(i.paused||i.problems.length)continue;let o=(i.points??e)*ad(i);for(let r of i.who)r in n&&(n[r]=n[r]+o)}for(let i of t)n[i]=Math.round(n[i]*2)/2;return n}function qn(s,t){return`${s}|${t}`}function Bt(s,t){let[e,n,i]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1,i+t)).toISOString().slice(0,10)}function Yn(s){let[t,e,n]=s.split("-").map(Number);return(new Date(Date.UTC(t,e-1,n)).getUTCDay()+6)%7}function vr(s,t){return s.days_off.find(e=>e.first<=t&&t<=e.last)??null}function yr(s,t){return Yn(t)<5&&!vr(s,t)}function cn(s,t,e=new Map){if(!yr(s,t))return null;let n=qn(s.id,t);if(e.has(n)){let o=e.get(n);return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}let i=s.picks[t];return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}function Nt(s,t){return yr(s,t)?s.menus?.[t]??null:null}var ld="From the school's menu feed.";function dd(s){let t=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==ld);return t.length?t.join(`
`):null}function Ie(s){return s.slice(0,7)}function Xn(s){let[t,e]=s.split("-").map(Number);return new Date(Date.UTC(t,e-1,1)).toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}function to(s,t=1){let[e,n]=s.split("-").map(Number);return new Date(Date.UTC(e,n-1+t,1)).toISOString().slice(0,7)}function xr(s){let t=[];for(let e=Ie(s.first);e<=Ie(s.last);e=to(e))t.push(e);return t}function wr(s,t,e,n=new Map){let i=`${e}-01`,o=Bt(i,-Yn(i)),r=[];for(;Ie(o)<=e;){let a=[];for(let l=0;l<5;l++){let d=Bt(o,l),u=Ie(d)!==e,c=u?null:vr(t,d),p=u?null:cn(t,d,n);a.push({date:d,day:Number(d.slice(8)),outside:u,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:u?null:Nt(t,d)?.dish??null,sides:u?null:dd(Nt(t,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),o=Bt(o,7)}return r}function $r(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function kr(s,t=!1){let e=0,n=0;for(let i of s.flat())i.outside||i.past&&!t||!i.lunch||(i.lunch==="bring"?e++:n++);return{bring:e,buy:n}}function Tr(s,t,e,n=new Map){let i=e<780?0:1;for(let o=i;o<8;o++){let r=Bt(t,o),a=cn(s,r,n);if(!a)continue;let l=je(t,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":be(r),date:r,menu:Nt(s,r)?.dish??null}}return null}var cd={timeline:"timeline",full:"timeline",compact:"compact"};function yt(s){let t=new URLSearchParams(s),e={},n=cd[(t.get("view")??"").trim().toLowerCase()];n&&(e.view=n),["off","no","false","0"].includes((t.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(t.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let i=(t.get("page")??"").trim().toLowerCase();return(i==="rides"||i==="chores"||i==="lunch")&&(e.page=i),["show","yes","on","true","1"].includes((t.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((t.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var hd=["auth_callback","code","state"];function no(s){let t=new URLSearchParams(s);for(let n of hd)t.delete(n);let e=t.toString();return e?`?${e}`:""}function so(s,t=0){return s==null||!Number.isFinite(s)?t:s}function ud(s,t){let e=t.takes!=null&&t.planned!=null?t.planned+t.takes:t.end;if(t.attending===!1)return t.end;for(let n of s.rides)n.serves.includes(t.id)&&n.end!=null&&(e=Math.max(e,n.end));for(let n of Object.values(s.drivers))for(let i of n.segments)i.type==="home"||i.end==null||(i.serves===t.id||i.event===t.id)&&(e=Math.max(e,i.end));return e}function pd(s,t){let e=[],n=[],i=()=>{let o=n[n.length-1];o&&so(o.end)>t&&e.push(...n),n=[]};for(let o of s){if(o.start==null||o.end==null)continue;if(o.type==="home"||o.type==="stay"){i(),o.end>t&&e.push(o);continue}let r=n[n.length-1];r&&r.end!==o.start&&i(),n.push(o)}return i(),e}function fd(s,t){let e=new Set(s.events.filter(o=>ud(s,o)<=t).map(o=>o.id)),n=o=>so(s.rides[o??-1]?.end,-1)<=t,i=o=>o.type==="act"?e.has(o.event??""):n(o.ride);return{...s,events:s.events.filter(o=>!e.has(o.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([o,r])=>[o,{...r,items:r.items.filter(a=>!i(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([o,r])=>[o,{...r,segments:pd(r.segments,t),outings:r.outings.filter(a=>a.start==null||so(a.end,a.start)>t),busy:r.busy.filter(a=>a.end>t)}])),clashes:s.clashes.filter(o=>!i(o.a)&&!i(o.b)),issues:s.issues.filter(o=>!o.event||!e.has(o.event)),done:e.size,from:t}}function _r(s,t){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=t.date).map(e=>e.date===t.date?fd(e,t.minutes):e)}}var Er=lt`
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
`;function gd(s,t,e,n,i=14){let o=s.top-i-8,r=e.h-s.bottom-i-8,a=t.h<=o,l=t.h<=r,d=n?a||!l&&o>r:!l&&(a||o>r),u=d?s.top-i-t.h:s.bottom+i,c=Math.max(8,Math.min(u,e.h-8-t.h)),p=Math.max(8,Math.min(s.x-t.w/2,e.w-8-t.w));return{left:Math.round(p),top:Math.round(c),above:d}}function hn(s,t){for(let e of s.composedPath()){if(e===t)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var Jn=class{constructor(t,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=t=>{if(t.pointerType==="touch"||t.buttons)return;let e=t.composedPath().includes(this.host)?hn(t,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:t.clientX,y:t.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=t=>{t.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=t=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),t.pointerType!=="touch"||!t.isPrimary)return;let e=hn(t,this.host);if(!e)return;let n={x:t.clientX,y:t.clientY},i=setTimeout(()=>{let o=this.press;!o||o.el!==e||!e.isConnected||(o.done=!0,this.show(e,{x:n.x,top:n.y,bottom:n.y},!0,36),this.held=!0)},500);this.press={id:t.pointerId,x:n.x,y:n.y,el:e,timer:i,done:!1}};this.onMove=t=>{let e=this.press;e&&t.pointerId===e.id&&!e.done&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.endPress()};this.onUp=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=t=>{let e=this.press;!e||t.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=t=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(t.stopPropagation(),t.preventDefault())};this.onContextMenu=t=>{let e=t.pointerType==="touch";(this.press||this.held&&this.anchor||e&&hn(t,this.host))&&t.preventDefault()};this.onFocusIn=t=>{let e=hn(t,this.host);if(!e||!e.matches(":focus-visible"))return;let n=e.getBoundingClientRect();this.show(e,{x:n.left+Math.min(n.width/2,120),top:n.top,bottom:n.bottom},!1,8)};this.onFocusOut=t=>{this.anchor&&hn(t,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=t=>{t.key!=="Escape"||!this.anchor||(this.hide(),t.stopImmediatePropagation())};this.host=t,this.root=e}connect(){let t=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),t.addEventListener("pointerdown",this.onDown,{capture:!0}),t.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),t.addEventListener("pointerup",this.onUp,{capture:!0}),t.addEventListener("pointercancel",this.onCancel,{capture:!0}),t.addEventListener("click",this.onClick,{capture:!0}),t.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.addEventListener("wheel",this.hide,{passive:!0}),t.addEventListener("focusin",this.onFocusIn),t.addEventListener("focusout",this.onFocusOut),t.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let t=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),t.removeEventListener("pointerdown",this.onDown,{capture:!0}),t.removeEventListener("pointermove",this.onMove,{capture:!0}),t.removeEventListener("pointerup",this.onUp,{capture:!0}),t.removeEventListener("pointercancel",this.onCancel,{capture:!0}),t.removeEventListener("click",this.onClick,{capture:!0}),t.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),t.removeEventListener("wheel",this.hide),t.removeEventListener("focusin",this.onFocusIn),t.removeEventListener("focusout",this.onFocusOut),t.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let t=this.anchor;t&&(!t.isConnected||!t.dataset.note?this.hide():this.tip&&this.tip.textContent!==t.dataset.note&&(this.tip.textContent=t.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let t=document.createElement("div");return t.className="note-tip",t.id="note-tip",t.setAttribute("role","tooltip"),this.root.appendChild(t),this.tip=t,t}show(t,e,n,i){let o=t.dataset.note;if(!o)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==t&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=o,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=gd(e,a,l,n,i);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),t.setAttribute("aria-describedby",r.id),t.classList.add("noting"),this.anchor=t}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(t){return{x:t.x,top:t.y-4,bottom:t.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,t=new Map;Yi((e,n)=>{let i=`${n}|${e}`,o=t.get(i);if(o!==void 0)return o;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=n,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,o=s.getBoundingClientRect().width,t.size>2e4&&t.clear(),t.set(i,o),o):null})})();var Vc=6e3,qc=1800,ma="mydashlight.rides.view",Yc=1100,Xc=440,Jc=700,Qc=3*6e4,aa=1200,Zc=450,eh=110;function th(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var rs=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,la=ue`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,nh=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,da=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,sh=new URL("emoji.json",import.meta.url).href,ca=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],ha=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,ua=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,oh=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,ih=ue`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,fn={bring:"Bring",buy:"Buy"};function rh(s,t){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return t<=1?e:`${e}s${s==="monthly"&&t===3?" (quarterly)":s==="monthly"&&t===12?" (yearly)":""}`}function Pe(s){let t=/\p{L}|\p{N}/u.exec(s);return t?t[0].toUpperCase():"?"}function To(s){return At(s)}function ah(s,t){return Fs(s,t)||Be(s).split(",")[0]}function lh(s){let t=s.map(e=>`${e}’s`);return t.length<2?t[0]??"":`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`}function dh(){try{return localStorage.getItem(ma)==="timeline"?"timeline":"compact"}catch{return"compact"}}function ch(s){try{localStorage.setItem(ma,s)}catch{}}function mn(s,t){return he(s).includes(t)?ve(s,t):Te(s,t)}function pa(s,t,e){let n=t.map(o=>mn(s,o)),i=n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} & ${n[n.length-1]}`;return!i||e.toLowerCase().startsWith(`${i.toLowerCase()} `)?e:`${i} ${e}`}function hh(s){let t=`${be(s.first)} ${At(s.first)}`;return s.all_day?s.last!==s.first?`${t} to ${be(s.last)} ${At(s.last)}`:`${t} · all day`:`${t} · ${U(s.start)}–${U(s.end)}`}function uh(s,t){if(t.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=ba(s,t),n=l=>(l??[]).filter(d=>t.people.includes(d)&&d!==e),i=n(t.ownWay),o=n(t.ownBack),r=t.people.find(l=>he(s).includes(l));if(!e||e===r&&!i.length&&!o.length)return{driver:"",riders:[],backRiders:[]};let a=l=>t.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(i),backRiders:a(o)}}function ba(s,t){if(t.driver==="none")return null;let e=he(s).filter(i=>t.people.includes(i)),n=t.people.filter(i=>e.includes(i));return t.driver&&n.includes(t.driver)?t.driver:n[0]??null}function gn(s){return s.days.every(t=>!t.events.length)}var bn=class extends Oe{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=yt(location.search).view;this.urlPage=yt(location.search).page;this.urlPast=yt(location.search).past;this.urlDayPicker=yt(location.search).daypicker;this.shownFor=null;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let n=e.currentTarget;this.drag={el:n,x:e.clientX,y:e.clientY,top:n.scrollTop,left:n.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let n=this.drag;if(!n)return;let i=e.clientX-n.x,o=e.clientY-n.y;if(!n.moved){if(Math.abs(i)+Math.abs(o)<6)return;n.moved=!0;try{n.el.setPointerCapture(n.id)}catch{}n.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),n.el.scrollTop=n.top-o,n.el.scrollLeft=n.left-i};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},Qc))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??dh(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),n=`${e.date}|${e.minutes}`;n!==this.minuteKey&&(this.minuteKey=n,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),Vc),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new Jn(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.railTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let n=this.keepAt;this.keepAt=null,this.scrollToTime(n)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let n=new Map(this.lunchDraft);for(let[i,o]of this.lunchDraft){let[r,a]=i.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===o||!cn(l,a))&&n.delete(i)}this.lunchDraft=n}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let n=new Map(this.choreDraft);for(let i of e.chores){let o=n.get(i.id);o===void 0||!fa(i,o)||(n.delete(i.id),o===!0&&i.earned&&this.flashPoints(i.id,i.earned))}for(let i of n.keys())e.chores.some(o=>o.id===i)||n.delete(i);this.choreDraft=n}}),this.stopWatching=this.backend.watch(e=>{this.plan=Zi(e),this.error=null,this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:qc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<Yc)return!1;let e=this.plan;return!e||this.width-Xc>=Ns(_e(e).length,he(e).length)}today(){return qt(this.plan?.time_zone??th())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let n=this.today(),i=`${n.date}|${n.minutes}`;return(this.shownFor?.plan!==e||this.shownFor.key!==i)&&(this.shownFor={plan:e,key:i,shown:_r(e,n)}),this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let n=this.today(),i=`${this.mode}|${this.boardWidth}|${n.date}|${n.minutes}`;if(this.board==null||e!==this.boardPlan||i!==this.boardKey){let o=this.board,r=this.boardPlan;this.board=Qi(e,this.mode,this.boardWidth,n),this.boardPlan=e,this.boardKey=i,o&&r&&this.keepPlace(o,r,e)}return this.board}keepPlace(e,n,i){let o=this.scroller;if(!o||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||o.scrollTop<=0)return;let r=e.dayHeads.find(u=>u.date===this.pinDay)?.h??an,a=zs(e,o.scrollTop+r+4),l=n.days[Math.floor(a/1440)]?.date,d=l?i.days.findIndex(u=>u.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(n=>n.date===e):-1}scrollToTime(e,n,i=!1){let o=this.scroller;if(!o||!this.board)return;let r=this.topFor(e,n);Math.abs(o.scrollTop-r)>=2&&(i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?o.scrollTo({top:r,behavior:"smooth"}):o.scrollTop=r),this.syncDay()}topFor(e,n){let i=this.board,o=i.dayHeads.find(r=>r.date===n)?.y??0;return Math.max(o,qi(i,e)-Wi(i,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let n=this.today(),i=Math.max(0,this.dayIndexOf(n.date));return{t:i*1440+(this.mode==="timeline"&&i===this.dayIndexOf(n.date)?n.minutes-45:0),date:e.days[i]?.date}}scrollToNow(e=!1){let n=this.nowSpot();n&&this.scrollToTime(n.t,n.date,e)}goToDay(e,n=!1){let i=this.boardPlan;if(!i)return;let o=this.today();if(e===o.date){this.scrollToNow(n);return}let r=this.dayIndexOf(e),a=i.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let u of d.outings)u.start!=null&&(l=Math.min(l,u.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,n)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let n=e.scrollTop,i=this.board.dayHeads[0];for(let p of this.board.dayHeads)p.y<=n+1&&(i=p);this.pinDay!==i.date&&(this.pinDay=i.date);let o=this.board.dayHeads[this.board.dayHeads.indexOf(i)+1],r=o?Math.min(0,o.y-n-i.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,u=this.nowSpot(),c=this.today().date;if(u){let p=n-Math.min(this.topFor(u.t,u.date),e.scrollHeight-e.clientHeight),h=p>0?"up":"down";this.board.dayHeads.some(g=>g.date===c)&&i.date!==c?d=`${h}|Today`:this.mode==="timeline"&&Math.abs(p)>e.clientHeight*.6&&(d=`${h}|${i.date===c?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,n,i){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let o=i!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,i??o),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,o,n&&n!==e.kid?n:void 0,i)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof ce?a:new ce("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,n){this.pointsFlash=new Map(this.pointsFlash).set(e,n),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==n)return;let i=new Map(this.pointsFlash);i.delete(e),this.pointsFlash=i},2600)}renderScore(e,n=!1){let i=this.chores?.points,o=i?.scores[e];if(!i||o===void 0)return $;let r=i.leaders.includes(e),a=Je(o),l=n?i.possible?.[e]:void 0,d=`${a} ${o===1?"point":"points"}${l!==void 0?` out of ${Je(l)}`:""} in the last ${i.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${Je(l)}</span>`:$}</span
    >`}choreDone(e){let n=this.choreDraft.get(e.id);return n===void 0?bt(e):n!==!1}editMenu(e,n){let i=this.lunch?.kids??[],o=Nt(e,n),r=i.filter(a=>a.id===e.id||o&&Nt(a,n)?.dish===o.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:n,dish:o?.dish??"",details:o?.details??"",kids:r,had:!!o,busy:!1}}async saveMenu(e=!1){let n=this.menuEdit;if(!(!n||!this.backend||!n.kids.length)){this.menuEdit={...n,busy:!0};try{await this.backend.setLunchMenu(n.kids,n.date,e?"":n.dish.trim(),e?"":n.details.trim()),this.menuEdit=null}catch(i){this.menuEdit={...n,busy:!1};let o=i instanceof ce?i:new ce("error",String(i));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async saveLunch(e,n,i){if(!this.backend||!n.length)return;let o=new Map(this.lunchDraft);for(let r of n)o.set(qn(e,r),i);this.lunchDraft=o;try{await this.backend.setLunch(e,n,i)}catch(r){let a=new Map(this.lunchDraft);for(let d of n)a.delete(qn(e,d));this.lunchDraft=a;let l=r instanceof ce?r:new ce("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let n=this.chores?.kids[0]?.id;this.choreEdit=e?fr(e):pr(this.chores?.kids.length===1&&n?[n]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(ra(),ia))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||Ys(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(gr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(n){this.choreBusy=!1;let i=n instanceof ce?n:new ce("error",String(n));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(n){this.choreBusy=!1,this.removeArmed=!1;let i=n instanceof ce?n:new ce("error",String(n));this.showToast(i.code==="preview"?i.message:`Couldn’t remove that. ${i.message}`)}}}setMode(e){if(e===this.mode)return;let n=this.scroller,i=this.board?.dayHeads.find(o=>o.date===this.pinDay)?.h??an;this.keepAt=n&&this.board?zs(this.board,n.scrollTop+i+4):null,this.mode=e,this.urlView||ch(e)}findUnplaced(e,n){return this.plan?.days.find(i=>i.date===e)?.unplaced?.find(i=>i.id===n)??null}openForPick(e,n){let i=this.findUnplaced(e,n),o=this.plan;if(!i||!o)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([..._e(o),...he(o)]);this.forPick={day:e,id:n,placed:!1,label:`${U(i.at)} ${i.title}`,recurring:!!i.recurring,word:i.reason==="unknown"?i.word:null,fromNotes:!!i.from_notes,people:i.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,n){let i=this.plan,o=i?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===n);if(!i||!o)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([..._e(i),...he(i)]),a=l=>o.driver&&o.driver!=="none"?o.people.filter(d=>r.has(d)&&d!==o.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:n,placed:!1,label:`🏨 ${o.title}`,recurring:!1,word:null,fromNotes:!!o.from_notes,people:o.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!o.timed,driver:o.driver==="none"||he(i).includes(o.driver??"")?o.driver??"":"",ownWay:a(o.riders),ownBack:a(o.back_riders??o.riders),noAddress:!!o.no_address,maybe:!o.stay}}changeForPick(e,n,i){let o=e.who?.[i.event_id],r=o?.people??[i.own??i.kid];this.closeEditor(),this.forPick={day:n.date,id:i.id,placed:!0,label:`${U(i.start)} ${i.title}`,recurring:i.recurring,word:null,fromNotes:!!o?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,n,i){let o=this.plan,r=Fn(o,e,n,i);if(!o||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([..._e(o),...he(o)]);this.outsideAdd={day:e,feed:n,key:i,people:r.people.filter(l=>a.has(l)),name:null,every:!1,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,n=this.plan,i=this.backend,o=e&&Fn(n,e.day,e.feed,e.key);if(!e||!n||!i||!o)return;let r=(e.name??pa(n,e.people,o.title)).trim()||o.title;this.outsideAdd={...e,busy:!0};try{let a=await i.addOutside(e.feed,e.key,e.people,r,e.every&&o.alike>1);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof ce?a:new ce("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let n=this.backend,i=this.plan;if(!n||!i)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let o=Lt(i,e);this.save("removeAll",e,async()=>{let r=await n.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${o}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let n=this.plan,i=Fn(n,e.day,e.feed,e.key),o=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!i)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${o}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=g=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...g})},l=g=>a({people:e.people.includes(g)?e.people.filter(v=>v!==g):[...e.people,g]}),d=Ee(n),u=_e(n),c=Lt(n,i.feed),p=e.name??pa(n,e.people,i.title),h=(g,v,w,E)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${w.color};--rgb:${w.rgb}"
      aria-pressed=${e.people.includes(g)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(g)}
    >
      <span class="avatar ${E?"driver":""}" aria-hidden="true">${Pe(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i.title}</span>
          <span class="ed-meta">${hh(i)}${i.place?` · ${i.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${o}
      </div>
      ${i.notes?f`<p class="field-hint outside-notes">${i.notes}</p>`:$}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${u.map(g=>h(g,Te(n,g),d.get(g)??fe(0),!1))}
          ${he(n).map(g=>h(g,ve(n,g),Fe,!0))}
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
        It goes on your calendar like any event${!i.all_day&&e.people.some(g=>u.includes(g))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&i.alike>1?`Add all ${i.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}async saveForPick(e="save"){let n=this.forPick,i=this.plan,o=this.backend;if(!n||!i||!o||e==="save"&&!n.people.length)return;let r=e==="clear"?[]:n.people;this.forPick={...n,busy:!0};try{e==="notStay"?await o.setPeople(n.id,null,"this",void 0,!1):await o.setPeople(n.id,r,n.scope,n.stay&&n.timed&&e==="save"?uh(i,n):void 0,n.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=n.label.replace(/^\S+ /,""),l=r.map(u=>mn(i,u)),d=he(i).filter(u=>r.includes(u));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:n.stay?`Saved. ${Ot(d.map(u=>ve(i,u)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Ot(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void o.setPeople(n.id,null,"this",void 0,null).catch(u=>this.showToast(`Couldn’t undo that. ${String(u)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof ce?a:new ce("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let n=this.plan,i=e.stay?n?.days.some(y=>y.date===e.day&&y.all_day?.some(N=>N.id===e.id&&(N.stay||N.can_stay))):e.placed?n?.days.some(y=>y.date===e.day&&y.events.some(N=>N.id===e.id)):!!this.findUnplaced(e.day,e.id),o=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!n||!i&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${o}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(N=>N!==y):[...e.people,y]}),u=Ee(n),c=_e(n),p=c.length>1&&c.every(y=>e.people.includes(y)),g=[...c,...he(n)].filter(y=>e.people.includes(y)),v=g.map(y=>mn(n,y)),w=!!e.stay&&!g.some(y=>he(n).includes(y)),E=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,m=(y,N,q,ne)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${q.color};--rgb:${q.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${ne?"driver":""}" aria-hidden="true">${Pe(N)}</span>${N}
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
                Just ${be(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:$}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>m(y,Te(n,y),u.get(y)??fe(0),!1))}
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
          ${he(n).map(y=>m(y,ve(n,y),Fe,!0))}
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
    `}renderStayDrive(e,n,i){let o=n.people.filter(c=>he(e).includes(c)),r=ba(e,n),a=n.people.filter(c=>c!==r),l=Ee(e),d=_e(e),u=(c,p)=>{let h=n[p]??[],g=!d.includes(c),v=g?Fe:l.get(c)??fe(0),w=mn(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${h.includes(c)?"false":"true"}
        ?disabled=${n.busy}
        @click=${()=>i({[p]:h.includes(c)?h.filter(E=>E!==c):[...h,c]})}
      >
        <span class="avatar ${g?"driver":""}" aria-hidden="true">${Pe(w)}</span>${w}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${o.length+1},1fr)">
          ${o.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${n.busy} @click=${()=>i({driver:c})}>
              ${ve(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${n.busy} @click=${()=>i({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${ve(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>u(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>u(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:$}
      ${n.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:$}`}renderForLine(e,n,i){let o=e.who?.[i.event_id];if(!o)return $;let r=Ee(e);return f`<span class="ed-for"
      >${o.people.map(a=>{let l=r.get(a)??Fe,d=mn(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Pe(d)}</span>${d}</span
        >`})}${o.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,n,i)}
      >
        Change
      </button></span
    >`}findEvent(e){let n=this.plan?.days.find(o=>o.date===e.day),i=n?.events.find(o=>o.id===e.event);return n&&i?{day:n,event:i}:null}open(e,n=!1){e&&(this.flushArrive(),this.flushLeave(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1},n&&this.reveal(e))}reveal(e){let n=this.findEvent(e),i=this.dayIndexOf(e.day);!n||i<0||this.scrollToTime(i*1440+Math.max(0,(n.event.arrive_by??n.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.timesOpen={arrive:!1,leave:!1}}showToast(e,n=null){this.toast=e,this.toastUndo=n,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},n?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,n,i){if(!this.pending){this.pending={key:e,value:n};try{await i()}catch(o){let r=o instanceof ce?o:new ce("error",String(o));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,n,i,o){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&o.includes(e.drop)){o.includes(i)?this.save("both",i,()=>r.setRide(e.id,"both",i,this.scope)):this.save(`${n}`,i,()=>r.setRide(e.id,n,i,this.scope,!1));return}this.save(`${n}`,i,()=>r.setRide(e.id,n,i,this.scope))}setAttending(e,n){if(!this.backend||e.attending!==!1===n)return;let i=this.backend,o=this.plan,r=!n&&o?Gi(o,e):null;if(r&&o){let a=Rt(o,e),l=o.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",n,async()=>{await i.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>i.setPeople(d,l,"this")):null)});return}this.save("attending",n,()=>i.setAttending(e.id,n,"this"))}findAnyCopy(e,n){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&n.includes(r.own??r.kid))?.id??null}toggleStay(e,n,i){if(!this.backend)return;let o=this.backend;if(n&&(e.drop!==i||e.pick!==i)){this.save("stay",!0,()=>o.setRide(e.id,"both",i,this.scope,!0));return}this.save("stay",n,()=>o.setStay(e.id,n,this.scope))}toggleAlong(e,n,i="drop"){if(!this.backend)return;let o=this.backend,r=i==="pick"?e.pick_along??[]:e.along,a=r.includes(n)?r.filter(l=>l!==n):[...r,n];this.save(`along-${i}`,a,()=>o.setTakeAlong(e.id,a,this.scope,i))}setTakes(e,n){if(!this.backend||(e.takes??null)===n)return;let i=this.backend;this.save("takes",n,()=>i.setTakes(e.id,n,this.scope))}nudgeArrive(e,n){let o=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+n;this.arriveDraft=o===e.start?null:o,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),aa)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let i=this.findEvent(n);if(!i||i.event.arrive_by===e){this.arriveDraft=void 0;return}let o=this.backend,r=i.event.id,a=this.scope;this.save("arrive",e,()=>o.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,n){let i=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,o=Math.max(e.start+5,(i??e.end)+n);this.leaveDraft=o===e.end?null:o,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),aa)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,n=this.sel;if(e===void 0||!n||!this.backend)return;let i=this.findEvent(n);if(!i||(i.event.leave_by??null)===e){this.leaveDraft=void 0;return}let o=this.backend,r=i.event.id,a=this.scope;this.save("leave",e,()=>o.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,eh)},Zc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let n=this.backend,i=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{let l=await n.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let o=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{await n.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>n.applySuggestion(e))}render(){let e=this.plan,n=this.currentBoard(),i=this.shownPlan(),o=i?er(i,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?ur(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",u=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(o,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<Jc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,o,a.length)} ${c?this.renderBanner(e):$}
          <main>
            ${c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${n&&e?gn(e)?this.renderQuiet(e):this.renderBoard(n):this.renderEmpty()}
                  ${n&&i&&!gn(i)?this.renderDayRail(i):$}
                  ${n&&this.away?this.renderBackToToday(this.away):$}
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
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,n,i){let o=n.problems+i;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,h=`Plan from ${ps(new Date(e.updated),new Date,p)}`;if(this.error){let g=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:ei(this.error),detail:g?null:this.error.message,age:h}}else e.status&&!e.status.ok?l={...ti(e.status.error),age:h}:this.backend?.live||(a=`Updated ${ps(new Date(e.updated),new Date,p)}`)}let d=(p,h,g)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${g}<span class="seg-label">${h}</span>
      </button>
    `,u=Ve(r.minutes),c=!!e&&gn(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${ue`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:$}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Be(r.date)}, ${u}`}>
            <span class="hm">${u.slice(0,-3)}</span><span class="ampm">${u.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Be(r.date)}${a?f`<span class="status"> · ${a}</span>`:$}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,nr(e,r),n):$}
        <div class="controls">
          ${this.wide||c&&!i?$:f`<button type="button" class="attn-btn ${o?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${o}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",ue`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",ue`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?$:d("lunch","Lunch",ue`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):$}
    `}renderViewToggle(){let e=this.mode==="compact",n=e?"Expand":"Condense",i=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",o=e?ue`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:ue`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return f`<div class="corner">
      <button type="button" class="view-toggle" title=${i} aria-label=${i} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${ue`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${o}</svg>`}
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
    </button>`}renderNext(e,n,i){if(!n){let d=this.today().date,u=i.unassigned,c=i.laterUnassigned;if(u){let h=f`<span class="next-eyebrow">No trips planned yet</span>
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
      </div>`}let o;n.ongoing?o="On the road now":n.ahead===0?o=n.inMinutes<180?`Next trip · in ${Pt(n.inMinutes)}`:"Next trip · later today":n.ahead===1?o="Next trip · tomorrow":o=`Next trip · ${be(n.date)}`;let r=!n.ongoing&&n.ahead===0&&n.inMinutes<=30,a=f`
      <span class="next-eyebrow">${o}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Pe(n.name)}</span>
        <span class="next-lead">${n.name} · ${n.lead}</span>
        <span class="next-kids">${n.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${n.warn?f`<span class="next-stop warn">${n.warn}</span>`:n.stop?f`<span class="next-stop">${n.stop}</span>`:$}
      </span>
    `,l=`next ${n.ongoing?"ongoing":r?"soon":""}`;return n.target?f`<button type="button" class=${l} @click=${()=>this.open(n.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return $;let n=this.today().date,i=Ee(e),o=this.railShown;return f`<div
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
        ${e.days.map(r=>{let a=Hs(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?Fe.color:i.get(c.kid)?.color??fe(0).color),u=`${Be(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===n?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${u}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===n?"Today":be(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:$}
          </button>`})}
      </nav>
    </div>`}renderBackToToday(e){let[n,i]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${ue`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${n==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${i==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let n=_e(e),i=he(e),o=Ee(e),r=n.map(a=>Te(e,a));return f`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${n.slice(0,3).map((a,l)=>ue`<circle cx=${50+l*30} cy="80" r="11" fill=${o.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${lh(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${n.map(a=>{let l=o.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Pe(Te(e,a))}</span>
            <span class="qw-name">${Te(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${i.map(a=>f`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Pe(ve(e,a))}</span>
            <span class="qw-name">${ve(e,a)}</span>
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
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${Dt}px">
            ${e.allDay.slice(e.inline).map(i=>this.renderStripChip(e,i,n))}
          </div>`:$}`}renderStripChip(e,n,i){let o=f`<span class="strip-title">${n.title}</span>${n.note?f`<span class="strip-note">${n.note}</span>`:$}${n.notes?la:$}`,r=n.pick,a=n.stay??n.canStay,l=n.outside;return l?f`<button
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
        >`}renderBoard(e){let n=this.sel,i=n?this.findEvent(n):null,o=new Set(i?i.event.own?[i.event.id]:i.day.events.filter(h=>!h.own&&h.event_id===i.event.event_id).map(h=>h.id):[]),r=h=>!!h&&!!n&&h.day===n.day&&o.has(h.event),a=e.dayHeads.find(h=>h.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],u=Math.max(e.height+8,192),c=100,p=[...e.links.map(h=>({t:"link",x:h,z:h.layer??0})),...e.preps.map(h=>({t:"prep",x:h,z:h.layer??c-1})),...e.cards.map(h=>({t:"card",x:h,z:h.layer??c})),...e.rides.map(h=>({t:"ride",x:h,z:h.layer??c+1}))].sort((h,g)=>h.z-g.z);return f`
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
          ${e.columns.map(h=>f`<div class="col-head ${h.kind} ${eo(this.chores,h.id)?"leader":""}" style="left:${h.x}px;width:${h.w}px;--c:${h.dot};--rgb:${h.rgb}">
              <span class="avatar ${h.kind}" aria-hidden="true">${Pe(h.name)}</span>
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
          ${ze(e.bands,h=>h.key,h=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;background:rgba(${h.color.rgb},0.10);border-color:rgba(${h.color.rgb},0.45)"
              ></div>`)}
          ${ze(e.busy,h=>h.key,h=>f`<div class="busy" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span style="top:${h.labelY}px">${h.label}</span>
              </div>`)}
          ${ze(e.windows,h=>h.key,h=>f`<div class="window" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">
                <span>${h.label}</span>
              </div>`)}
          ${ze(p,h=>h.x.key,h=>{if(h.t==="link"){let m=h.x;return f`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface)"
                ></div>`}if(h.t==="prep"){let m=h.x;return f`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface);color:${m.color.ink}"
                >
                  ${m.label}
                </div>`}if(h.t==="ride"){let m=h.x;return f`<button
                  type="button"
                  class="ride ${m.dashed?"dashed":""} ${m.clash?"clash":""} ${m.h>=120?"tall":""}"
                  aria-label=${m.aria}
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;padding-top:${3+(m.tuckTop??0)}px;padding-bottom:${3+(m.tuckBottom??0)}px"
                  @click=${()=>this.open(m.target)}
                >
                  <span class="l1">${m.l1}</span>${m.show2?f`<span class="l2" style="-webkit-line-clamp:${m.lines2}">${m.l2}</span>`:$}
                </button>`}let g=h.x,v=g.color,w=g.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:g.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,E=g.outside?g.event.outside:void 0;return f`<button
                type="button"
                class="card ${g.wrap?"wrap":""} ${r(g.target)?"sel":""} ${g.clash?"clash":""} ${g.skipped?"skipped":""} ${g.cut?"cut":""} ${g.event.notes?"noted":""} ${E?"outside":""}"
                aria-label=${E?`${g.aria}. From ${E.name}, not on your calendar. Tap to add it`:g.aria}
                data-note=${g.event.notes||$}
                style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;${E?"":`background:${w};`}border-color:${g.clash?"var(--bad)":`rgba(${v.rgb},${E?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>E?this.openOutside(g.target.day,E.feed,E.key):this.open(g.target)}
              >
                ${g.event.notes?la:$}
                <span class="top">
                  <span class="title">${g.title}</span>
                  <span class="time">${g.time}${g.inline&&g.drop?f`<span class="line tone-${g.drop.tone} inline"> · ${g.drop.text}</span>`:$}</span>
                  ${g.showDrop&&g.drop&&!g.inline?f`<span class="line tone-${g.drop.tone}">${g.drop.text}</span>`:$}
                </span>
                ${g.showPick&&g.pick?f`<span class="line tone-${g.pick.tone}">${g.pick.text}</span>`:$}
                ${g.flag?f`<span class="line flag tone-${g.flag.tone}">${g.flag.text}</span>`:$}
              </button>`})}
          ${ze(e.stays,h=>h.key,h=>f`<button
                type="button"
                class="stay ${h.cut?"cut":""}"
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;border-color:${h.color.color};background:repeating-linear-gradient(135deg, rgba(${h.color.rgb},0.28) 0px, rgba(${h.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1" style="color:${h.color.ink}">${h.l1}</span><span class="l2">${h.l2}</span>
              </button>`)}
          ${ze(e.trips,h=>h.key,h=>f`<button
                type="button"
                class="trip ${h.bad?"bad":""} ${h.stops?"list":""} ${h.h>=120?"tall":""}"
                aria-label=${h.aria}
                style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"
                @click=${()=>this.open(h.target)}
              >
                <span class="l1">${h.l1}${h.kids.map(g=>f`<span class="kid-dot" style="background:${g}"></span>`)}</span>
                ${h.show2?f`<span class="l2">${h.l2}</span>`:$}
                ${h.stops?h.stops.map(g=>f`<span class="stop ${g.warn?"warn":""}">${g.text}</span>`):$}
                ${h.show3?f`<span class="l3">${h.l3}</span>`:$}
              </button>`)}
          ${ze(e.overlaps,h=>h.key,h=>f`<div class="overlap" aria-hidden="true" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px"></div>`)}
          ${ze(e.marks,h=>h.key,h=>f`<span class="mark" style="left:${h.x}px;top:${h.y}px;${h.right?"transform:translateX(-100%)":""}">${h.text}</span>`)}
          ${ze(e.folds,h=>h.key,h=>f`<div class="fold" style="top:${h.y}px;width:${l-60}px;height:${h.h}px" aria-hidden="true">
                ${ph(l-60,h.h)}
              </div>
              <span class="fold-label" style="top:${h.y+h.h/2-9}px" title="${Ve(h.from)} to ${Ve(h.to)}">${h.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:$}
        </div>
      </div>
    `}renderAttention(e,n){let{items:i,problems:o,later:r}=e,a=this.plan,l=o+n.length,d=this.chores,u=!!d&&!Vs(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?$:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${u?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${n.length?f`<div class="attn-chores">${n.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!o?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${ue`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${gn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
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
      ${this.wide&&a&&!gn(a)&&this.page==="rides"?this.renderLegend():$}
    `}kidColorOf(e){let n=this.plan?Ee(this.plan).get(e):void 0;if(n)return n;let i=this.lunch?.kids.findIndex(o=>o.id===e)??-1;return fe(Math.max(0,i))}renderLunchChip(e,n=!1){let i=this.lunch,o=i?.kids.find(u=>u.id===e);if(!i||!o)return $;this.tick;let r=this.today(),a=Tr(o,r.date,r.minutes,this.lunchDraft);if(!a)return $;let l=fn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${n?"small":""}" title=${d}
      >${a.lunch==="bring"?ha:ua}<span class="lunch-chip-text"
        >${l}${n?$:` ${a.when}`}${!n&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:$}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let n=xr(e),i=this.lunchMonth&&n.includes(this.lunchMonth)?this.lunchMonth:Ie(e.today),o=n.indexOf(i),r=u=>{let c=n[o+u];c&&(this.lunchMonth=c)},a=e.kids.some(u=>u.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(u=>u.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:$;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${o<=0} @click=${()=>r(-1)}>
            ${ue`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Xn(i)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${o<0||o>=n.length-1} @click=${()=>r(1)}>
            ${ue`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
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
          ${this.menuMode?"Done":f`${da} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${l.map(u=>this.renderLunchCard(e,u,i,a!==null))}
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
    </div>`}renderLunchCard(e,n,i,o){let r=this.kidColorOf(n.id),a=wr(e,n,i,this.lunchDraft),l=i<Ie(e.today),d=kr(a,l),u=a.flat(),c=u.filter(w=>!w.outside&&!w.past&&w.lunch),p=n.days_off.filter(w=>Ie(w.first)<=i&&i<=Ie(w.last)),h=w=>c.filter(E=>Yn(E.date)===w),g=w=>{let E=h(w);if(!E.length)return;let m=E.every(y=>y.lunch==="bring")?"buy":"bring";this.saveLunch(n.id,E.map(y=>y.date),m)},v=d.bring+d.buy?`${d.bring} Bring · ${d.buy} Buy${i===Ie(e.today)?" left this month":""}`:l?"No school days this month":"No school days left this month";return f`<section class="chore-col lunch-card ${o?"wide":""}" style="--c:${r.color};--rgb:${r.rgb};--k:${r.ink}" aria-label=${`${n.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Pe(n.name)}</span>
        <span class="ch-text">
          <span class="name">${n.name}</span>
          <span class="sub">${v}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${fn[n.default]} unless picked</span>
          ${e.kids.length<2?$:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${o?"Show everyone’s lunches":`Expand ${n.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=o?null:n.id}
              >
                ${o?ih:oh}${o?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${n.menu_feed&&!n.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${n.menu_feed.error?`: ${n.menu_feed.error}`:""}.</p>`:$}
      <div class="lunch-grid ${l?"over":""}" role="grid" aria-label=${`${n.name}, ${Xn(i)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((w,E)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!h(E).length}
            aria-label=${`${h(E).every(m=>m.lunch==="bring")?"Buy":"Bring"} every ${w} left in ${Xn(i)} for ${n.name}`}
            @click=${()=>g(E)}
          >
            ${w}
          </button>`)}
        ${u.map(w=>this.renderLunchCell(n,w,o))}
      </div>
      ${p.length?f`<p class="lunch-offs">
            No school:
            ${p.map(w=>{let E=w.first<`${i}-01`?`${i}-01`:w.first,m=Ie(w.last)>i?Bt(`${to(i)}-01`,-1):w.last;return`${E===m?To(E):`${To(E)}–${To(m)}`} ${$r(w.title)}`}).join(" · ")}
          </p>`:$}
    </section>`}renderLunchCell(e,n,i=!1){if(n.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(n.off!==null||!n.lunch)return f`<span class="lunch-day off ${n.today?"today":""}" title=${n.off??""}>
        <span class="lunch-num">${n.day}</span><span class="lunch-word">No school</span>
      </span>`;let o=n.lunch,r=o==="buy"?"bring":"buy",a=n.menu?`, ${n.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===n.date&&this.menuEdit.kids.includes(e.id),u=l?`${e.name}, ${Be(n.date)}${a||", no menu yet"}. Tap to ${n.menu?"change":"add"} the menu.`:`${e.name}, ${Be(n.date)}: ${fn[o]}${n.picked?"":" (not picked yet)"}${a}. Tap to ${fn[r]}.`;return f`<button
      type="button"
      class="lunch-day ${o} ${n.picked?"picked":"unpicked"} ${n.past?"past":""} ${n.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${n.past&&!l}
      aria-label=${u}
      @click=${()=>l?this.editMenu(e,n.date):void this.saveLunch(e.id,[n.date],r)}
    >
      <span class="lunch-num">${n.day}</span>
      <span class="lunch-word">${o==="bring"?ha:ua}${fn[o]}</span>
      ${n.menu?f`<span class="lunch-menu">${n.menu}</span>${i&&n.sides?f`<span class="lunch-sides">${n.sides}</span>`:$}`:l?f`<span class="lunch-menu add">${rs} Menu</span>`:$}
    </button>`}renderChoreRow(e,n=!1){let i=this.chores,o=this.choreDone(e),r=i.kids.findIndex(N=>N.id===e.kid),a=(this.plan?Ee(this.plan).get(e.kid):void 0)??fe(Math.max(0,r)),l=i.kids[r]?.name??"",d=this.choreDraft.get(e.id),u=d===void 0||fa(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=o&&u.done_by&&u.done_by!==e.kid?i.people?.find(N=>N.id===u.done_by)?.name??u.done_by_name??null:null,p=`${Vn(u,i.today,i.time_zone)}${c?` · by ${c}`:""}`,h=o||lr(e),g=o?this.pointsFlash.get(e.id):void 0,v=!o&&dr(e,Date.now()),w=`${n?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${g?`Earned ${Je(g)}. `:""}${o?"Done.":"Tap when it’s done."}`,E=f`<span class="box" aria-hidden="true"
        >${o?ue`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${It(u.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:$}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:$}
      <span class="chore-text">
        <span class="chore-title">${n?f`<span class="chore-kid">${l}</span> · `:$}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:$}</span>`:$}
      </span>
      ${g?f`<span class="pts-flash" aria-hidden="true">+${Je(g)}</span>`:$}`,m=`chore ${o?"done":""} ${It(u.state)?"skipped":""} ${e.state==="overdue"&&!o?"overdue":""} ${h?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return h?f`<button type="button" class=${m} style=${y} aria-pressed=${o?"true":"false"} aria-label=${w} @click=${()=>this.tapChore(e)}>
          ${E}
        </button>`:f`<div class=${m} style=${y}>${E}</div>`}renderChores(){let e=this.chores;if(e===void 0)return f`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return f`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return f`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(Vs(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${rs} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let n=e.templates.filter(r=>r.problems.length),i=n.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${n.length===1?"1 chore needs setting up":`${n.length} chores need setting up`}</h3>
          <div class="setup-list">${n.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:$;this.tick;let o=hr(e,this.plan?Ee(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${nh} Points this week`}</button>`:$}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${rs} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${da} Manage chores</button>
      </div>
      ${i}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${o.length}">
        ${o.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return f`<section class="chore-col ${eo(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Pe(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?fh(Ks(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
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
            ${n.later.map(i=>f`<h3 class="chore-group">${i.date===e.today?"Later today":ah(i.date,e.today)}</h3>
                ${i.chores.map(o=>this.renderChoreRow(o))}`)}
            ${!n.overdue.length&&!n.now.length&&!n.done.length&&!n.later.length?f`<p class="chore-none">No chores this week.</p>`:$}
          </div>`}renderPointsLog(e,n){let i=Ks(e,n);return f`<div class="points-log">
      ${i.length?i.map(o=>f`<div class="log-row ${o.points?"":"nothing"}">
              ${o.icon?f`<span class="chore-icon" aria-hidden="true">${o.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${o.title}</span>
                <span class="chore-note">${or(o,e)}</span>
              </span>
              <span class="log-pts">${o.points?`+${Je(o.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let n=br(e.templates,e.kids.map(o=>o.id),e.points?.default??1),i=this.plan?Ee(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((o,r)=>{let a=i?.get(o.id)??fe(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Pe(o.name)}</span>${o.name} <strong>${Je(n[o.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let n=this.chores,i=n.kids,o=this.plan?Ee(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(Zs).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${Qs(e.who,i,e.take_turns)} · ${Js(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${n.points?` · ${ga(e.points??n.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:$}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=i.findIndex(c=>c.id===l),u=o?.get(l)??fe(Math.max(0,d));return f`<span class="kid-dot" style="background:${u.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let n=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${rs} Add a chore</button>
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
    </div>`}renderChoreEditor(e){let n=this.chores;if(!n)return f``;let i=n.kids,o=this.plan?Ee(this.plan):void 0,r=this.choreBusy,a=e.template?n.templates.find(v=>v.id===e.template):void 0,l=Ys(e),d=(a?.problems??[]).filter(v=>v!=="who:"),u=(v,w,E,m=!1)=>f`<button type="button" class="choice ${m?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${E}>${w}</button>`,c=(v,w,E,m)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${m??$} ?disabled=${r} @click=${E}>${w}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??dn(v):dn(v)})},h=v=>{let w=e.who.includes(v)?e.who.filter(E=>E!==v):i.filter(E=>E.id===v||e.who.includes(E.id)).map(E=>E.id);this.changeDraft({who:w})},g;if(e.repeats==="school"){let v=e.days===vt?new Set:e.days===""?new Set([0,1,2,3,4]):ln(e.days)??new Set,w=E=>{let m=new Set(v);m.has(E)?m.delete(E):m.add(E),this.changeDraft({days:m.size===5?"":m.size?qs(m):vt})};g=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${mt.slice(0,5).map((E,m)=>c(v.has(m),E.slice(0,2),()=>w(m),E))}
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
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),w=/^\d+$/.test(v)?Number(v):null,E=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&w===null;g=f`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${E?4:3}, minmax(0, 1fr))">
          ${u(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${u(w!==null,"On a date",()=>this.changeDraft({days:String(w??1)}))}
          ${u(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${E?u(!0,v,()=>{}):$}
        </div>
        ${w!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||w<=1} @click=${()=>this.changeDraft({days:String(w-1)})}>−</button>
                <span class="arrive-value">${Xs(w)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||w>=31} @click=${()=>this.changeDraft({days:String(w+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":E?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")g=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",w=e.days===vt?new Set:v?new Set:ln(e.days)??new Set,E=m=>{let y=new Set(w);y.has(m)?y.delete(m):y.add(m),this.changeDraft({days:y.size?qs(y)||"Mon-Sun":vt})};g=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${u(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${u(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${mt.map((m,y)=>c(w.has(y),m.slice(0,2),()=>E(y),m))}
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
          <span class="ed-meta">${e.who.length?Qs(e.who,i,e.take_turns):"Nobody yet"} · ${e.days===vt?"No days picked":Js(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(Zs).join(". ")}. Saving fixes it.</p>`:$}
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
          ${ca.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!ca.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):$}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${sh}
              @emoji-click=${v=>{let w=v.detail.unicode;w&&this.changeDraft({icon:w}),this.iconMore=!1}}
            ></emoji-picker>`:$}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${i.map((v,w)=>{let E=o?.get(v.id)??fe(w),m=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${E.color};--rgb:${E.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${r} @click=${()=>h(v.id)}>
              <span class="avatar" aria-hidden="true">${Pe(v.name)}</span>${v.name}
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
      ${g}
      ${e.repeats==="school"?$:f`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${rh(e.repeats,e.every)}</span>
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
          @input=${v=>{let w=v.target,E=mr(w.value);w.value=E===null?"":String(E),this.changeDraft({points:E})}}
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
    `}renderMenuEditor(e){let n=this.lunch;if(!n)return f``;let i=e.busy,o=u=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...u})},r=u=>o({kids:e.kids.includes(u)?e.kids.filter(c=>c!==u):[...e.kids,u]}),a=n.kids.filter(u=>cn(u,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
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
          @input=${u=>o({dish:u.target.value})}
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
          @input=${u=>o({details:u.target.value})}
        ></textarea>
      </div>
      <div class="field">
        <span class="field-label">For</span>
        <div role="group" aria-label="Who gets this menu" class="who-chips">
          ${a.map(u=>{let c=this.kidColorOf(u.id),p=e.kids.includes(u.id);return f`<button type="button" class="who-chip" style="--c:${c.color};--rgb:${c.rgb}" aria-pressed=${p?"true":"false"} ?disabled=${i} @click=${()=>r(u.id)}>
              <span class="avatar" aria-hidden="true">${Pe(u.name)}</span>${u.name}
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
    `}renderWhoDidIt(e){let n=this.chores;if(!n)return f``;if(this.choreDone(e))return this.renderDoneChore(e,n);let i=n.people?.length?n.people:n.kids.map(c=>({...c,role:"kid"})),o=n.kids.findIndex(c=>c.id===e.kid),r=n.kids[o],a=this.plan?Ee(this.plan):void 0,l=a?.get(e.kid)??fe(Math.max(0,o)),d=i.filter(c=>c.id!==e.kid),u=c=>{let p=n.kids.findIndex(h=>h.id===c.id);return p>=0?(a?.get(c.id)??fe(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:$}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Vn(e,n.today,n.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Pe(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?f`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?f`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${u(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Pe(c.name)}</span>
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
    `}renderDoneChore(e,n){let i=n.kids.find(l=>l.id===e.kid),o=e.done_by&&e.done_by!==e.kid?n.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Vn(e,n.today,n.time_zone)}${o?` · by ${o}`:""}`,a=!It(e.state)&&e.earned!=null?` · ${ga(e.earned)}`:"";return f`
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
    </div>`}ownHint(e,n){let i=Rt(e,n);if(n.takes!=null){let r=n.planned!=null?`It’s fitted in at ${U(n.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${n.takes} min any time from ${U(n.start)} to ${U(n.end)}. ${r}, around ${i}’s other trips. Errands go alone.`}let o=n.along.map(r=>he(e).includes(r)?ve(e,r):Te(e,r));return`${i} drives there and back${o.length?`, with ${Ot(o)}`:""}.`}renderEditor(e){let n=this.findEvent(this.sel);if(!n)return f``;let{day:i,event:o}=n,r=he(e),a=Vi(e,o),l=Rt(e,o),d=!!this.pending,u=D=>this.pending?.key===D?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let D of e.days)for(let V of D.events)for(let Z of[V.drop,V.pick])Z&&Z!=="none"&&!r.includes(Z)&&!c.some(b=>b.toLowerCase()===Z.toLowerCase())&&c.push(Z);let p=new Set(e.days.flatMap(D=>D.events.filter(V=>V.title===o.title).flatMap(V=>[V.drop,V.pick].map(Z=>(Z??"").toLowerCase()))));c.sort((D,V)=>Number(p.has(V.toLowerCase()))-Number(p.has(D.toLowerCase())));let h=D=>{if(!o.sides.includes(D))return $;let V=u(D)??u("both"),Z=D==="drop"?o.drop:o.pick,b=V!==void 0?String(V):o.no_ride_unless_named&&Z==="none"?"":Z,L=b===""&&!(V===void 0&&o.no_ride_unless_named),B=b&&b!=="none"&&!r.includes(b)?b:"",A=G=>{this.otherOpen=null,this.setRide(o,D,b===G?"":G,r)},z=[...r.map(G=>[G,js(e,G)]),["none","Not needed"]],S=`${o.id}|${D}`,Q=this.otherOpen===S;return f`<div class="field ride-box">
        <span class="field-label">${D==="drop"?"Drop-off":"Pick-up"} ${L?f`<span class="nobody">· nobody yet</span>`:$}</span>
        <div role="group" aria-label=${D==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${z.length+1}, minmax(0, 1fr))">
          ${z.map(([G,W])=>f`<button type="button" class="choice" aria-pressed=${b===G?"true":"false"} ?disabled=${d} @click=${()=>A(G)}>
                ${W}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${B?"true":"false"}
            aria-expanded=${Q?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=Q?null:S}
          >
            ${B||"Other"}
          </button>
        </div>
        ${Q?f`${c.length?f`<div role="group" aria-label=${D==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(G=>f`<button type="button" class="chip" aria-pressed=${b.toLowerCase()===G.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>A(G)}>
                    ${G}
                  </button>`)}
            </div>`:$}
        <input
          type="text"
          .value=${B&&!c.some(G=>G.toLowerCase()===B.toLowerCase())?B:""}
          ?disabled=${d}
          aria-label=${D==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${G=>{let W=G.target.value.trim();W&&W!==b&&A(W)}}
          @keydown=${G=>{G.key==="Enter"&&G.target.blur()}}
        />`:$}
        ${!m&&b!==""&&b!=="none"?g(D,b):$}
      </div>`},g=(D,V)=>{let Z=u(`along-${D}`),b=Z!==void 0?Z:D==="pick"?o.pick_along??[]:o.along,L=new Set(i.events.filter(z=>z.event_id===o.event_id&&!z.own).map(z=>z.kid)),B=[..._e(e).filter(z=>z!==o.kid&&!L.has(z)),...r.filter(z=>z!==V)];return B.length?f`<div class="field-sub">
        <span class="field-label">${D==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${D==="pick"?"Coming home too. Anyone already there just gets in.":D==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${D==="drop"?"Riding along on the drop-off":D==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${B.map(z=>{let S=r.includes(z),Q=S?ve(e,z):Te(e,z),G=S?Fe:Ee(e).get(z)??fe(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${G.color};--rgb:${G.rgb}"
              aria-pressed=${b.includes(z)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(o,z,D)}
            >
              <span class="avatar ${S?"driver":""}" aria-hidden="true">${Pe(Q)}</span>${Q}
            </button>`})}
        </div>
      </div>`:$},v=r.includes(o.drop)?o.drop:r.includes(o.pick)?o.pick:"",w=o.drop===o.pick&&r.includes(o.drop),E=u("stay"),m=E!==void 0?!!E:o.stay&&w,y=u("along"),N=y!==void 0?y:o.along,q=o.own?[..._e(e),...r.filter(D=>D!==o.own)]:[],ne=o.own!=null&&o.takes!=null,k=o.own!=null&&!ne,P=u("takes"),x=P!==void 0?P:o.takes??null,C=u("arrive"),_=this.arriveDraft!==void 0?this.arriveDraft:C!==void 0?C:o.arrive_by,O=u("leave"),H=this.leaveDraft!==void 0?this.leaveDraft:O!==void 0?O:o.leave_by??null,X=(D,V)=>{let Z=D==="arrive",b=Z?o.start:o.end,L=A=>()=>Z?this.nudgeArrive(o,A):this.nudgeLeave(o,A),B=(A,z,S,Q)=>f`<button
          type="button"
          class="step"
          aria-label=${z}
          ?disabled=${d||Q}
          @pointerdown=${()=>this.startHold(L(A))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(L(A))}
        >
          ${S}
        </button>`;return f`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${Z?"Arrive":"Leave"}</span>
          <span class="field-hint">${En(V-b)}</span>
        </span>
        <span class="stepper">
          ${B(-5,"Five minutes earlier","−",!Z&&V-5<=o.start)}
          <span class="arrive-value">${U(V)}</span>
          ${B(5,"Five minutes later","+",!1)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${Z?"Arrive on time":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>Z?this.clearArrive():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},se=o.sides.includes("pick")||o.own!=null,ee=_!=null||this.timesOpen.arrive,F=se&&(H!=null||this.timesOpen.leave),oe=D=>()=>{this.timesOpen={...this.timesOpen,[D]:!0}},$e=()=>f`${ee?X("arrive",_??o.start):$}
      ${F?X("leave",H??o.end):$}
      ${!ee||!F&&se?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${ee?$:f`<button type="button" class="chip" ?disabled=${d} @click=${oe("arrive")}>Arrive early or late</button>`}
              ${!F&&se?f`<button type="button" class="chip" ?disabled=${d} @click=${oe("leave")}>Leave early or late</button>`:$}
            </div>
          </div>`:$}`,Le=o.sides.includes("drop")&&o.sides.includes("pick"),Ne=Le&&(m||this.stayDraft===o.id),We=()=>{let D=Le?f`<div class="field">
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
          </div>`:$;if(!Ne)return f`${D} ${h("drop")} ${h("pick")}`;let V=m&&w?o.drop:"";return f`${D}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${V?$:f`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(Z=>f`<button
                type="button"
                class="choice"
                aria-pressed=${V===Z?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(V===Z||!this.backend)return;let b=this.backend;this.stayDraft=null,this.save("stay",!0,()=>b.setRide(o.id,"both",Z,this.scope,!0))}}
              >
                ${ve(e,Z)}
              </button>`)}
          </div>
          ${V?g("both",V):$}
        </div>`},re=[],Re=D=>D==="none"?"Not needed":js(e,D),Ke=D=>r.includes(D)?ve(e,D):Te(e,D),_t=(D,V,Z)=>{V===""&&!Z.length||re.push(`${D}: ${[V===""?"TBD":Re(V),...Z.map(Ke)].join(", ")}`)},we=D=>o.no_ride_unless_named&&D==="none"?"":D;o.own||_t("Drop-off",we(o.drop),o.along),o.own||_t("Pick-up",we(o.pick),o.pick_along??[]),!o.own&&o.stay&&re.push("Stay: yes"),ne&&re.push(`Takes: ${o.takes} min`),o.own&&o.along.length&&re.push(`Take along: ${o.along.map(Ke).join(", ")}`),o.arrive_by!=null&&o.arrive_by!==o.start&&re.push(`Arrive: ${En(o.arrive_by-o.start)}`),o.leave_by!=null&&o.leave_by!==o.end&&re.push(`Leave: ${En(o.leave_by-o.end)}`);let Me=u("attending"),Se=Me!==void 0?!!Me:o.attending!==!1;o.attending===!1&&re.splice(0,re.length,"Attending: no");let T=nn(e,o);T&&re.push(`From: ${T.feed_name}`);let R=this.renderAddedFrom(e,T),K=i.date===this.today().date?"":`${be(i.date)} · `,J=Gn(o),ae=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${o.title}</span>
          <span class="ed-meta">${K}${ne?"any time ":""}${J}${o.place_name&&!o.place.startsWith("?")?` · ${o.place_name}`:""}</span>
          ${this.renderForLine(e,i,o)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(o.busy_only){let D=o.place_name&&o.place_name!==o.title?o.place_name:"",V=o.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":o.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${ae}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
        ${D?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${D}</span></div>`:$}
        <p class="field-hint">
          ${Se?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${V}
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
        ${R}`}return o.where==="home"?f`${ae}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${R}`:f`
      ${ae}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:$}
      ${o.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${be(i.date)}’s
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
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${U(o.start)}–${U(o.end)}`:"At its set time"}</span>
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
      ${k&&q.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${q.map(D=>f`<button type="button" class="chip" aria-pressed=${N.includes(D)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(o,D)}>
                  ${r.includes(D)?ve(e,D):Te(e,D)}
                </button>`)}
            </div>
          </div>`:$}
      ${ne?$:$e()}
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
        <span class="notes-body">--- Rides ---\n${re.length?re.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${Se&&!o.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:$}
      ${R}
    `}renderAddedFrom(e,n){if(!n)return $;let i=e.outside?.feeds.find(l=>l.id===n.feed),o=i?.added??0,r=this.removeAllArmed===n.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${i?.auto?`${n.feed_name} added this by itself.`:`Added from ${n.feed_name}.`} When ${n.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${o>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(n.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${o}`:`Remove all ${o} added from ${n.feed_name}`}
          </button>`:$}
    </div>`}};bn.styles=Er,bn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",bn);function ph(s,t){let i=Math.max(1,Math.round(s/14)),o=s/i,r=[],a=[];for(let d=0;d<=i;d++){let u=+(d*o).toFixed(1);r.push(`${u},${d%2?5:0}`),a.push(`${u},${t-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${t} viewBox="0 0 ${s} ${t}">
    ${ue`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function fa(s,t){return t===!1?!bt(s):t===!0?bt(s)&&!It(s.state):s.state===t}function fh(s){return`${s} ${s===1?"chore":"chores"} done`}function ga(s){return`${Je(s)} ${s===1?"point":"points"}`}function gh(){let s=[document];for(let t of document.querySelectorAll("*"))t.shadowRoot&&s.push(t.shadowRoot);return s}function va(s=3e3){let t=new CSSStyleSheet;t.replaceSync("*, *::before, *::after { cursor: none !important; }"),t.disabled=!0;let e,n=o=>{if(o)for(let r of gh())r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,t]);t.disabled=!o},i=o=>{if(clearTimeout(e),o.pointerType==="touch"){n(!0);return}n(!1),e=setTimeout(()=>n(!0),s)};window.addEventListener("pointermove",i,{passive:!0}),window.addEventListener("pointerdown",i,{passive:!0}),e=setTimeout(()=>n(!0),s)}function ya(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function xa(s,t,e){if(!t)return()=>{};let n=e.everyMs??6e5,i=e.retryMs??3e4,o=e.idleMs??12e4,r=null,a=null,l=0,d=!1,u=g=>{if(d||a)return;let v=e.idleFor();if(v>=o){e.reload(g);return}a=setTimeout(()=>{a=null,u(g)},o-v)},c=async()=>{try{let g=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=g["kiosk.js"];!d&&v&&v!==t&&u(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},i)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let h=setInterval(()=>void c(),n);return()=>{d=!0,clearInterval(h),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function wa(s,t=6e4,e=15e3){let n=null,i=setInterval(()=>{if(!s.connected||n)return;let o=!1;n=setTimeout(()=>{n=null,!o&&s.connected&&s.reconnect(!0)},e);let r=()=>{o=!0,n&&clearTimeout(n),n=null};s.ping().then(r,r)},t);return()=>{clearInterval(i),n&&clearTimeout(n),n=null}}var $a=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],ka=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function Ta(s,t,e,n){let i=Math.max(0,Math.min(t,s.length)),o=Math.max(i,Math.min(e,s.length));return{value:s.slice(0,i)+n+s.slice(o),caret:i+n.length}}function _a(s,t,e){let n=Math.max(0,Math.min(t,s.length)),i=Math.max(n,Math.min(e,s.length));if(n!==i)return{value:s.slice(0,n)+s.slice(i),caret:n};if(n===0)return{value:s,caret:0};let o=Array.from(s.slice(0,n));o.pop();let r=o.join("");return{value:r+s.slice(n),caret:r.length}}function Ea(s,t){return t===0||/\s$/.test(s.slice(0,t))}var mh=new Set(["text","search","email","url","tel","number","password"]);function Ca(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&mh.has(s.type)&&!s.readOnly&&!s.disabled}var bh={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},vh={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},vn=class extends Oe{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=n=>n.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let n=e.selectionStart,i=e.selectionEnd;if(n!==null&&i!==null)return[n,i]}catch{}return[e.value.length,e.value.length]}apply(e,n,i){e.value=n;try{e.setSelectionRange(i,i)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=Ea(this.field.value,e)}press(e){let n=this.field;if(n){switch(e){case"hide":n.blur();return;case"done":this.commit(),n.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),n.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[i,o]=this.selection(n),r=_a(n.value,i,o);this.apply(n,r.value,r.caret);break}default:{let i=e==="space"?" ":this.shift?e.toUpperCase():e,[o,r]=this.selection(n),a=Ta(n.value,o,r,i);this.apply(n,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let n=e.length>1,i=e==="layout"?this.layout==="letters"?"123":"ABC":bh[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":n?"wide":""}
      aria-label=${vh[e]??i}
      aria-pressed=${e==="shift"?String(this.shift):$}
      @click=${()=>this.press(e)}
    >
      ${i}
    </button>`}render(){let e=this.layout==="letters"?$a:ka;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(n=>f`<div class="row">${n.map(i=>this.key(i))}</div>`)}
      </div>`}};vn.styles=lt`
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
  `,vn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",vn);function yh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function Pa(s){let t=new WeakSet,e=r=>{let a=r.composedPath();o(a);let l=a[0];Ca(l)&&s.attach(l)},n=()=>{setTimeout(()=>{let r=yh();!s.target||r===s.target||(Ca(r)?s.attach(r):s.detach())},0)},i=r=>{t.has(r)||(t.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",n))},o=r=>{for(let a of r)a instanceof ShadowRoot&&i(a)};i(document),document.addEventListener("pointerdown",r=>o(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var _o="mydashlight",xh=`/api/${_o}/pair`,wh=`/api/${_o}/pair/poll`,Eo=`/${_o}`,Co="pair";function Aa(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Ma(s,t){return`${s}${Eo}?${Co}=${encodeURIComponent(t)}`}function $h(s,t,e=Date.now()){return{hassUrl:s,clientId:t.client_id,access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in,expires:e+t.expires_in*1e3}}var Tt=class extends Error{constructor(t,e=!1){super(t),this.busy=e}};async function Sa(s=fetch){let t=await s(xh,{method:"POST",cache:"no-store"});if(t.status===429)throw new Tt("Too many screens are asking to pair right now.",!0);if(!t.ok)throw new Tt(`Home Assistant answered ${t.status}.`);return await t.json()}async function La(s,t,e=fetch){let n=await e(wh,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(n.status===404)return{status:"expired"};if(!n.ok)throw new Tt(`Home Assistant answered ${n.status}.`);let i=await n.json();return i.status==="paired"&&i.auth?{status:"paired",auth:$h(t,i.auth)}:{status:"pending"}}var Ut=function(s,t){let i=s,o=yn[t],r=null,a=0,l=null,d=[],u={},c=function(k,P){a=i*4+17,r=(function(x){let C=new Array(x);for(let _=0;_<x;_+=1){C[_]=new Array(x);for(let O=0;O<x;O+=1)C[_][O]=null}return C})(a),p(0,0),p(a-7,0),p(0,a-7),v(),g(),E(k,P),i>=7&&w(k),l==null&&(l=N(i,o,d)),m(l,P)},p=function(k,P){for(let x=-1;x<=7;x+=1)if(!(k+x<=-1||a<=k+x))for(let C=-1;C<=7;C+=1)P+C<=-1||a<=P+C||(0<=x&&x<=6&&(C==0||C==6)||0<=C&&C<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=C&&C<=4?r[k+x][P+C]=!0:r[k+x][P+C]=!1)},h=function(){let k=0,P=0;for(let x=0;x<8;x+=1){c(!0,x);let C=it.getLostPoint(u);(x==0||k>C)&&(k=C,P=x)}return P},g=function(){for(let k=8;k<a-8;k+=1)r[k][6]==null&&(r[k][6]=k%2==0);for(let k=8;k<a-8;k+=1)r[6][k]==null&&(r[6][k]=k%2==0)},v=function(){let k=it.getPatternPosition(i);for(let P=0;P<k.length;P+=1)for(let x=0;x<k.length;x+=1){let C=k[P],_=k[x];if(r[C][_]==null)for(let O=-2;O<=2;O+=1)for(let H=-2;H<=2;H+=1)O==-2||O==2||H==-2||H==2||O==0&&H==0?r[C+O][_+H]=!0:r[C+O][_+H]=!1}},w=function(k){let P=it.getBCHTypeNumber(i);for(let x=0;x<18;x+=1){let C=!k&&(P>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=C}for(let x=0;x<18;x+=1){let C=!k&&(P>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=C}},E=function(k,P){let x=o<<3|P,C=it.getBCHTypeInfo(x);for(let _=0;_<15;_+=1){let O=!k&&(C>>_&1)==1;_<6?r[_][8]=O:_<8?r[_+1][8]=O:r[a-15+_][8]=O}for(let _=0;_<15;_+=1){let O=!k&&(C>>_&1)==1;_<8?r[8][a-_-1]=O:_<9?r[8][15-_-1+1]=O:r[8][15-_-1]=O}r[a-8][8]=!k},m=function(k,P){let x=-1,C=a-1,_=7,O=0,H=it.getMaskFunction(P);for(let X=a-1;X>0;X-=2)for(X==6&&(X-=1);;){for(let se=0;se<2;se+=1)if(r[C][X-se]==null){let ee=!1;O<k.length&&(ee=(k[O]>>>_&1)==1),H(C,X-se)&&(ee=!ee),r[C][X-se]=ee,_-=1,_==-1&&(O+=1,_=7)}if(C+=x,C<0||a<=C){C-=x,x=-x;break}}},y=function(k,P){let x=0,C=0,_=0,O=new Array(P.length),H=new Array(P.length);for(let F=0;F<P.length;F+=1){let oe=P[F].dataCount,$e=P[F].totalCount-oe;C=Math.max(C,oe),_=Math.max(_,$e),O[F]=new Array(oe);for(let re=0;re<O[F].length;re+=1)O[F][re]=255&k.getBuffer()[re+x];x+=oe;let Le=it.getErrorCorrectPolynomial($e),We=xn(O[F],Le.getLength()-1).mod(Le);H[F]=new Array(Le.getLength()-1);for(let re=0;re<H[F].length;re+=1){let Re=re+We.getLength()-H[F].length;H[F][re]=Re>=0?We.getAt(Re):0}}let X=0;for(let F=0;F<P.length;F+=1)X+=P[F].totalCount;let se=new Array(X),ee=0;for(let F=0;F<C;F+=1)for(let oe=0;oe<P.length;oe+=1)F<O[oe].length&&(se[ee]=O[oe][F],ee+=1);for(let F=0;F<_;F+=1)for(let oe=0;oe<P.length;oe+=1)F<H[oe].length&&(se[ee]=H[oe][F],ee+=1);return se},N=function(k,P,x){let C=Da.getRSBlocks(k,P),_=Ra();for(let H=0;H<x.length;H+=1){let X=x[H];_.put(X.getMode(),4),_.put(X.getLength(),it.getLengthInBits(X.getMode(),k)),X.write(_)}let O=0;for(let H=0;H<C.length;H+=1)O+=C[H].dataCount;if(_.getLengthInBits()>O*8)throw"code length overflow. ("+_.getLengthInBits()+">"+O*8+")";for(_.getLengthInBits()+4<=O*8&&_.put(0,4);_.getLengthInBits()%8!=0;)_.putBit(!1);for(;!(_.getLengthInBits()>=O*8||(_.put(236,8),_.getLengthInBits()>=O*8));)_.put(17,8);return y(_,C)};u.addData=function(k,P){P=P||"Byte";let x=null;switch(P){case"Numeric":x=kh(k);break;case"Alphanumeric":x=Th(k);break;case"Byte":x=_h(k);break;case"Kanji":x=Eh(k);break;default:throw"mode:"+P}d.push(x),l=null},u.isDark=function(k,P){if(k<0||a<=k||P<0||a<=P)throw k+","+P;return r[k][P]},u.getModuleCount=function(){return a},u.make=function(){if(i<1){let k=1;for(;k<40;k++){let P=Da.getRSBlocks(k,o),x=Ra();for(let _=0;_<d.length;_++){let O=d[_];x.put(O.getMode(),4),x.put(O.getLength(),it.getLengthInBits(O.getMode(),k)),O.write(x)}let C=0;for(let _=0;_<P.length;_++)C+=P[_].dataCount;if(x.getLengthInBits()<=C*8)break}i=k}c(!1,h())},u.createTableTag=function(k,P){k=k||2,P=typeof P>"u"?k*4:P;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+P+"px;",x+='">',x+="<tbody>";for(let C=0;C<u.getModuleCount();C+=1){x+="<tr>";for(let _=0;_<u.getModuleCount();_+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+k+"px;",x+=" height: "+k+"px;",x+=" background-color: ",x+=u.isDark(C,_)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},u.createSvgTag=function(k,P,x,C){let _={};typeof arguments[0]=="object"&&(_=arguments[0],k=_.cellSize,P=_.margin,x=_.alt,C=_.title),k=k||2,P=typeof P>"u"?k*4:P,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,C=typeof C=="string"?{text:C}:C||{},C.text=C.text||null,C.id=C.text?C.id||"qrcode-title":null;let O=u.getModuleCount()*k+P*2,H,X,se,ee,F="",oe;for(oe="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=_.scalable?"":' width="'+O+'px" height="'+O+'px"',F+=' viewBox="0 0 '+O+" "+O+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=C.text||x.text?' role="img" aria-labelledby="'+q([C.id,x.id].join(" ").trim())+'"':"",F+=">",F+=C.text?'<title id="'+q(C.id)+'">'+q(C.text)+"</title>":"",F+=x.text?'<description id="'+q(x.id)+'">'+q(x.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',se=0;se<u.getModuleCount();se+=1)for(ee=se*k+P,H=0;H<u.getModuleCount();H+=1)u.isDark(se,H)&&(X=H*k+P,F+="M"+X+","+ee+oe);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},u.createDataURL=function(k,P){k=k||2,P=typeof P>"u"?k*4:P;let x=u.getModuleCount()*k+P*2,C=P,_=x-P;return Mh(x,x,function(O,H){if(C<=O&&O<_&&C<=H&&H<_){let X=Math.floor((O-C)/k),se=Math.floor((H-C)/k);return u.isDark(se,X)?0:1}else return 1})},u.createImgTag=function(k,P,x){k=k||2,P=typeof P>"u"?k*4:P;let C=u.getModuleCount()*k+P*2,_="";return _+="<img",_+=' src="',_+=u.createDataURL(k,P),_+='"',_+=' width="',_+=C,_+='"',_+=' height="',_+=C,_+='"',x&&(_+=' alt="',_+=q(x),_+='"'),_+="/>",_};let q=function(k){let P="";for(let x=0;x<k.length;x+=1){let C=k.charAt(x);switch(C){case"<":P+="&lt;";break;case">":P+="&gt;";break;case"&":P+="&amp;";break;case'"':P+="&quot;";break;default:P+=C;break}}return P},ne=function(k){k=typeof k>"u"?2:k;let x=u.getModuleCount()*1+k*2,C=k,_=x-k,O,H,X,se,ee,F={"██":"█","█ ":"▀"," █":"▄","  ":" "},oe={"██":"▀","█ ":"▀"," █":" ","  ":" "},$e="";for(O=0;O<x;O+=2){for(X=Math.floor((O-C)/1),se=Math.floor((O+1-C)/1),H=0;H<x;H+=1)ee="█",C<=H&&H<_&&C<=O&&O<_&&u.isDark(X,Math.floor((H-C)/1))&&(ee=" "),C<=H&&H<_&&C<=O+1&&O+1<_&&u.isDark(se,Math.floor((H-C)/1))?ee+=" ":ee+="█",$e+=k<1&&O+1>=_?oe[ee]:F[ee];$e+=`
`}return x%2&&k>0?$e.substring(0,$e.length-x-1)+Array(x+1).join("▀"):$e.substring(0,$e.length-1)};return u.createASCII=function(k,P){if(k=k||1,k<2)return ne(P);k-=1,P=typeof P>"u"?k*2:P;let x=u.getModuleCount()*k+P*2,C=P,_=x-P,O,H,X,se,ee=Array(k+1).join("██"),F=Array(k+1).join("  "),oe="",$e="";for(O=0;O<x;O+=1){for(X=Math.floor((O-C)/k),$e="",H=0;H<x;H+=1)se=1,C<=H&&H<_&&C<=O&&O<_&&u.isDark(X,Math.floor((H-C)/k))&&(se=0),$e+=se?ee:F;for(X=0;X<k;X+=1)oe+=$e+`
`}return oe.substring(0,oe.length-1)},u.renderTo2dContext=function(k,P){P=P||2;let x=u.getModuleCount();for(let C=0;C<x;C++)for(let _=0;_<x;_++)k.fillStyle=u.isDark(C,_)?"black":"white",k.fillRect(_*P,C*P,P,P)},u};Ut.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Ut.createStringToBytes=function(s,t){let e=(function(){let i=Ph(s),o=function(){let l=i.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=i.read();if(l==-1)break;let d=o(),u=o(),c=o(),p=String.fromCharCode(l<<8|d),h=u<<8|c;a[p]=h,r+=1}if(r!=t)throw r+" != "+t;return a})(),n=63;return function(i){let o=[];for(let r=0;r<i.length;r+=1){let a=i.charCodeAt(r);if(a<128)o.push(a);else{let l=e[i.charAt(r)];typeof l=="number"?(l&255)==l?o.push(l):(o.push(l>>>8),o.push(l&255)):o.push(n)}}return o}};var Ae={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},yn={L:1,M:0,Q:3,H:2},ot={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},it=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},o=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return i.getBCHTypeInfo=function(r){let a=r<<10;for(;o(a)-o(t)>=0;)a^=t<<o(a)-o(t);return(r<<10|a)^n},i.getBCHTypeNumber=function(r){let a=r<<12;for(;o(a)-o(e)>=0;)a^=e<<o(a)-o(e);return r<<12|a},i.getPatternPosition=function(r){return s[r-1]},i.getMaskFunction=function(r){switch(r){case ot.PATTERN000:return function(a,l){return(a+l)%2==0};case ot.PATTERN001:return function(a,l){return a%2==0};case ot.PATTERN010:return function(a,l){return l%3==0};case ot.PATTERN011:return function(a,l){return(a+l)%3==0};case ot.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ot.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ot.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ot.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},i.getErrorCorrectPolynomial=function(r){let a=xn([1],0);for(let l=0;l<r;l+=1)a=a.multiply(xn([1,rt.gexp(l)],0));return a},i.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case Ae.MODE_NUMBER:return 10;case Ae.MODE_ALPHA_NUM:return 9;case Ae.MODE_8BIT_BYTE:return 8;case Ae.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case Ae.MODE_NUMBER:return 12;case Ae.MODE_ALPHA_NUM:return 11;case Ae.MODE_8BIT_BYTE:return 16;case Ae.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case Ae.MODE_NUMBER:return 14;case Ae.MODE_ALPHA_NUM:return 13;case Ae.MODE_8BIT_BYTE:return 16;case Ae.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},i.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let h=0,g=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let w=-1;w<=1;w+=1)p+w<0||a<=p+w||v==0&&w==0||g==r.isDark(c+v,p+w)&&(h+=1);h>5&&(l+=3+h-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let h=0;r.isDark(c,p)&&(h+=1),r.isDark(c+1,p)&&(h+=1),r.isDark(c,p+1)&&(h+=1),r.isDark(c+1,p+1)&&(h+=1),(h==0||h==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let u=Math.abs(100*d/a/a-50)/5;return l+=u*10,l},i})(),rt=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),xn=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let o=new Array(s.length-i+t);for(let r=0;r<s.length-i;r+=1)o[r]=s[r+i];return o})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let o=new Array(n.getLength()+i.getLength()-1);for(let r=0;r<n.getLength();r+=1)for(let a=0;a<i.getLength();a+=1)o[r+a]^=rt.gexp(rt.glog(n.getAt(r))+rt.glog(i.getAt(a)));return xn(o,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let o=rt.glog(n.getAt(0))-rt.glog(i.getAt(0)),r=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)r[a]=n.getAt(a);for(let a=0;a<i.getLength();a+=1)r[a]^=rt.gexp(rt.glog(i.getAt(a))+o);return xn(r,0).mod(i)},n},Da=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,o){let r={};return r.totalCount=i,r.dataCount=o,r},e={},n=function(i,o){switch(o){case yn.L:return s[(i-1)*4+0];case yn.M:return s[(i-1)*4+1];case yn.Q:return s[(i-1)*4+2];case yn.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,o){let r=n(i,o);if(typeof r>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+o;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let u=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let h=0;h<u;h+=1)l.push(t(c,p))}return l},e})(),Ra=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let o=0;o<i;o+=1)e.putBit((n>>>i-o-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},kh=function(s){let t=Ae.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(i(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(i(a.substring(l,l+1)),4):a.length-l==2&&r.put(i(a.substring(l,l+2)),7))};let i=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+o(r.charAt(l));return a},o=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return n},Th=function(s){let t=Ae.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let r=e,a=0;for(;a+1<r.length;)o.put(i(r.charAt(a))*45+i(r.charAt(a+1)),11),a+=2;a<r.length&&o.put(i(r.charAt(a)),6)};let i=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;if("A"<=o&&o<="Z")return o.charCodeAt(0)-65+10;switch(o){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+o}};return n},_h=function(s){let t=Ae.MODE_8BIT_BYTE,e=s,n=Ut.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(o){return n.length},i.write=function(o){for(let r=0;r<n.length;r+=1)o.put(n[r],8)},i},Eh=function(s){let t=Ae.MODE_KANJI,e=s,n=Ut.stringToBytes;(function(r,a){let l=n(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let i=n(s),o={};return o.getMode=function(){return t},o.getLength=function(r){return~~(i.length/2)},o.write=function(r){let a=i,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},o},Oa=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let o=0;o<i;o+=1)t.writeByte(e[o+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},Ch=function(){let s=0,t=0,e=0,n="",i={},o=function(a){n+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return i.writeByte=function(a){for(s=s<<8|a&255,t+=8,e+=1;t>=6;)o(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(o(s<<6-t),s=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},i.toString=function(){return n},i},Ph=function(s){let t=s,e=0,n=0,i=0,o={};o.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=t.charAt(e);if(e+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|r(l.charCodeAt(0)),i+=6}let a=n>>>i-8&255;return i-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return o},Ah=function(s,t){let e=s,n=t,i=new Array(s*t),o={};o.setPixel=function(d,u,c){i[u*e+d]=c},o.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(n),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(n),d.writeByte(0);let u=2,c=a(u);d.writeByte(u);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let u=d,c=0,p=0,h={};return h.write=function(g,v){if(g>>>v)throw"length over";for(;c+v>=8;)u.writeByte(255&(g<<c|p)),v-=8-c,g>>>=8-c,p=0,c=0;p=g<<c|p,c=c+v},h.flush=function(){c>0&&u.writeByte(p)},h},a=function(d){let u=1<<d,c=(1<<d)+1,p=d+1,h=l();for(let m=0;m<u;m+=1)h.add(String.fromCharCode(m));h.add(String.fromCharCode(u)),h.add(String.fromCharCode(c));let g=Oa(),v=r(g);v.write(u,p);let w=0,E=String.fromCharCode(i[w]);for(w+=1;w<i.length;){let m=String.fromCharCode(i[w]);w+=1,h.contains(E+m)?E=E+m:(v.write(h.indexOf(E),p),h.size()<4095&&(h.size()==1<<p&&(p+=1),h.add(E+m)),E=m)}return v.write(h.indexOf(E),p),v.write(c,p),v.flush(),g.toByteArray()},l=function(){let d={},u=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=u,u+=1},c.size=function(){return u},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return o},Mh=function(s,t,e){let n=Ah(s,t);for(let a=0;a<t;a+=1)for(let l=0;l<s;l+=1)n.setPixel(l,a,e(l,a));let i=Oa();n.write(i);let o=Ch(),r=i.toByteArray();for(let a=0;a<r.length;a+=1)o.writeByte(r[a]);return o.flush(),"data:image/gif;base64,"+o},Ia=Ut,_p=Ut.stringToBytes;function Ba(s){let t=Ia(0,"M");t.addData(s),t.make();let e=t.getModuleCount(),n="";for(let i=0;i<e;i++)for(let o=0;o<e;o++)t.isDark(i,o)&&(n+=`M${o} ${i}h1v1h-1z`);return{size:e,d:n}}var Sh=1e4,wn=class extends Oe{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,n){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,n))}async newCode(){try{let e=await Sa();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof Tt&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),Sh)}}async poll(e){let n=this.secret;if(n)try{let i=await La(n,location.origin);if(!this.running||n!==this.secret)return;if(this.problem=null,i.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:i.auth}));return}if(i.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return $;let{size:e,d:n}=Ba(Ma(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${ue`<path d=${n} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return f`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?Aa(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${Eo}?${Co}</span> and type the code.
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
    </div>`}};wn.styles=lt`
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
  `,wn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",wn);var Po="hassTokens";function Na(){try{let s=localStorage.getItem(Po);return s?JSON.parse(s):null}catch{return null}}function Ao(s){try{s?localStorage.setItem(Po,JSON.stringify(s)):localStorage.removeItem(Po)}catch{}}function Lh(s){let t=document.getElementById("problem");t&&(t.hidden=!1,t.querySelector("p").textContent=s)}function Dh(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(t=>{let e=n=>{s.stop(),s.hidden=!0,t(n)};s.addEventListener("paired",n=>e(n.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function Rh(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let t=location.search.includes("auth_callback");if(!t&&!Na()){let e=await Dh();e&&Ao(e)}try{let e=await qo({hassUrl:location.origin,loadTokens:async()=>Na(),saveTokens:Ao});t&&history.replaceState(null,"",location.pathname+no(location.search));let n=await Yo({auth:e});s.backend=new Pn(n),wa(n),xa(n,ya(import.meta.url),{reload:Oh,idleFor:()=>Date.now()-Fa}),n.addEventListener("reconnect-error",(i,o)=>{o===2&&za()})}catch(e){if(e===2){za();return}Lh(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var Fa=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>Fa=Date.now(),{capture:!0,passive:!0});var ja="mydashlight-reloaded-for";function Oh(s){try{if(sessionStorage.getItem(ja)===s)return;sessionStorage.setItem(ja,s)}catch{}location.reload()}function za(){Ao(null),location.replace(location.pathname+no(location.search))}var Ua=yt(location.search),Ha=document.querySelector("mydashlight-keyboard");Ha&&Ua.keyboard!==!1&&Pa(Ha);Ua.cursor!=="show"&&va();Rh();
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
