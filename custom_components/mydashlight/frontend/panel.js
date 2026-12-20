var xa=Object.defineProperty;var ms=(s,n)=>()=>(s&&(n=s(s=0)),n);var wa=(s,n)=>{for(var e in n)xa(s,e,{get:n[e],enumerable:!0})};function is(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function fi(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function Vl(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Pr(s){return Vl(s,n=>n.unicode)}function ql(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}n(jt),n(wt,Hl,{[Ar]:[Bl,!0],[Dr]:[[Fl,Ul]],[Lr]:[Wl,!0]}),n(vi,void 0,{[Mr]:[""]})}function Rr(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function Yl(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,jl);mi[s]=o,o.onupgradeneeded=i=>{i.oldVersion<Nl&&ql(o.result)},Rr(e,t,o)});return n.onclose=()=>xi(s),n}function Xl(s){return rs[s]||(rs[s]=Yl(s)),rs[s]}function Ve(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),a=typeof n=="string"?r.objectStore(n):n.map(c=>r.objectStore(c)),l;t(a,r,c=>{l=c}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function xi(s){let n=mi[s],e=n&&n.result;if(e){e.close();let t=ls[s];if(t)for(let o of t)o()}delete mi[s],delete rs[s],delete ls[s]}function Zl(s){return new Promise((n,e)=>{xi(s);let t=indexedDB.deleteDatabase(s);Rr(n,e,t)})}function Jl(s,n){let e=ls[s];e||(e=ls[s]=[]),e.push(n)}function It(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||Ql.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function Or(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=ed)}function td(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:c,version:h})=>{let u=[...new Set(Or([...(r||[]).map(It).flat(),...(l||[]).map(It).flat(),...It(e),t]))].sort(),m={annotation:e,group:o,order:i,tags:l,tokens:u,unicode:c,version:h};if(t&&(m.emoticon=t),r&&(m.shortcodes=r),a){m.skinTones=[],m.skinUnicodes=[],m.skinVersions=[];for(let{tone:p,emoji:f,version:x}of a)m.skinTones.push(p),m.skinUnicodes.push(f),m.skinVersions.push(x)}return m})}function zr(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function xt(s,n,e){zr(s,"get",n,e)}function Ir(s,n,e){zr(s,"getAll",n,e)}function wi(s){s.commit&&s.commit()}function nd(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function jr(s,n){let e=nd(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function sd(s){return!await $i(s,jt,as)}async function id(s,n,e){let[t,o]=await Promise.all([gi,as].map(i=>$i(s,jt,i)));return t===e&&o===n}async function od(s,n){return Ve(s,wt,Bt,(t,o,i)=>{let r,a=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let c=l.target.result;for(let h of c)if(r=h.unicode,n(h))return i(h);if(c.length<50)return i();a()}};a()})}async function Nr(s,n,e,t){try{let o=td(n);await Ve(s,[wt,jt],yi,([i,r],a)=>{let l,c,h=0;function u(){++h===2&&m()}function m(){if(!(l===t&&c===e)){i.clear();for(let p of o)i.put(p);r.put(t,gi),r.put(e,as),wi(a)}}xt(r,gi,p=>{l=p,u()}),xt(r,as,p=>{c=p,u()})})}finally{}}async function rd(s,n){return Ve(s,wt,Bt,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);Ir(e.index(Dr),i,o)})}async function Br(s,n){let e=Or(It(n));return e.length?Ve(s,wt,Bt,(t,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let c=jr(r,h=>h.unicode);i(c.sort((h,u)=>h.order<u.order?-1:1))};for(let c=0;c<e.length;c++){let h=e[c],u=c===e.length-1?IDBKeyRange.bound(h,h+"￿",!1,!0):IDBKeyRange.only(h);Ir(t.index(Ar),u,m=>{r.push(m),a()})}}):[]}async function ad(s,n){let e=await Br(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await od(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function ld(s,n){return Ve(s,wt,Bt,(e,t,o)=>xt(e,n,i=>{if(i)return o(i);xt(e.index(Lr),n,r=>o(r||null))}))}function $i(s,n,e){return Ve(s,n,Bt,(t,o,i)=>xt(t,e,i))}function dd(s,n,e,t){return Ve(s,n,yi,(o,i)=>{o.put(t,e),wi(i)})}function cd(s,n){return Ve(s,vi,yi,(e,t)=>xt(e,n,o=>{e.put((o||0)+1,n),wi(t)}))}function pd(s,n,e){return e===0?[]:Ve(s,[vi,wt],Bt,([t,o],i,r)=>{let a=[];t.index(Mr).openCursor(void 0,"prev").onsuccess=l=>{let c=l.target.result;if(!c)return r(a);function h(p){if(a.push(p),a.length===e)return r(a);c.continue()}let u=c.primaryKey,m=n.byName(u);if(m)return h(m);xt(o,u,p=>{if(p)return h(p);c.continue()})}})}function hd(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let a=e;for(let c=0;c<r.length;c++){let h=r.charAt(c),u=a.get(h);u||(u=new Map,a.set(h,u)),a=u}let l=a.get(os);l||(l=[],a.set(os,l)),l.push(o)}}return(o,i)=>{let r=e;for(let c=0;c<o.length;c++){let h=o.charAt(c),u=r.get(h);if(u)r=u;else return[]}if(i)return r.get(os)||[];let a=[],l=[r];for(;l.length;){let h=[...l.shift().entries()].sort((u,m)=>u[0]<m[0]?-1:1);for(let[u,m]of h)u===os?a.push(...m):l.push(m)}return a}}function fd(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||ud.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function Sr(s){fd(s);let n=(m,p)=>m.name.toLowerCase()<p.name.toLowerCase()?-1:1,e=s.sort(n),o=hd(s,m=>{let p=new Set;if(m.shortcodes)for(let f of m.shortcodes)for(let x of It(f))p.add(x);return p}),i=m=>o(m,!0),r=m=>o(m,!1),a=m=>{let p=It(m),f=p.map((x,$)=>($<p.length-1?i:r)(x));return jr(f,x=>x.name).sort(n)},l=new Map,c=new Map;for(let m of s){c.set(m.name.toLowerCase(),m);for(let p of m.shortcodes||[])l.set(p.toLowerCase(),m)}return{all:e,search:a,byShortcode:m=>l.get(m.toLowerCase()),byName:m=>c.get(m.toLowerCase())}}function un(s){if(!s)return s;if(gd&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function Hr(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function bd(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||md.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function Fr(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function vd(s){let n=await fetch(s,{method:"HEAD"});Fr(n,s);let e=n.headers.get("etag");return Hr(e),e}async function bi(s){let n=await fetch(s);Fr(n,s);let e=n.headers.get("etag");Hr(e);let t=await n.json();return bd(t),[e,t]}function yd(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function xd(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function Ur(s){let n=JSON.stringify(s),e=xd(n),t=await crypto.subtle.digest("SHA-1",e),o=yd(t);return btoa(o)}async function wd(s,n){let e,t=await vd(n);if(!t){let o=await bi(n);t=o[0],e=o[1],t||(t=await Ur(e))}await id(s,n,t)||(e||(e=(await bi(n))[1]),await Nr(s,e,n,t))}async function $d(s,n){let[e,t]=await bi(n);e||(e=await Ur(t)),await Nr(s,t,n,e)}async function kd(s,n){try{await wd(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var jl,Nl,wt,jt,vi,Bl,Ar,Hl,Mr,Fl,Ul,Dr,gi,as,Cr,Bt,yi,Lr,Wl,Kl,Gl,mi,rs,ls,Ql,ed,os,ud,gd,md,Nt,ki=ms(()=>{jl=1,Nl=1,wt="emoji",jt="keyvalue",vi="favorites",Bl="tokens",Ar="tokens",Hl="unicode",Mr="count",Fl="group",Ul="order",Dr="group-order",gi="eTag",as="url",Cr="skinTone",Bt="readonly",yi="readwrite",Lr="skinUnicodes",Wl="skinUnicodes",Kl="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Gl="en";mi={},rs={},ls={};Ql=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);ed=2;os="";ud=["name","url"];gd=typeof wrappedJSObject<"u";md=["annotation","emoji","group","order","version"];Nt=class{constructor({dataSource:n=Kl,locale:e=Gl,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=Sr(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await Xl(this._dbName);Jl(this._dbName,this._clear);let e=this.dataSource;await sd(n)?await $d(n,e):this._lazyUpdate=kd(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return fi(n),await this.ready(),Pr(await rd(this._db,n)).map(un)}async getEmojiBySearchQuery(n){is(n),await this.ready();let e=this._custom.search(n),t=Pr(await Br(this._db,n)).map(un);return[...e,...t]}async getEmojiByShortcode(n){is(n),await this.ready();let e=this._custom.byShortcode(n);return e||un(await ad(this._db,n))}async getEmojiByUnicodeOrName(n){is(n),await this.ready();let e=this._custom.byName(n);return e||un(await ld(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await $i(this._db,jt,Cr)||0}async setPreferredSkinTone(n){return fi(n),await this.ready(),dd(this._db,jt,Cr,n)}async incrementFavoriteEmojiCount(n){return is(n),await this.ready(),cd(this._db,n)}async getTopFavoriteEmoji(n){return fi(n),await this.ready(),(await pd(this._db,this._custom,n)).map(un)}set customEmoji(n){this._custom=Sr(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await xi(this._dbName)}async delete(){await this._shutdown(),await Zl(this._dbName)}}});function Kr(s){return s.unicode.includes("‍")}function Dd(s){let n=Gr(s,"#000"),e=Gr(s,"#fff");return n&&e&&Md(n,e)}function Ld(){let s=Object.entries(_d);try{for(let[n,e]of s)if(Dd(n))return e}catch{}finally{}return s[0][1]}function Nd(s,n){if(n===0)return s;let e=s.indexOf(zd);return e!==-1?s.substring(0,e)+String.fromCodePoint(Id+n-1)+s.substring(e):(s.endsWith(Rd)&&(s=s.substring(0,s.length-1)),s+Od+String.fromCodePoint(jd+n-1))}function Ne(s){s.preventDefault(),s.stopPropagation()}function Ci(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function ta(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Bd(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:c})=>({unicode:t,name:a,shortcodes:i,url:r,category:l,annotation:c,id:t||a,skins:o&&e(o)}))}function Fd(s,n,e){let t;Hd?(t=new ResizeObserver(e),t.observe(s)):cs(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function Vr(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function qr(s,n,e){let t=Vr(n);if(!t){if(!$t){$t=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])$t.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild($t),$t.firstChild.nodeValue=s,Vr($t)}finally{$t.remove()}}return t}function Wd(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof Pi>"u"&&(Pi=qr(Ud,n,n));let a=qr(o.unicode,i,n)/1.8<Pi;Di.set(o.unicode,a),a||(t=!1)}return t}function Kd(s){return ta(s,n=>n)}function Gd(s){s&&(s.scrollTop=0)}function fn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function Yr(s){return""+s}function Vd(s){let n=document.createElement("template");return n.innerHTML=s,n}function Jd(s,n){Zd?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function Qd(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function ec(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=Qd(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&Jd(t,s)}function tc(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,c=s[i];if(o!==c)if(e.currentExpression=c,r)if(c===null)t.removeAttribute(r);else{let h=a+Yr(c)+l;t.setAttribute(r,h)}else{let h;Array.isArray(c)?ec(c,e):c instanceof Element?(h=c,t.replaceWith(h)):t.nodeValue=Yr(c),h&&(e.targetNode=h)}}}function nc(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],a=0;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(n+=u.slice(a),c===h-1)break;for(let g=0;g<u.length;g++)switch(u.charAt(g)){case"<":{u.charAt(g+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let m=r[r.length-1],p=fn(i,m,()=>[]),f,x,$;if(t){let g=/(\S+)="?([^"=]*)$/.exec(u);f=g[1],x=g[2];let v=/^([^">]*)("?)/.exec(s[c+1]);$=v[1],n=n.slice(0,-1*g[0].length),a=v[0].length}else a=0;let _={attributeName:f,attributeValuePre:x,attributeValuePost:$,expressionIndex:c};p.push(_),!e&&!t&&(n+=" ")}return{template:Vd(n),elementsToBindings:i}}function Xr(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function sc(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))Xr(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=n.get(++r);a&&Xr(a,i,e)}while(i=o.nextNode())}return e}function ic(s){let{template:n,elementsToBindings:e}=fn(qd,s,()=>nc(s)),t=n.cloneNode(!0).content.firstElementChild,o=sc(t,e);return function(r){return tc(r,o),t}}function oc(s){let n=fn(Yd,s,()=>new Map),e=Xd;function t(i,...r){let a=fn(n,i,()=>new Map);return fn(a,e,()=>ic(i))(r)}function o(i,r,a){return i.map((l,c)=>{let h=e;e=a(l);try{return r(l,c)}finally{e=h}})}return{map:o,html:t}}function rc(s,n,e,t,o,i,r,a,l){let{labelWithSkin:c,titleForEmoji:h,unicodeWithSkin:u}=e,{html:m,map:p}=oc(n);function f(g,v,E){return p(g,(O,F)=>m`<button role="${v?"option":"menuitem"}" aria-selected="${v?F===n.activeSearchItem:null}" aria-label="${c(O,n.currentSkinTone)}" title="${h(O)}" class="${"emoji"+(v&&F===n.activeSearchItem?" active":"")+(O.unicode?"":" custom-emoji")}" id="${`${E}-${O.id}`}" style="${O.unicode?null:`--custom-emoji-background: url(${JSON.stringify(O.url)})`}">${O.unicode?u(O,n.currentSkinTone):""}</button>`,O=>`${E}-${O.id}`)}let $=m`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${p(n.skinTones,(g,v)=>m`<div id="skintone-${v}" class="emoji ${v===n.activeSkinTone?"active":""}" aria-selected="${v===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[v]}" aria-label="${n.i18n.skinTones[v]}">${g}</div>`,g=>g)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${p(n.groups,g=>m`<button role="tab" class="nav-button" aria-controls="tab-${g.id}" aria-label="${n.i18n.categories[g.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===g.id}" title="${n.i18n.categories[g.name]}" data-group-id="${g.id}"><div class="nav-emoji emoji">${g.emoji}</div></button>`,g=>g.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${p(n.currentEmojisWithCategories,(g,v)=>m`<div><div id="menu-label-${v}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:g.category?g.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${v!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(g.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${v}" id="${n.searchMode?"search-results":null}">${f(g.emojis,n.searchMode,"emo")}</div></div>`,g=>g.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${f(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,_=(g,v)=>{for(let E of s.querySelectorAll(`[${g}]`))v(E,E.getAttribute(g))};if(l){s.appendChild($);for(let g of["click","focusout","input","keydown","keyup"])_(`data-on-${g}`,(v,E)=>{v.addEventListener(g,t[E])});_("data-ref",(g,v)=>{i[v]=g}),r.addEventListener("abort",()=>{s.removeChild($)})}_("data-action",(g,v)=>{let E=a.get(v);E||a.set(v,E=new WeakSet),E.has(g)||(E.add(g),o[v](g))})}function ac(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let c=[...o];o.clear();try{for(let h of c)h()}finally{i=!1,o.size&&(i=!0,ps(r))}},a=new Proxy({},{get(c,h){if(e){let u=t.get(h);u||(u=new Set,t.set(h,u)),u.add(e)}return c[h]},set(c,h,u){if(c[h]!==u){c[h]=u;let m=t.get(h);if(m){for(let p of m)o.add(p);i||(i=!0,ps(r))}}return!0}}),l=c=>{let h=()=>{let u=e;e=h;try{return c()}finally{e=u}};return h()};return s.addEventListener("abort",()=>{n=!0}),{state:a,createEffect:l}}function Si(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function lc(s,n,e){{let t=s.closest(".tabpanel"),o=Zr.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),Zr.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function dc(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=ac(o),a=new Map;ds(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ds(i,n),ds(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Pd,isRtl:!1,currentGroupIndex:0,groups:Ti,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=k=>{s.getElementById(k).focus()},c=k=>s.getElementById(`emo-${k.id}`),h=(k,M)=>{e.rootElement.dispatchEvent(new CustomEvent(k,{detail:M,bubbles:!0,composed:!0}))},u=(k,M)=>k.id===M.id,m=(k,M)=>{let{category:z,emojis:N}=k,{category:G,emojis:te}=M;return z!==G?!1:Si(N,te,u)},p=k=>{Si(i.currentEmojis,k,u)||(i.currentEmojis=k)},f=k=>{i.searchMode!==k&&(i.searchMode=k)},x=k=>{Si(i.currentEmojisWithCategories,k,m)||(i.currentEmojisWithCategories=k)},$=(k,M)=>M&&k.skins&&k.skins[M]||k.unicode,v={labelWithSkin:(k,M)=>Kd([k.name||$(k,M),k.annotation,...k.shortcodes||Ai].filter(Boolean)).join(", "),titleForEmoji:k=>k.annotation||(k.shortcodes||Ai).join(", "),unicodeWithSkin:$},E={onClickSkinToneButton:Je,onEmojiClick:_t,onNavClick:Xe,onNavKeydown:Ze,onSearchKeydown:Ye,onSkinToneOptionsClick:Pe,onSkinToneOptionsFocusOut:xe,onSkinToneOptionsKeydown:be,onSkinToneOptionsKeyup:de,onSearchInput:Fe},O={calculateEmojiGridStyle:me,updateOnIntersection:W},F=!0;r(()=>{rc(s,i,v,E,O,e,o,a,F),F=!1}),i.emojiVersion||Ei().then(k=>{k||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function k(){let M=!1,z=setTimeout(()=>{M=!0,i.message=i.i18n.loadingMessage},Ed);try{await i.database.ready(),i.databaseLoaded=!0}catch(N){console.error(N),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(z),M&&(M=!1,i.message="")}}i.database&&k()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${Wr};`}),r(()=>{i.customEmoji&&i.database&&ee()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Mi&&(i.groups=Mi):i.groups!==Ti&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=Ti)}),r(()=>{async function k(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}k()}),r(()=>{i.skinTones=Array(Wr).fill().map((k,M)=>Nd(i.skinToneEmoji,M))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function k(){let{database:M}=i,z=(await Promise.all(Sd.map(N=>M.getEmojiByUnicodeOrName(N)))).filter(Boolean);i.defaultFavoriteEmojis=z}i.databaseLoaded&&k()});function ee(){let{customEmoji:k,database:M}=i,z=k||Ai;M.customEmoji!==z&&(M.customEmoji=z)}r(()=>{async function k(){ee();let{database:M,defaultFavoriteEmojis:z,numColumns:N}=i,G=await M.getTopFavoriteEmoji(N),te=await Te(ta([...G,...z],ve=>ve.unicode||ve.name).slice(0,N));i.currentFavorites=te}i.databaseLoaded&&i.defaultFavoriteEmojis&&k()});function me(k){Fd(k,o,()=>{{let M=getComputedStyle(e.rootElement),z=parseInt(M.getPropertyValue("--num-columns"),10),N=M.getPropertyValue("direction")==="rtl";i.numColumns=z,i.isRtl=N}})}function W(k){lc(k,o,M=>{for(let{target:z,isIntersecting:N}of M)z.classList.toggle("onscreen",N)})}r(()=>{async function k(){let{searchText:M,currentGroup:z,databaseLoaded:N,customEmoji:G}=i;if(!N)i.currentEmojis=[],i.searchMode=!1;else if(M.length>=Td){let te=await we(M);i.searchText===M&&(p(te),f(!0))}else{let{id:te}=z;if(te!==-1||G&&G.length){let ve=await Tt(te);i.currentGroup.id===te&&(p(ve),f(!1))}}}k()});let ke=()=>{cs(()=>Gd(e.tabpanelElement))};r(()=>{let{currentEmojis:k,emojiVersion:M}=i,z=k.filter(N=>N.unicode).filter(N=>Kr(N)&&!Di.has(N.unicode));if(!M&&z.length)p(k),cs(()=>Re(z));else{let N=M?k:k.filter(ot);p(N),ke()}});function Re(k){Wd(k,e.baselineEmoji,c)?ke():i.currentEmojis=[...i.currentEmojis]}function ot(k){return!k.unicode||!Kr(k)||Di.get(k.unicode)}async function qe(k){let M=i.emojiVersion||await Ei();return k.filter(({version:z})=>!z||z<=M)}async function Te(k){return Bd(k,i.emojiVersion||await Ei())}async function Tt(k){let M=k===-1?i.customEmoji:await i.database.getEmojiByGroup(k);return Te(await qe(M))}async function we(k){return Te(await qe(await i.database.getEmojiBySearchQuery(k)))}r(()=>{}),r(()=>{function k(){let{searchMode:z,currentEmojis:N}=i;if(z)return[{category:"",emojis:N}];let G=new Map;for(let te of N){let ve=te.category||"",Se=G.get(ve);Se||(Se=[],G.set(ve,Se)),Se.push(te)}return[...G.entries()].map(([te,ve])=>({category:te,emojis:ve})).sort((te,ve)=>i.customCategorySorting(te.category,ve.category))}let M=k();x(M)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:k}=i;Qr(()=>{i.searchText=(k||"").trim(),i.activeSearchItem=-1})});function Ye(k){if(!i.searchMode||!i.currentEmojis.length)return;let M=z=>{Ne(k),i.activeSearchItem=Ci(z,i.activeSearchItem,i.currentEmojis)};switch(k.key){case"ArrowDown":return M(!1);case"ArrowUp":return M(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Ne(k),Be(i.currentEmojis[i.activeSearchItem].id)}}function Xe(k){let{target:M}=k,z=M.closest(".nav-button");if(!z)return;let N=parseInt(z.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(G=>G.id===N)}function Ze(k){let{target:M,key:z}=k,N=G=>{G&&(Ne(k),G.focus())};switch(z){case"ArrowLeft":return N(M.previousElementSibling);case"ArrowRight":return N(M.nextElementSibling);case"Home":return N(M.parentElement.firstElementChild);case"End":return N(M.parentElement.lastElementChild)}}async function Oe(k){let M=await i.database.getEmojiByUnicodeOrName(k),z=[...i.currentEmojis,...i.currentFavorites].find(G=>G.id===k),N=z.unicode&&$(z,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(k),{emoji:M,skinTone:i.currentSkinTone,...N&&{unicode:N},...z.name&&{name:z.name}}}async function Be(k){let M=Oe(k);h("emoji-click-sync",M),h("emoji-click",await M)}function _t(k){let{target:M}=k;if(!M.classList.contains("emoji"))return;Ne(k);let z=M.id.substring(4);Be(z)}function He(k){i.currentSkinTone=k,i.skinTonePickerExpanded=!1,l("skintone-button"),h("skin-tone-change",{skinTone:k}),i.database.setPreferredSkinTone(k)}function Pe(k){let{target:{id:M}}=k,z=M&&M.match(/^skintone-(\d)/);if(!z)return;Ne(k);let N=parseInt(z[1],10);He(N)}function Je(k){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Ne(k),cs(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function be(k){if(!i.skinTonePickerExpanded)return;let M=async z=>{Ne(k),i.activeSkinTone=z};switch(k.key){case"ArrowUp":return M(Ci(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return M(Ci(!1,i.activeSkinTone,i.skinTones));case"Home":return M(0);case"End":return M(i.skinTones.length-1);case"Enter":return Ne(k),He(i.activeSkinTone);case"Escape":return Ne(k),i.skinTonePickerExpanded=!1,l("skintone-button")}}function de(k){if(i.skinTonePickerExpanded)switch(k.key){case" ":return Ne(k),He(i.activeSkinTone)}}async function xe(k){let{relatedTarget:M}=k;(!M||M.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function Fe(k){i.rawSearchText=k.target.value}return{$set(k){ds(i,k)},$destroy(){t.abort()}}}function Jr(s){s instanceof kt||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Mi,Ti,Td,Wr,Qr,_d,Ed,Cd,Pd,Sd,ea,Ad,Gr,Md,_i,Ei,Di,Rd,Od,zd,Id,jd,cs,Hd,Ud,Pi,$t,qd,Yd,Xd,Zd,ps,Zr,Ai,ds,cc,pc,hc,uc,na,fc,kt,sa,ia=ms(()=>{ki();Mi=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),Ti=Mi.slice(1),Td=2,Wr=6,Qr=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;_d={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},Ed=1e3,Cd="🖐️",Pd=8,Sd=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],ea='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Ad=(s,n)=>s<n?-1:s>n?1:0,Gr=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${ea}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},Md=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};Ei=()=>(_i||(_i=new Promise(s=>Qr(()=>s(Ld())))),_i),Di=new Map,Rd="️",Od="\uD83C",zd="‍",Id=127995,jd=57339;cs=requestAnimationFrame,Hd=typeof ResizeObserver=="function";Ud="😀";qd=new WeakMap,Yd=new WeakMap,Xd=Symbol("un-keyed"),Zd="replaceChildren"in Element.prototype;ps=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);Zr=new WeakMap;Ai=[],{assign:ds}=Object;cc="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",pc="en",hc={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},uc=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',na=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],fc=`:host{--emoji-font-family:${ea}}`,kt=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=uc+fc,this.shadowRoot.appendChild(e),this._ctx={locale:pc,dataSource:cc,skinToneEmoji:Cd,customCategorySorting:Ad,customEmoji:null,i18n:hc,emojiVersion:null,...n};for(let t of na)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){Jr(this),this._cmp||(this._cmp=dc(this.shadowRoot,this._ctx))}disconnectedCallback(){Jr(this),ps(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Nt({locale:n,dataSource:e}))}_dbFlush(){ps(()=>this._dbCreate())}},sa={};for(let s of na)sa[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(kt.prototype,sa);customElements.get("emoji-picker")||customElements.define("emoji-picker",kt)});var oa={};wa(oa,{Database:()=>Nt,Picker:()=>kt});var ra=ms(()=>{ia();ki()});var Tn=globalThis,_n=Tn.ShadowRoot&&(Tn.ShadyCSS===void 0||Tn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bs=Symbol(),Bi=new WeakMap,Ut=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==bs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(_n&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Bi.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Bi.set(e,n))}return n}toString(){return this.cssText}},Hi=s=>new Ut(typeof s=="string"?s:s+"",void 0,bs),at=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Ut(e,s,bs)},Fi=(s,n)=>{if(_n)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=Tn.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},vs=_n?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Hi(e)})(s):s;var{is:$a,defineProperty:ka,getOwnPropertyDescriptor:Ta,getOwnPropertyNames:_a,getOwnPropertySymbols:Ea,getPrototypeOf:Ca}=Object,En=globalThis,Ui=En.trustedTypes,Pa=Ui?Ui.emptyScript:"",Sa=En.reactiveElementPolyfillSupport,Wt=(s,n)=>s,ys={toAttribute(s,n){switch(n){case Boolean:s=s?Pa:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ki=(s,n)=>!$a(s,n),Wi={attribute:!0,type:String,converter:ys,reflect:!1,useDefault:!1,hasChanged:Ki};Symbol.metadata??=Symbol("metadata"),En.litPropertyMetadata??=new WeakMap;var Ue=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Wi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&ka(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=Ta(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Wi}static _$Ei(){if(this.hasOwnProperty(Wt("elementProperties")))return;let n=Ca(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Wt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Wt("properties"))){let e=this.properties,t=[..._a(e),...Ea(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(vs(o))}else n!==void 0&&e.push(vs(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Fi(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:ys).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ys;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??Ki)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[Wt("elementProperties")]=new Map,Ue[Wt("finalized")]=new Map,Sa?.({ReactiveElement:Ue}),(En.reactiveElementVersions??=[]).push("2.1.2");var ws=globalThis,Gi=s=>s,Cn=ws.trustedTypes,Vi=Cn?Cn.createPolicy("lit-html",{createHTML:s=>s}):void 0,$s="$lit$",We=`lit$${Math.random().toFixed(9).slice(2)}$`,ks="?"+We,Aa=`<${ks}>`,ct=document,Gt=()=>ct.createComment(""),Vt=s=>s===null||typeof s!="object"&&typeof s!="function",Ts=Array.isArray,Qi=s=>Ts(s)||typeof s?.[Symbol.iterator]=="function",xs=`[ 	
\f\r]`,Kt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qi=/-->/g,Yi=/>/g,lt=RegExp(`>|${xs}(?:([^\\s"'>=/]+)(${xs}*=${xs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xi=/'/g,Zi=/"/g,eo=/^(?:script|style|textarea|title)$/i,_s=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),d=_s(1),Y=_s(2),Gc=_s(3),Ke=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Ji=new WeakMap,dt=ct.createTreeWalker(ct,129);function to(s,n){if(!Ts(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vi!==void 0?Vi.createHTML(n):n}var no=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=Kt;for(let a=0;a<e;a++){let l=s[a],c,h,u=-1,m=0;for(;m<l.length&&(r.lastIndex=m,h=r.exec(l),h!==null);)m=r.lastIndex,r===Kt?h[1]==="!--"?r=qi:h[1]!==void 0?r=Yi:h[2]!==void 0?(eo.test(h[2])&&(o=RegExp("</"+h[2],"g")),r=lt):h[3]!==void 0&&(r=lt):r===lt?h[0]===">"?(r=o??Kt,u=-1):h[1]===void 0?u=-2:(u=r.lastIndex-h[2].length,c=h[1],r=h[3]===void 0?lt:h[3]==='"'?Zi:Xi):r===Zi||r===Xi?r=lt:r===qi||r===Yi?r=Kt:(r=lt,o=void 0);let p=r===lt&&s[a+1].startsWith("/>")?" ":"";i+=r===Kt?l+Aa:u>=0?(t.push(c),l.slice(0,u)+$s+l.slice(u)+We+p):l+We+(u===-2?a:p)}return[to(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},qt=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,a=n.length-1,l=this.parts,[c,h]=no(n,e);if(this.el=s.createElement(c,t),dt.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=dt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith($s)){let m=h[r++],p=o.getAttribute(u).split(We),f=/([.?@])?(.*)/.exec(m);l.push({type:1,index:i,name:f[2],strings:p,ctor:f[1]==="."?Sn:f[1]==="?"?An:f[1]==="@"?Mn:ht}),o.removeAttribute(u)}else u.startsWith(We)&&(l.push({type:6,index:i}),o.removeAttribute(u));if(eo.test(o.tagName)){let u=o.textContent.split(We),m=u.length-1;if(m>0){o.textContent=Cn?Cn.emptyScript:"";for(let p=0;p<m;p++)o.append(u[p],Gt()),dt.nextNode(),l.push({type:2,index:++i});o.append(u[m],Gt())}}}else if(o.nodeType===8)if(o.data===ks)l.push({type:2,index:i});else{let u=-1;for(;(u=o.data.indexOf(We,u+1))!==-1;)l.push({type:7,index:i}),u+=We.length-1}i++}}static createElement(n,e){let t=ct.createElement("template");return t.innerHTML=n,t}};function pt(s,n,e=s,t){if(n===Ke)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=Vt(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=pt(s,o._$AS(s,n.values),o,t)),n}var Pn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??ct).importNode(e,!0);dt.currentNode=o;let i=dt.nextNode(),r=0,a=0,l=t[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new Ct(i,i.nextSibling,this,n):l.type===1?c=new l.ctor(i,l.name,l.strings,this,n):l.type===6&&(c=new Dn(i,this,n)),this._$AV.push(c),l=t[++a]}r!==l?.index&&(i=dt.nextNode(),r++)}return dt.currentNode=ct,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Ct=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=pt(this,n,e),Vt(n)?n===y||n==null||n===""?(this._$AH!==y&&this._$AR(),this._$AH=y):n!==this._$AH&&n!==Ke&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Qi(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==y&&Vt(this._$AH)?this._$AA.nextSibling.data=n:this.T(ct.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=qt.createElement(to(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Pn(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=Ji.get(n.strings);return e===void 0&&Ji.set(n.strings,e=new qt(n)),e}k(n){Ts(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(Gt()),this.O(Gt()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Gi(n).nextSibling;Gi(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=y,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=y}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=pt(this,n,e,0),r=!Vt(n)||n!==this._$AH&&n!==Ke,r&&(this._$AH=n);else{let a=n,l,c;for(n=i[0],l=0;l<i.length-1;l++)c=pt(this,a[t+l],e,l),c===Ke&&(c=this._$AH[l]),r||=!Vt(c)||c!==this._$AH[l],c===y?n=y:n!==y&&(n+=(c??"")+i[l+1]),this._$AH[l]=c}r&&!o&&this.j(n)}j(n){n===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Sn=class extends ht{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===y?void 0:n}},An=class extends ht{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==y)}},Mn=class extends ht{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=pt(this,n,e,0)??y)===Ke)return;let t=this._$AH,o=n===y&&t!==y||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==y&&(t===y||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Dn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){pt(this,n)}},so={M:$s,P:We,A:ks,C:1,L:no,R:Pn,D:Qi,V:pt,I:Ct,H:ht,N:An,U:Mn,B:Sn,F:Dn},Ma=ws.litHtmlPolyfillSupport;Ma?.(qt,Ct),(ws.litHtmlVersions??=[]).push("3.3.3");var Ln=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new Ct(n.insertBefore(Gt(),i),i,void 0,e??{})}return o._$AI(s),o};var Es=globalThis,_e=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Ln(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ke}};_e._$litElement$=!0,_e.finalized=!0,Es.litElementHydrateSupport?.({LitElement:_e});var Da=Es.litElementPolyfillSupport;Da?.({LitElement:_e});(Es.litElementVersions??=[]).push("4.2.2");var Pt="mydashlight",op=`/api/${Pt}/pair`,rp=`/api/${Pt}/pair/poll`,ap=`/${Pt}`,Yt="pair";function io(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function Cs(s){return s.toUpperCase().replace(/[^A-Z0-9]/g,"")}function oo(s){let n=new URLSearchParams(s);return n.has(Yt)?Cs(n.get(Yt)??""):null}function La(s){if(s<60)return"just now";let n=Math.round(s/60);return`${n} minute${n===1?"":"s"} ago`}var Xt=class extends _e{constructor(){super();this.typed="";this.connection=null,this.userName="",this.isAdmin=!0,this.code="",this.step="enter",this.error=null,this.waiting=null}willUpdate(e){(e.has("code")||e.has("connection"))&&this.connection&&this.code&&this.step==="enter"&&this.check(this.code)}close(){this.dispatchEvent(new CustomEvent("close"))}async check(e){if(this.connection){this.step="checking",this.error=null;try{let t=await this.connection.sendMessagePromise({type:`${Pt}/pair/check`,code:e});t.found?(this.waiting=t,this.step="confirm"):(this.error="No screen is showing that code. Codes change every 10 minutes; check the screen.",this.step="enter")}catch(t){this.error=this.message(t),this.step="enter"}}}async approve(){if(!(!this.connection||!this.waiting?.code)){this.step="approving",this.error=null;try{await this.connection.sendMessagePromise({type:`${Pt}/pair/approve`,code:this.waiting.code}),this.step="done"}catch(e){this.error=this.message(e),this.step="enter"}}}message(e){let t=e?.code;return t==="unauthorized"?"Only a Home Assistant admin can pair a screen.":t==="not_found"?"That code isn’t waiting any more. Check the screen for a new one.":t==="unknown_command"?"This version of MyDashLight can’t pair screens. Update it in HACS.":"Something went wrong. Try again."}enter(){let e=this.step==="checking";return d`<form @submit=${o=>{o.preventDefault();let i=Cs(this.typed);i&&this.check(i)}}>
      <h2>Pair a screen</h2>
      <p>Type the code the screen is showing.</p>
      ${this.error?d`<p class="error" role="alert">${this.error}</p>`:y}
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
    </form>`}confirm(){let e=this.waiting,t=this.step==="approving",o=e.home===!1;return d`<h2>Allow this screen?</h2>
      <p class="code">${io(e.code??"")}</p>
      ${o?d`<p class="warning" role="alert">
            <b>This code came from outside your home network.</b> Only allow it if you can see this code on a
            screen of your own right now. If someone sent you this code or link, press Cancel.
          </p>`:y}
      <p>
        A screen at ${e.address} asked ${La(e.age??0)}. Check the code matches the one on the screen. It will be
        signed in to Home Assistant as <b>${this.userName||"you"}</b>.
      </p>
      <p>To sign it out later, delete its entry under Refresh tokens on your Home Assistant profile’s Security tab.</p>
      <div class="actions">
        <button type="button" @click=${()=>this.close()} ?disabled=${t}>Cancel</button>
        <button type="button" class="dark" @click=${()=>void this.approve()} ?disabled=${t}>
          ${t?"Allowing…":o?"Allow anyway":"Allow"}
        </button>
      </div>`}render(){let e;return this.isAdmin?this.step==="done"?e=d`<h2>Screen paired</h2>
        <p>It will open the board in a few seconds.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Done</button></div>`:this.step==="confirm"||this.step==="approving"?e=this.confirm():e=this.enter():e=d`<h2>Pair a screen</h2>
        <p>Only a Home Assistant admin can pair a screen. Ask an admin to scan the code instead.</p>
        <div class="actions"><button type="button" class="dark" @click=${()=>this.close()}>Close</button></div>`,d`<div class="card" role="dialog" aria-modal="true" aria-label="Pair a screen">${e}</div>`}};Xt.styles=at`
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
  `,Xt.properties={connection:{attribute:!1},userName:{attribute:!1},isAdmin:{attribute:!1},code:{},step:{state:!0},error:{state:!0},waiting:{state:!0}};customElements.get("mydashlight-pair-approve")||customElements.define("mydashlight-pair-approve",Xt);function I(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function Ee(s){let n=Math.floor(Math.round(s)/60)%24;return`${I(s)} ${n<12?"AM":"PM"}`}function ao(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function ft(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function Rn(s){return s?`${ft(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Jt(s){return s?`${ft(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function On(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var Ra=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),Oa=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),za=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),Ia=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Zt(s){return new Date(`${s}T12:00:00Z`)}function Ae(s){let n=Zt(s);return`${Ra.format(n)}, ${za.format(n)}`}function gt(s){return Ia.format(Zt(s))}function J(s){return Oa.format(Zt(s))}function Ps(s,n){let e=Me(n,s);return e>=0&&e<7?J(s):`${J(s)} ${gt(s)}`}function Me(s,n){return Math.round((Zt(n).getTime()-Zt(s).getTime())/864e5)}function ut(s,n=new Date){let e=ja(s);if(!e)return ut("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var ro=new Map;function ja(s){let n=ro.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return ro.set(s,n),n}function Ss(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=ut(e,s),i=ut(e,n).date;return o.date===i?`at ${Ee(o.minutes)}`:`on ${J(o.date)} at ${Ee(o.minutes)}`}var X=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function po(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function ho(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var tt="mydashlight",De=14,uo=7,jn=28,As=3e4,lo=3e4;function zn(s){if(s instanceof X)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new X(String(n.code??"error"),n.message)}return typeof s=="number"?new X("connection_lost","Lost the connection to Home Assistant."):new X("error",String(s))}function co(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new X("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Qt=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.message=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},In=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=De;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new X("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},As),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let n={type:`${tt}/rides/subscribe`};this.days!==De&&(n.days=this.days),this.rides=new Qt(this.conn,n,e=>{e.plan?this.emit(e.plan):this.fail(new X("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(n){let e=Math.min(jn,Math.max(De,Math.round(n)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await co(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_plan",service_data:{days:De},return_response:!0}),lo);this.emit(n.response)}catch(n){this.fail(zn(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:n,service_data:e})}catch(t){throw zn(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:n,service_data:e,return_response:!0})}catch(o){throw zn(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i,r,a){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i,...r!=null?{arrive_early:r}:{},...a!=null?{built_in:a}:{}}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setActualStart(n,e,t){return this.call("set_actual_start",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let a=await co(this.conn.sendMessagePromise({type:"call_service",domain:tt,service:"get_chores",service_data:{},return_response:!0}),lo);if(e)return;t=!0,n(a.response??null)}catch{!e&&!t&&n(null)}},i=new Qt(this.conn,{type:`${tt}/chores/subscribe`},a=>{e||(t=!0,n(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},As);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Qt(this.conn,{type:`${tt}/lunch/subscribe`},r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},As);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:tt,service:n,service_data:e})}catch(t){throw zn(t)}}};var fo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Nn=s=>(...n)=>({_$litDirective$:s,values:n}),St=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Na}=so,go=s=>s;var Ms=(s,n)=>n===void 0?s?._$litType$!==void 0:s?._$litType$===n,bo=s=>s?._$litType$?.h!=null;var mo=()=>document.createComment(""),Ge=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(mo(),o),r=t.insertBefore(mo(),o);e=new Na(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let c=go(l).nextSibling;go(t).insertBefore(l,o),l=c}}}return e},nt=(s,n,e=s)=>(s._$AI(n,e),s),Ba={},en=(s,n=Ba)=>s._$AH=n,tn=s=>s._$AH,Bn=s=>{s._$AR(),s._$AA.remove()},vo=s=>{s._$AR()};var yo=s=>bo(s)?s._$litType$.h:s.strings,xo=Nn(class extends St{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[n]){let e=Ms(this.it)?yo(this.it):null,t=Ms(n)?yo(n):null;if(e!==null&&(t===null||e!==t)){let o=tn(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=Ln(y,r),i.setConnected(!1),this.et.set(e,i)}en(i,[o]),Ge(i,void 0,o)}if(t!==null){if(e===null||e!==t){let o=this.et.get(t);if(o!==void 0){let i=tn(o).pop();vo(s),Ge(s,void 0,i),en(s,[i])}}this.it=n}else this.it=void 0;return this.render(n)}});var wo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},Le=Nn(class extends St{constructor(s){if(super(s),s.type!==fo.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let a of s)o[r]=t?t(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=tn(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],c,h,u=0,m=o.length-1,p=0,f=i.length-1;for(;u<=m&&p<=f;)if(o[u]===null)u++;else if(o[m]===null)m--;else if(a[u]===r[p])l[p]=nt(o[u],i[p]),u++,p++;else if(a[m]===r[f])l[f]=nt(o[m],i[f]),m--,f--;else if(a[u]===r[f])l[f]=nt(o[u],i[f]),Ge(s,l[f+1],o[u]),u++,f--;else if(a[m]===r[p])l[p]=nt(o[m],i[p]),Ge(s,o[u],o[m]),m--,p++;else if(c===void 0&&(c=wo(r,p,f),h=wo(a,u,m)),c.has(a[u]))if(c.has(a[m])){let x=h.get(r[p]),$=x!==void 0?o[x]:null;if($===null){let _=Ge(s,o[u]);nt(_,i[p]),l[p]=_}else l[p]=nt($,i[p]),Ge(s,o[u],$),o[x]=null;p++}else Bn(o[m]),m--;else Bn(o[u]),u++;for(;p<=f;){let x=Ge(s,l[f+1]);nt(x,i[p]),l[p++]=x}for(;u<=m;){let x=o[u++];x!==null&&Bn(x)}return this.ut=r,en(s,l),Ke}});var Hn=[{color:"#12877A",rgb:"18,135,122",ink:"var(--kid-ink-0)"},{color:"#2D5FC4",rgb:"45,95,196",ink:"var(--kid-ink-1)"},{color:"#B83E8A",rgb:"184,62,138",ink:"var(--kid-ink-2)"},{color:"#B35C00",rgb:"179,92,0",ink:"var(--kid-ink-3)"},{color:"#6B4FBB",rgb:"107,79,187",ink:"var(--kid-ink-4)"},{color:"#3F7D20",rgb:"63,125,32",ink:"var(--kid-ink-5)"}];function Q(s){return Hn[(s%Hn.length+Hn.length)%Hn.length]}var $o="var(--own-dot)",Ds="var(--own-rgb)";function At(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function To(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let a=At(s,i.feed);for(let l of r){let c=`outside|${i.feed}|${i.key}|${l}`;t.push(Ha(i,c,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:c})}}return{events:t,items:o}}function Ha(s,n,e,t){let o={text:t,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:n,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function _o(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function Fn(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function nn(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function ko(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${J(t)} `:"";return o==null?J(t):`${i}${I(o)}`}function Eo(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${ko(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${ko(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function Co(s){let n=[s.date!==s.was_date?`${J(s.date)} ${s.start==null?"":I(s.start)}`.trim():s.start==null?"":I(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}function Ls(s,n=0){return s==null||!Number.isFinite(s)?n:s}function Un(s,n){return s.split("~")[0]===n.split("~")[0]}function Fa(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.some(o=>Un(o,n.id))&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function Ua(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&Ls(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function Wa(s,n){let e=new Set(s.events.filter(i=>Fa(s,i)<=n).map(i=>i.id)),t=i=>Ls(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:Ua(r.segments,n),outings:r.outings.filter(a=>a.start==null||Ls(a.end,a.start)>n),busy:r.busy.filter(a=>a.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function Po(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?Wa(e,n.minutes):e)}}var Rs=3,an=36,Os=12,zs=8,So=30,Ie=16,sn=100,Mt=60,Ka=120,Ao=44,Mo=20,Ga=45,Va=30,Do=20,Fs=10,Wn=30,Us=10,qa=150,Ya=150,Gn=1;function Bo(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??an}function Xa(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var Za=26,Ho=4;function Gs(s,n){let e=Math.max(qa,Ya/Gn);return Math.ceil(Mt+Math.max(0,s-1)*Fs+Wn+Math.max(0,n-1)*Us+e*(s+Gn*n))}function fe(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function Z(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function Fo(s,n){let e=s.who?.[n.event_id]?.people??[],t=n.own??n.kid;if(!e.includes(t))return null;let o=e.filter(r=>r!==t),i=fe(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function ue(s){return new Map(fe(s).map((n,e)=>[n,Q(e)]))}function he(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function oe(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function Vs(s,n){return n==="none"?"Not needed":Z(s).includes(n)?oe(s,n):n}function qn(s){let n=Math.min(s.actual_start??s.start,s.end),e=Math.max(n,s.actual_end??s.end),t=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:n,end:e,there:t!==n?t:null,leave:o!==e&&o>n?o:null}}function qs(s){let n=qn(s).there;return n!=null?` · arrive ${I(n)}`:""}function Ja(s){let n=qn(s).leave;return n!=null?` · leave ${I(n)}`:""}function Vn(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${I(s.end)}`;if(s.end>=1440)return`From ${I(s.start)}`}let n=qn(s);return`${I(n.start)}–${I(n.end)}`}function Dt(s,n){return n.own?oe(s,n.own):he(s,n.kid)}var je={color:"var(--own)",rgb:Ds,ink:"var(--own)"};function Uo(s,n){return n.own?je:ue(s).get(n.kid)??Q(0)}function Qa(s,n){let e=fe(s);return n.along.map(t=>e.includes(t)?he(s,t):oe(s,t))}function Lt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function el(s,n){let e=fe(s),t=Z(s).filter(a=>n.includes(a)),o=e.filter(a=>n.includes(a)),i=e.length>1&&o.length===e.length;if(i&&t.length===Z(s).length)return"Everyone";let r=[...t.map(a=>oe(s,a)),...i?["the kids"]:o.map(a=>he(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function tl(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function Kn(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function Is(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(Kn(n,t.from)),e.push(Kn(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(Kn(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function nl(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let a=t.findIndex(l=>l<=r.s);a<0?(a=t.length,t.push(r.en)):t[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),n}function sl(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function il(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function Wo(s,n){return sl(s.anchors,n)}function Ys(s,n){return il(s.anchors,n)}function ol(s,n){let e=fe(s),t=Z(s),o=Math.max(n,Gs(e.length,t.length)),r=(o-Mt-Math.max(0,e.length-1)*Fs-Wn-Math.max(0,t.length-1)*Us)/(e.length+Gn*t.length||1),a=Math.floor(r),l=Math.floor(r*Gn),c=Js(s.whole_week??s.days),h=new Set(c.map($=>$.date)),u=new Map;for(let $ of c)for(let _ of $.events)for(let g of _.own?_.along:[_.kid]){let v=u.get(g)??[];v.some(E=>E.event_id===_.event_id&&E.calendar_id===_.calendar_id)||v.push(_),u.set(g,v)}let m=ue(s),p=[],f=Mt;e.forEach(($,_)=>{let g=u.get($)??[],v=s.days.some(E=>h.has(E.date)&&E.events.some(O=>O.kid===$&&(O.sides.includes("drop")&&O.drop===""||O.sides.includes("pick")&&O.pick==="")));p.push({id:$,kind:"kid",x:f,w:a,name:he(s,$),dot:m.get($).color,rgb:m.get($).rgb,sub:v?"Needs a ride":`${g.length} this week`,subWarn:v}),f+=a+(_<e.length-1?Fs:0)});let x=f+Wn/2;return f+=Wn,t.forEach(($,_)=>{let g=0,v=0;for(let E of c){let O=E.drivers[$];O&&(g+=O.outings.length,v+=O.drive??0)}p.push({id:$,kind:"driver",x:f,w:l,name:oe(s,$),dot:$o,rgb:Ds,sub:`${g} ${g===1?"trip":"trips"} this week · ${ft(v)} driving`,subWarn:!1}),f+=l+(_<t.length-1?Us:0)}),{columns:p,sepX:x,width:o}}function rl(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function Lo(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${I(s.start)}`:e||!n?`${s.title} until ${I(s.end)}`:`${s.title} ${I(s.start)}–${I(s.end)}`}function Xs(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function Zs(s,n){let e=Me(n,s);return e===0?"Today":e===1?"Tomorrow":""}function se(s,n=0){return s==null||!Number.isFinite(s)?n:s}var Ws=null;function Ko(s){Ws=s}var on='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',st={title:`800 14.5px ${on}`,time:`400 12px ${on}`,line:`600 12px ${on}`,stop:`400 12px ${on}`,lead:`700 13px ${on}`};function al(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=t?i+=1+a:(o++,i=a);i>t;)o++,i-=t}return o}function ll(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,c=t(l,e);if(c==null)return null;if(c<=n){r=l;continue}r&&i++;let h=t(a,e);if(h==null)return null;h>n&&(i+=Math.ceil(h/n)-1),r=a}return i}function bt(s,n,e=7,t){if(t&&Ws){let o=ll(s,n-.5,t,Ws);if(o!=null)return o}return al(s,n,e)}var Go=25,dl=15,Vo=3;function Ro(s){return Math.max(0,Math.min(Vo,Math.floor((s-Go)/dl)))}var cl=Go+2,js=5,Ns=6,Bs=14;function Ks(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function Oo(s){let n=s.home??"Home";if(!Ks(s.lines,n))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function Hs(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(a=>(a.start??1/0)<=t&&t<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var rn="🚗";function zo(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var Io={muted:0,normal:1,pending:2,problem:3};function pl(s){let{drop:n,pick:e}=s,t=n?zo(n.text,"drop"):null,o=e?zo(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((l,c)=>c&&(Io[c.tone]??1)>(Io[l]??1)?c.tone:l,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${rn} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let l=`${rn} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${l} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,c)=>l==="needed"?`${c} needed`:`${c}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${rn} ${a.join(" · ")}`,tone:i},pick:null}}function hl(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var ul=5,fl=13;function gl(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*ul;i+=bt(s.title,o-(e.noted?fl:0),9,st.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+bt(r,o,6.6,s.inline?st.line:st.time)*16,s.drop&&!s.inline&&(i+=1+bt(s.drop.text,o,7,st.line)*16),s.pick&&(i+=2+bt(s.pick.text,o,7,st.line)*16),s.flag&&(i+=2+bt(s.flag.text,o,7,st.line)*16),Math.ceil(i)+1}function jo(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function No(s,n,e="Home"){let t=o=>o.replace(/ /gu," ");return n?`${t(s)} · ${t(`${e!=="Home"?e:"home"} ${n}`)}`:t(s)}var ml=15;function bl(s,n,e="",t=0){let o=s.reduce((r,a)=>r+bt(a,n-20,7,st.stop),0);return 12+(e?bt(e,n-20-t*ml,7.5,st.lead):1)*16+s.length+o*16+1}function qo(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:a}=ol(s,e),l=new Map(i.map(g=>[g.id,g])),c=fe(s),h=Z(s),u=[...c,...h],m=ue(s),p=tl(s),f=g=>he(s,g),x=g=>oe(s,g),$={mode:n,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},_=0;return s.days.forEach((g,v)=>{let E=v*1440,O=To(s,g,c),F=O.events.length?{...g,events:[...g.events,...O.events],kids:Object.fromEntries([...new Set([...Object.keys(g.kids),...Object.keys(O.items)])].map(b=>[b,{name:g.kids[b]?.name??he(s,b),items:[...g.kids[b]?.items??[],...O.items[b]??[]]}]))}:g,ee=new Map(F.events.map(b=>[b.id,b])),me=b=>b&&ee.has(b)?{day:g.date,event:b}:null,W=Xs(g),ke=g.events.length,Re=Zs(g.date,t.date),ot=Ae(g.date),qe=(ke?`${ke} ${ke===1?"activity":"activities"}${g.done?" left":""}`:g.done?"All done for today":"Nothing scheduled")+(W?` · ${W} to sort out`:""),Te=_l(s,g,m,a,a-Xa(ot,Re,qe));$.dayHeads.push({date:g.date,y:_,label:ot,tag:Re,sub:qe,warn:W>0,h:an+(Te&&Te.h?Te.h+Ho+2:0),allDay:Te?.chips??[],inline:Te?.inline??0}),$.anchors.push({t:E,y:_});let Tt=$.dayHeads[$.dayHeads.length-1],we=_+Tt.h+Os,Ye=h.flatMap(b=>g.drivers[b]?.outings??[]);if(!ke&&!Ye.length&&!O.events.length){$.empties.push({key:g.date,y:we,text:g.done?"Nothing else today":"Nothing planned"}),_=we+40,$.anchors.push({t:E+1439,y:_});return}let Xe=(b,w,P=b.kid)=>{let T=!!b.own&&P===b.own,D=!!b.own&&P!==b.own,S=T?x(P):f(P),j=D?{drop:{text:`${w?`${rn} `:""}With ${x(b.own)}`,tone:b.attending===!1?"muted":"normal"},pick:null}:w&&!b.own&&!b.outside?pl(b.lines):b.lines,H=T?Qa(s,b):[],R=(b.takes!=null?`${b.takes} min, any time ${I(b.start)}–${I(b.end)}`:Vn(b)+qs(b)+Ja(b))+(H.length?` · with ${Lt(H)}`:""),ce=nn(s,b);return{who:S,mine:T,title:b.outside?b.title:rl(b.title,S),time:R,drop:j.drop,pick:j.pick,inline:w&&hl(j,b.attending===!1),flag:ce?Eo(ce):null}},Ze=(b,w,P,T)=>gl(Xe(b,!0,P),w,{noted:!!b.notes,clash:T}),Oe=(b,w,P,T,D,S,j,H=b.kid)=>{let R=Xe(b,j,H),ce=R.mine?je:m.get(H)??Q(0),le=R.who,C={drop:R.drop,pick:R.pick};return{key:`${g.date}|card|${b.id}`+(b.own?`|${H}`:""),x:w,y:P,w:T,h:D,target:{day:g.date,event:b.id},event:b,color:ce,kidName:le,clash:S,stayed:!b.own&&b.stay&&h.includes(b.drop),skipped:b.attending===!1,title:R.title,time:R.time,drop:C.drop,pick:C.pick,showDrop:!!C.drop&&(j||D>=56),showPick:!!C.pick&&(j||D>=74),wrap:j,inline:R.inline,flag:R.flag??null,outside:!!b.outside,aria:`${le}, ${b.title} ${b.takes!=null?`any time from ${I(b.start)} to ${I(b.end)}`:Vn(b).replace("–"," to ")}. `+(b.attending===!1&&!C.drop?"Not attending. ":"")+[C.drop,C.pick].filter(K=>!!K).map(K=>K.text).join(". ")}},Be=b=>{let w=g.rides[b];return w?(g.drivers[w.driver]?.segments??[]).filter(T=>T.type!=="home"&&T.kids.includes(w.kid)&&se(T.start)>=se(w.start)&&se(T.end)<=se(w.end)):[]},_t=b=>{let w=g.rides[b];if(!w)return null;let P=g.events.find(T=>T.kid===w.kid&&w.serves.some(D=>Un(D,T.id)));return me(P?.id??w.serves[0])},He=(b,w)=>{if(w.event)return w;let P=g.events.find(T=>T.own&&T.own!==b&&T.along.includes(b)&&T.title===w.title);return P?{...w,title:`${w.title} with ${x(P.own)}`}:w},Pe=b=>{if(b.takes==null)return[b.start,b.end];let w=b.planned??b.start;return[w,w+b.takes]},Je=new Map;for(let b of g.issues)b.level!=="problem"||!b.event||(b.kind==="late"&&Je.set(b.event,`${Math.round(se(b.minutes))} min late`),b.kind==="waiting"&&Je.set(`${b.event}|pick`,`Waits ${Math.round(se(b.minutes))} min`));if(!o){let b=1/0,w=-1/0;for(let C of F.events)C.start<=0&&C.end>=1440||(C.start>0?b=Math.min(b,C.start-20,C.arrive_by!=null?C.arrive_by-10:1/0):b=Math.min(b,C.end-30),C.end<1440?w=Math.max(w,C.end+20):w=Math.max(w,C.start+30));for(let C of Ye)C.start!=null&&(b=Math.min(b,C.start)),C.end!=null&&(w=Math.max(w,C.end));let P=g.from;P!=null&&Number.isFinite(b)&&b<P+60?b=P-15:g.date===t.date&&Number.isFinite(b)&&t.minutes>b-60&&t.minutes<w&&(b=Math.min(b,t.minutes-15));let T=Number.isFinite(b)?Math.floor((b-5)/30)*30:900,D=Math.max(Number.isFinite(w)?Math.ceil((w+5)/30)*30:960,T+60),S=C=>P!=null&&se(C)<=T,j=C=>P!=null&&se(C)<T,H=yl(vl(F,h,Pe,g.date===t.date?t.minutes:null),T,D),R=C=>Math.round(we+xl(Math.max(T,Math.min(D,C))-T,H,T));$.anchors.push({t:E+T,y:R(T)});for(let C of H)$.anchors.push({t:E+C.from,y:R(C.from)},{t:E+C.to,y:R(C.to)}),$.folds.push({key:`${g.date}|fold|${C.from}`,y:R(C.from),h:R(C.to)-R(C.from),from:C.from,to:C.to,label:wl(C.to-C.from)});$.anchors.push({t:E+D,y:R(D)});let ce=(C,K)=>H.some(ne=>K?C>=ne.from&&C<=ne.to:C>ne.from&&C<ne.to);for(let C of c){let K=l.get(C),ne=m.get(C),Qe=(F.kids[C]?.items??[]).filter(A=>A.start!=null&&A.end!=null&&!S(A.end)).map(A=>({item:A,s:se(A.start),en:se(A.end)})),ye=[];for(let A of nl(Qe)){let B=K.w/A.cols,U=Math.round(K.x+A.col*B),V=Math.round(B-(A.cols>1?4:0)),$e=R(A.s),q=A.item;if(q.type==="act"){let ze=ee.get(q.event??"");if(!ze)continue;let fs=qn(ze),wn=ze.takes!=null?A.s:Math.min(Math.max(A.s,fs.start),A.en),ya=ze.takes!=null?A.en:Math.max(wn,Math.min(A.en,fs.end)),et=R(wn),$n=Math.max(30,R(ya)-et),Et=Oe(ze,U,et,V,$n,q.clash,!1,C);Et.layer=sn,Et.cut=j(A.s),$.cards.push(Et);let kn=fs.there??wn;if(wn-kn>=5&&!Et.cut){let gs=R(kn),Ni={key:`${g.date}|prep|${ze.id}`,x:U,y:gs,w:V,h:et-gs+Ie,color:ne,label:`Arrive by ${I(kn)}`,layer:sn-1};$.preps.push(Ni),ye.push({s:kn,en:A.en,top:gs,bottom:et+$n,x:U,w:V,prep:Ni,card:Et})}else ye.push({s:A.s,en:A.en,top:et,bottom:et+$n,x:U,w:V,card:Et});let Ii=Je.get(ze.id);Ii&&$.marks.push({key:`${g.date}|late|${ze.id}`,x:U+V-4,y:et+4,text:Ii,right:!0});let ji=Je.get(`${ze.id}|pick`);ji&&$.marks.push({key:`${g.date}|wait|${ze.id}`,x:U+4,y:et+$n+2,text:ji,right:!1});continue}let ie=g.rides[q.ride??-1];if(!ie)continue;let re=Math.max(22,R(A.en)-$e),rt=Is(Be(ie.index),Hs(p,g,ie.driver,ie.start??void 0)),Ft=x(ie.driver),Oi={key:`${g.date}|ride|${ie.index}`,x:U,y:$e,w:V,h:re,target:_t(ie.index),l1:`${ie.own?"In":"Along in"} ${Ft}’s car`,l2:rt.join(" → "),show2:Ro(re)>0,lines2:Ro(re),dashed:!ie.own,clash:q.clash,aria:`${f(C)} ${ie.own?"in":"riding along in"} ${Ft}’s car, ${I(se(ie.start))} to ${I(se(ie.end))}: ${rt.join(" to ")}`};$.rides.push(Oi);let zi=l.get(ie.driver),us=null;zi&&(us={key:`${g.date}|band|${ie.index}`,x:U+V,y:$e,w:Math.max(0,zi.x+8-(U+V)),h:re,color:ne},$.bands.push(us)),ye.push({s:A.s,en:A.en,top:$e,bottom:$e+re,x:U,w:V,ride:Oi,band:us})}let xn=A=>A.ride?.layer??(A.prep?sn-1:sn),Ht=(A,B,U,V)=>{U>Ie&&$.links.push({key:`${A.key}|link`,x:A.x,y:B,w:A.w,h:U,color:ne,layer:V})},L=(A,B)=>{if(!(B.x<A.x||B.x+B.w>A.x+A.w)&&(A.x=B.x,A.w=B.w,A.ride.x=B.x,A.ride.w=B.w,A.band)){let U=A.band.x+A.band.w;A.band.x=B.x+B.w,A.band.w=Math.max(0,U-A.band.x)}},pe=new Set;for(let A of[...ye].sort((B,U)=>U.s-B.s)){let B=A.ride;if(!B)continue;let U=ye.filter(q=>q!==A&&q.s>=A.en&&q.s-A.en<=So&&q.top>=A.bottom).sort((q,ie)=>q.s-ie.s||q.top-ie.top)[0];if(!U)continue;pe.add(A),L(A,U);let V=xn(U),$e=U.top-A.bottom;Ht(B,A.bottom,$e+Ie,V-1),B.layer=V-($e>0?2:1),B.h+=Ie,B.tuckBottom=Ie}for(let A of[...ye].sort((B,U)=>B.s-U.s)){let B=A.ride;if(!B||pe.has(A))continue;let U=ye.filter(q=>q!==A&&q.en<=A.s&&A.s-q.en<=So&&q.bottom<=A.top&&(q.card||q.ride?.layer!=null)).sort((q,ie)=>ie.en-q.en||ie.bottom-q.bottom)[0];if(!U)continue;L(A,U);let V=U.ride?.layer??sn,$e=A.top-U.bottom;Ht(B,U.bottom-Ie,$e+Ie,V-1),B.layer=V-($e>0?2:1),B.y-=Ie,B.h+=Ie,B.tuckTop=Ie}}for(let C of h){let K=l.get(C),ne=g.drivers[C];if(!ne)continue;let Qe=[],ye=null;for(let L of ne.segments)if(!(L.start==null||L.end==null)){if(L.type==="home"){ye=null;continue}if(L.type==="stay"){ye=null,Qe.push({type:"stay",g:L,s:L.start,en:L.end});continue}ye&&ye.en===L.start?(ye.en=L.end,ye.legs.push(L)):(ye={type:"trip",s:L.start,en:L.end,legs:[L]},Qe.push(ye))}let xn=new Set,Ht=(L,pe,A,B)=>{xn.add(L.id);let U=R(pe),V=Oe(L,K.x+8,U,K.w-16,Math.max(30,R(A)-U),!1,!1,C);V.cut=j(pe),B&&V.drop?.tone==="normal"&&(V.drop=null,V.showDrop=!1),$.cards.push(V)};for(let L of Qe){if(S(L.en))continue;let pe=R(L.s),A=Math.max(24,R(L.en)-pe);if(L.type==="stay"){let re=ee.get(L.g.event??L.g.serves??"");if(re?.own===C){Ht(re,L.s,L.en,!0);continue}let rt=re?m.get(re.kid)??Q(0):Q(0),Ft=L.g.kids.map(f);$.stays.push({cut:j(L.s),key:`${g.date}|stay|${C}|${L.s}`,x:K.x+8,y:pe,w:K.w-16,h:A,target:me(re?.id),color:rt,l1:re?`At ${re.title} with ${f(re.kid)}`:"Staying",l2:`until ${I(L.en)}`+(Ft.length?` · ${Ft.join(" and ")} too`:"")});continue}let B=L.legs[0],U=L.legs[L.legs.length-1],V=[];for(let re of L.legs)for(let rt of re.kids)V.includes(rt)||V.push(rt);let $e=U.type==="drive"&&U.to==="home",q=Hs(p,g,C,L.s),ie=Is(L.legs,q);$.trips.push({key:`${g.date}|trip|${C}|${L.s}`,x:K.x+8,y:pe,w:K.w-16,h:A,target:me(L.legs.find(re=>re.serves)?.serves),l1:B.type==="drive"&&B.from==="home"?`Leave ${I(L.s)}`:`From ${Kn(p,B.from??B.place)} ${I(L.s)}`,l2:ie.join(" → "),show2:A>=36,l3:$e?`${q.get("home")??"Home"} ${I(L.en)}`:"",show3:$e&&A>=62,stops:null,kids:V.map(re=>(m.get(re)??Q(0)).color),bad:L.legs.some(re=>re.overlaps_busy),aria:`${x(C)} drives ${ie.join(" to ")}, ${I(L.s)} to ${I(L.en)}`})}for(let L of ne.segments)if(!(!L.overlaps_busy||L.start==null||L.end==null))for(let pe of ne.busy){let A=Math.max(L.start,pe.start),B=Math.min(L.end,pe.end);B<=A||S(B)||$.overlaps.push({key:`${g.date}|overlap|${C}|${A}`,x:K.x+6,y:R(A)-2,w:K.w-12,h:Math.max(8,R(B)-R(A)+4)})}for(let L of g.events)if(L.own===C&&(!xn.has(L.id)&&!S(Pe(L)[1])&&Ht(L,...Pe(L),!1),L.takes!=null&&L.attending!==!1&&!S(L.end))){let pe=R(L.start);$.windows.push({key:`${g.date}|window|${L.id}`,x:K.x+4,y:pe,w:K.w-8,h:Math.max(24,R(L.end)-pe),label:`${L.title} · any time ${I(L.start)}–${I(L.end)}`})}for(let L of ne.busy){if(L.event||L.end<=T||L.start>=D)continue;let pe=He(C,L),A=R(pe.start),B=R(pe.end);$.busy.push({key:`${g.date}|busy|${C}|${pe.start}`,x:K.x+1,y:A,w:K.w-2,h:B-A,labelY:8,label:Lo(pe,!1)})}}let le=-1/0;for(let C=T;C<=D;C+=30)ce(C,!0)||$.grid.push({key:`${g.date}|grid|${C}`,y:R(C),strong:C%60===0}),(H.some(ne=>ne.from===C||ne.to===C)||C%60===0&&!ce(C,!1))&&R(C)-le>=22&&($.hours.push({key:`${g.date}|hour|${C}`,y:R(C)-8,label:C%60===0?ao(C):Ee(C)}),le=R(C));g.date===t.date&&t.minutes>T&&t.minutes<D&&($.now={y:R(t.minutes),label:`Now ${I(t.minutes)}`}),_=R(D)+Os;return}let be=(b,w,P)=>{let T=g.rides.find(S=>S.kid===b&&S.serves.some(j=>Un(j,w))&&se(S.start)<=P),D=T?g.drivers[T.driver]?.outings.find(S=>S.start!=null&&S.start<=se(T.start)&&se(T.start)<=se(S.end,S.start)):void 0;return Math.min(P,D?.start??P)},de=[];for(let b of c){let w=l.get(b);for(let P of F.kids[b]?.items??[])if(P.start!=null){if(P.type==="act"){let T=ee.get(P.event??"");if(!T)continue;de.push({col:b,s:be(b,T.id,P.start),h:Ze(T,w.w,b,P.clash),kind:"act",item:P})}else if(!g.rides[P.ride??-1]?.own){let T=g.rides[P.ride??-1],D=T?g.drivers[T.driver]?.outings.find(S=>S.start!=null&&S.start<=se(T.start)&&se(T.start)<=se(S.end,S.start)):void 0;de.push({col:b,s:D?.start??P.start,h:cl,kind:"along",item:P})}}}for(let b of h){let w=g.drivers[b];if(!w)continue;for(let T of w.busy)T.event||de.push({col:b,s:T.start,h:32,kind:"busy",busy:He(b,T)});let P=l.get(b).w;for(let T of g.events)T.own!==b||!T.busy_only&&T.attending!==!1&&(T.takes==null||T.planned!=null)||de.push({col:b,s:Pe(T)[0],h:Ze(T,P-16,b,!1),kind:"own",event:T});for(let T of w.outings){if(T.start==null)continue;let D=Oo(T).map(S=>jo(S,T.home));de.push({col:b,s:T.start,h:bl([...D,...T.warn?[T.warn]:[]],P-16,No(T.lead,Ks(T.lines,T.home),T.home),T.kids.length),kind:"out",out:T})}}de.sort((b,w)=>b.s-w.s||u.indexOf(b.col)-u.indexOf(w.col));let xe=new Map,Fe=b=>{xe.clear();let w=[],P=new Map,T=we-js;for(let D=0;D<de.length;){let S=D,j=T+js,H=-1/0;for(;S<de.length&&de[S].s===de[D].s;S++){let K=xe.get(de[S].col);K!=null&&(H=Math.max(H,K+zs))}let R=b?.get(de[D].s);R&&(j=Math.max(j,P.get(R.anchor)+R.at));let ce=H>j||!w.length;j=Math.max(j,H);let le=new Set,C=0;for(let K=D;K<S;K++){let ne=de[K],Qe=le.has(ne.col)?xe.get(ne.col)+zs:j;le.add(ne.col),xe.set(ne.col,Qe+ne.h),C=Math.max(C,Qe+ne.h-j)}w.push({s:de[D].s,pushed:ce,tall:C}),P.set(de[D].s,j),T=j,D=S}return{rows:w,tops:P,end:Math.max(we,...xe.values())}},{rows:k,end:M}=Fe(null),z=new Map;for(let b=0;b<k.length;){let w=b+1;for(;w<k.length&&!k[w].pushed;)w++;let P=w-b-1,T=D=>{for(let S=1;S<=P;S++)z.set(k[b+S].s,{anchor:k[b].s,at:Math.max(js*S,D*k[b].tall*S/(P+1))})};if(T(1),P&&Fe(z).end>M+.01){let D=0,S=1;for(let j=0;j<8;j++){let H=(D+S)/2;T(H),Fe(z).end>M+.01?S=H:D=H}T(D)}b=w}let N=Fe(z).tops,G=[];for(let[b,w]of[...N].sort((P,T)=>P[1]-T[1])){let P={s:[b],want:w+Ns,y:w+Ns};for(let T=G.at(-1);T&&T.y+T.s.length*Bs>P.y;T=G.at(-1)){G.pop();let D=T.s.length,S=(T.want*D+P.want*P.s.length)/(D+P.s.length);P={s:[...T.s,...P.s],want:S,y:0},P.y=Math.max(we+Ns,S-(P.s.length-1)*Bs/2)}G.push(P)}for(let b of G)b.s.forEach((w,P)=>$.hours.push({key:`${g.date}|start|${w}`,y:b.y+P*Bs,label:Ee(w)}));xe.clear();let te=[],ve=b=>(b.kind==="busy"?b.busy.end:b.kind==="own"?Pe(b.event)[1]:b.kind==="act"?ee.get(b.item.event??"")?.end??0:0)>=1439;de.forEach((b,w)=>{let P=xe.get(b.col),T=Math.max(P!=null?P+zs:we,N.get(b.s));xe.set(b.col,T+b.h),$.anchors.push({t:E+b.s,y:N.get(b.s)});let D=l.get(b.col);if(b.kind==="busy"){let S={key:`${g.date}|busy|${b.col}|${w}`,x:D.x+1,y:T,w:D.w-2,h:b.h,labelY:8,label:Lo(b.busy,!0)};$.busy.push(S),ve(b)&&te.push({col:b.col,box:S})}else if(b.kind==="out"){let S=b.out,j=Ks(S.lines,S.home),H=Oo(S);$.trips.push({key:`${g.date}|trip|${b.col}|${w}`,x:D.x+8,y:T,w:D.w-16,h:b.h,target:me(S.target),l1:No(S.lead,j,S.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...H.map((R,ce)=>{let le=me(S.line_events?.[ce]);return{text:jo(R,S.home),warn:!1,...le&&le.event!==S.target?{target:le}:{}}}),...S.warn?[{text:S.warn,warn:!0}]:[]],kids:S.kids.map(R=>(m.get(R)??Q(0)).color),bad:!!S.warn,aria:`${x(b.col)}: ${S.lead}. ${S.lines.join(". ")}${S.warn?`. ${S.warn}`:""}`})}else if(b.kind==="own"){let S=Oe(b.event,D.x+8,T,D.w-16,b.h,!1,!0,b.col);$.cards.push(S),ve(b)&&te.push({col:b.col,box:S})}else if(b.kind==="act"){let S=ee.get(b.item.event??""),j=Oe(S,D.x,T,D.w,b.h,b.item.clash,!0,b.col);$.cards.push(j),ve(b)&&te.push({col:b.col,box:j})}else{let S=g.rides[b.item.ride??-1],j=Is(Be(S.index),Hs(p,g,S.driver,S.start??void 0)),H=x(S.driver);$.rides.push({key:`${g.date}|ride|${S.index}`,x:D.x,y:T,w:D.w,h:b.h,target:_t(S.index),l1:`${rn} with ${H}`,l2:j.join(" → "),show2:!1,lines2:Vo,dashed:!0,clash:b.item.clash,aria:`${f(b.col)} riding along with ${H}, ${I(se(S.start))} to ${I(se(S.end))}: ${j.join(" to ")}`})}});let Se=we;for(let b of xe.values())Se=Math.max(Se,b);for(let{col:b,box:w}of te)xe.get(b)===w.y+w.h&&(w.h=Math.max(w.h,Se-w.y));_=Se+Os+6,$.anchors.push({t:E+1439,y:_})}),$.height=_,$}function vl(s,n,e,t){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-Mo,Math.min(a,r+Ga)+Do],[Math.max(r,a-Va)-Mo,a+Do])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of n){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return t!=null&&o.push([t-30,t+30]),o}function yl(s,n,e){let t=s.map(([l,c])=>[Math.max(n,l),Math.min(e,c)]).filter(([l,c])=>c>l).sort((l,c)=>l[0]-c[0]),o=[],i=n,r=(l,c)=>{let h=Math.ceil(l/30)*30,u=Math.floor(c/30)*30;u-h>=Ka&&o.push({from:h,to:u})},a=!1;for(let[l,c]of t)a&&l>i&&r(i,l),i=a?Math.max(i,c):c,a=!0;return o}function xl(s,n,e){let t=s*Rs,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*Rs-Ao:o>i.from&&(t-=(o-i.from)*Rs-(o-i.from)/r*Ao)}return t}function wl(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var $l=["","¼","½","¾"];function mt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return ft(t);let o=Math.round(t*4),i=Math.floor(o/4),r=$l[o%4];return`${i||!r?i:""}${r} min`})}function Yo(s){let n=e=>e?{...e,text:mt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:{drop:n(t.lines.drop),pick:n(t.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(mt),warn:i.warn==null?i.warn:mt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:mt(t.title),body:mt(t.body),note:t.note==null?t.note:mt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:mt(o.note)}))}:{}}))}))}}var Yn=7;function Js(s){return s.slice(0,Yn)}var kl=2,Tl=48;function Xo(s,n,e=Tl){let t=[],o=new Set(Z(s)),i=fe(s).map(m=>he(s,m)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,c=0,h=0,u=n.minutes+e*60;for(let m of s.outside?.feeds??[]){if(!m.waiting)continue;a++;let p=m.waiting_first;t.push({key:`outside-waiting|${m.id}`,tone:"unassigned",title:`${m.name} wants to add ${m.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${p?`. The first is ${p.title}, ${J(p.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${m.id}`,label:"Add them",note:`All ${m.waiting} go on your calendar`},{id:`outside|notnow|${m.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let m of s.days){let p=Me(n.date,m.date);if(p>=Yn)break;let f=p===0?"":`${J(m.date)} · `,x=new Map(m.events.map(v=>[v.id,v])),$=v=>v&&x.has(v)?{day:m.date,event:v}:null,_=(v,E)=>p*1440+(v??x.get(E??"")?.start??0)<u;for(let v of m.issues)if(v.level==="problem"){if(!_(v.at,v.event)){c++,v.kind==="unassigned"&&h++;continue}a++,v.kind==="unassigned"&&l++,t.push({key:`${m.date}|${v.key}`,tone:v.kind==="unassigned"?"unassigned":"problem",title:f+v.title,body:v.body,target:$(v.event),suggestions:(v.suggestions??[]).map(E=>({id:E.id,label:E.label,note:E.note}))})}if(m.clashes.forEach((v,E)=>{if(!_(v.a.start,v.a.event)){c++;return}a++;let O=x.get(v.a.event??""),F=he(s,v.kid),ee=(W,ke)=>{let Re=$(ke);return Re?{text:W,target:Re}:W},me=[];if(v.b.type==="act"){let W=x.get(v.b.event??"");O&&W&&(me=[ee(O.title,O.id),` ${I(O.start)}–${I(O.end)} and `,ee(W.title,W.id),` ${I(W.start)}–${I(W.end)} overlap.`])}else{let W=m.rides[v.b.ride??-1];O&&W&&(me=[`${F} is in `,ee(`${oe(s,W.driver)}’s car`,W.serves[0]),` ${I(se(v.b.start))}–${I(se(v.b.end))}, during `,ee(O.title,O.id),"."])}t.push({key:`${m.date}|clash|${E}`,tone:"problem",title:`${f}${F} is double-booked`,body:me.map(W=>typeof W=="string"?W:W.text).join(""),parts:me,target:null,suggestions:[]})}),p>=0&&p<kl)for(let v of m.issues)v.level!=="heads_up"||!_(v.at,v.event)||t.push({key:`${m.date}|${v.key}`,tone:"heads_up",title:f+v.title,body:v.body,target:$(v.event),suggestions:[]});for(let v of m.unplaced??[]){if(!_(v.at)){c++;continue}a++;let E=v.people.map(F=>o.has(F)?oe(s,F):he(s,F)),O=v.from_notes?"The For line in its notes":"Its title";t.push({key:`${m.date}|unplaced|${v.id}`,tone:"problem",title:`${f}${I(v.at)} ${v.title}: ${Zo(v).toLowerCase()}`,body:v.reason==="unknown"&&v.word?`${O} names “${v.word}”, who isn’t anyone in the family, so ${E.length?`it’s only in ${Lt(E)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:m.date,id:v.id}})}let g=new Set;for(let v of m.events){let E=nn(s,v);if(!E||!E.gone&&!E.offer||g.has(v.event_id)||!_(v.start))continue;g.add(v.event_id),a++;let O=`${Dt(s,v)}’s ${v.title}`,F=ee=>`outside|${ee}|${v.event_id}`;if(E.gone)t.push({key:`${m.date}|outside-gone|${v.event_id}`,tone:"unassigned",title:`${f}${E.feed_name} dropped ${O}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:$(v.id),suggestions:[{id:F("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:F("keep"),label:"Keep it",note:"Stops asking"}]});else if(E.offer){let ee=Co(E.offer);t.push({key:`${m.date}|outside-offer|${v.event_id}`,tone:"unassigned",title:`${f}${E.feed_name} changed ${O}`,body:`They have it ${ee||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:$(v.id),suggestions:[{id:F("theirs"),label:"Use theirs",note:ee?`Moves it to ${ee}`:"Takes their change"},{id:F("ours"),label:"Keep ours",note:`Stays at ${I(v.start)}`}]})}}for(let v of m.events)!v.problems.length||!_(v.start)||t.push({key:`${m.date}|notes|${v.id}`,tone:"heads_up",title:`${f}Check the notes on ${Dt(s,v)}’s ${v.title}`,body:`These lines couldn’t be read: ${v.problems.join("; ")}`,target:$(v.id),suggestions:[]})}return{items:t,problems:a,unassigned:l,later:c,laterUnassigned:h}}function Zo(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function _l(s,n,e,t,o=0){let i=new Set(Z(s)),r=f=>{let x=f[0];return x==null?null:i.has(x)?je:e.get(x)??null},a=[...(n.all_day??[]).map(f=>{let x=f.days>1?`Day ${f.day_number} of ${f.days}`:"";return{key:`${n.date}|allday|${f.id}`,title:f.stay?`🏨 ${f.title}`:f.title,note:f.stay?[el(s,f.people),x].filter(Boolean).join(" · "):x,color:r(f.people),cancelled:f.cancelled,warn:!1,pick:null,stay:f.stay&&!f.cancelled?f.id:null,canStay:!f.stay&&f.can_stay?f.id:null,notes:f.notes??""}}),...(n.unplaced??[]).map(f=>({key:`${n.date}|unplaced|${f.id}`,title:`${I(f.at)} ${f.title}`,note:Zo(f),color:null,cancelled:!1,warn:!0,pick:f.id,stay:null,canStay:null,notes:f.notes??""})),..._o(s,n,fe(s)).map(f=>({key:`${n.date}|outside|${f.feed}|${f.key}`,title:f.all_day?f.title:`${I(f.start)} ${f.title}`,note:At(s,f.feed),color:r(f.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:f.feed,key:f.key}}))];if(!a.length)return null;let l=Math.max(120,t-Mt),c=(f,x=7)=>30+x*f.title.length+(f.note?Math.min(x,5.6)*(f.note.length+2):0)+(f.notes?16:0)+(f.stay?12:0),h=0,u=0;for(;h<a.length&&u+c(a[h],6.4)<=o;)u+=c(a[h++],6.4);let m=0;u=0;for(let f of a.slice(h)){let x=Math.min(l,c(f));(!m||u+x>l)&&(m++,u=0),u+=x}let p=m?m*Za+(m-1)*Ho:0;return{key:`${n.date}|allday`,h:p,chips:a,inline:h}}function Jo(s,n){let e=ue(s),t=null,o=i=>i.late?-1:i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=Me(n.date,i.date);if(!(r<0))for(let a of Z(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let c=r*1440+l.start;if(r*1440+se(l.end,l.start)<=n.minutes)continue;let u=c-n.minutes,m={driver:a,name:oe(s,a),date:i.date,ahead:r,start:l.start,inMinutes:u,ongoing:u<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(p=>e.get(p)??Q(0)),warn:l.warn,late:!!s.not_left?.some(p=>p.driver===a&&p.date===i.date&&p.start===l.start),target:l.target&&i.events.some(p=>p.id===l.target)?{day:i.date,event:l.target}:null};(!t||o(m)<o(t)||o(m)===o(t)&&m.inMinutes<t.inMinutes)&&(t=m)}}return t}function ti(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function er(s,n){let e=[s.done_at?rr(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function it(s){return s.state==="done"||s.state==="late"||Rt(s.state)}function Rt(s){return s==="skipped"||s==="excused"}var tr=780;function ni(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function El(s,n,e){return s.state==="open"&&ni(s,n)&&e<tr}function nr(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function sr(s,n){return s.chores.map(e=>El(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=tr&&nr(e,s.today)?{...e,state:"overdue"}:e)}function Cl(s,n){return s.state==="overdue"&&s.for_day===n}function ir(s){return s.state==="open"||s.state==="overdue"}function or(s,n){if(it(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function Xn(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(it(s)){let t=s.done_at?rr(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${Qs(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${Qs(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=Me(n,s.due);return`By ${o===1?"tomorrow":o<7?J(s.due):ei(s.due)}`}if(ni(s,n))return`Tonight · for ${Qs(s.for_day,n)}`;if(nr(s,n))return"For school today";if(s.due&&s.due>n){let t=Me(n,s.due);return t===1?"By tomorrow":`By ${t<7?J(s.due):ei(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function Qs(s,n){let e=Me(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?J(s):ei(s)}function ei(s){return gt(s)}function rr(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=Pl(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${J(i)} ${r}`}var Qo=new Map;function Pl(s){let n=Qo.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},Qo.set(s,n),n}function ar(s,n,e=1440){let t=sr(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(h=>h.kid===o.id),a=new Map;for(let h of r){if(h.state!=="upcoming")continue;let u=h.shows_from??h.due??s.today;a.set(u,[...a.get(u)??[],h])}let l=r.filter(h=>h.state==="overdue"),c=r.filter(h=>h.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??Q(i),overdue:l,now:c,done:r.filter(it),later:[...a.entries()].sort(([h],[u])=>h.localeCompare(u)).map(([h,u])=>({date:h,chores:u})),left:l.length+c.length}})}function lr(s,n=1440){return sr(s,n).filter(e=>e.state==="overdue"&&!Cl(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||ni(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function si(s){return!s.chores.length&&!s.templates.length}var vt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function ln(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>vt.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function ii(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${vt[t[0]]}-${vt[t.at(-1)]}`]:t.map(o=>vt[o])).join(", ")}var yt="none";function dn(s){return s==="daily"||s==="school"?"":"Any"}function dr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function cr(s){let n=s.days??dn(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function oi(s){return s.title.trim()?s.who.length?s.days===yt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function pr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function ri(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function ai(s,n,e=1,t=!1,o=!1){if(s==="school"){let h=n.trim().replace(/-/g,"–"),u=o?h?`${h} Bring lunch days`:"Bring lunch days":h?`${h} school days`:"Every school day";return t?`${u}, the night before`:u}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let c=`${a.split(",").map(h=>{let u=h.trim();return u.toLowerCase()==="last"?"the last day":/^\d+$/.test(u)?`the ${ri(Number(u))}`:`the ${u}`}).join(" and ")} ${r}`;return c[0].toUpperCase()+c.slice(1)}function li(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function di(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function ae(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function hr(s,n){if(it(s)||s.worth==null)return null;let e=s.state==="overdue"?Math.max(0,Math.min(100,n.points?.late_share??50)):100,t=Math.round(s.worth*e/10)/10;return t>0?t:null}function ci(s,n){return!!s?.points?.leaders.includes(n)}function ur(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function Sl(s){let n=Math.max(1,s.every??1),e=(s.days??dn(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?ln(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(ln(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function fr(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*Sl(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function Zn(s,n){return`${s}|${n}`}function Ot(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function Jn(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function gr(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function mr(s,n){return Jn(n)<5&&!gr(s,n)}function cn(s,n,e=new Map){if(!mr(s,n))return null;let t=Zn(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function zt(s,n){return mr(s,n)?s.menus?.[n]??null:null}var Al="From the school's menu feed.";function Ml(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Al);return n.length?n.join(`
`):null}function Ce(s){return s.slice(0,7)}var Dl=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function Qn(s){let[n,e]=s.split("-").map(Number);return Dl.format(new Date(Date.UTC(n,e-1,1)))}function pi(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function br(s){let n=[];for(let e=Ce(s.first);e<=Ce(s.last);e=pi(e))n.push(e);return n}function vr(s,n,e,t=new Map){let o=`${e}-01`,i=Ot(o,-Jn(o)),r=[];for(;Ce(i)<=e;){let a=[];for(let l=0;l<5;l++){let c=Ot(i,l),h=Ce(c)!==e,u=h?null:gr(n,c),m=h?null:cn(n,c,t);a.push({date:c,day:Number(c.slice(8)),outside:h,off:u?u.title:null,lunch:m?.lunch??null,picked:m?.picked??!1,menu:h?null:zt(n,c)?.dish??null,sides:h?null:Ml(zt(n,c)?.details??""),past:c<s.today,today:c===s.today})}a.some(l=>!l.outside)&&r.push(a),i=Ot(i,7)}return r}function yr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function xr(s,n=!1){let e=0,t=0;for(let o of s.flat())o.outside||o.past&&!n||!o.lunch||(o.lunch==="bring"?e++:t++);return{bring:e,buy:t}}function wr(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=Ot(n,i),a=cn(s,r,t);if(!a)continue;let l=Me(n,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":J(r),date:r,menu:zt(s,r)?.dish??null}}return null}var Ll={timeline:"timeline",full:"timeline",compact:"compact"};function pn(s){let n=new URLSearchParams(s),e={},t=Ll[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var $r=at`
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
`;function Rl(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=n.h<=i,l=n.h<=r,c=t?a||!l&&i>r:!l&&(a||i>r),h=c?s.top-o-n.h:s.bottom+o,u=Math.max(8,Math.min(h,e.h-8-n.h)),m=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(m),top:Math.round(u),above:c}}function hn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var es=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?hn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=hn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&hn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=hn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&hn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},c=Rl(e,a,l,t,o);r.style.left=`${c.left}px`,r.style.top=`${c.top}px`,r.classList.toggle("above",c.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};var Ol=new Intl.DateTimeFormat("en-US",{month:"long",timeZone:"UTC"}),zl=new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});function ts(s){return Ol.format(new Date(`${s.start}T12:00:00Z`))}function hi(s,n){let e=zl.format(new Date(`${s}T12:00:00Z`)),t=Number(s.slice(8)),o=Number(n.slice(8));return t===o?`${e} ${t}`:`${e} ${t} – ${o}`}function kr(s){let n=Math.floor(s/1440),e=Math.floor(s%1440/60),t=s%60,o=(i,r,a)=>`${i} ${i===1?r:a}`;return n?e?`${o(n,"day","days")} ${o(e,"hr","hrs")}`:o(n,"day","days"):e?t?`${o(e,"hr","hrs")} ${t} min`:o(e,"hr","hrs"):`${t} min`}function ns(s,n){let e=new Date(s);if(Number.isNaN(e.getTime()))return"";let t=ut(n,e);return`${J(t.date)} the ${Il(Number(t.date.slice(8)))} at ${Ee(t.minutes)}`}function Il(s){let n=s%100>=11&&s%100<=13?"th":{1:"st",2:"nd",3:"rd"}[s%10]??"th";return`${s}${n}`}function Tr(s,n){return Object.entries(s.scores).filter(([e])=>!s.winners.includes(e)&&n.has(e)).sort(([,e],[,t])=>t-e).map(([e,t])=>`${n.get(e)} ${ae(t)}`).join(" · ")}function ui(s,n){return n.map(e=>({kid:e,points:s.scores[e]??0})).sort((e,t)=>t.points-e.points)}function _r(s,n,e){if(s.winners.length>1)return`${ss(s.winners,e)} share it.`;let[t,o]=ui(s,n);if(!t||!o||o.points<=0)return`${ae(t?.points??0)} points.`;let i=t.points-o.points,r=i<=2?`Close one, ${e.get(o.kid)??"everyone"}.`:"";return`By ${i<=2?"just ":""}${ae(i)} ${i===1?"point":"points"}.${r?` ${r}`:""}`}function ss(s,n){let e=s.map(t=>n.get(t)??"Someone");return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function Er(s){return`${{month:"Best month ever",week:"Best week ever","7_days":"Best 7 days ever",streak:"Longest no-miss run ever"}[s.kind]} · ${s.kind==="streak"?String(s.value):ae(s.value)}`}(()=>{if(typeof document>"u")return;let s=null,n=new Map;Ko((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var gc=6e3,mc=1800,ma="mydashlight.rides.view",ba="mydashlight.theme",bc={light:"dark",dark:"auto",auto:"light"},aa={light:"Light",dark:"Dark",auto:"Follow this device"},vc=1100,yc=440,xc=700,wc=3*6e4,$c=2e4,Li=1200,kc=450,Tc=110;function _c(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var hs=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,la=Y`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,Ec=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,da=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,Cc=new URL("emoji.json",import.meta.url).href,ca=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],pa=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,ha=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Pc=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,Sc=Y`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,gn={bring:"Bring",buy:"Buy"};function Ac(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function ge(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function Ri(s){return gt(s)}function Mc(s,n){return Zs(s,n)||Ae(s).split(",")[0]}function Dc(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function Lc(){try{return localStorage.getItem(ma)==="timeline"?"timeline":"compact"}catch{return"compact"}}function Rc(){try{let s=localStorage.getItem(ba);return s==="dark"||s==="auto"?s:"light"}catch{return"light"}}function Oc(s){try{localStorage.setItem(ba,s)}catch{}}function zc(s){try{localStorage.setItem(ma,s)}catch{}}function bn(s,n){return Z(s).includes(n)?oe(s,n):he(s,n)}function ua(s,n,e){let t=n.map(i=>bn(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function Ic(s){let n=`${J(s.first)} ${gt(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${J(s.last)} ${gt(s.last)}`:`${n} · all day`:`${n} · ${I(s.start)}–${I(s.end)}`}function jc(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=va(s,n),t=l=>(l??[]).filter(c=>n.people.includes(c)&&c!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(l=>Z(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>n.people.filter(c=>c!==e&&!l.includes(c));return{driver:e,riders:a(o),backRiders:a(i)}}function va(s,n){if(n.driver==="none")return null;let e=Z(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function mn(s){return s.days.every(n=>!n.events.length)}var vn=class extends _e{constructor(){super();this.systemDark=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null;this.shownDark=null;this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=pn(location.search).view;this.urlPage=pn(location.search).page;this.urlPast=pn(location.search).past;this.urlDayPicker=pn(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.applyTheme=()=>{let e=this.theme==="dark"||this.theme==="auto"&&(this.hostDark??this.systemDark?.matches??!1);this.toggleAttribute("dark",e),e!==this.shownDark&&(this.shownDark=e,this.dispatchEvent(new CustomEvent("mydashlight-theme",{detail:{dark:e},bubbles:!0,composed:!0})))};this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.recapOpen=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==De&&this.showDays(De),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},wc))};this.onKey=e=>{e.key==="Escape"&&(this.recapOpen?this.recapOpen=!1:this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=De,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Lc(),this.theme=Rc(),this.hostDark=void 0,this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.recapOpen=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),gc),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new es(this,this.renderRoot),this.noteTip.connect(),this.watchBackend(),this.systemDark?.addEventListener("change",this.applyTheme),this.applyTheme()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect(),this.systemDark?.removeEventListener("change",this.applyTheme)}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend(),(e.has("theme")||e.has("hostDark"))&&this.applyTheme()}setTheme(e){this.theme=e,Oc(e)}renderThemeButton(){let e=bc[this.theme],t=`Colors: ${aa[this.theme]}. Tap for ${aa[e].replace(/^F/,"f")}.`,o=this.theme==="light"?Y`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`:this.theme==="dark"?Y`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>`:Y`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M18.08 5.92A8.6 8.6 0 0 1 5.92 18.08z"/></svg>`;return d`<div class="seg theme">
      <button type="button" class="seg-btn" title=${t} aria-label=${t} @click=${()=>this.setTheme(e)}>${o}</button>
    </div>`}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let t=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:500}):setTimeout(t,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(c=>c.id===r);(!l||(l.picks[a]??null)===i||!cn(l,a))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!fa(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=Yo(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:mc,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<vc)return!1;let e=this.plan;return!e||this.width-yc>=Gs(fe(e).length,Z(e).length)}today(){return ut(this.plan?.time_zone??_c())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=this.firstWeekOnly&&e.days.length>Yn,i=`${t.date}|${t.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=Po(e,t);this.shownFor={plan:e,key:i,shown:o?{...r,days:Js(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=qo(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(h=>h.date===this.pinDay)?.h??an,a=Ys(e,i.scrollTop+r+4),l=t.days[Math.floor(a/1440)]?.date,c=l?o.days.findIndex(h=>h.date===l):-1;c>=0&&(this.keepAt=c*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,Wo(o,e)-Bo(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let c of a.events)l=Math.min(l,c.arrive_by??c.start);for(let c of Object.values(a.drivers))for(let h of c.outings)h.start!=null&&(l=Math.min(l,h.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let m of this.board.dayHeads)m.y<=t+1&&(o=m);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-t-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let c=null,h=this.nowSpot(),u=this.today().date;if(h){let m=t-Math.min(this.topFor(h.t,h.date),e.scrollHeight-e.clientHeight),p=m>0?"up":"down";this.board.dayHeads.some(f=>f.date===u)&&o.date!==u?c=`${p}|Today`:this.mode==="timeline"&&Math.abs(m)>e.clientHeight*.6&&(c=`${p}|${o.date===u?"Now":"Today"}`)}this.away!==c&&(this.away=c)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.recapOpen=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let c=a instanceof X?a:new X("error",String(a));this.showToast(c.code==="preview"?c.message:`Couldn’t save that. ${c.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return y;let r=o.leaders.includes(e),a=ae(i),l=t?o.possible?.[e]:void 0,c=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${ae(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return d`<span class="score ${r?"lead":""}" role="img" aria-label=${c} title=${c}
      >${r?"★ ":""}${a}${l!==void 0?d`<span class="out-of">/${ae(l)}</span>`:y}</span
    >`}renderStreak(e){let t=this.chores?.points?.streaks?.[e]??0;if(!t)return y;let o=`${t} ${t===1?"chore":"chores"} in a row, none missed`;return d`<span class="streak" role="img" aria-label=${o} title=${o}>🔥${t}</span>`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?it(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=zt(e,t),r=o.filter(a=>a.id===e.id||i&&zt(a,t)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof X?o:new X("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(Zn(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let a=new Map(this.lunchDraft);for(let c of t)a.delete(Zn(e,c));this.lunchDraft=a;let l=r instanceof X?r:new X("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?cr(e):dr(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(ra(),oa))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||oi(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(pr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof X?t:new X("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof X?t:new X("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??an;this.keepAt=t&&this.board?Ys(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||zc(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...fe(i),...Z(i)]);this.forPick={day:e,id:t,placed:!1,label:`${I(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...fe(o),...Z(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(c=>r.has(c)&&c!==i.driver&&!(l??[]).includes(c)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||Z(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${I(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=Fn(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...fe(i),...Z(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&Fn(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??ua(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof X?a:new X("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=At(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=Fn(t,e.day,e.feed,e.key),i=d`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return d`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=f=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...f})},l=f=>a({people:e.people.includes(f)?e.people.filter(x=>x!==f):[...e.people,f]}),c=ue(t),h=fe(t),u=At(t,o.feed),m=e.name??ua(t,e.people,o.title),p=(f,x,$,_)=>d`<button
      type="button"
      class="who-chip"
      style="--c:${$.color};--rgb:${$.rgb}"
      aria-pressed=${e.people.includes(f)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(f)}
    >
      <span class="avatar ${_?"driver":""}" aria-hidden="true">${ge(x)}</span>${x}
    </button>`;return d`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${Ic(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${u} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?d`<p class="field-hint outside-notes">${o.notes}</p>`:y}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${h.map(f=>p(f,he(t,f),c.get(f)??Q(0),!1))}
          ${Z(t).map(f=>p(f,oe(t,f),je,!0))}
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
      ${o.alike>1?d`<div class="field">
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
        It goes on your calendar like any event${!o.all_day&&e.people.some(f=>h.includes(f))?", with rides planned":""}. If ${u} moves
        it, yours moves too. Its notes say <strong>From: ${u}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!m.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,t,o){let i=(a,l,c,h,u,m)=>d`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${a}</span>
        <span class="field-hint">${l}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${t.busy||h<=0} @click=${()=>o({[u]:Math.max(0,h-5)})}>
          −
        </button>
        <span class="arrive-value">${I(c)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${t.busy||h+5>m} @click=${()=>o({[u]:h+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return d`${i("Arrive",t.early?`${t.early} min early`:"on time",e.start-t.early,t.early,"early",180)}
    ${t.later||(e.built_in??0)?i("Actual start",t.later?Jt(t.later):"on time",e.start+t.later,t.later,"later",r):y}`}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?jc(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=t.label.replace(/^\S+ /,""),l=r.map(h=>bn(o,h)),c=Z(o).filter(h=>r.includes(h));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:t.stay?`Saved. ${Lt(c.map(h=>oe(o,h)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Lt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(h=>this.showToast(`Couldn’t undo that. ${String(h)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof X?a:new X("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(v=>v.date===e.day&&v.all_day?.some(E=>E.id===e.id&&(E.stay||E.can_stay))):e.placed?t?.days.some(v=>v.date===e.day&&v.events.some(E=>E.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=d`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return d`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=v=>{this.forPick&&(this.forPick={...this.forPick,...v})},c=v=>l({people:e.people.includes(v)?e.people.filter(E=>E!==v):[...e.people,v]}),h=ue(t),u=fe(t),m=u.length>1&&u.every(v=>e.people.includes(v)),f=[...u,...Z(t)].filter(v=>e.people.includes(v)),x=f.map(v=>bn(t,v)),$=!!e.stay&&!f.some(v=>Z(t).includes(v)),_=x.length<2?x.join(""):`${x.slice(0,-1).join(", ")} & ${x[x.length-1]}`,g=(v,E,O,F)=>d`<button
      type="button"
      class="who-chip"
      style="--c:${O.color};--rgb:${O.rgb}"
      aria-pressed=${e.people.includes(v)?"true":"false"}
      ?disabled=${a}
      @click=${()=>c(v)}
    >
      <span class="avatar ${F?"driver":""}" aria-hidden="true">${ge(E)}</span>${E}
    </button>`;return d`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Ae(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?d`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?d`<p class="field-hint">Guessed from the names at the start of the title.</p>`:y}
      ${e.recurring?d`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${J(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:y}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${u.map(v=>g(v,he(t,v),h.get(v)??Q(0),!1))}
        </div>
        ${u.length>1?d`<button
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
          ${Z(t).map(v=>g(v,oe(t,v),je,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!$?this.renderStayDrive(t,e,l):y}
      <p class="field-hint">
        ${e.stay?d`${e.timed?d`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:d`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${f.length?d` Saved in the event’s notes as <strong>For: ${_}</strong>.`:y}`:f.length?d`Saved in the event’s notes as <strong>For: ${_}</strong>, so its title stays as it is. It shows in ${f.length>1?"their lanes":`${x[0]}’s lane`}${f.some(v=>u.includes(v))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?d`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:y}
      ${e.stay&&!e.maybe?d`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!f.length||$} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":$?"Pick a parent too":f.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(u=>Z(e).includes(u)),r=va(e,t),a=t.people.filter(u=>u!==r),l=ue(e),c=fe(e),h=(u,m)=>{let p=t[m]??[],f=!c.includes(u),x=f?je:l.get(u)??Q(0),$=bn(e,u);return d`<button
        type="button"
        class="who-chip"
        style="--c:${x.color};--rgb:${x.rgb}"
        aria-pressed=${p.includes(u)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[m]:p.includes(u)?p.filter(_=>_!==u):[...p,u]})}
      >
        <span class="avatar ${f?"driver":""}" aria-hidden="true">${ge($)}</span>${$}
      </button>`};return d`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(u=>d`<button type="button" class="choice" aria-pressed=${r===u?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:u})}>
              ${oe(e,u)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?d`<div class="field">
              <span class="field-label">In the car there with ${oe(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(u=>h(u,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(u=>h(u,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:y}
      ${t.noAddress?d`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:y}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return y;let r=ue(e);return d`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??je,c=bn(e,a);return d`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${ge(c)}</span>${c}</span
        >`})}${i.from_notes?"":d`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof X?i:new X("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t){if(!this.backend||e.attending!==!1===t)return;let o=this.backend,i=this.plan,r=!t&&i?Fo(i,e):null;if(r&&i){let a=Dt(i,e),l=i.who?.[e.event_id]?.people??[],c=this.findAnyCopy(e,r);this.save("attending",t,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,c?()=>void this.save("attending",!0,()=>o.setPeople(c,l,"this")):null)});return}this.save("attending",t,()=>o.setAttending(e.id,t,"this"))}findAnyCopy(e,t){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&t.includes(r.own??r.kid))?.id??null}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(t)?r.filter(l=>l!==t):[...r,t];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),Li)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),Li)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,t){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+t);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),Li)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,a)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,Tc)},kc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await t.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?Xo(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?lr(this.chores,this.today().minutes).filter(m=>!this.choreDone(m)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,c=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",h=d`<aside class="panel" aria-label=${c}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,u=this.page==="rides";return d`
      <div class="app ${r?"wide":this.width<xc?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${u?this.renderBanner(e):y}
          <main>
            ${""}
            ${xo(u?d`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?mn(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!mn(o)?this.renderDayRail(o):y}
                  ${t&&this.away?this.renderBackToToday(this.away):y}
                </section>`:this.page==="lunch"?d`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:d`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?d`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${h}`:y}
          </main>
        </div>
        ${r?h:y}
        ${this.recapOpen&&this.page==="chores"&&this.chores?.recap?this.renderRecap(this.chores,this.chores.recap):y}
        ${this.toast?d`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?d`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:y}
            </div>`:y}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let m=e.time_zone,p=`Plan from ${Ss(new Date(e.updated),new Date,m)}`;if(this.error){let f=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:po(this.error),detail:f?null:this.error.message,age:p}}else e.status&&!e.status.ok?l={...ho(e.status.error),age:p}:this.backend?.live||(a=`Updated ${Ss(new Date(e.updated),new Date,m)}`)}let c=(m,p,f)=>d`
      <button type="button" class="seg-btn" aria-pressed=${this.page===m?"true":"false"} @click=${()=>this.setPage(m)}>
        ${f}<span class="seg-label">${p}</span>${m==="chores"&&this.chores?.recap?.new?d`<span class="new-pill" title=${`${ts(this.chores.recap)}’s chore recap is ready`}>New</span>`:y}
      </button>
    `,h=Ee(r.minutes),u=!!e&&mn(e);return d`
      <header>
        ${this.showMenu?d`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${Y`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:y}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ae(r.date)}, ${h}`}>
            <span class="hm">${h.slice(0,-3)}</span><span class="ampm">${h.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ae(r.date)}${a?d`<span class="status"> · ${a}</span>`:y}
          </p>
        </div>
        ${e&&!u?this.renderNext(e,Jo(e,r),t):y}
        <div class="controls">
          ${this.wide||u&&!o?y:d`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${c("rides","Rides",Y`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${c("chores","Chores",Y`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?y:c("lunch","Lunch",Y`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
          ${this.renderThemeButton()}
        </div>
      </header>
      ${l?this.renderProblem(l):y}
    `}renderViewToggle(){let e=this.mode==="compact",t=e?"Expand":"Condense",o=e?"Expand to Timeline: spacing matches the clock":"Condense to Compact: everything in order, no time scale",i=e?Y`<path d="M12 9V2.5M8.5 6 12 2.5 15.5 6M12 15v6.5M8.5 18l3.5 3.5 3.5-3.5"/>`:Y`<path d="M12 1.5V8M8.5 4.5 12 8l3.5-3.5M12 22.5V16M8.5 19.5 12 16l3.5 3.5"/>`;return d`<div class="corner">
      <button type="button" class="view-toggle" title=${o} aria-label=${o} @click=${()=>this.setMode(e?"timeline":"compact")}>
        ${Y`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/>${i}</svg>`}
        <span class="vt-label">${t}</span>
      </button>
    </div>`}renderProblem(e){let t=d`<span class="problem-what">${e.short}</span><span class="problem-age"> · ${e.age}</span>`;if(!e.detail)return d`<p class="problem-row" role="status">${t}</p>`;let o=this.problemOpen;return d`<button
      type="button"
      class="problem-row ${o?"open":""}"
      role="status"
      title=${e.detail}
      aria-expanded=${o?"true":"false"}
      @click=${()=>this.problemOpen=!o}
    >
      ${t}${o?d`<span class="problem-detail">${e.detail}</span>`:d`<span class="problem-more"> · <span class="problem-link">Details</span></span>`}
    </button>`}renderNext(e,t,o){if(!t){let c=this.today().date,h=o.unassigned,u=o.laterUnassigned;if(h){let p=d`<span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">${h} ${h===1?"ride needs":"rides need"} a driver</span>
            <span class="next-stop">${this.wide?"Pick who drives under Needs attention.":"Tap to pick who drives."}</span>
          </span>`;return this.wide?d`<div class="next idle needs">${p}</div>`:d`<button type="button" class="next idle needs" @click=${()=>this.sheet=!0}>${p}</button>`}if(u)return d`<div class="next idle">
          <span class="next-eyebrow">No trips planned yet</span>
          <span class="next-main">
            <span class="next-lead">All set for the next two days</span>
            <span class="next-stop">${u} ${u===1?"ride needs":"rides need"} a driver later this week.</span>
          </span>
        </div>`;let m=e.days.some(p=>p.date>=c&&p.events.length);return d`<div class="next idle">
        <span class="next-eyebrow">All set</span>
        <span class="next-main">
          <span class="next-lead">${m?"No more trips this week":"No trips this week"}</span>
          <span class="next-stop">${m?"Nobody else needs driving anywhere.":"Nobody needs a ride yet."}</span>
        </span>
      </div>`}let i;t.late?i=`Should have left at ${Ee(t.start)}`:t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${ft(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${Ps(t.date,this.today().date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,a=d`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${ge(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(c=>d`<span class="kid-dot" style="background:${c.color}"></span>`)}</span>
        ${t.warn?d`<span class="next-stop warn">${t.warn}</span>`:t.stop?d`<span class="next-stop">${t.stop}</span>`:y}
      </span>
    `,l=`next ${t.late?"late":t.ongoing?"ongoing":r?"soon":""}`;return t.target?d`<button type="button" class=${l} @click=${()=>this.open(t.target)}>${a}</button>`:d`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return y;let t=this.today().date,o=ue(e),i=this.railShown;return d`<div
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
        ${e.days.map(r=>{let a=Xs(r),l=r.events.length,c=r.events.slice(0,4).map(u=>u.own?je.color:o.get(u.kid)?.color??Q(0).color),h=`${Ae(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return d`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${h}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":J(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${c.length?c.map(u=>d`<span class="rd-dot" style="background:${u}"></span>`):d`<span class="rd-free">free</span>`}
            </span>
            ${a?d`<span class="rd-badge" aria-hidden="true">${a}</span>`:y}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,t){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<jn&&this.backend!==null;return d`<div class="board-end" style="top:${t+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?d`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+uo)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:y}
    </div>`}showDays(e){let t=Math.min(jn,Math.max(De,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=t,this.backend?.showDays(t),!((this.plan?.days.length??0)>=t)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(De,this.plan?.days.length??De)},$c))}renderBackToToday(e){let[t,o]=e.split("|");return d`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${Y`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=fe(e),o=Z(e),i=ue(e),r=t.map(a=>he(e,a));return d`<div class="quiet-week">
      <div class="qw-hero">
        <svg class="qw-art" viewBox="0 0 160 120" aria-hidden="true">
          <rect x="18" y="20" width="124" height="92" rx="16" fill="var(--surface)" stroke="var(--line)" stroke-width="2" />
          <rect x="18" y="20" width="124" height="26" rx="16" fill="var(--ink)" />
          <rect x="18" y="34" width="124" height="12" fill="var(--ink)" />
          <rect x="46" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          <rect x="106" y="10" width="8" height="20" rx="4" fill="var(--ink-2)" />
          ${t.slice(0,3).map((a,l)=>Y`<circle cx=${50+l*30} cy="80" r="11" fill=${i.get(a).color} opacity="0.9" />`)}
        </svg>
        <h2>A quiet week, with nothing to drive</h2>
        <p>
          When something lands on ${Dc(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(a=>{let l=i.get(a);return d`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${ge(he(e,a))}</span>
            <span class="qw-name">${he(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>d`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${ge(oe(e,a))}</span>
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
    </div>`}renderBanner(e){if(e?.needs_setup==="events_calendar")return d`<div class="notice-bar" role="status">
        Pick your family calendar to see the week: in Home Assistant, open Settings &gt; Devices &amp; services &gt; MyDashLight &gt;
        Configure &gt; Calendars.
      </div>`;let t=e?.unavailable_calendars.length??0;return t?d`<div class="notice-bar" role="status">
      Couldn’t read ${t===1?"one calendar":`${t} calendars`} just now, so some activities may be missing. MyDashLight tries again every
      minute.
    </div>`:y}renderEmpty(){return this.error?d`<div class="empty-state">
        <p class="big">Can’t load the rides</p>
        <p>${this.error.message}</p>
        <button type="button" class="btn dark" @click=${()=>void this.backend?.refresh()}>Try again</button>
      </div>`:d`<div class="empty-state"><p class="big">Loading the week…</p></div>`}renderHead(e,t=!1){return d`<div class="dh-line">
        <button
          type="button"
          class="dh-jump"
          tabindex=${t?-1:0}
          aria-label=${`${e.label}: go to this day`}
          @click=${()=>this.tapHead(e.date)}
        >
          <span class="label">${e.label}</span>${e.tag?d`<span class="tag">${e.tag}</span>`:y}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?d`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,t))}</div>`:y}
      </div>
      ${e.allDay.length>e.inline?d`<div class="day-strip" style="padding-left:${Mt}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:y}`}renderStripChip(e,t,o){let i=d`<span class="strip-title">${t.title}</span>${t.note?d`<span class="strip-note">${t.note}</span>`:y}${t.notes?la:y}`,r=t.pick,a=t.stay??t.canStay,l=t.outside;return l?d`<button
        type="button"
        class="strip-chip outside ${t.color?"":"plain"}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        aria-label=${`${t.title}, from ${t.note}. Not on your calendar. Tap to add it`}
        @click=${()=>this.openOutside(e.date,l.feed,l.key)}
      >
        ${i}
      </button>`:a?d`<button
        type="button"
        class="strip-chip ${t.stay?"hotel":"maybe"} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
        style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
        tabindex=${o?-1:0}
        data-note=${t.notes||y}
        aria-label=${`${t.title}: ${t.note}. ${t.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?d`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${t.notes||y}
          aria-label=${`${t.title}: ${t.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:d`<span
          class="strip-chip ${t.warn?"warn":""} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
          style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
          tabindex=${t.notes&&!o?0:y}
          data-note=${t.notes||y}
          >${i}</span
        >`}renderBoard(e){let t=this.sel,o=t?this.findEvent(t):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(p=>!p.own&&p.event_id===o.event.event_id).map(p=>p.id):[]),r=p=>!!p&&!!t&&p.day===t.day&&i.has(p.event),a=e.dayHeads.find(p=>p.date===this.pinDay)??e.dayHeads[0],l=e.width,c=e.dayHeads[e.dayHeads.length-1],h=Math.max(e.height+8,192),u=100,m=[...e.links.map(p=>({t:"link",x:p,z:p.layer??0})),...e.preps.map(p=>({t:"prep",x:p,z:p.layer??u-1})),...e.cards.map(p=>({t:"card",x:p,z:p.layer??u})),...e.rides.map(p=>({t:"ride",x:p,z:p.layer??u+1}))].sort((p,f)=>p.z-f.z);return d`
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
          ${e.columns.map(p=>d`<div class="col-head ${p.kind} ${ci(this.chores,p.id)?"leader":""}" style="left:${p.x}px;width:${p.w}px;--c:${p.dot};--rgb:${p.rgb}">
              <span class="avatar ${p.kind}" aria-hidden="true">${ge(p.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${p.name}</span>${this.renderScore(p.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${p.subWarn?"warn":""}">${p.sub}</span>${p.kind==="kid"?this.renderLunchChip(p.id,!0):y}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?d`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:y}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(p=>d`<div
                class="col-bg ${p.kind}"
                style="left:${p.x}px;width:${p.w}px;height:${h}px;--rgb:${p.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${h}px"></span>
          ${c?this.renderBoardEnd(c.label,h):y}
          ${e.dayHeads.map(p=>d`<div class="day-head" style="top:${p.y}px;width:${l}px;height:${p.h}px">${this.renderHead(p)}</div>`)}
          ${e.empties.map(p=>d`<span class="empty" style="top:${p.y}px">${p.text}</span>`)}
          ${e.grid.map(p=>d`<div class="grid ${p.strong?"strong":""}" style="top:${p.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(p=>d`<span class="hour" style="top:${p.y}px">${p.label}</span>`)}
          ${Le(e.bands,p=>p.key,p=>d`<div
                class="band"
                aria-hidden="true"
                style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;background:rgba(${p.color.rgb},0.10);border-color:rgba(${p.color.rgb},0.45)"
              ></div>`)}
          ${Le(e.busy,p=>p.key,p=>d`<div class="busy" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px">
                <span style="top:${p.labelY}px">${p.label}</span>
              </div>`)}
          ${Le(e.windows,p=>p.key,p=>d`<div class="window" aria-hidden="true" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px">
                <span>${p.label}</span>
              </div>`)}
          ${Le(m,p=>p.x.key,p=>{if(p.t==="link"){let g=p.x;return d`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;border-color:${g.color.color};background:linear-gradient(rgba(${g.color.rgb},0.11), rgba(${g.color.rgb},0.11)), var(--surface)"
                ></div>`}if(p.t==="prep"){let g=p.x;return d`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;border-color:${g.color.color};background:linear-gradient(rgba(${g.color.rgb},0.11), rgba(${g.color.rgb},0.11)), var(--surface);color:${g.color.ink}"
                >
                  ${g.label}
                </div>`}if(p.t==="ride"){let g=p.x;return d`<button
                  type="button"
                  class="ride ${g.dashed?"dashed":""} ${g.clash?"clash":""} ${g.h>=120?"tall":""}"
                  aria-label=${g.aria}
                  style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;padding-top:${3+(g.tuckTop??0)}px;padding-bottom:${3+(g.tuckBottom??0)}px"
                  @click=${()=>this.open(g.target)}
                >
                  <span class="l1">${g.l1}</span>${g.show2?d`<span class="l2" style="-webkit-line-clamp:${g.lines2}">${g.l2}</span>`:y}
                </button>`}let f=p.x,x=f.color,$=f.skipped?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.10) 0px, rgba(${x.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:f.stayed?`repeating-linear-gradient(135deg, rgba(${x.rgb},0.24) 0px, rgba(${x.rgb},0.24) 6px, rgba(${x.rgb},0.08) 6px, rgba(${x.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${x.rgb},0.15), rgba(${x.rgb},0.15)), var(--surface)`,_=f.outside?f.event.outside:void 0;return d`<button
                type="button"
                class="card ${f.wrap?"wrap":""} ${r(f.target)?"sel":""} ${f.clash?"clash":""} ${f.skipped?"skipped":""} ${f.cut?"cut":""} ${f.event.notes?"noted":""} ${_?"outside":""}"
                aria-label=${_?`${f.aria}. From ${_.name}, not on your calendar. Tap to add it`:f.aria}
                data-note=${f.event.notes||y}
                style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px;${_?"":`background:${$};`}border-color:${f.clash?"var(--bad)":`rgba(${x.rgb},${_?.6:.45})`};--c:${x.color};--rgb:${x.rgb};--ring:${x.color}"
                @click=${()=>_?this.openOutside(f.target.day,_.feed,_.key):this.open(f.target)}
              >
                ${f.event.notes?la:y}
                <span class="top">
                  <span class="title">${f.title}</span>
                  <span class="time">${f.time}${f.inline&&f.drop?d`<span class="line tone-${f.drop.tone} inline"> · ${f.drop.text}</span>`:y}</span>
                  ${f.showDrop&&f.drop&&!f.inline?d`<span class="line tone-${f.drop.tone}">${f.drop.text}</span>`:y}
                </span>
                ${f.showPick&&f.pick?d`<span class="line tone-${f.pick.tone}">${f.pick.text}</span>`:y}
                ${f.flag?d`<span class="line flag tone-${f.flag.tone}">${f.flag.text}</span>`:y}
              </button>`})}
          ${Le(e.stays,p=>p.key,p=>d`<button
                type="button"
                class="stay ${p.cut?"cut":""}"
                style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;border-color:${p.color.color};background:repeating-linear-gradient(135deg, rgba(${p.color.rgb},0.28) 0px, rgba(${p.color.rgb},0.28) 5px, var(--surface) 5px, var(--surface) 10px)"
                @click=${()=>this.open(p.target)}
              >
                <span class="l1" style="color:${p.color.ink}">${p.l1}</span><span class="l2">${p.l2}</span>
              </button>`)}
          ${Le(e.trips,p=>p.key,p=>d`<button
                type="button"
                class="trip ${p.bad?"bad":""} ${p.stops?"list":""} ${p.h>=120?"tall":""}"
                aria-label=${p.aria}
                style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px"
                @click=${()=>this.open(p.target)}
              >
                <span class="l1">${p.l1}${p.kids.map(f=>d`<span class="kid-dot" style="background:${f}"></span>`)}</span>
                ${p.show2?d`<span class="l2">${p.l2}</span>`:y}
                ${p.stops?p.stops.map(f=>f.target?d`<span
                            class="stop link ${f.warn?"warn":""} ${r(f.target)?"sel":""}"
                            @click=${x=>{x.stopPropagation(),this.open(f.target)}}
                            >${f.text}</span
                          >`:d`<span class="stop ${f.warn?"warn":""}">${f.text}</span>`):y}
                ${p.show3?d`<span class="l3">${p.l3}</span>`:y}
              </button>`)}
          ${Le(e.overlaps,p=>p.key,p=>d`<div class="overlap" aria-hidden="true" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px"></div>`)}
          ${Le(e.marks,p=>p.key,p=>d`<span class="mark" style="left:${p.x}px;top:${p.y}px;${p.right?"transform:translateX(-100%)":""}">${p.text}</span>`)}
          ${Le(e.folds,p=>p.key,p=>d`<div class="fold" style="top:${p.y}px;width:${l-60}px;height:${p.h}px" aria-hidden="true">
                ${Nc(l-60,p.h)}
              </div>
              <span class="fold-label" style="top:${p.y+p.h/2-9}px" title="${Ee(p.from)} to ${Ee(p.to)}">${p.label}</span>`)}
          ${e.now?d`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:y}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+t.length,c=this.chores,h=!!c&&!si(c);return d`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?y:d`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${h?d`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?d`<div class="attn-chores">${t.map(u=>this.renderChoreRow(u,!0))}</div>`:d`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:d`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?d`<div class="all-clear">
            <span class="check" aria-hidden="true">${Y`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${mn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:y}
      ${o.map(u=>d`<div class="issue ${u.tone}">
          <div class="issue-main">
            <span class="glyph" aria-hidden="true">${u.tone==="heads_up"?"i":"!"}</span>
            <div class="issue-text">
              ${u.pick?d`<button type="button" class="issue-title" @click=${()=>u.pick&&this.openForPick(u.pick.day,u.pick.id)}>${u.title}</button>`:u.target?d`<button type="button" class="issue-title" @click=${()=>this.open(u.target,!0)}>${u.title}</button>`:d`<strong class="issue-title">${u.title}</strong>`}
              <span class="issue-body"
                >${u.parts?u.parts.map(m=>typeof m=="string"?m:d`<button type="button" class="issue-link" @click=${()=>this.open(m.target,!0)}>${m.text}</button>`):u.body}</span
              >
            </div>
          </div>
          ${u.suggestions.length?d`<div class="fixes">
                ${u.suggestions.map(m=>d`<button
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
    `}kidColorOf(e){let t=this.plan?ue(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return Q(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(h=>h.id===e);if(!o||!i)return y;this.tick;let r=this.today(),a=wr(i,r.date,r.minutes,this.lunchDraft);if(!a)return y;let l=gn[a.lunch],c=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return d`<span class="lunch-chip ${a.lunch} ${t?"small":""}" title=${c}
      >${a.lunch==="bring"?pa:ha}<span class="lunch-chip-text"
        >${l}${t?y:` ${a.when}`}${!t&&a.menu?d`<span class="lunch-chip-menu"> · ${a.menu}</span>`:y}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return d`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return d`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=br(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:Ce(e.today),i=t.indexOf(o),r=h=>{let u=t[i+h];u&&(this.lunchMonth=u)},a=e.kids.some(h=>h.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(h=>h.id===a):e.kids,c=e.status&&!e.status.ok?d`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:y;return d`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${Y`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${Qn(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${Y`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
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
          ${this.menuMode?"Done":d`${da} Edit menus`}
        </button>
      </div>
      ${c}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${Le(e.kids,h=>h.id,h=>this.renderLunchCard(e,h,o,h.id===a,a!==null&&h.id!==a))}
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
    </div>`}renderLunchCard(e,t,o,i,r=!1){let a=this.kidColorOf(t.id),l=vr(e,t,o,this.lunchDraft),c=o<Ce(e.today),h=xr(l,c),u=l.flat(),m=u.filter(_=>!_.outside&&!_.past&&_.lunch),p=t.days_off.filter(_=>Ce(_.first)<=o&&o<=Ce(_.last)),f=_=>m.filter(g=>Jn(g.date)===_),x=_=>{let g=f(_);if(!g.length)return;let v=g.every(E=>E.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,g.map(E=>E.date),v)},$=h.bring+h.buy?`${h.bring} Bring · ${h.buy} Buy${o===Ce(e.today)?" left this month":""}`:c?"No school days this month":"No school days left this month";return d`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${ge(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${$}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${gn[t.default]} unless picked</span>
          ${e.kids.length<2?y:d`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?Sc:Pc}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?d`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:y}
      <div class="lunch-grid ${c?"over":""}" role="grid" aria-label=${`${t.name}, ${Qn(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((_,g)=>d`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!f(g).length}
            aria-label=${`${f(g).every(v=>v.lunch==="bring")?"Buy":"Bring"} every ${_} left in ${Qn(o)} for ${t.name}`}
            @click=${()=>x(g)}
          >
            ${_}
          </button>`)}
        ${u.map(_=>this.renderLunchCell(t,_,i))}
      </div>
      ${p.length?d`<p class="lunch-offs">
            No school:
            ${p.map(_=>{let g=_.first<`${o}-01`?`${o}-01`:_.first,v=Ce(_.last)>o?Ot(`${pi(o)}-01`,-1):_.last;return`${g===v?Ri(g):`${Ri(g)}–${Ri(v)}`} ${yr(_.title)}`}).join(" · ")}
          </p>`:y}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return d`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return d`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",a=t.menu?`, ${t.menu}`:"",l=this.menuMode,c=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),h=l?`${e.name}, ${Ae(t.date)}${a||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${Ae(t.date)}: ${gn[i]}${t.picked?"":" (not picked yet)"}${a}. Tap to ${gn[r]}.`;return d`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${l?"editing":""} ${c?"sel":""}"
      ?disabled=${t.past&&!l}
      aria-label=${h}
      @click=${()=>l?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?pa:ha}${gn[i]}</span>
      ${t.menu?d`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?d`<span class="lunch-sides">${t.sides}</span>`:y}`:l?d`<span class="lunch-menu add">${hs} Menu</span>`:y}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(O=>O.id===e.kid),a=(this.plan?ue(this.plan).get(e.kid):void 0)??Q(Math.max(0,r)),l=o.kids[r]?.name??"",c=this.choreDraft.get(e.id),h=c===void 0||fa(e,c)?e:{...e,state:c===!1?"open":c===!0?"done":c,done_at:c===!1?null:new Date().toISOString()},u=i&&h.done_by&&h.done_by!==e.kid?o.people?.find(O=>O.id===h.done_by)?.name??h.done_by_name??null:null,m=`${Xn(h,o.today,o.time_zone)}${u?` · by ${u}`:""}`,p=i||ir(e),f=i?this.pointsFlash.get(e.id):void 0,x=!i&&or(e,Date.now()),$=t&&!i?hr(e,o):null,_=`${t?`${l}: `:""}${e.title}. ${m?`${m}. `:""}${x?"Up for grabs. ":""}${$?`Worth ${ae($)}. `:""}${f?`Earned ${ae(f)}. `:""}${i?"Done.":"Tap when it’s done."}`,g=d`<span class="box" aria-hidden="true"
        >${i?Y`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${Rt(h.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:y}</span
      >
      ${e.icon?d`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:y}
      <span class="chore-text">
        <span class="chore-title">${t?d`<span class="chore-kid">${l}</span> · `:y}${e.title}</span>
        ${m||x?d`<span class="chore-note">${m}${x?d`<span class="grabs">${m?" · ":""}up for grabs</span>`:y}</span>`:y}
      </span>
      ${f?d`<span class="pts-flash" aria-hidden="true">+${ae(f)}</span>`:$?d`<span class="chore-worth" aria-hidden="true">+${ae($)}</span>`:y}`,v=`chore ${i?"done":""} ${Rt(h.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${p?"":"later"}`,E=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return p?d`<button type="button" class=${v} style=${E} aria-pressed=${i?"true":"false"} aria-label=${_} @click=${()=>this.tapChore(e)}>
          ${g}
        </button>`:d`<div class=${v} style=${E}>${g}</div>`}renderRecap(e,t){let o=e.kids.map(E=>E.id),i=new Map((e.people??e.kids).map(E=>[E.id,E.name])),r=this.plan?ue(this.plan):void 0,a=E=>r?.get(E)??Q(Math.max(0,o.indexOf(E))),l=E=>{let O=a(E);return`--c:${O.color};--rgb:${O.rgb};--k:${O.ink}`},c=(E,O="sm")=>d`<span class="rc-who ${O}" style=${l(E)}
        ><span class="avatar" aria-hidden="true">${ge(i.get(E)??"?")}</span><span class="rc-name">${i.get(E)??"?"}</span></span
      >`,h=ts(t),u=ui(t,o),m=Math.max(1,u[0]?.points??0),p=()=>{this.recapOpen=!1},f=(E,O,F,ee,me)=>d`<div class="rc-card rc-award">
        <span class="rc-icon" aria-hidden="true">${E}</span>
        <span class="rc-award-title">${O}</span>
        ${F.length?d`<span class="rc-award-who">${F.map(W=>c(W.kid))}</span>
              <span class="rc-big">${ee(0)}</span>
              <span class="rc-note">${me(0)}</span>`:d`<span class="rc-note">Nobody this month.</span>`}
      </div>`,x=e.time_zone,$=t.lead[0],_=t.best_7_days[0],g=t.thief[0],v=t.no_miss[0];return d`<div class="rc-back" @click=${p}></div>
      <div class="recap" role="dialog" aria-modal="true" aria-label=${`${h} chore recap`}>
        <div class="rc-top">
          <span class="rc-trophy" aria-hidden="true">🏆</span>
          <div class="rc-titles">
            <h2>${h} recap</h2>
            <span class="rc-sub">Points from chores checked off ${hi(t.start,t.end)}</span>
          </div>
          <button type="button" class="btn dark" @click=${p}>Done</button>
        </div>
        <div class="rc-body">
          <section class="rc-card rc-hero" aria-label="Month winner">
            <span class="rc-label">Month winner</span>
            ${t.winners.length?d`<div class="rc-crown">
                  <span class="rc-crown-av">
                    ${t.winners.map(E=>d`<span class="avatar big" style=${l(E)} aria-hidden="true">${ge(i.get(E)??"?")}</span>`)}
                    <span class="rc-crown-icon" aria-hidden="true">👑</span>
                  </span>
                  <div class="rc-winner">
                    ${ss(t.winners,i)} ${t.winners.length>1?"win":"wins"} ${h}!
                    <small>${_r(t,o,i)}</small>
                  </div>
                </div>`:d`<div class="rc-winner">No kid scored in ${h}.</div>`}
            <div class="rc-rows">
              ${u.map(E=>d`<div class="rc-row" style=${l(E.kid)}>
                  ${c(E.kid,"md")}
                  <span class="rc-bar"><i style=${`width:${E.points/m*100}%`}></i></span>
                  <span class="rc-pts">${ae(E.points)}</span>
                </div>`)}
            </div>
            ${t.bests.length?d`<div class="rc-bests">
                  <span class="rc-label">New personal bests</span>
                  ${t.bests.map(E=>d`<span class="rc-best" style=${l(E.kid)}>${c(E.kid)}<span>${Er(E)}</span></span>`)}
                </div>`:y}
          </section>
          <div class="rc-right">
            <section aria-label="Weekly winners">
              <h3 class="rc-label">Weekly winners</h3>
              <div class="rc-weeks" style=${`--w:${t.weeks.length}`}>
                ${t.weeks.map((E,O)=>d`<div class="rc-card rc-week ${E.bonus?"bonus":""}">
                    <span class="rc-week-head"><b>${E.bonus?"Bonus round":`Week ${O+1}`}</b><span>${hi(E.start,E.end)}</span></span>
                    ${E.winners.length?d`<span class="rc-week-who">${E.winners.map(F=>c(F))}<span class="rc-pts">${ae(E.scores[E.winners[0]]??0)}</span></span>`:d`<span class="rc-note">No points</span>`}
                    <span class="rc-rest">${Tr(E,i)}</span>
                  </div>`)}
              </div>
            </section>
            <section aria-label="Awards">
              <h3 class="rc-label">Awards</h3>
              <div class="rc-awards">
                ${f("👑","Longest in the lead",t.lead,()=>$?kr($.minutes):"",()=>$?.from&&$.to?`Held the ★ from ${ns($.from,x)} to ${ns($.to,x)}`:"")}
                ${f("📈","Best 7 days",t.best_7_days,()=>_?ae(_.points):"",()=>_?.at?`The highest the 7-day points got, on ${ns(_.at,x)}`:"")}
                ${f("🦝","Biggest thief",t.thief,()=>g?`${g.chores} ${g.chores===1?"chore":"chores"}`:"",()=>g?`Grabbed ${g.chores===1?"a chore":`${g.chores} chores`} that were up for grabs, for ${ae(g.points)} ${g.points===1?"point":"points"}`:"")}
                ${f("🔥","Longest no-miss run",t.no_miss,()=>v?`${v.streak} in a row`:"",()=>"Chores done without missing one. Excused ones don’t break it.")}
              </div>
            </section>
            <div class="rc-family">
              <div class="rc-card">
                <span class="rc-label">Family total</span>
                <span class="rc-fam"><b>${ae(t.family)}</b> points, all of us</span>
              </div>
              ${t.parents?d`<div class="rc-card">
                    <span class="rc-label">Missed opportunities</span>
                    <span class="rc-tease"><span class="rc-tease-icon" aria-hidden="true">😏</span><span
                        ><b>${ss(t.parents.who,i)}</b> swooped in on <b>${t.parents.chores}</b> of your chores, worth
                        <b>${ae(t.parents.points)} ${t.parents.points===1?"point":"points"}</b>. Those could have been yours.</span
                      ></span>
                  </div>`:y}
            </div>
          </div>
        </div>
      </div>`}renderChores(){let e=this.chores;if(e===void 0)return d`<div class="chores-message"><p>Loading chores…</p></div>`;if(e===null)return d`<div class="chores-message">
        <h2>Chores aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;if(e.status.needs==="sign_in")return d`<div class="chores-message">
        <h2>Sign in to Google again to turn on chores</h2>
        <p>Chores use Google Tasks, which needs one more permission. In Home Assistant, open <strong>Settings › Devices &amp; services</strong> and follow the MyDashLight sign-in prompt.</p>
      </div>`;if(e.status.needs==="tasks_api")return d`<div class="chores-message">
        <h2>Turn on the Google Tasks API</h2>
        <p>In Google Cloud, open the MyDashLight project, go to <strong>APIs &amp; Services › Library</strong>, find <strong>Google Tasks API</strong> and choose <strong>Enable</strong>. Chores show up a minute later.</p>
      </div>`;if(this.manage)return this.renderManage(e);if(si(e))return d`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?d`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:y;this.tick;let i=ar(e,this.plan?ue(this.plan):void 0,this.today().minutes);return d`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.recap?d`<button type="button" class="btn recap-btn" @click=${()=>{this.closeChorePanels(),this.recapOpen=!0}}><span aria-hidden="true">🏆</span> ${ts(e.recap)} recap${e.recap.new?d`<span class="new-pill">New</span>`:y}</button>`:y}
        ${e.points?d`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":d`${Ec} Points this week`}</button>`:y}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${da} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return d`<section class="chore-col ${ci(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${ge(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}${this.renderStreak(r.kid)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?Bc(ti(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,t){return d`<div class="chore-list">
            ${t.overdue.length?d`<h3 class="chore-group overdue">Missed</h3>
                  ${t.overdue.map(o=>this.renderChoreRow(o))}`:y}
            ${t.now.length?d`<h3 class="chore-group">To do</h3>
                  ${t.now.map(o=>this.renderChoreRow(o))}`:y}
            ${t.done.length?d`<h3 class="chore-group">Done</h3>
                  ${t.done.map(o=>this.renderChoreRow(o))}`:y}
            ${t.later.map(o=>d`<h3 class="chore-group">${o.date===e.today?"Later today":Mc(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?d`<p class="chore-none">No chores this week.</p>`:y}
          </div>`}renderPointsLog(e,t){let o=ti(e,t);return d`<div class="points-log">
      ${o.length?o.map(i=>d`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?d`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:d`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${er(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${ae(i.points)}`:"0"}</span>
            </div>`):d`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=fr(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?ue(this.plan):void 0;return d`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??Q(r);return d`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${ge(i.name)}</span>${i.name} <strong>${ae(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?ue(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?d`<span class="tmpl-note bad">${e.problems.map(di).join(" · ")} · tap to set up</span>`:d`<span class="tmpl-note">${li(e.who,o,e.take_turns)} · ${ai(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${ga(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return d`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?d` <span class="tag-paused">Paused</span>`:y}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let c=o.findIndex(u=>u.id===l),h=i?.get(l)??Q(Math.max(0,c));return d`<span class="kid-dot" style="background:${h.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return d`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${hs} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):y}
      ${e.templates.length?t.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?d`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:y}):d`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return d``;let o=t.kids,i=this.plan?ue(this.plan):void 0,r=this.choreBusy,a=e.template?t.templates.find(x=>x.id===e.template):void 0,l=oi(e),c=(a?.problems??[]).filter(x=>x!=="who:"),h=(x,$,_,g=!1)=>d`<button type="button" class="choice ${g?"wide":""}" aria-pressed=${x?"true":"false"} ?disabled=${r} @click=${_}>${$}</button>`,u=(x,$,_,g)=>d`<button type="button" class="chip" aria-pressed=${x?"true":"false"} aria-label=${g??y} ?disabled=${r} @click=${_}>${$}</button>`,m=x=>{x!==e.repeats&&this.changeDraft({repeats:x,days:a&&a.repeats===x?a.days??dn(x):dn(x)})},p=x=>{let $=e.who.includes(x)?e.who.filter(_=>_!==x):o.filter(_=>_.id===x||e.who.includes(_.id)).map(_=>_.id);this.changeDraft({who:$})},f;if(e.repeats==="school"){let x=e.days===yt?new Set:e.days===""?new Set([0,1,2,3,4]):ln(e.days)??new Set,$=_=>{let g=new Set(x);g.has(_)?g.delete(_):g.add(_),this.changeDraft({days:g.size===5?"":g.size?ii(g):yt})};f=d`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${vt.slice(0,5).map((_,g)=>u(x.has(g),_.slice(0,2),()=>$(g),_))}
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
        </div>`}else if(e.repeats==="monthly"){let x=e.days.trim(),$=/^\d+$/.test(x)?Number(x):null,_=x&&x.toLowerCase()!=="any"&&x.toLowerCase()!=="last"&&$===null;f=d`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${_?4:3}, minmax(0, 1fr))">
          ${h(x===""||x.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${h($!==null,"On a date",()=>this.changeDraft({days:String($??1)}))}
          ${h(x.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${_?h(!0,x,()=>{}):y}
        </div>
        ${$!==null?d`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||$<=1} @click=${()=>this.changeDraft({days:String($-1)})}>−</button>
                <span class="arrive-value">${ri($)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||$>=31} @click=${()=>this.changeDraft({days:String($+1)})}>+</button>
              </span>
            </div>`:d`<p class="field-hint">${x.toLowerCase()==="last"?"Due on the month’s last day.":_?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")f=d`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let x=e.days===""||e.days.toLowerCase()==="any",$=e.days===yt?new Set:x?new Set:ln(e.days)??new Set,_=g=>{let v=new Set($);v.has(g)?v.delete(g):v.add(g),this.changeDraft({days:v.size?ii(v)||"Mon-Sun":yt})};f=d`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${h(x,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${h(!x,"On set days",()=>this.changeDraft({days:x?"Sat":e.days}))}
        </div>
        ${x?d`<p class="field-hint">Shows all week, due on Sunday.</p>`:d`<div role="group" aria-label="Days of the week" class="day-chips">
                ${vt.map((g,v)=>u($.has(v),g.slice(0,2),()=>_(v),g))}
              </div>
              <div class="chips">
                ${u(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${u(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return d`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?d`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?li(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===yt?"No days picked":ai(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${c.length?d`<p class="field-hint bad">${c.map(di).join(". ")}. Saving fixes it.</p>`:y}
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
          ${ca.map(x=>u(e.icon===x,x,()=>this.changeDraft({icon:e.icon===x?null:x}),`Picture ${x}`))}
          ${e.icon&&!ca.includes(e.icon)?u(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):y}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?d`<emoji-picker
              class="emoji-more ${this.shownDark?"dark":"light"}"
              .dataSource=${Cc}
              @emoji-click=${x=>{let $=x.detail.unicode;$&&this.changeDraft({icon:$}),this.iconMore=!1}}
            ></emoji-picker>`:y}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((x,$)=>{let _=i?.get(x.id)??Q($),g=e.who.includes(x.id);return d`<button type="button" class="who-chip" style="--c:${_.color};--rgb:${_.rgb}" aria-pressed=${g?"true":"false"} ?disabled=${r} @click=${()=>p(x.id)}>
              <span class="avatar" aria-hidden="true">${ge(x.name)}</span>${x.name}
            </button>`})}
        </div>
        ${e.who.length>1?d`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${h(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${h(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:y}
      </div>
      <div class="field">
        <span class="field-label">How often</span>
        <div role="group" aria-label="How often" class="choices" style="grid-template-columns:repeat(2, minmax(0, 1fr))">
          ${h(e.repeats==="daily","Every day",()=>m("daily"))}
          ${h(e.repeats==="weekly","Every week",()=>m("weekly"))}
          ${h(e.repeats==="monthly","Every month",()=>m("monthly"))}
          ${h(e.repeats==="school","School days",()=>m("school"))}
        </div>
      </div>
      ${f}
      ${e.repeats==="school"?y:d`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${Ac(e.repeats,e.every)}</span>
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
          @input=${x=>{let $=x.target,_=ur($.value);$.value=_===null?"":String(_),this.changeDraft({points:_})}}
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
          @input=${x=>this.changeDraft({details:x.target.value})}
        ></textarea>
      </div>
      ${e.template?d`<div class="field">
              ${h(e.paused,e.paused?"Paused: no new chores until it’s turned back on":"On: makes chores as set above",()=>this.changeDraft({paused:!e.paused}),!0)}
            </div>
            <button type="button" class="chip clear remove" ?disabled=${r} @click=${()=>void this.removeChoreEdit()}>
              ${this.removeArmed?"Tap again to remove it for good":"Remove this chore"}
            </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return d``;let o=e.busy,i=h=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...h})},r=h=>i({kids:e.kids.includes(h)?e.kids.filter(u=>u!==h):[...e.kids,h]}),a=t.kids.filter(h=>cn(h,e.date)),l=e.dish.trim(),c=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return d`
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
          ${a.map(h=>{let u=this.kidColorOf(h.id),m=e.kids.includes(h.id);return d`<button type="button" class="who-chip" style="--c:${u.color};--rgb:${u.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${o} @click=${()=>r(h.id)}>
              <span class="avatar" aria-hidden="true">${ge(h.name)}</span>${h.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?d`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:y}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!c} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":c??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return d``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(u=>({...u,role:"kid"})),i=t.kids.findIndex(u=>u.id===e.kid),r=t.kids[i],a=this.plan?ue(this.plan):void 0,l=a?.get(e.kid)??Q(Math.max(0,i)),c=o.filter(u=>u.id!==e.kid),h=u=>{let m=t.kids.findIndex(p=>p.id===u.id);return m>=0?(a?.get(u.id)??Q(m)).color:"var(--dark)"};return d`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?d`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${Xn(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${ge(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?d`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?d`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${c.map(u=>d`<button type="button" class="done-by" style="--c:${h(u)}" @click=${()=>void this.toggleChore(e,u.id)}>
                  <span class="avatar ${u.role==="parent"?"driver":""}" aria-hidden="true">${ge(u.name)}</span>
                  <span>${u.name}</span>
                </button>`)}
            </div>`:d`<button type="button" class="choice wide" @click=${()=>this.whoOthers=!0}>Someone else did</button>`}
      </div>
      <div class="field">
        <span class="field-label">Not done?</span>
        <div role="group" aria-label="Not done" class="choices skip-choices" style="grid-template-columns:1fr 1fr">
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"skipped")}>Skipped</button>
          <button type="button" class="choice" @click=${()=>void this.toggleChore(e,void 0,"excused")}>Excused (sick, away)</button>
        </div>
        <p class="field-hint">Takes it off the list with no points. Skipped counts as missed; excused doesn’t.</p>
      </div>
    `}renderDoneChore(e,t){let o=t.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${Xn(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,a=!Rt(e.state)&&e.earned!=null?` · ${ga(e.earned)}`:"";return d`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?d`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:y}${e.title}</span>
          <span class="ed-meta">${o?.name??""} · ${r}${a}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Close</button>
      </div>
      <div class="field">
        <span class="field-label">Not done after all?</span>
        <button type="button" class="choice wide" @click=${()=>void this.toggleChore(e)}>Mark not done</button>
        <p class="field-hint">Puts it back on the list to do${e.earned?", and takes off its points":""}.</p>
      </div>
    `}renderLegend(){return d`<div class="legend">
      <span><span class="sw trip-sw"></span>A driver’s trip out of the house; dots show who’s in the car</span>
      <span><span class="sw ride-sw"></span>A kid in a car (dashed: along for someone else’s stop)</span>
      <span><span class="sw band-sw"></span>Link from the kid to whoever is driving</span>
      <span><span class="sw stay-sw"></span>Staying through the activity</span>
      <span><span class="sw busy-sw"></span>Busy on their own calendar</span>
      <span><span class="sw overlap-sw"></span>Overlap: can’t do both</span>
    </div>`}ownHint(e,t){let o=Dt(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${I(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${I(t.start)} to ${I(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>Z(e).includes(r)?oe(e,r):he(e,r));return`${o} drives there and back${i.length?`, with ${Lt(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return d``;let{day:o,event:i}=t,r=Z(e),a=Uo(e,i),l=Dt(e,i),c=!!this.pending,h=w=>this.pending?.key===w?this.pending.value:void 0,u=[...e.people?.carpools??[]];for(let w of e.days)for(let P of w.events)for(let T of[P.drop,P.pick])T&&T!=="none"&&!r.includes(T)&&!u.some(D=>D.toLowerCase()===T.toLowerCase())&&u.push(T);let m=new Set(e.days.flatMap(w=>w.events.filter(P=>P.title===i.title).flatMap(P=>[P.drop,P.pick].map(T=>(T??"").toLowerCase()))));u.sort((w,P)=>Number(m.has(P.toLowerCase()))-Number(m.has(w.toLowerCase())));let p=w=>{if(!i.sides.includes(w))return y;let P=h(w)??h("both"),T=w==="drop"?i.drop:i.pick,D=P!==void 0?String(P):i.no_ride_unless_named&&T==="none"?"":T,S=D===""&&!(P===void 0&&i.no_ride_unless_named),j=D&&D!=="none"&&!r.includes(D)?D:"",H=C=>{this.otherOpen=null,this.setRide(i,w,D===C?"":C,r)},R=[...r.map(C=>[C,Vs(e,C)]),["none","Not needed"]],ce=`${i.id}|${w}`,le=this.otherOpen===ce;return d`<div class="field ride-box">
        <span class="field-label">${w==="drop"?"Drop-off":"Pick-up"} ${S?d`<span class="nobody">· nobody yet</span>`:y}</span>
        <div role="group" aria-label=${w==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${R.length+1}, minmax(0, 1fr))">
          ${R.map(([C,K])=>d`<button type="button" class="choice" aria-pressed=${D===C?"true":"false"} ?disabled=${c} @click=${()=>H(C)}>
                ${K}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${j?"true":"false"}
            aria-expanded=${le?"true":"false"}
            ?disabled=${c}
            @click=${()=>this.otherOpen=le?null:ce}
          >
            ${j||"Other"}
          </button>
        </div>
        ${le?d`${u.length?d`<div role="group" aria-label=${w==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${u.map(C=>d`<button type="button" class="chip" aria-pressed=${D.toLowerCase()===C.toLowerCase()?"true":"false"} ?disabled=${c} @click=${()=>H(C)}>
                    ${C}
                  </button>`)}
            </div>`:y}
        <input
          type="text"
          .value=${j&&!u.some(C=>C.toLowerCase()===j.toLowerCase())?j:""}
          ?disabled=${c}
          aria-label=${w==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${C=>{let K=C.target.value.trim();K&&K!==D&&H(K)}}
          @keydown=${C=>{C.key==="Enter"&&C.target.blur()}}
        />`:y}
        ${!g&&D!==""&&D!=="none"?f(w,D):y}
      </div>`},f=(w,P)=>{let T=h(`along-${w}`),D=T!==void 0?T:w==="pick"?i.pick_along??[]:i.along,S=new Set(o.events.filter(R=>R.event_id===i.event_id&&!R.own).map(R=>R.kid)),j=[...fe(e).filter(R=>R!==i.kid&&!S.has(R)),...r.filter(R=>R!==P)];return j.length?d`<div class="field-sub">
        <span class="field-label">${w==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${w==="pick"?"Coming home too. Anyone already there just gets in.":w==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${w==="drop"?"Riding along on the drop-off":w==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${j.map(R=>{let ce=r.includes(R),le=ce?oe(e,R):he(e,R),C=ce?je:ue(e).get(R)??Q(0);return d`<button
              type="button"
              class="who-chip"
              style="--c:${C.color};--rgb:${C.rgb}"
              aria-pressed=${D.includes(R)?"true":"false"}
              ?disabled=${c}
              @click=${()=>this.toggleAlong(i,R,w)}
            >
              <span class="avatar ${ce?"driver":""}" aria-hidden="true">${ge(le)}</span>${le}
            </button>`})}
        </div>
      </div>`:y},x=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",$=i.drop===i.pick&&r.includes(i.drop),_=h("stay"),g=_!==void 0?!!_:i.stay&&$,v=h("along"),E=v!==void 0?v:i.along,O=i.own?[...fe(e),...r.filter(w=>w!==i.own)]:[],F=i.own!=null&&i.takes!=null,ee=i.own!=null&&!F,me=h("takes"),W=me!==void 0?me:i.takes??null,ke=h("arrive"),Re=this.arriveDraft!==void 0?this.arriveDraft:ke!==void 0?ke:i.arrive_by,ot=h("leave"),qe=this.leaveDraft!==void 0?this.leaveDraft:ot!==void 0?ot:i.leave_by??null,Te=h("starts"),Tt=this.startsDraft!==void 0?this.startsDraft:Te!==void 0?Te:i.actual_start??null,we=(w,P)=>{let T=w!=="leave",D=T?i.start:i.end,S=H=>()=>w==="arrive"?this.nudgeArrive(i,H):w==="starts"?this.nudgeStarts(i,H):this.nudgeLeave(i,H),j=(H,R,ce,le)=>d`<button
          type="button"
          class="step"
          aria-label=${R}
          ?disabled=${c||le}
          @pointerdown=${()=>this.startHold(S(H))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(S(H))}
        >
          ${ce}
        </button>`;return d`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${w==="arrive"?"Arrive":w==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${w==="starts"?Jt(P-D):Rn(P-D)}</span>
        </span>
        <span class="stepper">
          ${j(-5,"Five minutes earlier","−",!T&&P-5<=i.start)}
          <span class="arrive-value">${I(P)}</span>
          ${j(5,"Five minutes later","+",w==="starts"&&P+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${w==="arrive"?"Arrive on time":w==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${c}
            @click=${()=>w==="arrive"?this.clearArrive():w==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},Ye=i.sides.includes("pick")||i.own!=null,Xe=Re!=null||this.timesOpen.arrive,Ze=Ye&&(qe!=null||this.timesOpen.leave),Oe=Tt!=null||this.timesOpen.starts,Be=w=>()=>{this.timesOpen={...this.timesOpen,[w]:!0}},_t=()=>d`${Xe?we("arrive",Re??i.start):y}
      ${Ze?we("leave",qe??i.end):y}
      ${Oe?we("starts",Tt??i.start):y}
      ${!Xe||!Ze&&Ye||!Oe?d`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${Xe?y:d`<button type="button" class="chip" ?disabled=${c} @click=${Be("arrive")}>Arrive early or late</button>`}
              ${!Ze&&Ye?d`<button type="button" class="chip" ?disabled=${c} @click=${Be("leave")}>Leave early or late</button>`:y}
              ${Oe?y:d`<button type="button" class="chip" ?disabled=${c} @click=${Be("starts")}>Really starts later</button>`}
            </div>
          </div>`:y}`,He=i.sides.includes("drop")&&i.sides.includes("pick"),Pe=He&&(g||this.stayDraft===i.id),Je=()=>{let w=He?d`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Pe?"false":"true"}
              ?disabled=${c}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,x)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Pe?"true":"false"}
              ?disabled=${c}
              @click=${()=>{x?this.toggleStay(i,!0,x):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:y;if(!Pe)return d`${w} ${p("drop")} ${p("pick")}`;let P=g&&$?i.drop:"";return d`${w}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${P?y:d`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(T=>d`<button
                type="button"
                class="choice"
                aria-pressed=${P===T?"true":"false"}
                ?disabled=${c}
                @click=${()=>{if(P===T||!this.backend)return;let D=this.backend;this.stayDraft=null,this.save("stay",!0,()=>D.setRide(i.id,"both",T,this.scope,!0))}}
              >
                ${oe(e,T)}
              </button>`)}
          </div>
          ${P?f("both",P):y}
        </div>`},be=[],de=w=>w==="none"?"Not needed":Vs(e,w),xe=w=>r.includes(w)?oe(e,w):he(e,w),Fe=(w,P,T)=>{P===""&&!T.length||be.push(`${w}: ${[P===""?"TBD":de(P),...T.map(xe)].join(", ")}`)},k=w=>i.no_ride_unless_named&&w==="none"?"":w;i.own||Fe("Drop-off",k(i.drop),i.along),i.own||Fe("Pick-up",k(i.pick),i.pick_along??[]),!i.own&&i.stay&&be.push("Stay: yes"),F&&be.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&be.push(`Take along: ${i.along.map(xe).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&be.push(`Arrive: ${Rn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&be.push(`Leave: ${Rn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&be.push(`Actual start: ${Jt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&be.push(`Actual end: ${Jt(i.actual_end-i.end)}`);let M=h("attending"),z=M!==void 0?!!M:i.attending!==!1;i.attending===!1&&be.splice(0,be.length,"Attending: no");let N=nn(e,i);N&&be.push(`From: ${N.feed_name}`);let G=this.renderAddedFrom(e,N),te=this.today().date,ve=o.date===te?"":`${Ps(o.date,te)} · `,Se=Vn(i)+(F?"":qs(i)),b=d`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${ve}${F?"any time ":""}${Se}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let w=i.place_name&&i.place_name!==i.title?i.place_name:"",P=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return d`${b}
        ${this.pending?d`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
        ${w?d`<div class="field"><span class="field-label">Where</span><span class="field-hint">${w}</span></div>`:y}
        <p class="field-hint">
          ${z?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${P}
        </p>
        <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!z)}>
          ${z?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?d`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...N?[`From: ${N.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${G}`}return i.where==="home"?d`${b}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${G}`:d`
      ${b}
      ${this.pending?d`<p class="saving" role="status">Saving to Google Calendar…</p>`:y}
      ${i.recurring?d`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${J(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:y}
      ${z?d`${i.where==="anywhere"?d`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:y}
            ${i.own?d`<p class="field-hint">${this.ownHint(e,i)}</p>`:Je()}
      ${i.own?d`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${W!=null?`Takes ${W} min, any time ${I(i.start)}–${I(i.end)}`:"At its set time"}</span>
            </span>
            ${W!=null?d`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${c||W<=5} @click=${()=>this.setTakes(i,Math.max(5,W-5))}>−</button>
                  <span class="arrive-value">${W} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${c||W+5>i.end-i.start} @click=${()=>this.setTakes(i,W+5)}>+</button>
                </span>`:y}
          </div>
          <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setTakes(i,W!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${W!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:y}
      ${ee&&O.length?d`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${O.map(w=>d`<button type="button" class="chip" aria-pressed=${E.includes(w)?"true":"false"} ?disabled=${c} @click=${()=>this.toggleAlong(i,w)}>
                  ${r.includes(w)?oe(e,w):he(e,w)}
                </button>`)}
            </div>
          </div>`:y}
      ${F?y:_t()}
`:d`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${c} @click=${()=>this.setAttending(i,!z)}>
        ${z?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?d`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:y}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${be.length?be.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${z&&!i.own?d`<p class="field-hint">Tap a selected driver again to clear it.</p>`:y}
      ${G}
    `}renderAddedFrom(e,t){if(!t)return y;let o=e.outside?.feeds.find(l=>l.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,a=this.pending?.key==="removeAll";return d`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?d`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:y}
    </div>`}};vn.styles=$r,vn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},theme:{state:!0},hostDark:{attribute:!1},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},recapOpen:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",vn);function Nc(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let c=0;c<=o;c++){let h=+(c*i).toFixed(1);r.push(`${h},${c%2?5:0}`),a.push(`${h},${n-(c%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return d`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${Y`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function fa(s,n){return n===!1?!it(s):n===!0?it(s)&&!Rt(s.state):s.state===n}function Bc(s){return`${s} ${s===1?"chore":"chores"} done`}function ga(s){return`${ae(s)} ${s===1?"point":"points"}`}var yn=class extends _e{constructor(){super();this.conn=null;this.hass=void 0,this.narrow=!1,this.backend=null,this.pairing=null}connectedCallback(){super.connectedCallback(),this.pairing=oo(location.search)}closePairing(){this.pairing=null;let e=new URLSearchParams(location.search);e.delete(Yt);let t=e.toString();history.replaceState(history.state,"",`${location.pathname}${t?`?${t}`:""}`)}willUpdate(e){e.has("hass")&&this.hass&&this.hass.connection!==this.conn&&(this.conn=this.hass.connection,this.backend=new In(this.conn))}render(){let e=this.narrow||this.hass?.dockedSidebar==="always_hidden";return d`<mydashlight-board .backend=${this.backend} .hostDark=${this.hass?.themes?.darkMode} ?show-menu=${e}></mydashlight-board>
      ${this.pairing!==null?d`<mydashlight-pair-approve
            .connection=${this.hass?.connection??null}
            .userName=${this.hass?.user?.name??""}
            .isAdmin=${this.hass?.user?.is_admin??!0}
            .code=${this.pairing}
            @close=${()=>this.closePairing()}
          ></mydashlight-pair-approve>`:y}`}};yn.styles=at`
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
