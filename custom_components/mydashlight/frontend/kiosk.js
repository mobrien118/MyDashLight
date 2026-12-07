var dl=Object.defineProperty;var ks=(s,n)=>()=>(s&&(n=s(s=0)),n);var cl=(s,n)=>{for(var e in n)dl(s,e,{get:n[e],enumerable:!0})};function hs(s){if(typeof s!="string"||!s)throw new Error("expected a non-empty string, got: "+s)}function wi(s){if(typeof s!="number")throw new Error("expected a number, got: "+s)}function Wd(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Gr(s){return Wd(s,n=>n.unicode)}function Kd(s){function n(e,t,o){let i=t?s.createObjectStore(e,{keyPath:t}):s.createObjectStore(e);if(o)for(let[r,[a,l]]of Object.entries(o))i.createIndex(r,a,{multiEntry:l});return i}n(Ut),n(Ct,Nd,{[Yr]:[Bd,!0],[Jr]:[[jd,zd]],[Qr]:[Hd,!0]}),n(_i,void 0,{[Xr]:[""]})}function Zr(s,n,e){e.onerror=()=>n(e.error),e.onblocked=()=>n(new Error("IDB blocked")),e.onsuccess=()=>s(e.result)}async function Vd(s){let n=await new Promise((e,t)=>{let o=indexedDB.open(s,Od);ki[s]=o,o.onupgradeneeded=i=>{i.oldVersion<Id&&Kd(o.result)},Zr(e,t,o)});return n.onclose=()=>Ci(s),n}function Gd(s){return ps[s]||(ps[s]=Vd(s)),ps[s]}function tt(s,n,e,t){return new Promise((o,i)=>{let r=s.transaction(n,e,{durability:"relaxed"}),a=typeof n=="string"?r.objectStore(n):n.map(d=>r.objectStore(d)),l;t(a,r,d=>{l=d}),r.oncomplete=()=>o(l),r.onerror=()=>i(r.error)})}function Ci(s){let n=ki[s],e=n&&n.result;if(e){e.close();let t=gs[s];if(t)for(let o of t)o()}delete ki[s],delete ps[s],delete gs[s]}function qd(s){return new Promise((n,e)=>{Ci(s);let t=indexedDB.deleteDatabase(s);Zr(n,e,t)})}function Yd(s,n){let e=gs[s];e||(e=gs[s]=[]),e.push(n)}function Ft(s){return s.split(/[\s_]+/).map(n=>!n.match(/\w/)||Xd.has(n)?n.toLowerCase():n.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}function ea(s){return s.filter(Boolean).map(n=>n.toLowerCase()).filter(n=>n.length>=Jd)}function Qd(s){return s.map(({annotation:e,emoticon:t,group:o,order:i,shortcodes:r,skins:a,tags:l,emoji:d,version:h})=>{let c=[...new Set(ea([...(r||[]).map(Ft).flat(),...(l||[]).map(Ft).flat(),...Ft(e),t]))].sort(),p={annotation:e,group:o,order:i,tags:l,tokens:c,unicode:d,version:h};if(t&&(p.emoticon=t),r&&(p.shortcodes=r),a){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:u,emoji:g,version:v}of a)p.skinTones.push(u),p.skinUnicodes.push(g),p.skinVersions.push(v)}return p})}function ta(s,n,e,t){s[n](e).onsuccess=o=>t&&t(o.target.result)}function Et(s,n,e){ta(s,"get",n,e)}function na(s,n,e){ta(s,"getAll",n,e)}function Pi(s){s.commit&&s.commit()}function Zd(s,n){let e=s[0];for(let t=1;t<s.length;t++){let o=s[t];n(e)>n(o)&&(e=o)}return e}function sa(s,n){let e=Zd(s,o=>o.length),t=[];for(let o of e)s.some(i=>i.findIndex(r=>n(r)===n(o))===-1)||t.push(o);return t}async function ec(s){return!await Ai(s,Ut,fs)}async function tc(s,n,e){let[t,o]=await Promise.all([$i,fs].map(i=>Ai(s,Ut,i)));return t===e&&o===n}async function nc(s,n){return tt(s,Ct,Kt,(t,o,i)=>{let r,a=()=>{t.getAll(r&&IDBKeyRange.lowerBound(r,!0),50).onsuccess=l=>{let d=l.target.result;for(let h of d)if(r=h.unicode,n(h))return i(h);if(d.length<50)return i();a()}};a()})}async function ia(s,n,e,t){try{let o=Qd(n);await tt(s,[Ct,Ut],Ei,([i,r],a)=>{let l,d,h=0;function c(){++h===2&&p()}function p(){if(!(l===t&&d===e)){i.clear();for(let u of o)i.put(u);r.put(t,$i),r.put(e,fs),Pi(a)}}Et(r,$i,u=>{l=u,c()}),Et(r,fs,u=>{d=u,c()})})}finally{}}async function sc(s,n){return tt(s,Ct,Kt,(e,t,o)=>{let i=IDBKeyRange.bound([n,0],[n+1,0],!1,!0);na(e.index(Jr),i,o)})}async function oa(s,n){let e=ea(Ft(n));return e.length?tt(s,Ct,Kt,(t,o,i)=>{let r=[],a=()=>{r.length===e.length&&l()},l=()=>{let d=sa(r,h=>h.unicode);i(d.sort((h,c)=>h.order<c.order?-1:1))};for(let d=0;d<e.length;d++){let h=e[d],c=d===e.length-1?IDBKeyRange.bound(h,h+"￿",!1,!0):IDBKeyRange.only(h);na(t.index(Yr),c,p=>{r.push(p),a()})}}):[]}async function ic(s,n){let e=await oa(s,n);return e.length?e.filter(t=>(t.shortcodes||[]).map(i=>i.toLowerCase()).includes(n.toLowerCase()))[0]||null:await nc(s,o=>(o.shortcodes||[]).includes(n.toLowerCase()))||null}async function oc(s,n){return tt(s,Ct,Kt,(e,t,o)=>Et(e,n,i=>{if(i)return o(i);Et(e.index(Qr),n,r=>o(r||null))}))}function Ai(s,n,e){return tt(s,n,Kt,(t,o,i)=>Et(t,e,i))}function rc(s,n,e,t){return tt(s,n,Ei,(o,i)=>{o.put(t,e),Pi(i)})}function ac(s,n){return tt(s,_i,Ei,(e,t)=>Et(e,n,o=>{e.put((o||0)+1,n),Pi(t)}))}function lc(s,n,e){return e===0?[]:tt(s,[_i,Ct],Kt,([t,o],i,r)=>{let a=[];t.index(Xr).openCursor(void 0,"prev").onsuccess=l=>{let d=l.target.result;if(!d)return r(a);function h(u){if(a.push(u),a.length===e)return r(a);d.continue()}let c=d.primaryKey,p=n.byName(c);if(p)return h(p);Et(o,c,u=>{if(u)return h(u);d.continue()})}})}function dc(s,n){let e=new Map;for(let o of s){let i=n(o);for(let r of i){let a=e;for(let d=0;d<r.length;d++){let h=r.charAt(d),c=a.get(h);c||(c=new Map,a.set(h,c)),a=c}let l=a.get(us);l||(l=[],a.set(us,l)),l.push(o)}}return(o,i)=>{let r=e;for(let d=0;d<o.length;d++){let h=o.charAt(d),c=r.get(h);if(c)r=c;else return[]}if(i)return r.get(us)||[];let a=[],l=[r];for(;l.length;){let h=[...l.shift().entries()].sort((c,p)=>c[0]<p[0]?-1:1);for(let[c,p]of h)c===us?a.push(...p):l.push(p)}return a}}function hc(s){let n=s&&Array.isArray(s),e=n&&s.length&&(!s[0]||cc.some(t=>!(t in s[0])));if(!n||e)throw new Error("Custom emojis are in the wrong format")}function qr(s){hc(s);let n=(p,u)=>p.name.toLowerCase()<u.name.toLowerCase()?-1:1,e=s.sort(n),o=dc(s,p=>{let u=new Set;if(p.shortcodes)for(let g of p.shortcodes)for(let v of Ft(g))u.add(v);return u}),i=p=>o(p,!0),r=p=>o(p,!1),a=p=>{let u=Ft(p),g=u.map((v,T)=>(T<u.length-1?i:r)(v));return sa(g,v=>v.name).sort(n)},l=new Map,d=new Map;for(let p of s){d.set(p.name.toLowerCase(),p);for(let u of p.shortcodes||[])l.set(u.toLowerCase(),p)}return{all:e,search:a,byShortcode:p=>l.get(p.toLowerCase()),byName:p=>d.get(p.toLowerCase())}}function vn(s){if(!s)return s;if(uc&&(s=structuredClone(s)),delete s.tokens,s.skinTones){let n=s.skinTones.length;s.skins=Array(n);for(let e=0;e<n;e++)s.skins[e]={tone:s.skinTones[e],unicode:s.skinUnicodes[e],version:s.skinVersions[e]};delete s.skinTones,delete s.skinUnicodes,delete s.skinVersions}return s}function ra(s){s||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}function fc(s){if(!s||!Array.isArray(s)||!s[0]||typeof s[0]!="object"||pc.some(n=>!(n in s[0])))throw new Error("Emoji data is in the wrong format")}function aa(s,n){if(Math.floor(s.status/100)!==2)throw new Error("Failed to fetch: "+n+":  "+s.status)}async function gc(s){let n=await fetch(s,{method:"HEAD"});aa(n,s);let e=n.headers.get("etag");return ra(e),e}async function Ti(s){let n=await fetch(s);aa(n,s);let e=n.headers.get("etag");ra(e);let t=await n.json();return fc(t),[e,t]}function mc(s){for(var n="",e=new Uint8Array(s),t=e.byteLength,o=-1;++o<t;)n+=String.fromCharCode(e[o]);return n}function bc(s){for(var n=s.length,e=new ArrayBuffer(n),t=new Uint8Array(e),o=-1;++o<n;)t[o]=s.charCodeAt(o);return e}async function la(s){let n=JSON.stringify(s),e=bc(n),t=await crypto.subtle.digest("SHA-1",e),o=mc(t);return btoa(o)}async function vc(s,n){let e,t=await gc(n);if(!t){let o=await Ti(n);t=o[0],e=o[1],t||(t=await la(e))}await tc(s,n,t)||(e||(e=(await Ti(n))[1]),await ia(s,e,n,t))}async function yc(s,n){let[e,t]=await Ti(n);e||(e=await la(t)),await ia(s,t,n,e)}async function xc(s,n){try{await vc(s,n)}catch(e){if(e.name!=="InvalidStateError")throw e}}var Od,Id,Ct,Ut,_i,Bd,Yr,Nd,Xr,jd,zd,Jr,$i,fs,Vr,Kt,Ei,Qr,Hd,Fd,Ud,ki,ps,gs,Xd,Jd,us,cc,uc,pc,Wt,Mi=ks(()=>{Od=1,Id=1,Ct="emoji",Ut="keyvalue",_i="favorites",Bd="tokens",Yr="tokens",Nd="unicode",Xr="count",jd="group",zd="order",Jr="group-order",$i="eTag",fs="url",Vr="skinTone",Kt="readonly",Ei="readwrite",Qr="skinUnicodes",Hd="skinUnicodes",Fd="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Ud="en";ki={},ps={},gs={};Xd=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);Jd=2;us="";cc=["name","url"];uc=typeof wrappedJSObject<"u";pc=["annotation","emoji","group","order","version"];Wt=class{constructor({dataSource:n=Fd,locale:e=Ud,customEmoji:t=[]}={}){this.dataSource=n,this.locale=e,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=qr(t),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let n=this._db=await Gd(this._dbName);Yd(this._dbName,this._clear);let e=this.dataSource;await ec(n)?await yc(n,e):this._lazyUpdate=xc(n,e)}async ready(){let n=async()=>(this._ready||(this._ready=this._init()),this._ready);await n(),this._db||await n()}async getEmojiByGroup(n){return wi(n),await this.ready(),Gr(await sc(this._db,n)).map(vn)}async getEmojiBySearchQuery(n){hs(n),await this.ready();let e=this._custom.search(n),t=Gr(await oa(this._db,n)).map(vn);return[...e,...t]}async getEmojiByShortcode(n){hs(n),await this.ready();let e=this._custom.byShortcode(n);return e||vn(await ic(this._db,n))}async getEmojiByUnicodeOrName(n){hs(n),await this.ready();let e=this._custom.byName(n);return e||vn(await oc(this._db,n))}async getPreferredSkinTone(){return await this.ready(),await Ai(this._db,Ut,Vr)||0}async setPreferredSkinTone(n){return wi(n),await this.ready(),rc(this._db,Ut,Vr,n)}async incrementFavoriteEmojiCount(n){return hs(n),await this.ready(),ac(this._db,n)}async getTopFavoriteEmoji(n){return wi(n),await this.ready(),(await lc(this._db,this._custom,n)).map(vn)}set customEmoji(n){this._custom=qr(n)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await Ci(this._dbName)}async delete(){await this._shutdown(),await qd(this._dbName)}}});function ca(s){return s.unicode.includes("‍")}function Ac(s){let n=ha(s,"#000"),e=ha(s,"#fff");return n&&e&&Pc(n,e)}function Mc(){let s=Object.entries($c);try{for(let[n,e]of s)if(Ac(n))return e}catch{}finally{}return s[0][1]}function Ic(s,n){if(n===0)return s;let e=s.indexOf(Lc);return e!==-1?s.substring(0,e)+String.fromCodePoint(Rc+n-1)+s.substring(e):(s.endsWith(Sc)&&(s=s.substring(0,s.length-1)),s+Dc+String.fromCodePoint(Oc+n-1))}function Ve(s){s.preventDefault(),s.stopPropagation()}function Ri(s,n,e){return n+=s?-1:1,n<0?n=e.length-1:n>=e.length&&(n=0),n}function xa(s,n){let e=new Set,t=[];for(let o of s){let i=n(o);e.has(i)||(e.add(i),t.push(o))}return t}function Bc(s,n){let e=t=>{let o={};for(let i of t)typeof i.tone=="number"&&i.version<=n&&(o[i.tone]=i.unicode);return o};return s.map(({unicode:t,skins:o,shortcodes:i,url:r,name:a,category:l,annotation:d})=>({unicode:t,name:a,shortcodes:i,url:r,category:l,annotation:d,id:t||a,skins:o&&e(o)}))}function jc(s,n,e){let t;Nc?(t=new ResizeObserver(e),t.observe(s)):bs(e),n.addEventListener("abort",()=>{t&&t.disconnect()})}function ua(s){{let n=document.createRange();return n.selectNode(s.firstChild),n.getBoundingClientRect().width}}function pa(s,n,e){let t=ua(n);if(!t){if(!Pt){Pt=e.cloneNode(!0);let o=getComputedStyle(e);for(let i of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])Pt.style.setProperty(i,o.getPropertyValue(i),"important")}try{return document.body.appendChild(Pt),Pt.firstChild.nodeValue=s,ua(Pt)}finally{Pt.remove()}}return t}function Hc(s,n,e){let t=!0;for(let o of s){let i=e(o);if(!i)continue;typeof Oi>"u"&&(Oi=pa(zc,n,n));let a=pa(o.unicode,i,n)/1.8<Oi;ji.set(o.unicode,a),a||(t=!1)}return t}function Fc(s){return xa(s,n=>n)}function Uc(s){s&&(s.scrollTop=0)}function yn(s,n,e){let t=s.get(n);return t||(t=e(),s.set(n,t)),t}function fa(s){return""+s}function Wc(s){let n=document.createElement("template");return n.innerHTML=s,n}function Yc(s,n){qc?s.replaceChildren(...n):(s.innerHTML="",s.append(...n))}function Xc(s,n){let e=s.firstChild,t=0;for(;e;){if(n[t]!==e)return!0;e=e.nextSibling,t++}return t!==n.length}function Jc(s,n){let{targetNode:e}=n,{targetParentNode:t}=n,o=!1;t?o=Xc(t,s):(o=!0,n.targetNode=void 0,n.targetParentNode=t=e.parentNode),o&&Yc(t,s)}function Qc(s,n){for(let e of n){let{targetNode:t,currentExpression:o,binding:{expressionIndex:i,attributeName:r,attributeValuePre:a,attributeValuePost:l}}=e,d=s[i];if(o!==d)if(e.currentExpression=d,r)if(d===null)t.removeAttribute(r);else{let h=a+fa(d)+l;t.setAttribute(r,h)}else{let h;Array.isArray(d)?Jc(d,e):d instanceof Element?(h=d,t.replaceWith(h)):t.nodeValue=fa(d),h&&(e.targetNode=h)}}}function Zc(s){let n="",e=!1,t=!1,o=-1,i=new Map,r=[],a=0;for(let d=0,h=s.length;d<h;d++){let c=s[d];if(n+=c.slice(a),d===h-1)break;for(let m=0;m<c.length;m++)switch(c.charAt(m)){case"<":{c.charAt(m+1)==="/"?r.pop():(e=!0,r.push(++o));break}case">":{e=!1,t=!1;break}case"=":{t=!0;break}}let p=r[r.length-1],u=yn(i,p,()=>[]),g,v,T;if(t){let m=/(\S+)="?([^"=]*)$/.exec(c);g=m[1],v=m[2];let y=/^([^">]*)("?)/.exec(s[d+1]);T=y[1],n=n.slice(0,-1*m[0].length),a=y[0].length}else a=0;let E={attributeName:g,attributeValuePre:v,attributeValuePost:T,expressionIndex:d};u.push(E),!e&&!t&&(n+=" ")}return{template:Wc(n),elementsToBindings:i}}function ga(s,n,e){for(let t=0;t<s.length;t++){let o=s[t],i=o.attributeName?n:n.firstChild,r={binding:o,targetNode:i,targetParentNode:void 0,currentExpression:void 0};e.push(r)}}function eh(s,n){let e=[],t;if(n.size===1&&(t=n.get(0)))ga(t,s,e);else{let o=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),i=s,r=-1;do{let a=n.get(++r);a&&ga(a,i,e)}while(i=o.nextNode())}return e}function th(s){let{template:n,elementsToBindings:e}=yn(Kc,s,()=>Zc(s)),t=n.cloneNode(!0).content.firstElementChild,o=eh(t,e);return function(r){return Qc(r,o),t}}function nh(s){let n=yn(Vc,s,()=>new Map),e=Gc;function t(i,...r){let a=yn(n,i,()=>new Map);return yn(a,e,()=>th(i))(r)}function o(i,r,a){return i.map((l,d)=>{let h=e;e=a(l);try{return r(l,d)}finally{e=h}})}return{map:o,html:t}}function sh(s,n,e,t,o,i,r,a,l){let{labelWithSkin:d,titleForEmoji:h,unicodeWithSkin:c}=e,{html:p,map:u}=nh(n);function g(m,y,B){return u(m,(W,ee)=>p`<button role="${y?"option":"menuitem"}" aria-selected="${y?ee===n.activeSearchItem:null}" aria-label="${d(W,n.currentSkinTone)}" title="${h(W)}" class="${"emoji"+(y&&ee===n.activeSearchItem?" active":"")+(W.unicode?"":" custom-emoji")}" id="${`${B}-${W.id}`}" style="${W.unicode?null:`--custom-emoji-background: url(${JSON.stringify(W.url)})`}">${W.unicode?c(W,n.currentSkinTone):""}</button>`,W=>`${B}-${W.id}`)}let T=p`<section data-ref="rootElement" class="picker" aria-label="${n.i18n.regionLabel}" style="${n.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${n.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(n.searchMode&&n.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${n.activeSearchItemId?`emo-${n.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${n.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${n.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${n.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${n.skinTonePickerExpanded?"hide-focus":""}" aria-label="${n.skinToneButtonLabel}" title="${n.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${n.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${n.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${n.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${n.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${n.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${n.i18n.skinTonesLabel}" aria-activedescendant="skintone-${n.activeSkinTone}" aria-hidden="${!n.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${u(n.skinTones,(m,y)=>p`<div id="skintone-${y}" class="emoji ${y===n.activeSkinTone?"active":""}" aria-selected="${y===n.activeSkinTone}" role="option" title="${n.i18n.skinTones[y]}" aria-label="${n.i18n.skinTones[y]}">${m}</div>`,m=>m)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${n.groups.length},1fr)" aria-label="${n.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${u(n.groups,m=>p`<button role="tab" class="nav-button" aria-controls="tab-${m.id}" aria-label="${n.i18n.categories[m.name]}" aria-selected="${!n.searchMode&&n.currentGroup.id===m.id}" title="${n.i18n.categories[m.name]}" data-group-id="${m.id}"><div class="nav-emoji emoji">${m.emoji}</div></button>`,m=>m.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(n.isRtl?-1:1)*n.currentGroupIndex*100}%)"></div></div><div class="message ${n.message?"":"gone"}" role="alert" aria-live="polite">${n.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!n.databaseLoaded||n.message?"gone":""}" role="${n.searchMode?"region":"tabpanel"}" aria-label="${n.searchMode?n.i18n.searchResultsLabel:n.i18n.categories[n.currentGroup.name]}" id="${n.searchMode?null:`tab-${n.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${u(n.currentEmojisWithCategories,(m,y)=>p`<div><div id="menu-label-${y}" class="category ${n.currentEmojisWithCategories.length===1&&n.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${n.searchMode?n.i18n.searchResultsLabel:m.category?m.category:n.currentEmojisWithCategories.length>1?n.i18n.categories.custom:n.i18n.categories[n.currentGroup.name]}</div><div class="emoji-menu ${y!==0&&!n.searchMode&&n.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(m.emojis.length/n.numColumns)}`}" data-action="updateOnIntersection" role="${n.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${y}" id="${n.searchMode?"search-results":null}">${g(m.emojis,n.searchMode,"emo")}</div></div>`,m=>m.category)}</div></div><div class="favorites onscreen emoji-menu ${n.message?"gone":""}" role="menu" aria-label="${n.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(n.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,E=(m,y)=>{for(let B of s.querySelectorAll(`[${m}]`))y(B,B.getAttribute(m))};if(l){s.appendChild(T);for(let m of["click","focusout","input","keydown","keyup"])E(`data-on-${m}`,(y,B)=>{y.addEventListener(m,t[B])});E("data-ref",(m,y)=>{i[y]=m}),r.addEventListener("abort",()=>{s.removeChild(T)})}E("data-action",(m,y)=>{let B=a.get(y);B||a.set(y,B=new WeakSet),B.has(m)||(B.add(m),o[y](m))})}function ih(s){let n=!1,e,t=new Map,o=new Set,i,r=()=>{if(n)return;let d=[...o];o.clear();try{for(let h of d)h()}finally{i=!1,o.size&&(i=!0,vs(r))}},a=new Proxy({},{get(d,h){if(e){let c=t.get(h);c||(c=new Set,t.set(h,c)),c.add(e)}return d[h]},set(d,h,c){if(d[h]!==c){d[h]=c;let p=t.get(h);if(p){for(let u of p)o.add(u);i||(i=!0,vs(r))}}return!0}}),l=d=>{let h=()=>{let c=e;e=h;try{return d()}finally{e=c}};return h()};return s.addEventListener("abort",()=>{n=!0}),{state:a,createEffect:l}}function Ii(s,n,e){if(s.length!==n.length)return!1;for(let t=0;t<s.length;t++)if(!e(s[t],n[t]))return!1;return!0}function oh(s,n,e){{let t=s.closest(".tabpanel"),o=ma.get(t);o||(o=new IntersectionObserver(e,{root:t,rootMargin:"50% 0px 50% 0px",threshold:0}),ma.set(t,o),n.addEventListener("abort",()=>{o.disconnect()})),o.observe(s)}}function rh(s,n){let e={},t=new AbortController,o=t.signal,{state:i,createEffect:r}=ih(o),a=new Map;ms(i,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),ms(i,n),ms(i,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:_c,isRtl:!1,currentGroupIndex:0,groups:Si,databaseLoaded:!1,activeSearchItemId:void 0}),r(()=>{i.currentGroup!==i.groups[i.currentGroupIndex]&&(i.currentGroup=i.groups[i.currentGroupIndex])});let l=_=>{s.getElementById(_).focus()},d=_=>s.getElementById(`emo-${_.id}`),h=(_,I)=>{e.rootElement.dispatchEvent(new CustomEvent(_,{detail:I,bubbles:!0,composed:!0}))},c=(_,I)=>_.id===I.id,p=(_,I)=>{let{category:F,emojis:V}=_,{category:se,emojis:de}=I;return F!==se?!1:Ii(V,de,c)},u=_=>{Ii(i.currentEmojis,_,c)||(i.currentEmojis=_)},g=_=>{i.searchMode!==_&&(i.searchMode=_)},v=_=>{Ii(i.currentEmojisWithCategories,_,p)||(i.currentEmojisWithCategories=_)},T=(_,I)=>I&&_.skins&&_.skins[I]||_.unicode,y={labelWithSkin:(_,I)=>Fc([_.name||T(_,I),_.annotation,..._.shortcodes||Bi].filter(Boolean)).join(", "),titleForEmoji:_=>_.annotation||(_.shortcodes||Bi).join(", "),unicodeWithSkin:T},B={onClickSkinToneButton:nt,onEmojiClick:Ge,onNavClick:te,onNavKeydown:me,onSearchKeydown:K,onSkinToneOptionsClick:Le,onSkinToneOptionsFocusOut:Se,onSkinToneOptionsKeydown:_e,onSkinToneOptionsKeyup:ve,onSearchInput:qe},W={calculateEmojiGridStyle:S,updateOnIntersection:x},ee=!0;r(()=>{sh(s,i,y,B,W,e,o,a,ee),ee=!1}),i.emojiVersion||Li().then(_=>{_||(i.message=i.i18n.emojiUnsupportedMessage)}),r(()=>{async function _(){let I=!1,F=setTimeout(()=>{I=!0,i.message=i.i18n.loadingMessage},kc);try{await i.database.ready(),i.databaseLoaded=!0}catch(V){console.error(V),i.message=i.i18n.networkErrorMessage}finally{clearTimeout(F),I&&(I=!1,i.message="")}}i.database&&_()}),r(()=>{i.pickerStyle=`
      --num-groups: ${i.groups.length}; 
      --indicator-opacity: ${i.searchMode?0:1}; 
      --num-skintones: ${da};`}),r(()=>{i.customEmoji&&i.database&&k()}),r(()=>{i.customEmoji&&i.customEmoji.length?i.groups!==Ni&&(i.groups=Ni):i.groups!==Si&&(i.currentGroupIndex&&i.currentGroupIndex--,i.groups=Si)}),r(()=>{async function _(){i.databaseLoaded&&(i.currentSkinTone=await i.database.getPreferredSkinTone())}_()}),r(()=>{i.skinTones=Array(da).fill().map((_,I)=>Ic(i.skinToneEmoji,I))}),r(()=>{i.skinToneButtonText=i.skinTones[i.currentSkinTone]}),r(()=>{i.skinToneButtonLabel=i.i18n.skinToneLabel.replace("{skinTone}",i.i18n.skinTones[i.currentSkinTone])}),r(()=>{async function _(){let{database:I}=i,F=(await Promise.all(Ec.map(V=>I.getEmojiByUnicodeOrName(V)))).filter(Boolean);i.defaultFavoriteEmojis=F}i.databaseLoaded&&_()});function k(){let{customEmoji:_,database:I}=i,F=_||Bi;I.customEmoji!==F&&(I.customEmoji=F)}r(()=>{async function _(){k();let{database:I,defaultFavoriteEmojis:F,numColumns:V}=i,se=await I.getTopFavoriteEmoji(V),de=await Y(xa([...se,...F],Ee=>Ee.unicode||Ee.name).slice(0,V));i.currentFavorites=de}i.databaseLoaded&&i.defaultFavoriteEmojis&&_()});function S(_){jc(_,o,()=>{{let I=getComputedStyle(e.rootElement),F=parseInt(I.getPropertyValue("--num-columns"),10),V=I.getPropertyValue("direction")==="rtl";i.numColumns=F,i.isRtl=V}})}function x(_){oh(_,o,I=>{for(let{target:F,isIntersecting:V}of I)F.classList.toggle("onscreen",V)})}r(()=>{async function _(){let{searchText:I,currentGroup:F,databaseLoaded:V,customEmoji:se}=i;if(!V)i.currentEmojis=[],i.searchMode=!1;else if(I.length>=wc){let de=await J(I);i.searchText===I&&(u(de),g(!0))}else{let{id:de}=F;if(de!==-1||se&&se.length){let Ee=await ne(de);i.currentGroup.id===de&&(u(Ee),g(!1))}}}_()});let A=()=>{bs(()=>Uc(e.tabpanelElement))};r(()=>{let{currentEmojis:_,emojiVersion:I}=i,F=_.filter(V=>V.unicode).filter(V=>ca(V)&&!ji.has(V.unicode));if(!I&&F.length)u(_),bs(()=>P(F));else{let V=I?_:_.filter(O);u(V),A()}});function P(_){Hc(_,e.baselineEmoji,d)?A():i.currentEmojis=[...i.currentEmojis]}function O(_){return!_.unicode||!ca(_)||ji.get(_.unicode)}async function H(_){let I=i.emojiVersion||await Li();return _.filter(({version:F})=>!F||F<=I)}async function Y(_){return Bc(_,i.emojiVersion||await Li())}async function ne(_){let I=_===-1?i.customEmoji:await i.database.getEmojiByGroup(_);return Y(await H(I))}async function J(_){return Y(await H(await i.database.getEmojiBySearchQuery(_)))}r(()=>{}),r(()=>{function _(){let{searchMode:F,currentEmojis:V}=i;if(F)return[{category:"",emojis:V}];let se=new Map;for(let de of V){let Ee=de.category||"",Be=se.get(Ee);Be||(Be=[],se.set(Ee,Be)),Be.push(de)}return[...se.entries()].map(([de,Ee])=>({category:de,emojis:Ee})).sort((de,Ee)=>i.customCategorySorting(de.category,Ee.category))}let I=_();v(I)}),r(()=>{i.activeSearchItemId=i.activeSearchItem!==-1&&i.currentEmojis[i.activeSearchItem].id}),r(()=>{let{rawSearchText:_}=i;va(()=>{i.searchText=(_||"").trim(),i.activeSearchItem=-1})});function K(_){if(!i.searchMode||!i.currentEmojis.length)return;let I=F=>{Ve(_),i.activeSearchItem=Ri(F,i.activeSearchItem,i.currentEmojis)};switch(_.key){case"ArrowDown":return I(!1);case"ArrowUp":return I(!0);case"Enter":if(i.activeSearchItem===-1)i.activeSearchItem=0;else return Ve(_),Fe(i.currentEmojis[i.activeSearchItem].id)}}function te(_){let{target:I}=_,F=I.closest(".nav-button");if(!F)return;let V=parseInt(F.dataset.groupId,10);e.searchElement.value="",i.rawSearchText="",i.searchText="",i.activeSearchItem=-1,i.currentGroupIndex=i.groups.findIndex(se=>se.id===V)}function me(_){let{target:I,key:F}=_,V=se=>{se&&(Ve(_),se.focus())};switch(F){case"ArrowLeft":return V(I.previousElementSibling);case"ArrowRight":return V(I.nextElementSibling);case"Home":return V(I.parentElement.firstElementChild);case"End":return V(I.parentElement.lastElementChild)}}async function De(_){let I=await i.database.getEmojiByUnicodeOrName(_),F=[...i.currentEmojis,...i.currentFavorites].find(se=>se.id===_),V=F.unicode&&T(F,i.currentSkinTone);return await i.database.incrementFavoriteEmojiCount(_),{emoji:I,skinTone:i.currentSkinTone,...V&&{unicode:V},...F.name&&{name:F.name}}}async function Fe(_){let I=De(_);h("emoji-click-sync",I),h("emoji-click",await I)}function Ge(_){let{target:I}=_;if(!I.classList.contains("emoji"))return;Ve(_);let F=I.id.substring(4);Fe(F)}function we(_){i.currentSkinTone=_,i.skinTonePickerExpanded=!1,l("skintone-button"),h("skin-tone-change",{skinTone:_}),i.database.setPreferredSkinTone(_)}function Le(_){let{target:{id:I}}=_,F=I&&I.match(/^skintone-(\d)/);if(!F)return;Ve(_);let V=parseInt(F[1],10);we(V)}function nt(_){i.skinTonePickerExpanded=!i.skinTonePickerExpanded,i.activeSkinTone=i.currentSkinTone,i.skinTonePickerExpanded&&(Ve(_),bs(()=>l("skintone-list")))}r(()=>{i.skinTonePickerExpanded?e.skinToneDropdown.addEventListener("transitionend",()=>{i.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):i.skinTonePickerExpandedAfterAnimation=!1});function _e(_){if(!i.skinTonePickerExpanded)return;let I=async F=>{Ve(_),i.activeSkinTone=F};switch(_.key){case"ArrowUp":return I(Ri(!0,i.activeSkinTone,i.skinTones));case"ArrowDown":return I(Ri(!1,i.activeSkinTone,i.skinTones));case"Home":return I(0);case"End":return I(i.skinTones.length-1);case"Enter":return Ve(_),we(i.activeSkinTone);case"Escape":return Ve(_),i.skinTonePickerExpanded=!1,l("skintone-button")}}function ve(_){if(i.skinTonePickerExpanded)switch(_.key){case" ":return Ve(_),we(i.activeSkinTone)}}async function Se(_){let{relatedTarget:I}=_;(!I||I.id!=="skintone-list")&&(i.skinTonePickerExpanded=!1)}function qe(_){i.rawSearchText=_.target.value}return{$set(_){ms(i,_)},$destroy(){t.abort()}}}function ba(s){s instanceof At||Object.setPrototypeOf(s,customElements.get(s.tagName.toLowerCase()).prototype)}var Ni,Si,wc,da,va,$c,kc,Tc,_c,Ec,ya,Cc,ha,Pc,Di,Li,ji,Sc,Dc,Lc,Rc,Oc,bs,Nc,zc,Oi,Pt,Kc,Vc,Gc,qc,vs,ma,Bi,ms,ah,lh,dh,ch,wa,hh,At,$a,ka=ks(()=>{Mi();Ni=[[-1,"✨","custom"],[0,"😀","smileys-emotion"],[1,"👋","people-body"],[3,"🐱","animals-nature"],[4,"🍎","food-drink"],[5,"🏠️","travel-places"],[6,"⚽","activities"],[7,"📝","objects"],[8,"⛔️","symbols"],[9,"🏁","flags"]].map(([s,n,e])=>({id:s,emoji:n,name:e})),Si=Ni.slice(1),wc=2,da=6,va=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;$c={"🫪":17,"🫩":16,"🫨":15.1,"🫠":14,"🥲":13.1,"🥻":12.1,"🥰":11,"🤩":5,"👱‍♀️":4,"🤣":3,"👁️‍🗨️":2,"😀":1,"😐️":.7,"😃":.6},kc=1e3,Tc="🖐️",_c=8,Ec=["😊","😒","❤️","👍️","😍","😂","😭","☺️","😔","😩","😏","💕","🙌","😘"],ya='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Cc=(s,n)=>s<n?-1:s>n?1:0,ha=(s,n)=>{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});return t.textBaseline="top",t.font=`100px ${ya}`,t.fillStyle=n,t.scale(.01,.01),t.fillText(s,0,0),t.getImageData(0,0,1,1).data},Pc=(s,n)=>{let e=[...s].join(","),t=[...n].join(",");return e===t&&!e.startsWith("0,0,0,")};Li=()=>(Di||(Di=new Promise(s=>va(()=>s(Mc())))),Di),ji=new Map,Sc="️",Dc="\uD83C",Lc="‍",Rc=127995,Oc=57339;bs=requestAnimationFrame,Nc=typeof ResizeObserver=="function";zc="😀";Kc=new WeakMap,Vc=new WeakMap,Gc=Symbol("un-keyed"),qc="replaceChildren"in Element.prototype;vs=typeof queueMicrotask=="function"?queueMicrotask:s=>Promise.resolve().then(s);ma=new WeakMap;Bi=[],{assign:ms}=Object;ah="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",lh="en",dh={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading…",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},ch=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',wa=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],hh=`:host{--emoji-font-family:${ya}}`,At=class extends HTMLElement{constructor(n){super(),this.attachShadow({mode:"open"});let e=document.createElement("style");e.textContent=ch+hh,this.shadowRoot.appendChild(e),this._ctx={locale:lh,dataSource:ah,skinToneEmoji:Tc,customCategorySorting:Cc,customEmoji:null,i18n:dh,emojiVersion:null,...n};for(let t of wa)t!=="database"&&Object.prototype.hasOwnProperty.call(this,t)&&(this._ctx[t]=this[t],delete this[t]);this._dbFlush()}connectedCallback(){ba(this),this._cmp||(this._cmp=rh(this.shadowRoot,this._ctx))}disconnectedCallback(){ba(this),vs(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:n}=this._ctx;n.close().catch(e=>console.error(e))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(n,e,t){this._set(n.replace(/-([a-z])/g,(o,i)=>i.toUpperCase()),n==="emoji-version"?parseFloat(t):t)}_set(n,e){this._ctx[n]=e,this._cmp&&this._cmp.$set({[n]:e}),["locale","dataSource"].includes(n)&&this._dbFlush()}_dbCreate(){let{locale:n,dataSource:e,database:t}=this._ctx;(!t||t.locale!==n||t.dataSource!==e)&&this._set("database",new Wt({locale:n,dataSource:e}))}_dbFlush(){vs(()=>this._dbCreate())}},$a={};for(let s of wa)$a[s]={get(){return s==="database"&&this._dbCreate(),this._ctx[s]},set(n){if(s==="database")throw new Error("database is read-only");this._set(s,n)}};Object.defineProperties(At.prototype,$a);customElements.get("emoji-picker")||customElements.define("emoji-picker",At)});var Ta={};cl(Ta,{Database:()=>Wt,Picker:()=>At});var _a=ks(()=>{ka();Mi()});function Qi(s){return{type:"auth",access_token:s}}function Zi(){return{type:"supported_features",id:1,features:{coalesce_messages:1}}}function eo(s){let n={type:"subscribe_events"};return s&&(n.event_type=s),n}function Ts(s){return{type:"unsubscribe_events",subscription:s}}function to(){return{type:"ping"}}function no(s,n){return{type:"result",success:!1,error:{code:s,message:n}}}function io(s){let n={},e=s.split("&");for(let t=0;t<e.length;t++){let o=e[t].split("="),i=decodeURIComponent(o[0]),r=o.length>1?decodeURIComponent(o[1]):void 0;n[i]=r}return n}var oo=(s,n,e,t)=>{let[o,i,r]=s.split(".",3);return Number(o)>n||Number(o)===n&&(t===void 0?Number(i)>=e:Number(i)>e)||t!==void 0&&Number(o)===n&&Number(i)===e&&Number(r)>=t};var Dn=!1,ul="auth_required",pl="auth_invalid",fl="auth_ok";function ao(s){if(!s.auth)throw 4;let n=s.auth,e=n.expired?n.refreshAccessToken().then(()=>{e=void 0},()=>{e=void 0}):void 0,t=n.wsUrl;Dn&&console.log("[Auth phase] Initializing",t);function o(i,r,a){Dn&&console.log("[Auth Phase] New connection",t);let l=new WebSocket(t),d=!1,h=()=>{if(l.removeEventListener("close",h),d){a(2);return}if(i===0){a(1);return}let u=i===-1?-1:i-1;setTimeout(()=>o(u,r,a),1e3)},c=async u=>{try{n.expired&&await(e||n.refreshAccessToken()),l.send(JSON.stringify(Qi(n.accessToken)))}catch(g){d=g===2,l.close()}},p=async u=>{let g=JSON.parse(u.data);switch(Dn&&console.log("[Auth phase] Received",g),g.type){case pl:d=!0,l.close();break;case fl:l.removeEventListener("open",c),l.removeEventListener("message",p),l.removeEventListener("close",h),l.removeEventListener("error",h),l.haVersion=g.ha_version,oo(l.haVersion,2022,9)&&l.send(JSON.stringify(Zi())),r(l);break;default:Dn&&g.type!==ul&&console.warn("[Auth phase] Unhandled message",g)}};l.addEventListener("open",c),l.addEventListener("message",p),l.addEventListener("close",h),l.addEventListener("error",h)}return new Promise((i,r)=>o(s.setupRetry,i,r))}var Yt=!1,Ln=class{constructor(n,e){this._handleMessage=t=>{let o=JSON.parse(t.data);Array.isArray(o)||(o=[o]),o.forEach(i=>{Yt&&console.log("Received",i);let r=this.commands.get(i.id);switch(i.type){case"event":r?r.callback(i.event):(console.warn(`Received event for unknown subscription ${i.id}. Unsubscribing.`),this.sendMessagePromise(Ts(i.id)).catch(a=>{Yt&&console.warn(` Error unsubsribing from unknown subscription ${i.id}`,a)}));break;case"result":r&&(i.success?(r.resolve(i.result),"subscribe"in r||this.commands.delete(i.id)):(r.reject(i.error),this.commands.delete(i.id)));break;case"pong":r?(r.resolve(),this.commands.delete(i.id)):console.warn(`Received unknown pong response ${i.id}`);break;default:Yt&&console.warn("Unhandled message",i)}})},this._handleClose=async()=>{let t=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,t.forEach(r=>{"subscribe"in r||r.reject(no(3,"Connection lost"))}),this.closeRequested)return;this.fireEvent("disconnected");let o=Object.assign(Object.assign({},this.options),{setupRetry:0}),i=r=>{setTimeout(async()=>{if(!this.closeRequested){Yt&&console.log("Trying to reconnect");try{let a=await o.createSocket(o);this._setSocket(a)}catch(a){if(this._queuedMessages){let l=this._queuedMessages;this._queuedMessages=void 0;for(let d of l)d.reject&&d.reject(3)}a===2?this.fireEvent("reconnect-error",a):i(r+1)}}},Math.min(r,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),i(0)},this.options=e,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(n)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(n){this.socket=n,this.haVersion=n.haVersion,n.addEventListener("message",this._handleMessage),n.addEventListener("close",this._handleClose);let e=this.oldSubscriptions;e&&(this.oldSubscriptions=void 0,e.forEach(o=>{"subscribe"in o&&o.subscribe&&o.subscribe().then(i=>{o.unsubscribe=i,o.resolve()})}));let t=this._queuedMessages;if(t){this._queuedMessages=void 0;for(let o of t)o.resolve()}this.fireEvent("ready")}addEventListener(n,e){let t=this.eventListeners.get(n);t||(t=[],this.eventListeners.set(n,t)),t.push(e)}removeEventListener(n,e){let t=this.eventListeners.get(n);if(!t)return;let o=t.indexOf(e);o!==-1&&t.splice(o,1)}fireEvent(n,e){(this.eventListeners.get(n)||[]).forEach(t=>t(this,e))}suspendReconnectUntil(n){this.suspendReconnectPromise=n}suspend(){if(!this.suspendReconnectPromise)throw new Error("Suspend promise not set");this.socket&&this.socket.close()}reconnect(n=!1){if(this.socket){if(!n){this.socket.close();return}this.socket.removeEventListener("message",this._handleMessage),this.socket.removeEventListener("close",this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(n,e){return this.subscribeMessage(n,eo(e))}ping(){return this.sendMessagePromise(to())}sendMessage(n,e){if(!this.connected)throw 3;if(Yt&&console.log("Sending",n),this._queuedMessages){if(e)throw new Error("Cannot queue with commandId");this._queuedMessages.push({resolve:()=>this.sendMessage(n)});return}e||(e=this._genCmdId()),n.id=e,this.socket.send(JSON.stringify(n))}sendMessagePromise(n){return new Promise((e,t)=>{if(this._queuedMessages){this._queuedMessages.push({reject:t,resolve:async()=>{try{e(await this.sendMessagePromise(n))}catch(i){t(i)}}});return}let o=this._genCmdId();this.commands.set(o,{resolve:e,reject:t}),this.sendMessage(n,o)})}async subscribeMessage(n,e,t){if(this._queuedMessages&&await new Promise((i,r)=>{this._queuedMessages.push({resolve:i,reject:r})}),t?.preCheck&&!await t.preCheck())throw new Error("Pre-check failed");let o;return await new Promise((i,r)=>{let a=this._genCmdId();o={resolve:i,reject:r,callback:n,subscribe:t?.resubscribe!==!1?()=>this.subscribeMessage(n,e,t):void 0,unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(Ts(a)),this.commands.delete(a)}},this.commands.set(a,o);try{this.sendMessage(e,a)}catch{}}),()=>o.unsubscribe()}_genCmdId(){return++this.commandId}};var gl=()=>`${location.protocol}//${location.host}/`,ml=s=>s*1e3+Date.now();function bl(){let{protocol:s,host:n,pathname:e,search:t}=location;return`${s}//${n}${e}${t}`}function vl(s,n,e,t){let o=`${s}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(e)}`;return n!==null&&(o+=`&client_id=${encodeURIComponent(n)}`),t&&(o+=`&state=${encodeURIComponent(t)}`),o}function yl(s,n,e,t){e+=(e.includes("?")?"&":"?")+"auth_callback=1",document.location.href=vl(s,n,e,t)}async function ho(s,n,e){let t=typeof location<"u"&&location;if(t&&t.protocol==="https:"){let a=document.createElement("a");if(a.href=s,a.protocol==="http:"&&a.hostname!=="localhost")throw 5}let o=new FormData;n!==null&&o.append("client_id",n),Object.keys(e).forEach(a=>{o.append(a,e[a])});let i=await fetch(`${s}/auth/token`,{method:"POST",credentials:"same-origin",body:o});if(!i.ok)throw i.status===400||i.status===403?2:new Error("Unable to fetch tokens");let r=await i.json();return r.hassUrl=s,r.clientId=n,r.expires=ml(r.expires_in),r}function co(s,n,e){return ho(s,n,{code:e,grant_type:"authorization_code"})}function xl(s){return btoa(JSON.stringify(s))}function wl(s){return JSON.parse(atob(s))}var _s=class{constructor(n,e){this.data=n,this._saveTokens=e}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw new Error("No refresh_token");let n=await ho(this.data.hassUrl,this.data.clientId,{grant_type:"refresh_token",refresh_token:this.data.refresh_token});n.refresh_token=this.data.refresh_token,this.data=n,this._saveTokens&&this._saveTokens(n)}async revoke(){if(!this.data.refresh_token)throw new Error("No refresh_token to revoke");let n=new FormData;n.append("token",this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:"POST",credentials:"same-origin",body:n}),this._saveTokens&&this._saveTokens(null)}};async function uo(s={}){let n,e=s.hassUrl;e&&e[e.length-1]==="/"&&(e=e.substr(0,e.length-1));let t=s.clientId!==void 0?s.clientId:gl(),o=s.limitHassInstance===!0;if(s.authCode&&e&&(n=await co(e,t,s.authCode),s.saveTokens&&s.saveTokens(n)),!n){let i=io(location.search.substr(1));if("auth_callback"in i){let r=wl(i.state);if(o&&(r.hassUrl!==e||r.clientId!==t))throw 6;n=await co(r.hassUrl,r.clientId,i.code),s.saveTokens&&s.saveTokens(n)}}if(!n&&s.loadTokens&&(n=await s.loadTokens()),n&&(e===void 0||n.hassUrl===e))return new _s(n,s.saveTokens);if(e===void 0)throw 4;return yl(e,t,s.redirectUrl||bl(),xl({hassUrl:e,clientId:t})),new Promise(()=>{})}async function po(s){let n=Object.assign({setupRetry:0,createSocket:ao},s),e=await n.createSocket(n);return new Ln(e,n)}function U(s){let n=Math.round(s),e=Math.floor(n/60),t=(n%60+60)%60;return`${((e+11)%12+12)%12+1}:${t<10?"0":""}${t}`}function Ye(s){let n=Math.floor(Math.round(s)/60)%24;return`${U(s)} ${n<12?"AM":"PM"}`}function go(s){let n=Math.floor(s/60)%24;return`${(n+11)%12+1} ${n<12?"AM":"PM"}`}function ut(s){let n=Math.max(0,Math.round(s)),e=Math.floor(n/60),t=n%60;return e?t?`${e} hr ${t} min`:`${e} hr`:`${t} min`}function Rn(s){return s?`${ut(Math.abs(s))} ${s<0?"early":"late"}`:"on time"}function Qt(s){return s?`${ut(Math.abs(s))} ${s<0?"earlier":"later"}`:"on time"}function On(s){let n=Math.floor(s/60)%24,e=s%60;return`${String(n).padStart(2,"0")}:${String(e).padStart(2,"0")}:00`}var $l=new Intl.DateTimeFormat("en-US",{weekday:"long",timeZone:"UTC"}),kl=new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),Tl=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",timeZone:"UTC"}),_l=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});function Xt(s){return new Date(`${s}T12:00:00Z`)}function Ne(s){let n=Xt(s);return`${$l.format(n)}, ${Tl.format(n)}`}function pt(s){return _l.format(Xt(s))}function fe(s){return kl.format(Xt(s))}function Es(s,n){let e=je(n,s);return e>=0&&e<7?fe(s):`${fe(s)} ${pt(s)}`}function je(s,n){return Math.round((Xt(n).getTime()-Xt(s).getTime())/864e5)}function Jt(s,n=new Date){let e=El(s);if(!e)return Jt("UTC",n);let t=e.formatToParts(n),o=i=>t.find(r=>r.type===i)?.value??"0";return{date:`${o("year")}-${o("month")}-${o("day")}`,minutes:Number(o("hour"))*60+Number(o("minute"))}}var fo=new Map;function El(s){let n=fo.get(s);if(n!==void 0)return n;try{n=new Intl.DateTimeFormat("en-CA",{timeZone:s,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch{n=null}return fo.set(s,n),n}function Cs(s,n,e){let t=Math.floor((n.getTime()-s.getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t} min ago`;let o=Jt(e,s),i=Jt(e,n).date;return o.date===i?`at ${Ye(o.minutes)}`:`on ${fe(o.date)} at ${Ye(o.minutes)}`}var re=class extends Error{constructor(n,e){super(e),this.code=n,this.name="BackendError"}};function vo(s){switch(s.code){case"connection_lost":case"timeout":return"Can’t reach Home Assistant";case"not_running":return"MyDashLight isn’t running";default:return"Couldn’t get the latest plan"}}function yo(s){let n=(s??"").trim(),e=o=>{let i=o.exec(n);return i?(n=n.slice(i[0].length).trim(),!0):!1};for(;e(/^Couldn['’]t read Google Calendar:?/i););return{short:e(/^Couldn['’]t reach Google Calendar:?/i)?"Can’t reach Google Calendar":"Couldn’t read Google Calendar",detail:n||null}}var ot="mydashlight",ze=14,xo=7,Nn=28,Ps=3e4,mo=3e4;function In(s){if(s instanceof re)return s;if(s&&typeof s=="object"){let n=s;if(typeof n.message=="string")return new re(String(n.code??"error"),n.message)}return typeof s=="number"?new re("connection_lost","Lost the connection to Home Assistant."):new re("error",String(s))}function bo(s,n){return new Promise((e,t)=>{let o=setTimeout(()=>t(new re("timeout","Home Assistant didn’t answer.")),n);s.then(i=>{clearTimeout(o),e(i)},i=>{clearTimeout(o),t(i)})})}var Zt=class{constructor(n,e,t,o){this.live=!1;this.unsub=null;this.opening=!1;this.gen=0;this.closed=!1;this.onReady=()=>this.open();this.onDisconnected=()=>this.dropped();this.conn=n,this.message=e,this.onMessage=t,this.onFailed=o,n.addEventListener?.("ready",this.onReady),n.addEventListener?.("disconnected",this.onDisconnected)}get isOpen(){return this.unsub!==null||this.opening}open(){if(this.closed||this.isOpen||this.conn.connected===!1)return;let n=++this.gen;this.opening=!0,this.conn.subscribeMessage(e=>{n===this.gen&&(this.live=!0,this.onMessage(e))},this.message,{resubscribe:!1}).then(e=>{if(n!==this.gen){e().catch(()=>{});return}this.opening=!1,this.unsub=e},e=>{n===this.gen&&(this.opening=!1,this.live=!1,this.onFailed(e))})}dropped(){this.gen++,this.opening=!1,this.unsub=null,this.live=!1}close(){this.closed=!0,this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected);let n=this.unsub;this.dropped(),n&&n().catch(()=>{})}},Bn=class{constructor(n){this.saves=!0;this.listeners=new Set;this.timer=null;this.rides=null;this.days=ze;this.reading=null;this.onVisible=()=>{(typeof document>"u"||document.visibilityState==="visible")&&this.refresh()};this.onReady=()=>void this.refresh();this.onDisconnected=()=>this.fail(new re("connection_lost","Lost the connection to Home Assistant."));this.conn=n}get live(){return this.rides?.live??!1}watch(n,e){let t={onPlan:n,onError:e};return this.listeners.add(t),this.listeners.size===1?this.start():this.refresh(),()=>{this.listeners.delete(t),this.listeners.size||this.stop()}}start(){this.refresh(),this.openRides(),this.timer=setInterval(()=>{this.live||(this.refresh(),this.rides?.open())},Ps),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.conn.addEventListener?.("ready",this.onReady),this.conn.addEventListener?.("disconnected",this.onDisconnected)}openRides(){this.rides?.close();let n={type:`${ot}/rides/subscribe`};this.days!==ze&&(n.days=this.days),this.rides=new Zt(this.conn,n,e=>{e.plan?this.emit(e.plan):this.fail(new re("not_running","MyDashLight isn’t running right now."))},()=>{}),this.rides.open()}showDays(n){let e=Math.min(Nn,Math.max(ze,Math.round(n)));e!==this.days&&(this.days=e,this.rides&&this.openRides())}stop(){this.timer&&clearInterval(this.timer),this.timer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.conn.removeEventListener?.("ready",this.onReady),this.conn.removeEventListener?.("disconnected",this.onDisconnected),this.rides?.close(),this.rides=null}fail(n){for(let e of this.listeners)e.onError(n)}emit(n){for(let e of this.listeners)e.onPlan(n)}refresh(){return this.reading?this.reading:(this.reading=this.read().finally(()=>{this.reading=null}),this.reading)}async read(){try{let n=await bo(this.conn.sendMessagePromise({type:"call_service",domain:ot,service:"get_plan",service_data:{days:ze},return_response:!0}),mo);this.emit(n.response)}catch(n){this.fail(In(n))}}async call(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e})}catch(t){throw In(t)}this.live||await this.refresh()}async ask(n,e){let t;try{t=await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e,return_response:!0})}catch(o){throw In(o)}return this.live||await this.refresh(),t.response}async addOutside(n,e,t,o,i,r,a){return(await this.ask("add_outside",{feed:n,item:e,people:t,title:o,alike:i,...r!=null?{arrive_early:r}:{},...a!=null?{built_in:a}:{}}))?.added??0}async removeOutside(n){return(await this.ask("remove_outside",{feed:n}))?.removed??0}settleOutside(n,e){return this.call("settle_outside",{event:n,choice:e})}async answerOutside(n,e){return(await this.ask("answer_outside",{feed:n,add:e}))?.added??0}setRide(n,e,t,o,i){return this.call("set_ride",i===void 0?{event:n,side:e,driver:t,scope:o}:{event:n,side:e,driver:t,scope:o,stay:i})}setStay(n,e,t){return this.call("set_stay",{event:n,stay:e,scope:t})}setAttending(n,e,t){return this.call("set_attending",{event:n,attending:e,scope:t})}setArriveBy(n,e,t){return this.call("set_arrive_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setLeaveBy(n,e,t){return this.call("set_leave_by",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setActualStart(n,e,t){return this.call("set_actual_start",e==null?{event:n,scope:t}:{event:n,time:On(e),scope:t})}setTakeAlong(n,e,t,o="drop"){return this.call("set_take_along",{event:n,kids:e,scope:t,side:o})}setTakes(n,e,t){return this.call("set_takes",e==null?{event:n,scope:t}:{event:n,minutes:e,scope:t})}applySuggestion(n){return this.call("apply_suggestion",{suggestion:n})}setPeople(n,e,t,o,i){return this.call("set_people",{event:n,...e?{people:e}:{},...i!==void 0?{overnight:i}:{},scope:t,...o?{driver:o.driver,riders:o.riders,back_riders:o.backRiders}:{}})}watchChores(n){let e=!1,t=!1,o=async()=>{try{let a=await bo(this.conn.sendMessagePromise({type:"call_service",domain:ot,service:"get_chores",service_data:{},return_response:!0}),mo);if(e)return;t=!0,n(a.response??null)}catch{!e&&!t&&n(null)}},i=new Zt(this.conn,{type:`${ot}/chores/subscribe`},a=>{e||(t=!0,n(a.chores))},()=>void o());i.open();let r=setInterval(()=>{i.live||i.open()},Ps);return()=>{e=!0,clearInterval(r),i.close()}}watchLunch(n){let e=!1,t=!1,o=new Zt(this.conn,{type:`${ot}/lunch/subscribe`},r=>{e||(t=!0,n(r.lunch))},()=>{!e&&!t&&n(null)});o.open();let i=setInterval(()=>{o.live||o.open()},Ps);return()=>{e=!0,clearInterval(i),o.close()}}async setLunch(n,e,t){await this.choreCall("set_lunch",{kid:n,dates:e,lunch:t??"default"})}async setLunchMenu(n,e,t,o){await this.choreCall("set_lunch_menu",{kids:n,date:e,menu:t,details:o})}async setChoreDone(n,e,t,o){await this.choreCall("set_chore_done",{chore:n,done:e,...e&&t?{by:t}:{},...e&&o?{skip:o}:{}})}async saveChoreTemplate(n){await this.choreCall("save_chore_template",{...n})}async removeChoreTemplate(n){await this.choreCall("remove_chore_template",{template:n})}async choreCall(n,e){try{await this.conn.sendMessagePromise({type:"call_service",domain:ot,service:n,service_data:e})}catch(t){throw In(t)}}};var jn=globalThis,zn=jn.ShadowRoot&&(jn.ShadyCSS===void 0||jn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,As=Symbol(),wo=new WeakMap,en=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==As)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(zn&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=wo.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&wo.set(e,n))}return n}toString(){return this.cssText}},$o=s=>new en(typeof s=="string"?s:s+"",void 0,As),ft=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,o,i)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new en(e,s,As)},ko=(s,n)=>{if(zn)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=jn.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,s.appendChild(t)}},Ms=zn?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return $o(e)})(s):s;var{is:Cl,defineProperty:Pl,getOwnPropertyDescriptor:Al,getOwnPropertyNames:Ml,getOwnPropertySymbols:Sl,getPrototypeOf:Dl}=Object,Hn=globalThis,To=Hn.trustedTypes,Ll=To?To.emptyScript:"",Rl=Hn.reactiveElementPolyfillSupport,tn=(s,n)=>s,Ss={toAttribute(s,n){switch(n){case Boolean:s=s?Ll:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Eo=(s,n)=>!Cl(s,n),_o={attribute:!0,type:String,converter:Ss,reflect:!1,useDefault:!1,hasChanged:Eo};Symbol.metadata??=Symbol("metadata"),Hn.litPropertyMetadata??=new WeakMap;var Xe=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=_o){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&Pl(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:i}=Al(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let a=o?.call(this);i?.call(this,r),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??_o}static _$Ei(){if(this.hasOwnProperty(tn("elementProperties")))return;let n=Dl(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(tn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(tn("properties"))){let e=this.properties,t=[...Ml(e),...Sl(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(Ms(o))}else n!==void 0&&e.push(Ms(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ko(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:Ss).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let i=t.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ss;this._$Em=o;let a=r.fromAttribute(e,i.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(n,e,t,o=!1,i){if(n!==void 0){let r=this.constructor;if(o===!1&&(i=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??Eo)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:i},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),i!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,i]of t){let{wrapped:r}=i,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Xe.elementStyles=[],Xe.shadowRootOptions={mode:"open"},Xe[tn("elementProperties")]=new Map,Xe[tn("finalized")]=new Map,Rl?.({ReactiveElement:Xe}),(Hn.reactiveElementVersions??=[]).push("2.1.2");var Ls=globalThis,Co=s=>s,Fn=Ls.trustedTypes,Po=Fn?Fn.createPolicy("lit-html",{createHTML:s=>s}):void 0,Rs="$lit$",Je=`lit$${Math.random().toFixed(9).slice(2)}$`,Os="?"+Je,Ol=`<${Os}>`,bt=document,sn=()=>bt.createComment(""),on=s=>s===null||typeof s!="object"&&typeof s!="function",Is=Array.isArray,Ro=s=>Is(s)||typeof s?.[Symbol.iterator]=="function",Ds=`[ 	
\f\r]`,nn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ao=/-->/g,Mo=/>/g,gt=RegExp(`>|${Ds}(?:([^\\s"'>=/]+)(${Ds}*=${Ds}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),So=/'/g,Do=/"/g,Oo=/^(?:script|style|textarea|title)$/i,Bs=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),f=Bs(1),le=Bs(2),Du=Bs(3),Qe=Symbol.for("lit-noChange"),w=Symbol.for("lit-nothing"),Lo=new WeakMap,mt=bt.createTreeWalker(bt,129);function Io(s,n){if(!Is(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Po!==void 0?Po.createHTML(n):n}var Bo=(s,n)=>{let e=s.length-1,t=[],o,i=n===2?"<svg>":n===3?"<math>":"",r=nn;for(let a=0;a<e;a++){let l=s[a],d,h,c=-1,p=0;for(;p<l.length&&(r.lastIndex=p,h=r.exec(l),h!==null);)p=r.lastIndex,r===nn?h[1]==="!--"?r=Ao:h[1]!==void 0?r=Mo:h[2]!==void 0?(Oo.test(h[2])&&(o=RegExp("</"+h[2],"g")),r=gt):h[3]!==void 0&&(r=gt):r===gt?h[0]===">"?(r=o??nn,c=-1):h[1]===void 0?c=-2:(c=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?gt:h[3]==='"'?Do:So):r===Do||r===So?r=gt:r===Ao||r===Mo?r=nn:(r=gt,o=void 0);let u=r===gt&&s[a+1].startsWith("/>")?" ":"";i+=r===nn?l+Ol:c>=0?(t.push(d),l.slice(0,c)+Rs+l.slice(c)+Je+u):l+Je+(c===-2?a:u)}return[Io(s,i+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},rn=class s{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let i=0,r=0,a=n.length-1,l=this.parts,[d,h]=Bo(n,e);if(this.el=s.createElement(d,t),mt.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=mt.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(Rs)){let p=h[r++],u=o.getAttribute(c).split(Je),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:g[2],strings:u,ctor:g[1]==="."?Wn:g[1]==="?"?Kn:g[1]==="@"?Vn:yt}),o.removeAttribute(c)}else c.startsWith(Je)&&(l.push({type:6,index:i}),o.removeAttribute(c));if(Oo.test(o.tagName)){let c=o.textContent.split(Je),p=c.length-1;if(p>0){o.textContent=Fn?Fn.emptyScript:"";for(let u=0;u<p;u++)o.append(c[u],sn()),mt.nextNode(),l.push({type:2,index:++i});o.append(c[p],sn())}}}else if(o.nodeType===8)if(o.data===Os)l.push({type:2,index:i});else{let c=-1;for(;(c=o.data.indexOf(Je,c+1))!==-1;)l.push({type:7,index:i}),c+=Je.length-1}i++}}static createElement(n,e){let t=bt.createElement("template");return t.innerHTML=n,t}};function vt(s,n,e=s,t){if(n===Qe)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,i=on(n)?void 0:n._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=vt(s,o._$AS(s,n.values),o,t)),n}var Un=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??bt).importNode(e,!0);mt.currentNode=o;let i=mt.nextNode(),r=0,a=0,l=t[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new Lt(i,i.nextSibling,this,n):l.type===1?d=new l.ctor(i,l.name,l.strings,this,n):l.type===6&&(d=new Gn(i,this,n)),this._$AV.push(d),l=t[++a]}r!==l?.index&&(i=mt.nextNode(),r++)}return mt.currentNode=bt,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Lt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=vt(this,n,e),on(n)?n===w||n==null||n===""?(this._$AH!==w&&this._$AR(),this._$AH=w):n!==this._$AH&&n!==Qe&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Ro(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==w&&on(this._$AH)?this._$AA.nextSibling.data=n:this.T(bt.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=rn.createElement(Io(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Un(o,this),r=i.u(this.options);i.p(e),this.T(r),this._$AH=i}}_$AC(n){let e=Lo.get(n.strings);return e===void 0&&Lo.set(n.strings,e=new rn(n)),e}k(n){Is(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let i of n)o===e.length?e.push(t=new s(this.O(sn()),this.O(sn()),this,this.options)):t=e[o],t._$AI(i),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Co(n).nextSibling;Co(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},yt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,i){this.type=1,this._$AH=w,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=w}_$AI(n,e=this,t,o){let i=this.strings,r=!1;if(i===void 0)n=vt(this,n,e,0),r=!on(n)||n!==this._$AH&&n!==Qe,r&&(this._$AH=n);else{let a=n,l,d;for(n=i[0],l=0;l<i.length-1;l++)d=vt(this,a[t+l],e,l),d===Qe&&(d=this._$AH[l]),r||=!on(d)||d!==this._$AH[l],d===w?n=w:n!==w&&(n+=(d??"")+i[l+1]),this._$AH[l]=d}r&&!o&&this.j(n)}j(n){n===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Wn=class extends yt{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===w?void 0:n}},Kn=class extends yt{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==w)}},Vn=class extends yt{constructor(n,e,t,o,i){super(n,e,t,o,i),this.type=5}_$AI(n,e=this){if((n=vt(this,n,e,0)??w)===Qe)return;let t=this._$AH,o=n===w&&t!==w||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==w&&(t===w||o);o&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Gn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){vt(this,n)}},No={M:Rs,P:Je,A:Os,C:1,L:Bo,R:Un,D:Ro,V:vt,I:Lt,H:yt,N:Kn,U:Vn,B:Wn,F:Gn},Il=Ls.litHtmlPolyfillSupport;Il?.(rn,Lt),(Ls.litHtmlVersions??=[]).push("3.3.3");var qn=(s,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let i=e?.renderBefore??null;t._$litPart$=o=new Lt(n.insertBefore(sn(),i),i,void 0,e??{})}return o._$AI(s),o};var Ns=globalThis,Oe=class extends Xe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=qn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Qe}};Oe._$litElement$=!0,Oe.finalized=!0,Ns.litElementHydrateSupport?.({LitElement:Oe});var Bl=Ns.litElementPolyfillSupport;Bl?.({LitElement:Oe});(Ns.litElementVersions??=[]).push("4.2.2");var jo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Yn=s=>(...n)=>({_$litDirective$:s,values:n}),Rt=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Nl}=No,zo=s=>s;var js=(s,n)=>n===void 0?s?._$litType$!==void 0:s?._$litType$===n,Fo=s=>s?._$litType$?.h!=null;var Ho=()=>document.createComment(""),Ze=(s,n,e)=>{let t=s._$AA.parentNode,o=n===void 0?s._$AB:n._$AA;if(e===void 0){let i=t.insertBefore(Ho(),o),r=t.insertBefore(Ho(),o);e=new Nl(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,a=r!==s;if(a){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||a){let l=e._$AA;for(;l!==i;){let d=zo(l).nextSibling;zo(t).insertBefore(l,o),l=d}}}return e},rt=(s,n,e=s)=>(s._$AI(n,e),s),jl={},an=(s,n=jl)=>s._$AH=n,ln=s=>s._$AH,Xn=s=>{s._$AR(),s._$AA.remove()},Uo=s=>{s._$AR()};var Wo=s=>Fo(s)?s._$litType$.h:s.strings,Ko=Yn(class extends Rt{constructor(s){super(s),this.et=new WeakMap}render(s){return[s]}update(s,[n]){let e=js(this.it)?Wo(this.it):null,t=js(n)?Wo(n):null;if(e!==null&&(t===null||e!==t)){let o=ln(s).pop(),i=this.et.get(e);if(i===void 0){let r=document.createDocumentFragment();i=qn(w,r),i.setConnected(!1),this.et.set(e,i)}an(i,[o]),Ze(i,void 0,o)}if(t!==null){if(e===null||e!==t){let o=this.et.get(t);if(o!==void 0){let i=ln(o).pop();Uo(s),Ze(s,void 0,i),an(s,[i])}}this.it=n}else this.it=void 0;return this.render(n)}});var Vo=(s,n,e)=>{let t=new Map;for(let o=n;o<=e;o++)t.set(s[o],o);return t},He=Yn(class extends Rt{constructor(s){if(super(s),s.type!==jo.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let o=[],i=[],r=0;for(let a of s)o[r]=t?t(a,r):r,i[r]=e(a,r),r++;return{values:i,keys:o}}render(s,n,e){return this.dt(s,n,e).values}update(s,[n,e,t]){let o=ln(s),{values:i,keys:r}=this.dt(n,e,t);if(!Array.isArray(o))return this.ut=r,i;let a=this.ut??=[],l=[],d,h,c=0,p=o.length-1,u=0,g=i.length-1;for(;c<=p&&u<=g;)if(o[c]===null)c++;else if(o[p]===null)p--;else if(a[c]===r[u])l[u]=rt(o[c],i[u]),c++,u++;else if(a[p]===r[g])l[g]=rt(o[p],i[g]),p--,g--;else if(a[c]===r[g])l[g]=rt(o[c],i[g]),Ze(s,l[g+1],o[c]),c++,g--;else if(a[p]===r[u])l[u]=rt(o[p],i[u]),Ze(s,o[c],o[p]),p--,u++;else if(d===void 0&&(d=Vo(r,u,g),h=Vo(a,c,p)),d.has(a[c]))if(d.has(a[p])){let v=h.get(r[u]),T=v!==void 0?o[v]:null;if(T===null){let E=Ze(s,o[c]);rt(E,i[u]),l[u]=E}else l[u]=rt(T,i[u]),Ze(s,o[c],T),o[v]=null;u++}else Xn(o[p]),p--;else Xn(o[c]),c++;for(;u<=g;){let v=Ze(s,l[g+1]);rt(v,i[u]),l[u++]=v}for(;c<=p;){let v=o[c++];v!==null&&Xn(v)}return this.ut=r,an(s,l),Qe}});var Jn=[{color:"#12877A",rgb:"18,135,122",ink:"#0B5E55"},{color:"#2D5FC4",rgb:"45,95,196",ink:"#1E4594"},{color:"#B83E8A",rgb:"184,62,138",ink:"#8A2A66"},{color:"#B35C00",rgb:"179,92,0",ink:"#7F4100"},{color:"#6B4FBB",rgb:"107,79,187",ink:"#4C3590"},{color:"#3F7D20",rgb:"63,125,32",ink:"#2C5916"}];function he(s){return Jn[(s%Jn.length+Jn.length)%Jn.length]}var Qn="#23272E",zs="35,39,46";function Ot(s,n){return s.outside?.feeds.find(e=>e.id===n)?.name??"Outside calendar"}function qo(s,n,e){let t=[],o={};for(let i of s.outside?.days[n.date]??[]){let r=i.people.filter(l=>e.includes(l));if(i.all_day||!r.length||n.from!=null&&i.end<=n.from)continue;let a=Ot(s,i.feed);for(let l of r){let d=`outside|${i.feed}|${i.key}|${l}`;t.push(zl(i,d,l,a)),(o[l]??=[]).push({type:"act",start:i.start,end:i.end,clash:!1,event:d})}}return{events:t,items:o}}function zl(s,n,e,t){let o={text:t,tone:"muted"},i=s.arrive_early??0,r=Math.min(s.built_in??0,s.end-s.start);return{id:n,kid:e,title:s.title,place:s.place,place_name:s.place,short_place:s.place,where:"anywhere",start:s.start,end:s.end,drop:"none",pick:"none",stay:!1,arrive_by:i>0?s.start-i:null,actual_start:r>0?s.start+r:null,along:[],sides:[],calendar_id:"",event_id:"",recurring:!1,problems:[],notes:s.notes,lines:{drop:o,pick:null},attending:!0,own:null,outside:{feed:s.feed,key:s.key,name:t}}}function Yo(s,n,e){return(s.outside?.days[n.date]??[]).filter(t=>(t.all_day||!t.people.some(o=>e.includes(o)))&&!(n.from!=null&&!t.all_day&&t.end<=n.from))}function Zn(s,n,e,t){return s?.outside?.days[n]?.find(o=>o.feed===e&&o.key===t)??null}function dn(s,n){return n.event_id&&s.outside?.copies[n.event_id]||null}function Go(s,n,e){let t=n?s.was_date:s.date,o=n?s.was_start:s.start,i=e?`${fe(t)} `:"";return o==null?fe(t):`${i}${U(o)}`}function Xo(s){let n=s.feed_name;if(s.gone)return{text:`Not on ${n} any more`,tone:"pending"};if(s.offer){let t=s.offer;return{text:t.date!==t.was_date||t.start!==t.was_start?`${n} says ${Go(t,!1,t.date!==t.was_date)}`:`${n} has a new place`,tone:"pending"}}let e=s.moved;return e?e.date!==e.was_date||e.start!==e.was_start?{text:`Moved by ${n} · was ${Go(e,!0,e.date!==e.was_date)}`,tone:"pending"}:e.place?{text:`New place from ${n}`,tone:"pending"}:null:null}function Jo(s){let n=[s.date!==s.was_date?`${fe(s.date)} ${s.start==null?"":U(s.start)}`.trim():s.start==null?"":U(s.start)];return s.place&&n.push(`at ${s.place}`),n.filter(Boolean).join(" ")}var Hs=3,pn=36,Fs=12,Us=8,Qo=30,We=16,cn=100,It=60,Hl=120,Zo=44,er=20,Fl=45,Ul=30,tr=20,Ys=10,es=30,Xs=10,Wl=150,Kl=150,ns=1;function dr(s,n){return s.dayHeads[Math.max(0,Math.floor(n/1440))]?.h??pn}function Vl(s,n,e){return 10+10.2*s.length+(n?30+8*n.length:0)+8+12+6.8*e.length+12+4}var Gl=26,cr=4;function Zs(s,n){let e=Math.max(Wl,Kl/ns);return Math.ceil(It+Math.max(0,s-1)*Ys+es+Math.max(0,n-1)*Xs+e*(s+ns*n))}function $e(s){return s.people?s.people.kids.map(n=>n.id):s.days.length?Object.keys(s.days[0].kids):[]}function ae(s){return s.people?s.people.drivers.map(n=>n.id):s.days.length?Object.keys(s.days[0].drivers):[]}function hr(s,n){let e=s.who?.[n.event_id]?.people??[],t=n.own??n.kid;if(!e.includes(t))return null;let o=e.filter(r=>r!==t),i=$e(s);return o.length&&(n.own!=null||o.some(r=>i.includes(r)))?o:null}function ke(s){return new Map($e(s).map((n,e)=>[n,he(e)]))}function xe(s,n){let e=s.people?.kids.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.kids[n])return t.kids[n].name;return n}function ge(s,n){let e=s.people?.drivers.find(t=>t.id===n);if(e)return e.name;for(let t of s.days)if(t.drivers[n])return t.drivers[n].name;return n}function ei(s,n){return n==="none"?"Not needed":ae(s).includes(n)?ge(s,n):n}function is(s){let n=Math.min(s.actual_start??s.start,s.end),e=Math.max(n,s.actual_end??s.end),t=s.arrive_by??s.start,o=s.leave_by??s.end;return{start:n,end:e,there:t!==n?t:null,leave:o!==e&&o>n?o:null}}function ti(s){let n=is(s).there;return n!=null?` · arrive ${U(n)}`:""}function ql(s){let n=is(s).leave;return n!=null?` · leave ${U(n)}`:""}function ss(s){if(s.busy_why==="days"){if(s.start<=0&&s.end>=1440)return"All day";if(s.start<=0)return`Until ${U(s.end)}`;if(s.end>=1440)return`From ${U(s.start)}`}let n=is(s);return`${U(n.start)}–${U(n.end)}`}function Bt(s,n){return n.own?ge(s,n.own):xe(s,n.kid)}var Ke={color:Qn,rgb:zs,ink:Qn};function ur(s,n){return n.own?Ke:ke(s).get(n.kid)??he(0)}function Yl(s,n){let e=$e(s);return n.along.map(t=>e.includes(t)?xe(s,t):ge(s,t))}function Nt(s){return s.length<2?s.join(""):`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`}function Xl(s,n){let e=$e(s),t=ae(s).filter(a=>n.includes(a)),o=e.filter(a=>n.includes(a)),i=e.length>1&&o.length===e.length;if(i&&t.length===ae(s).length)return"Everyone";let r=[...t.map(a=>ge(s,a)),...i?["the kids"]:o.map(a=>xe(s,a))];return r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} & ${r[r.length-1]}`}function Jl(s){let n=new Map([["home","Home"]]);for(let e of s.days)for(let t of e.events)n.set(t.place,t.short_place||t.place_name||t.place);return n}function ts(s,n){return n?s.get(n)??(n.split(",")[0]?.trim()||n):""}function Ws(s,n){let e=[];for(let t of s)t.type==="drive"?(e.length||e.push(ts(n,t.from)),e.push(ts(n,t.to))):(t.type==="wait"||t.type==="stay")&&(e.length||e.push(ts(n,t.place)),t.type==="wait"&&!e[e.length-1].endsWith("(wait)")&&(e[e.length-1]+=" (wait)"));return e}function Ql(s){let n=s.map(r=>({...r,col:0,cols:1})).sort((r,a)=>r.s-a.s||a.en-r.en),e=[],t=[],o=-1/0,i=()=>{for(let r of e)r.cols=t.length;e=[],t=[]};for(let r of n){r.s>=o&&(i(),o=-1/0);let a=t.findIndex(l=>l<=r.s);a<0?(a=t.length,t.push(r.en)):t[a]=r.en,r.col=a,e.push(r),o=Math.max(o,r.en)}return i(),n}function Zl(s,n){if(!s.length)return 0;if(n<=s[0].t)return s[0].y;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.t)return o.t===t.t?t.y:Math.round(t.y+(n-t.t)/(o.t-t.t)*(o.y-t.y))}return s[s.length-1].y}function ed(s,n){if(!s.length)return 0;if(n<=s[0].y)return s[0].t;for(let e=0;e<s.length-1;e++){let t=s[e],o=s[e+1];if(n<=o.y)return o.y===t.y?t.t:t.t+(n-t.y)/(o.y-t.y)*(o.t-t.t)}return s[s.length-1].t}function pr(s,n){return Zl(s.anchors,n)}function ni(s,n){return ed(s.anchors,n)}function td(s,n){let e=$e(s),t=ae(s),o=Math.max(n,Zs(e.length,t.length)),r=(o-It-Math.max(0,e.length-1)*Ys-es-Math.max(0,t.length-1)*Xs)/(e.length+ns*t.length||1),a=Math.floor(r),l=Math.floor(r*ns),d=oi(s.whole_week??s.days),h=new Set(d.map(T=>T.date)),c=new Map;for(let T of d)for(let E of T.events)for(let m of E.own?E.along:[E.kid]){let y=c.get(m)??[];y.some(B=>B.event_id===E.event_id&&B.calendar_id===E.calendar_id)||y.push(E),c.set(m,y)}let p=ke(s),u=[],g=It;e.forEach((T,E)=>{let m=c.get(T)??[],y=s.days.some(B=>h.has(B.date)&&B.events.some(W=>W.kid===T&&(W.sides.includes("drop")&&W.drop===""||W.sides.includes("pick")&&W.pick==="")));u.push({id:T,kind:"kid",x:g,w:a,name:xe(s,T),dot:p.get(T).color,rgb:p.get(T).rgb,sub:y?"Needs a ride":`${m.length} this week`,subWarn:y}),g+=a+(E<e.length-1?Ys:0)});let v=g+es/2;return g+=es,t.forEach((T,E)=>{let m=0,y=0;for(let B of d){let W=B.drivers[T];W&&(m+=W.outings.length,y+=W.drive??0)}u.push({id:T,kind:"driver",x:g,w:l,name:ge(s,T),dot:Qn,rgb:zs,sub:`${m} ${m===1?"trip":"trips"} this week · ${ut(y)} driving`,subWarn:!1}),g+=l+(E<t.length-1?Xs:0)}),{columns:u,sepX:v,width:o}}function nd(s,n){let e=s.trim();if(!n||e.length<=n.length||e.slice(0,n.length).localeCompare(n,void 0,{sensitivity:"accent"})!==0)return e;let o=e.slice(n.length),i=/^(?:’s|'s)?\s*[-–—:·]?\s+/u.exec(o);if(!i)return e;let r=o.slice(i[0].length);return r?r[0].toUpperCase()+r.slice(1):e}function nr(s,n){let e=s.start<=0,t=s.end>=1440;return e&&t?`${s.title} · all day`:t?`${s.title} from ${U(s.start)}`:e||!n?`${s.title} until ${U(s.end)}`:`${s.title} ${U(s.start)}–${U(s.end)}`}function si(s){return s.issues.filter(n=>n.level==="problem").length+s.clashes.length+(s.unplaced?.length??0)}function ii(s,n){let e=je(n,s);return e===0?"Today":e===1?"Tomorrow":""}function ue(s,n=0){return s==null||!Number.isFinite(s)?n:s}var Js=null;function fr(s){Js=s}var hn='Inter, "Segoe UI", Roboto, system-ui, -apple-system, sans-serif',at={title:`800 14.5px ${hn}`,time:`400 12px ${hn}`,line:`600 12px ${hn}`,stop:`400 12px ${hn}`,lead:`700 13px ${hn}`};function sd(s,n,e){let t=Math.max(8,Math.floor(n/e)),o=1,i=0;for(let r of s.split(/[ \t\n]+/).filter(Boolean)){let a=r.length;for(i===0?i=a:i+1+a<=t?i+=1+a:(o++,i=a);i>t;)o++,i-=t}return o}function id(s,n,e,t){let o=s.split(/[ \t\n]+/).filter(Boolean),i=1,r="";for(let a of o){let l=r?`${r} ${a}`:a,d=t(l,e);if(d==null)return null;if(d<=n){r=l;continue}r&&i++;let h=t(a,e);if(h==null)return null;h>n&&(i+=Math.ceil(h/n)-1),r=a}return i}function wt(s,n,e=7,t){if(t&&Js){let o=id(s,n-.5,t,Js);if(o!=null)return o}return sd(s,n,e)}var gr=25,od=15,mr=3;function sr(s){return Math.max(0,Math.min(mr,Math.floor((s-gr)/od)))}var rd=gr+2,Ks=5,Vs=6,Gs=14;function Qs(s,n="Home"){let e=/^(\d+:\d\d)\s+(.+)$/.exec(s.at(-1)??"");return e&&e[2]===n?e[1]:null}function ir(s){let n=s.home??"Home";if(!Qs(s.lines,n))return s.lines;let e=s.lines.slice(0,-1);return e.length>1&&/^\S+\s+Leave /u.test(e.at(-1))?e.slice(0,-1):e}function qs(s,n,e,t){let o=n.drivers[e],i=o?.home;if(!i)return s;let r=t==null?void 0:o.outings.find(a=>(a.start??1/0)<=t&&t<(a.end??-1/0));return new Map(s).set(i.place,i.name).set("home",r?.home??i.name)}var un="🚗";function or(s,n){if(s===(n==="drop"?"No ride there yet":"No ride home yet"))return"needed";let e=(o,i,r,a=!1)=>({at:o,who:i,stays:a,extra:r?` ·${r.slice(1)}`:""}),t;if(n==="drop"){if(t=/^Leaves (\d+:\d\d) with (.+?)(, .+)?$/.exec(s))return e(t[1],t[2],t[3]);if(t=/^(.+?) stays · leaves (\d+:\d\d)(, .+)?$/.exec(s))return e(t[2],t[1],t[3],!0);if(t=/^(?:Drop-off: |Goes with |With )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}else{if(t=/^(?:Home (\d+:\d\d) with|Picked up (\d+:\d\d) by) (.+?)(, .+)?$/.exec(s))return e(t[1]??t[2],t[3],t[4]);if(t=/^(?:Pick-up: |Home with )(.+?)(, .+)?$/.exec(s))return e("",t[1],t[2])}return null}var rr={muted:0,normal:1,pending:2,problem:3};function ad(s){let{drop:n,pick:e}=s,t=n?or(n.text,"drop"):null,o=e?or(e.text,"pick"):null;if(n&&!t||e&&!o||!t&&!o)return s;let i=[n,e].reduce((l,d)=>d&&(rr[d.tone]??1)>(rr[l]??1)?d.tone:l,(n??e).tone);if(t==="needed"&&o==="needed")return{drop:{text:`${un} No rides yet`,tone:i},pick:null};if(t&&o&&t!=="needed"&&o!=="needed"&&t.who===o.who&&!t.extra&&!o.extra){let l=`${un} ${t.who}${t.stays?" stays":""}`;return!t.at&&!o.at?{drop:{text:`${l} both ways`,tone:i},pick:null}:!t.at||!o.at?{drop:{text:`${l} both ways · ${t.at?`↓${t.at}`:`↑${o.at}`}`,tone:i},pick:null}:{drop:{text:`${l} ↓${t.at} ↑${o.at}`.trimEnd(),tone:i},pick:null}}let r=(l,d)=>l==="needed"?`${d} needed`:`${d}${l.at?`${l.at} `:" "}${l.who}${l.stays?" stays":""}${l.extra}`,a=[t?r(t,"↓"):null,o?r(o,"↑"):null].filter(Boolean);return{drop:{text:`${un} ${a.join(" · ")}`,tone:i},pick:null}}function ld(s,n){return!n&&!!s.drop&&!s.pick&&s.drop.tone==="muted"}var dd=5,cd=13;function hd(s,n,e={}){let t=e.clash?4:2,o=n-t-13-9,i=t+2*dd;i+=wt(s.title,o-(e.noted?cd:0),9,at.title)*18;let r=s.inline&&s.drop?`${s.time} · ${s.drop.text}`:s.time;return i+=1+wt(r,o,6.6,s.inline?at.line:at.time)*16,s.drop&&!s.inline&&(i+=1+wt(s.drop.text,o,7,at.line)*16),s.pick&&(i+=2+wt(s.pick.text,o,7,at.line)*16),s.flag&&(i+=2+wt(s.flag.text,o,7,at.line)*16),Math.ceil(i)+1}function ar(s,n="Home"){let e=/^(\S+\s+)(.+?), get (.+)$/u.exec(s);return e&&e[2]===n?`${e[1]}${n} ↑ ${e[3]}`:s.replace(/, drop off (.+)$/u," ↓ $1").replace(/, pick up (.+)$/u," ↑ $1")}function lr(s,n,e="Home"){let t=o=>o.replace(/ /gu," ");return n?`${t(s)} · ${t(`${e!=="Home"?e:"home"} ${n}`)}`:t(s)}var ud=15;function pd(s,n,e="",t=0){let o=s.reduce((r,a)=>r+wt(a,n-20,7,at.stop),0);return 12+(e?wt(e,n-20-t*ud,7.5,at.lead):1)*16+s.length+o*16+1}function br(s,n,e,t){let o=n==="compact",{columns:i,sepX:r,width:a}=td(s,e),l=new Map(i.map(m=>[m.id,m])),d=$e(s),h=ae(s),c=[...d,...h],p=ke(s),u=Jl(s),g=m=>xe(s,m),v=m=>ge(s,m),T={mode:n,width:a,height:0,columns:i,sepX:r,dayHeads:[],empties:[],grid:[],hours:[],folds:[],cards:[],rides:[],bands:[],trips:[],stays:[],busy:[],windows:[],links:[],preps:[],overlaps:[],marks:[],now:null,anchors:[]},E=0;return s.days.forEach((m,y)=>{let B=y*1440,W=qo(s,m,d),ee=W.events.length?{...m,events:[...m.events,...W.events],kids:Object.fromEntries([...new Set([...Object.keys(m.kids),...Object.keys(W.items)])].map(b=>[b,{name:m.kids[b]?.name??xe(s,b),items:[...m.kids[b]?.items??[],...W.items[b]??[]]}]))}:m,k=new Map(ee.events.map(b=>[b.id,b])),S=b=>b&&k.has(b)?{day:m.date,event:b}:null,x=si(m),A=m.events.length,P=ii(m.date,t.date),O=Ne(m.date),H=(A?`${A} ${A===1?"activity":"activities"}${m.done?" left":""}`:m.done?"All done for today":"Nothing scheduled")+(x?` · ${x} to sort out`:""),Y=wd(s,m,p,a,a-Vl(O,P,H));T.dayHeads.push({date:m.date,y:E,label:O,tag:P,sub:H,warn:x>0,h:pn+(Y&&Y.h?Y.h+cr+2:0),allDay:Y?.chips??[],inline:Y?.inline??0}),T.anchors.push({t:B,y:E});let ne=T.dayHeads[T.dayHeads.length-1],J=E+ne.h+Fs,K=h.flatMap(b=>m.drivers[b]?.outings??[]);if(!A&&!K.length&&!W.events.length){T.empties.push({key:m.date,y:J,text:m.done?"Nothing else today":"Nothing planned"}),E=J+40,T.anchors.push({t:B+1439,y:E});return}let te=(b,$,D=b.kid)=>{let C=!!b.own&&D===b.own,j=!!b.own&&D!==b.own,L=C?v(D):g(D),G=j?{drop:{text:`${$?`${un} `:""}With ${v(b.own)}`,tone:b.attending===!1?"muted":"normal"},pick:null}:$&&!b.own&&!b.outside?ad(b.lines):b.lines,X=C?Yl(s,b):[],z=(b.takes!=null?`${b.takes} min, any time ${U(b.start)}–${U(b.end)}`:ss(b)+ti(b)+ql(b))+(X.length?` · with ${Nt(X)}`:""),Te=dn(s,b);return{who:L,mine:C,title:b.outside?b.title:nd(b.title,L),time:z,drop:G.drop,pick:G.pick,inline:$&&ld(G,b.attending===!1),flag:Te?Xo(Te):null}},me=(b,$,D,C)=>hd(te(b,!0,D),$,{noted:!!b.notes,clash:C}),De=(b,$,D,C,j,L,G,X=b.kid)=>{let z=te(b,G,X),Te=z.mine?Ke:p.get(X)??he(0),Ce=z.who,M={drop:z.drop,pick:z.pick};return{key:`${m.date}|card|${b.id}`+(b.own?`|${X}`:""),x:$,y:D,w:C,h:j,target:{day:m.date,event:b.id},event:b,color:Te,kidName:Ce,clash:L,stayed:!b.own&&b.stay&&h.includes(b.drop),skipped:b.attending===!1,title:z.title,time:z.time,drop:M.drop,pick:M.pick,showDrop:!!M.drop&&(G||j>=56),showPick:!!M.pick&&(G||j>=74),wrap:G,inline:z.inline,flag:z.flag??null,outside:!!b.outside,aria:`${Ce}, ${b.title} ${b.takes!=null?`any time from ${U(b.start)} to ${U(b.end)}`:ss(b).replace("–"," to ")}. `+(b.attending===!1&&!M.drop?"Not attending. ":"")+[M.drop,M.pick].filter(Z=>!!Z).map(Z=>Z.text).join(". ")}},Fe=b=>{let $=m.rides[b];return $?(m.drivers[$.driver]?.segments??[]).filter(C=>C.type!=="home"&&C.kids.includes($.kid)&&ue(C.start)>=ue($.start)&&ue(C.end)<=ue($.end)):[]},Ge=b=>{let $=m.rides[b];if(!$)return null;let D=$.serves.find(C=>k.get(C)?.kid===$.kid);return S(D??$.serves[0])},we=(b,$)=>{if($.event)return $;let D=m.events.find(C=>C.own&&C.own!==b&&C.along.includes(b)&&C.title===$.title);return D?{...$,title:`${$.title} with ${v(D.own)}`}:$},Le=b=>{if(b.takes==null)return[b.start,b.end];let $=b.planned??b.start;return[$,$+b.takes]},nt=new Map;for(let b of m.issues)b.level!=="problem"||!b.event||(b.kind==="late"&&nt.set(b.event,`${Math.round(ue(b.minutes))} min late`),b.kind==="waiting"&&nt.set(`${b.event}|pick`,`Waits ${Math.round(ue(b.minutes))} min`));if(!o){let b=1/0,$=-1/0;for(let M of ee.events)M.start<=0&&M.end>=1440||(M.start>0?b=Math.min(b,M.start-20,M.arrive_by!=null?M.arrive_by-10:1/0):b=Math.min(b,M.end-30),M.end<1440?$=Math.max($,M.end+20):$=Math.max($,M.start+30));for(let M of K)M.start!=null&&(b=Math.min(b,M.start)),M.end!=null&&($=Math.max($,M.end));let D=m.from;D!=null&&Number.isFinite(b)&&b<D+60?b=D-15:m.date===t.date&&Number.isFinite(b)&&t.minutes>b-60&&t.minutes<$&&(b=Math.min(b,t.minutes-15));let C=Number.isFinite(b)?Math.floor((b-5)/30)*30:900,j=Math.max(Number.isFinite($)?Math.ceil(($+5)/30)*30:960,C+60),L=M=>D!=null&&ue(M)<=C,G=M=>D!=null&&ue(M)<C,X=gd(fd(ee,h,Le,m.date===t.date?t.minutes:null),C,j),z=M=>Math.round(J+md(Math.max(C,Math.min(j,M))-C,X,C));T.anchors.push({t:B+C,y:z(C)});for(let M of X)T.anchors.push({t:B+M.from,y:z(M.from)},{t:B+M.to,y:z(M.to)}),T.folds.push({key:`${m.date}|fold|${M.from}`,y:z(M.from),h:z(M.to)-z(M.from),from:M.from,to:M.to,label:bd(M.to-M.from)});T.anchors.push({t:B+j,y:z(j)});let Te=(M,Z)=>X.some(ce=>Z?M>=ce.from&&M<=ce.to:M>ce.from&&M<ce.to);for(let M of d){let Z=l.get(M),ce=p.get(M),st=(ee.kids[M]?.items??[]).filter(R=>R.start!=null&&R.end!=null&&!L(R.end)).map(R=>({item:R,s:ue(R.start),en:ue(R.end)})),Pe=[];for(let R of Ql(st)){let q=Z.w/R.cols,Q=Math.round(Z.x+R.col*q),ie=Math.round(q-(R.cols>1?4:0)),Re=z(R.s),oe=R.item;if(oe.type==="act"){let Ue=k.get(oe.event??"");if(!Ue)continue;let ws=is(Ue),An=Ue.takes!=null?R.s:Math.min(Math.max(R.s,ws.start),R.en),ll=Ue.takes!=null?R.en:Math.max(An,Math.min(R.en,ws.end)),it=z(An),Mn=Math.max(30,z(ll)-it),St=De(Ue,Q,it,ie,Mn,oe.clash,!1,M);St.layer=cn,St.cut=G(R.s),T.cards.push(St);let Sn=ws.there??An;if(An-Sn>=5&&!St.cut){let $s=z(Sn),Ji={key:`${m.date}|prep|${Ue.id}`,x:Q,y:$s,w:ie,h:it-$s+We,color:ce,label:`Arrive by ${U(Sn)}`,layer:cn-1};T.preps.push(Ji),Pe.push({s:Sn,en:R.en,top:$s,bottom:it+Mn,x:Q,w:ie,prep:Ji,card:St})}else Pe.push({s:R.s,en:R.en,top:it,bottom:it+Mn,x:Q,w:ie,card:St});let Yi=nt.get(Ue.id);Yi&&T.marks.push({key:`${m.date}|late|${Ue.id}`,x:Q+ie-4,y:it+4,text:Yi,right:!0});let Xi=nt.get(`${Ue.id}|pick`);Xi&&T.marks.push({key:`${m.date}|wait|${Ue.id}`,x:Q+4,y:it+Mn+2,text:Xi,right:!1});continue}let pe=m.rides[oe.ride??-1];if(!pe)continue;let be=Math.max(22,z(R.en)-Re),ht=Ws(Fe(pe.index),qs(u,m,pe.driver,pe.start??void 0)),qt=v(pe.driver),Gi={key:`${m.date}|ride|${pe.index}`,x:Q,y:Re,w:ie,h:be,target:Ge(pe.index),l1:`${pe.own?"In":"Along in"} ${qt}’s car`,l2:ht.join(" → "),show2:sr(be)>0,lines2:sr(be),dashed:!pe.own,clash:oe.clash,aria:`${g(M)} ${pe.own?"in":"riding along in"} ${qt}’s car, ${U(ue(pe.start))} to ${U(ue(pe.end))}: ${ht.join(" to ")}`};T.rides.push(Gi);let qi=l.get(pe.driver),xs=null;qi&&(xs={key:`${m.date}|band|${pe.index}`,x:Q+ie,y:Re,w:Math.max(0,qi.x+8-(Q+ie)),h:be,color:ce},T.bands.push(xs)),Pe.push({s:R.s,en:R.en,top:Re,bottom:Re+be,x:Q,w:ie,ride:Gi,band:xs})}let Pn=R=>R.ride?.layer??(R.prep?cn-1:cn),Gt=(R,q,Q,ie)=>{Q>We&&T.links.push({key:`${R.key}|link`,x:R.x,y:q,w:R.w,h:Q,color:ce,layer:ie})},N=(R,q)=>{if(!(q.x<R.x||q.x+q.w>R.x+R.w)&&(R.x=q.x,R.w=q.w,R.ride.x=q.x,R.ride.w=q.w,R.band)){let Q=R.band.x+R.band.w;R.band.x=q.x+q.w,R.band.w=Math.max(0,Q-R.band.x)}},ye=new Set;for(let R of[...Pe].sort((q,Q)=>Q.s-q.s)){let q=R.ride;if(!q)continue;let Q=Pe.filter(oe=>oe!==R&&oe.s>=R.en&&oe.s-R.en<=Qo&&oe.top>=R.bottom).sort((oe,pe)=>oe.s-pe.s||oe.top-pe.top)[0];if(!Q)continue;ye.add(R),N(R,Q);let ie=Pn(Q),Re=Q.top-R.bottom;Gt(q,R.bottom,Re+We,ie-1),q.layer=ie-(Re>0?2:1),q.h+=We,q.tuckBottom=We}for(let R of[...Pe].sort((q,Q)=>q.s-Q.s)){let q=R.ride;if(!q||ye.has(R))continue;let Q=Pe.filter(oe=>oe!==R&&oe.en<=R.s&&R.s-oe.en<=Qo&&oe.bottom<=R.top&&(oe.card||oe.ride?.layer!=null)).sort((oe,pe)=>pe.en-oe.en||pe.bottom-oe.bottom)[0];if(!Q)continue;N(R,Q);let ie=Q.ride?.layer??cn,Re=R.top-Q.bottom;Gt(q,Q.bottom-We,Re+We,ie-1),q.layer=ie-(Re>0?2:1),q.y-=We,q.h+=We,q.tuckTop=We}}for(let M of h){let Z=l.get(M),ce=m.drivers[M];if(!ce)continue;let st=[],Pe=null;for(let N of ce.segments)if(!(N.start==null||N.end==null)){if(N.type==="home"){Pe=null;continue}if(N.type==="stay"){Pe=null,st.push({type:"stay",g:N,s:N.start,en:N.end});continue}Pe&&Pe.en===N.start?(Pe.en=N.end,Pe.legs.push(N)):(Pe={type:"trip",s:N.start,en:N.end,legs:[N]},st.push(Pe))}let Pn=new Set,Gt=(N,ye,R,q)=>{Pn.add(N.id);let Q=z(ye),ie=De(N,Z.x+8,Q,Z.w-16,Math.max(30,z(R)-Q),!1,!1,M);ie.cut=G(ye),q&&ie.drop?.tone==="normal"&&(ie.drop=null,ie.showDrop=!1),T.cards.push(ie)};for(let N of st){if(L(N.en))continue;let ye=z(N.s),R=Math.max(24,z(N.en)-ye);if(N.type==="stay"){let be=k.get(N.g.event??N.g.serves??"");if(be?.own===M){Gt(be,N.s,N.en,!0);continue}let ht=be?p.get(be.kid)??he(0):he(0),qt=N.g.kids.map(g);T.stays.push({cut:G(N.s),key:`${m.date}|stay|${M}|${N.s}`,x:Z.x+8,y:ye,w:Z.w-16,h:R,target:S(be?.id),color:ht,l1:be?`At ${be.title} with ${g(be.kid)}`:"Staying",l2:`until ${U(N.en)}`+(qt.length?` · ${qt.join(" and ")} too`:"")});continue}let q=N.legs[0],Q=N.legs[N.legs.length-1],ie=[];for(let be of N.legs)for(let ht of be.kids)ie.includes(ht)||ie.push(ht);let Re=Q.type==="drive"&&Q.to==="home",oe=qs(u,m,M,N.s),pe=Ws(N.legs,oe);T.trips.push({key:`${m.date}|trip|${M}|${N.s}`,x:Z.x+8,y:ye,w:Z.w-16,h:R,target:S(N.legs.find(be=>be.serves)?.serves),l1:q.type==="drive"&&q.from==="home"?`Leave ${U(N.s)}`:`From ${ts(u,q.from??q.place)} ${U(N.s)}`,l2:pe.join(" → "),show2:R>=36,l3:Re?`${oe.get("home")??"Home"} ${U(N.en)}`:"",show3:Re&&R>=62,stops:null,kids:ie.map(be=>(p.get(be)??he(0)).color),bad:N.legs.some(be=>be.overlaps_busy),aria:`${v(M)} drives ${pe.join(" to ")}, ${U(N.s)} to ${U(N.en)}`})}for(let N of ce.segments)if(!(!N.overlaps_busy||N.start==null||N.end==null))for(let ye of ce.busy){let R=Math.max(N.start,ye.start),q=Math.min(N.end,ye.end);q<=R||L(q)||T.overlaps.push({key:`${m.date}|overlap|${M}|${R}`,x:Z.x+6,y:z(R)-2,w:Z.w-12,h:Math.max(8,z(q)-z(R)+4)})}for(let N of m.events)if(N.own===M&&(!Pn.has(N.id)&&!L(Le(N)[1])&&Gt(N,...Le(N),!1),N.takes!=null&&N.attending!==!1&&!L(N.end))){let ye=z(N.start);T.windows.push({key:`${m.date}|window|${N.id}`,x:Z.x+4,y:ye,w:Z.w-8,h:Math.max(24,z(N.end)-ye),label:`${N.title} · any time ${U(N.start)}–${U(N.end)}`})}for(let N of ce.busy){if(N.event||N.end<=C||N.start>=j)continue;let ye=we(M,N),R=z(ye.start),q=z(ye.end);T.busy.push({key:`${m.date}|busy|${M}|${ye.start}`,x:Z.x+1,y:R,w:Z.w-2,h:q-R,labelY:8,label:nr(ye,!1)})}}let Ce=-1/0;for(let M=C;M<=j;M+=30)Te(M,!0)||T.grid.push({key:`${m.date}|grid|${M}`,y:z(M),strong:M%60===0}),(X.some(ce=>ce.from===M||ce.to===M)||M%60===0&&!Te(M,!1))&&z(M)-Ce>=22&&(T.hours.push({key:`${m.date}|hour|${M}`,y:z(M)-8,label:M%60===0?go(M):Ye(M)}),Ce=z(M));m.date===t.date&&t.minutes>C&&t.minutes<j&&(T.now={y:z(t.minutes),label:`Now ${U(t.minutes)}`}),E=z(j)+Fs;return}let _e=(b,$,D)=>{let C=m.rides.find(L=>L.kid===b&&L.serves.includes($)&&ue(L.start)<=D),j=C?m.drivers[C.driver]?.outings.find(L=>L.start!=null&&L.start<=ue(C.start)&&ue(C.start)<=ue(L.end,L.start)):void 0;return Math.min(D,j?.start??D)},ve=[];for(let b of d){let $=l.get(b);for(let D of ee.kids[b]?.items??[])if(D.start!=null){if(D.type==="act"){let C=k.get(D.event??"");if(!C)continue;ve.push({col:b,s:_e(b,C.id,D.start),h:me(C,$.w,b,D.clash),kind:"act",item:D})}else if(!m.rides[D.ride??-1]?.own){let C=m.rides[D.ride??-1],j=C?m.drivers[C.driver]?.outings.find(L=>L.start!=null&&L.start<=ue(C.start)&&ue(C.start)<=ue(L.end,L.start)):void 0;ve.push({col:b,s:j?.start??D.start,h:rd,kind:"along",item:D})}}}for(let b of h){let $=m.drivers[b];if(!$)continue;for(let C of $.busy)C.event||ve.push({col:b,s:C.start,h:32,kind:"busy",busy:we(b,C)});let D=l.get(b).w;for(let C of m.events)C.own!==b||!C.busy_only&&C.attending!==!1&&(C.takes==null||C.planned!=null)||ve.push({col:b,s:Le(C)[0],h:me(C,D-16,b,!1),kind:"own",event:C});for(let C of $.outings){if(C.start==null)continue;let j=ir(C).map(L=>ar(L,C.home));ve.push({col:b,s:C.start,h:pd([...j,...C.warn?[C.warn]:[]],D-16,lr(C.lead,Qs(C.lines,C.home),C.home),C.kids.length),kind:"out",out:C})}}ve.sort((b,$)=>b.s-$.s||c.indexOf(b.col)-c.indexOf($.col));let Se=new Map,qe=b=>{Se.clear();let $=[],D=new Map,C=J-Ks;for(let j=0;j<ve.length;){let L=j,G=C+Ks,X=-1/0;for(;L<ve.length&&ve[L].s===ve[j].s;L++){let Z=Se.get(ve[L].col);Z!=null&&(X=Math.max(X,Z+Us))}let z=b?.get(ve[j].s);z&&(G=Math.max(G,D.get(z.anchor)+z.at));let Te=X>G||!$.length;G=Math.max(G,X);let Ce=new Set,M=0;for(let Z=j;Z<L;Z++){let ce=ve[Z],st=Ce.has(ce.col)?Se.get(ce.col)+Us:G;Ce.add(ce.col),Se.set(ce.col,st+ce.h),M=Math.max(M,st+ce.h-G)}$.push({s:ve[j].s,pushed:Te,tall:M}),D.set(ve[j].s,G),C=G,j=L}return{rows:$,tops:D,end:Math.max(J,...Se.values())}},{rows:_,end:I}=qe(null),F=new Map;for(let b=0;b<_.length;){let $=b+1;for(;$<_.length&&!_[$].pushed;)$++;let D=$-b-1,C=j=>{for(let L=1;L<=D;L++)F.set(_[b+L].s,{anchor:_[b].s,at:Math.max(Ks*L,j*_[b].tall*L/(D+1))})};if(C(1),D&&qe(F).end>I+.01){let j=0,L=1;for(let G=0;G<8;G++){let X=(j+L)/2;C(X),qe(F).end>I+.01?L=X:j=X}C(j)}b=$}let V=qe(F).tops,se=[];for(let[b,$]of[...V].sort((D,C)=>D[1]-C[1])){let D={s:[b],want:$+Vs,y:$+Vs};for(let C=se.at(-1);C&&C.y+C.s.length*Gs>D.y;C=se.at(-1)){se.pop();let j=C.s.length,L=(C.want*j+D.want*D.s.length)/(j+D.s.length);D={s:[...C.s,...D.s],want:L,y:0},D.y=Math.max(J+Vs,L-(D.s.length-1)*Gs/2)}se.push(D)}for(let b of se)b.s.forEach(($,D)=>T.hours.push({key:`${m.date}|start|${$}`,y:b.y+D*Gs,label:Ye($)}));Se.clear();let de=[],Ee=b=>(b.kind==="busy"?b.busy.end:b.kind==="own"?Le(b.event)[1]:b.kind==="act"?k.get(b.item.event??"")?.end??0:0)>=1439;ve.forEach((b,$)=>{let D=Se.get(b.col),C=Math.max(D!=null?D+Us:J,V.get(b.s));Se.set(b.col,C+b.h),T.anchors.push({t:B+b.s,y:V.get(b.s)});let j=l.get(b.col);if(b.kind==="busy"){let L={key:`${m.date}|busy|${b.col}|${$}`,x:j.x+1,y:C,w:j.w-2,h:b.h,labelY:8,label:nr(b.busy,!0)};T.busy.push(L),Ee(b)&&de.push({col:b.col,box:L})}else if(b.kind==="out"){let L=b.out,G=Qs(L.lines,L.home),X=ir(L);T.trips.push({key:`${m.date}|trip|${b.col}|${$}`,x:j.x+8,y:C,w:j.w-16,h:b.h,target:S(L.target),l1:lr(L.lead,G,L.home),l2:"",show2:!1,l3:"",show3:!1,stops:[...X.map(z=>({text:ar(z,L.home),warn:!1})),...L.warn?[{text:L.warn,warn:!0}]:[]],kids:L.kids.map(z=>(p.get(z)??he(0)).color),bad:!!L.warn,aria:`${v(b.col)}: ${L.lead}. ${L.lines.join(". ")}${L.warn?`. ${L.warn}`:""}`})}else if(b.kind==="own"){let L=De(b.event,j.x+8,C,j.w-16,b.h,!1,!0,b.col);T.cards.push(L),Ee(b)&&de.push({col:b.col,box:L})}else if(b.kind==="act"){let L=k.get(b.item.event??""),G=De(L,j.x,C,j.w,b.h,b.item.clash,!0,b.col);T.cards.push(G),Ee(b)&&de.push({col:b.col,box:G})}else{let L=m.rides[b.item.ride??-1],G=Ws(Fe(L.index),qs(u,m,L.driver,L.start??void 0)),X=v(L.driver);T.rides.push({key:`${m.date}|ride|${L.index}`,x:j.x,y:C,w:j.w,h:b.h,target:Ge(L.index),l1:`${un} with ${X}`,l2:G.join(" → "),show2:!1,lines2:mr,dashed:!0,clash:b.item.clash,aria:`${g(b.col)} riding along with ${X}, ${U(ue(L.start))} to ${U(ue(L.end))}: ${G.join(" to ")}`})}});let Be=J;for(let b of Se.values())Be=Math.max(Be,b);for(let{col:b,box:$}of de)Se.get(b)===$.y+$.h&&($.h=Math.max($.h,Be-$.y));E=Be+Fs+6,T.anchors.push({t:B+1439,y:E})}),T.height=E,T}function fd(s,n,e,t){let o=[],i=(r,a)=>{r==null||a==null||o.push([r-er,Math.min(a,r+Fl)+tr],[Math.max(r,a-Ul)-er,a+tr])};for(let r of s.events)r.own?(i(...e(r)),r.takes!=null&&i(r.start,r.end)):i(r.arrive_by??r.start,r.end);for(let r of Object.values(s.kids))for(let a of r.items??[])i(a.start,a.end);for(let r of n){let a=s.drivers[r];if(a){for(let l of a.segments)l.type!=="home"&&i(l.start,l.end);for(let l of a.outings)i(l.start,l.end);for(let l of a.busy)i(l.start,l.end)}}return t!=null&&o.push([t-30,t+30]),o}function gd(s,n,e){let t=s.map(([l,d])=>[Math.max(n,l),Math.min(e,d)]).filter(([l,d])=>d>l).sort((l,d)=>l[0]-d[0]),o=[],i=n,r=(l,d)=>{let h=Math.ceil(l/30)*30,c=Math.floor(d/30)*30;c-h>=Hl&&o.push({from:h,to:c})},a=!1;for(let[l,d]of t)a&&l>i&&r(i,l),i=a?Math.max(i,d):d,a=!0;return o}function md(s,n,e){let t=s*Hs,o=e+s;for(let i of n){let r=i.to-i.from;o>=i.to?t-=r*Hs-Zo:o>i.from&&(t-=(o-i.from)*Hs-(o-i.from)/r*Zo)}return t}function bd(s){let n=Math.floor(s/60),e=s%60>=30;return`${n}${e?"½":""} hrs`}var vd=["","¼","½","¾"];function xt(s){return s.replace(/(\d+(?:\.\d+)?)\s*min\b/g,(n,e)=>{let t=Number(e);if(t>=59.5)return ut(t);let o=Math.round(t*4),i=Math.floor(o/4),r=vd[o%4];return`${i||!r?i:""}${r} min`})}function vr(s){let n=e=>e?{...e,text:xt(e.text)}:null;return{...s,days:s.days.map(e=>({...e,events:e.events.map(t=>({...t,lines:{drop:n(t.lines.drop),pick:n(t.lines.pick)}})),drivers:Object.fromEntries(Object.entries(e.drivers).map(([t,o])=>[t,{...o,outings:o.outings.map(i=>({...i,lines:i.lines.map(xt),warn:i.warn==null?i.warn:xt(i.warn)}))}])),issues:e.issues.map(t=>({...t,title:xt(t.title),body:xt(t.body),note:t.note==null?t.note:xt(t.note),...t.suggestions?{suggestions:t.suggestions.map(o=>({...o,note:xt(o.note)}))}:{}}))}))}}var os=7;function oi(s){return s.slice(0,os)}var yd=2,xd=48;function yr(s,n,e=xd){let t=[],o=new Set(ae(s)),i=$e(s).map(p=>xe(s,p)),r=i.length>1?i.slice(0,2):[i[0]??"Ava","Ben"],a=0,l=0,d=0,h=0,c=n.minutes+e*60;for(let p of s.outside?.feeds??[]){if(!p.waiting)continue;a++;let u=p.waiting_first;t.push({key:`outside-waiting|${p.id}`,tone:"unassigned",title:`${p.name} wants to add ${p.waiting} events`,body:`That’s more than it adds at once, so none are on your calendar yet${u?`. The first is ${u.title}, ${fe(u.date)}`:""}.`,target:null,suggestions:[{id:`outside|add|${p.id}`,label:"Add them",note:`All ${p.waiting} go on your calendar`},{id:`outside|notnow|${p.id}`,label:"Not now",note:"Stops asking about these"}]})}for(let p of s.days){let u=je(n.date,p.date);if(u>=os)break;let g=u===0?"":`${fe(p.date)} · `,v=new Map(p.events.map(y=>[y.id,y])),T=y=>y&&v.has(y)?{day:p.date,event:y}:null,E=(y,B)=>u*1440+(y??v.get(B??"")?.start??0)<c;for(let y of p.issues)if(y.level==="problem"){if(!E(y.at,y.event)){d++,y.kind==="unassigned"&&h++;continue}a++,y.kind==="unassigned"&&l++,t.push({key:`${p.date}|${y.key}`,tone:y.kind==="unassigned"?"unassigned":"problem",title:g+y.title,body:y.body,target:T(y.event),suggestions:(y.suggestions??[]).map(B=>({id:B.id,label:B.label,note:B.note}))})}if(p.clashes.forEach((y,B)=>{if(!E(y.a.start,y.a.event)){d++;return}a++;let W=v.get(y.a.event??""),ee=xe(s,y.kid),k=(x,A)=>{let P=T(A);return P?{text:x,target:P}:x},S=[];if(y.b.type==="act"){let x=v.get(y.b.event??"");W&&x&&(S=[k(W.title,W.id),` ${U(W.start)}–${U(W.end)} and `,k(x.title,x.id),` ${U(x.start)}–${U(x.end)} overlap.`])}else{let x=p.rides[y.b.ride??-1];W&&x&&(S=[`${ee} is in `,k(`${ge(s,x.driver)}’s car`,x.serves[0]),` ${U(ue(y.b.start))}–${U(ue(y.b.end))}, during `,k(W.title,W.id),"."])}t.push({key:`${p.date}|clash|${B}`,tone:"problem",title:`${g}${ee} is double-booked`,body:S.map(x=>typeof x=="string"?x:x.text).join(""),parts:S,target:null,suggestions:[]})}),u>=0&&u<yd)for(let y of p.issues)y.level!=="heads_up"||!E(y.at,y.event)||t.push({key:`${p.date}|${y.key}`,tone:"heads_up",title:g+y.title,body:y.body,target:T(y.event),suggestions:[]});for(let y of p.unplaced??[]){if(!E(y.at)){d++;continue}a++;let B=y.people.map(ee=>o.has(ee)?ge(s,ee):xe(s,ee)),W=y.from_notes?"The For line in its notes":"Its title";t.push({key:`${p.date}|unplaced|${y.id}`,tone:"problem",title:`${g}${U(y.at)} ${y.title}: ${xr(y).toLowerCase()}`,body:y.reason==="unknown"&&y.word?`${W} names “${y.word}”, who isn’t anyone in the family, so ${B.length?`it’s only in ${Nt(B)}’s lane`:"it isn’t on the board"}. Tap to pick who it’s for.`:`Its title doesn’t start with anyone’s name, so it isn’t on the board. Tap to pick who it’s for, or start the title in Google Calendar with a name, such as “${r[0]} Piano”.`,target:null,suggestions:[],pick:{day:p.date,id:y.id}})}let m=new Set;for(let y of p.events){let B=dn(s,y);if(!B||!B.gone&&!B.offer||m.has(y.event_id)||!E(y.start))continue;m.add(y.event_id),a++;let W=`${Bt(s,y)}’s ${y.title}`,ee=k=>`outside|${k}|${y.event_id}`;if(B.gone)t.push({key:`${p.date}|outside-gone|${y.event_id}`,tone:"unassigned",title:`${g}${B.feed_name} dropped ${W}`,body:"It isn’t on their calendar any more, so it may be cancelled. It’s still on yours.",target:T(y.id),suggestions:[{id:ee("remove"),label:"Remove it from ours",note:"Its rides go too"},{id:ee("keep"),label:"Keep it",note:"Stops asking"}]});else if(B.offer){let k=Jo(B.offer);t.push({key:`${p.date}|outside-offer|${y.event_id}`,tone:"unassigned",title:`${g}${B.feed_name} changed ${W}`,body:`They have it ${k||"somewhere new"}, but yours was changed too, so it was left as you had it.`,target:T(y.id),suggestions:[{id:ee("theirs"),label:"Use theirs",note:k?`Moves it to ${k}`:"Takes their change"},{id:ee("ours"),label:"Keep ours",note:`Stays at ${U(y.start)}`}]})}}for(let y of p.events)!y.problems.length||!E(y.start)||t.push({key:`${p.date}|notes|${y.id}`,tone:"heads_up",title:`${g}Check the notes on ${Bt(s,y)}’s ${y.title}`,body:`These lines couldn’t be read: ${y.problems.join("; ")}`,target:T(y.id),suggestions:[]})}return{items:t,problems:a,unassigned:l,later:d,laterUnassigned:h}}function xr(s){return s.reason==="unknown"&&s.word?`Who is “${s.word}”?`:"Who is this for?"}function wd(s,n,e,t,o=0){let i=new Set(ae(s)),r=g=>{let v=g[0];return v==null?null:i.has(v)?Ke:e.get(v)??null},a=[...(n.all_day??[]).map(g=>{let v=g.days>1?`Day ${g.day_number} of ${g.days}`:"";return{key:`${n.date}|allday|${g.id}`,title:g.stay?`🏨 ${g.title}`:g.title,note:g.stay?[Xl(s,g.people),v].filter(Boolean).join(" · "):v,color:r(g.people),cancelled:g.cancelled,warn:!1,pick:null,stay:g.stay&&!g.cancelled?g.id:null,canStay:!g.stay&&g.can_stay?g.id:null,notes:g.notes??""}}),...(n.unplaced??[]).map(g=>({key:`${n.date}|unplaced|${g.id}`,title:`${U(g.at)} ${g.title}`,note:xr(g),color:null,cancelled:!1,warn:!0,pick:g.id,stay:null,canStay:null,notes:g.notes??""})),...Yo(s,n,$e(s)).map(g=>({key:`${n.date}|outside|${g.feed}|${g.key}`,title:g.all_day?g.title:`${U(g.start)} ${g.title}`,note:Ot(s,g.feed),color:r(g.people),cancelled:!1,warn:!1,pick:null,stay:null,canStay:null,notes:"",outside:{feed:g.feed,key:g.key}}))];if(!a.length)return null;let l=Math.max(120,t-It),d=(g,v=7)=>30+v*g.title.length+(g.note?Math.min(v,5.6)*(g.note.length+2):0)+(g.notes?16:0)+(g.stay?12:0),h=0,c=0;for(;h<a.length&&c+d(a[h],6.4)<=o;)c+=d(a[h++],6.4);let p=0;c=0;for(let g of a.slice(h)){let v=Math.min(l,d(g));(!p||c+v>l)&&(p++,c=0),c+=v}let u=p?p*Gl+(p-1)*cr:0;return{key:`${n.date}|allday`,h:u,chips:a,inline:h}}function wr(s,n){let e=ke(s),t=null,o=i=>i.ahead>0?2:i.ongoing?1:0;for(let i of s.days){let r=je(n.date,i.date);if(!(r<0))for(let a of ae(s))for(let l of i.drivers[a]?.outings??[]){if(l.start==null)continue;let d=r*1440+l.start;if(r*1440+ue(l.end,l.start)<=n.minutes)continue;let c=d-n.minutes,p={driver:a,name:ge(s,a),date:i.date,ahead:r,start:l.start,inMinutes:c,ongoing:c<=0,lead:l.lead,stop:(l.lines[0]??"").replace(/\s+/g," ").trim(),kids:l.kids.map(u=>e.get(u)??he(0)),warn:l.warn,target:l.target&&i.events.some(u=>u.id===l.target)?{day:i.date,event:l.target}:null};(!t||o(p)<o(t)||o(p)===o(t)&&p.inMinutes<t.inMinutes)&&(t=p)}}return t}function li(s,n){return(s.points?.log??[]).filter(e=>e.by===n)}function kr(s,n){let e=[s.done_at?Ar(s.done_at,n.today,n.time_zone):""];return s.late&&e.push("late"),s.kid!==s.by&&(e.push(`from ${n.kids.find(t=>t.id===s.kid)?.name??"someone else"}`),!s.late&&!s.points&&e.push("a favor")),e.filter(Boolean).join(" · ")}function kt(s){return s.state==="done"||s.state==="late"||jt(s.state)}function jt(s){return s==="skipped"||s==="excused"}var Tr=780;function di(s,n){return!!s.for_day&&(s.shows_from??s.due)===n&&!!s.due&&s.due>n}function $d(s,n,e){return s.state==="open"&&di(s,n)&&e<Tr}function _r(s,n){return s.state==="open"&&!!s.for_day&&s.for_day===n}function Er(s,n){return s.chores.map(e=>$d(e,s.today,n)?{...e,state:"upcoming",shows_from:s.today}:n>=Tr&&_r(e,s.today)?{...e,state:"overdue"}:e)}function kd(s,n){return s.state==="overdue"&&s.for_day===n}function Cr(s){return s.state==="open"||s.state==="overdue"}function Pr(s,n){if(kt(s)||!s.open_to_others)return!1;let e=Date.parse(s.open_to_others);return!Number.isNaN(e)&&n>=e}function rs(s,n,e){if(s.state==="skipped")return"Skipped";if(s.state==="excused")return"Excused";if(kt(s)){let t=s.done_at?Ar(s.done_at,n,e):"";return s.state==="late"?`Done late${t?` · ${t}`:""}`:`Done${t?` ${t}`:""}`}if(s.state==="overdue")return s.missed>1?`Missed ${s.missed} times`:s.due?`Missed ${ri(s.due,n)}`:"Missed";if(s.state==="upcoming"){if(s.for_day)return`From 1 PM · for ${ri(s.for_day,n)}`;let t=s.shows_from??s.due;if(!s.due||!t||s.due<=t)return"";let o=je(n,s.due);return`By ${o===1?"tomorrow":o<7?fe(s.due):ai(s.due)}`}if(di(s,n))return`Tonight · for ${ri(s.for_day,n)}`;if(_r(s,n))return"For school today";if(s.due&&s.due>n){let t=je(n,s.due);return t===1?"By tomorrow":`By ${t<7?fe(s.due):ai(s.due)}`}return s.missed?`Today · missed ${s.missed===1?"once":`${s.missed} times`} before`:"Today"}function ri(s,n){let e=je(n,s);return e===0?"today":e===-1?"yesterday":e===1?"tomorrow":Math.abs(e)<7?fe(s):ai(s)}function ai(s){return pt(s)}function Ar(s,n,e){let t=new Date(s);if(Number.isNaN(t.getTime()))return"";let o=Td(e),i=o.day.format(t),r=o.time.format(t);return i===n?r:`${fe(i)} ${r}`}var $r=new Map;function Td(s){let n=$r.get(s);if(n)return n;let e=s;try{new Intl.DateTimeFormat("en-US",{timeZone:e})}catch{e=void 0}return n={day:new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"numeric",day:"numeric",timeZone:e}),time:new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:e})},$r.set(s,n),n}function Mr(s,n,e=1440){let t=Er(s,e).sort((o,i)=>o.order-i.order);return s.kids.map((o,i)=>{let r=t.filter(h=>h.kid===o.id),a=new Map;for(let h of r){if(h.state!=="upcoming")continue;let c=h.shows_from??h.due??s.today;a.set(c,[...a.get(c)??[],h])}let l=r.filter(h=>h.state==="overdue"),d=r.filter(h=>h.state==="open");return{kid:o.id,name:o.name,color:n?.get(o.id)??he(i),overdue:l,now:d,done:r.filter(kt),later:[...a.entries()].sort(([h],[c])=>h.localeCompare(c)).map(([h,c])=>({date:h,chores:c})),left:l.length+d.length}})}function Sr(s,n=1440){return Er(s,n).filter(e=>e.state==="overdue"&&!kd(e,s.today)||e.state==="open"&&(e.due==null||e.due<=s.today||di(e,s.today))).sort((e,t)=>e.state===t.state?e.order-t.order:e.state==="overdue"?-1:1)}function ci(s){return!s.chores.length&&!s.templates.length}var $t=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function fn(s){let n=s.trim();if(!n)return new Set([0,1,2,3,4,5,6]);let e=new Set;for(let t of n.split(",")){let[o,i]=t.split("-").map(r=>$t.indexOf(r.trim()));if(o===void 0||o<0||i!==void 0&&i<0)return null;if(i===void 0)e.add(o);else for(let r=0;r<=(i-o+7)%7;r++)e.add((o+r)%7)}return e}function hi(s){let n=[...new Set(s)].sort((t,o)=>t-o);if(n.length===0||n.length===7)return"";let e=[];for(let t of n){let o=e.at(-1);o&&o.at(-1)===t-1?o.push(t):e.push([t])}return e.flatMap(t=>t.length>=3?[`${$t[t[0]]}-${$t[t.at(-1)]}`]:t.map(o=>$t[o])).join(", ")}var Tt="none";function gn(s){return s==="daily"||s==="school"?"":"Any"}function Dr(s=[]){return{template:null,repeats:"daily",title:"",icon:null,details:"",who:s,take_turns:!1,days:"",every:1,paused:!1,night_before:!1,bring_only:!1,points:null,can_be_stolen:!0}}function Lr(s){let n=s.days??gn(s.repeats),e=s.repeats==="daily"&&n!=="";return{template:s.id,repeats:e?"weekly":s.repeats,title:s.title,icon:s.icon,details:s.details??"",who:[...s.who],take_turns:!!s.take_turns,days:n,every:!e&&s.every&&s.every>0?s.every:1,paused:s.paused,night_before:!!s.night_before,bring_only:!!s.bring_only,points:s.points??null,can_be_stolen:s.can_be_stolen!==!1}}function ui(s){return s.title.trim()?s.who.length?s.days===Tt?"Pick at least one day.":null:"Pick who does it.":"Give the chore a name."}function Rr(s){return{...s.template?{template:s.template}:{},repeats:s.repeats,title:s.title.trim(),icon:s.icon??"",details:s.details.trim(),who:s.who,take_turns:s.take_turns&&s.who.length>1,days:s.repeats==="daily"?"":s.days,every:s.repeats==="school"?1:s.every,paused:s.paused,...s.repeats==="school"?{night_before:s.night_before,bring_only:s.bring_only}:{},points:s.points,can_be_stolen:s.can_be_stolen}}function pi(s){let n=s%100;return n>=11&&n<=13?`${s}th`:`${s}${{1:"st",2:"nd",3:"rd"}[s%10]??"th"}`}function fi(s,n,e=1,t=!1,o=!1){if(s==="school"){let h=n.trim().replace(/-/g,"–"),c=o?h?`${h} Bring lunch days`:"Bring lunch days":h?`${h} school days`:"Every school day";return t?`${c}, the night before`:c}let i={daily:"day",weekly:"week",monthly:"month"}[s],r=e>1?`every ${e} ${i}s`:`each ${i}`,a=n.trim();if(s==="daily")return e>1?`Every ${e} days`:"Every day";if(s==="weekly"&&/^mon\s*-\s*sun$/i.test(a))return e>1?`Every day, every ${e} weeks`:"Every day";if(!a||a.toLowerCase()==="any")return`Sometime ${r}`;if(s==="weekly")return`${a.replace(/-/g,"–")} ${r}`;let d=`${a.split(",").map(h=>{let c=h.trim();return c.toLowerCase()==="last"?"the last day":/^\d+$/.test(c)?`the ${pi(Number(c))}`:`the ${c}`}).join(" and ")} ${r}`;return d[0].toUpperCase()+d.slice(1)}function gi(s,n,e=!1){let t=s.map(i=>n.find(r=>r.id===i)?.name??i);if(!t.length)return"Nobody yet";let o=t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`;return e&&t.length>1?`${o} take turns`:o}function mi(s){let n=s.indexOf(":"),e=n<0?s:s.slice(0,n),t=n<0?"":s.slice(n+1);switch(e){case"who":return t?`“${t}” isn’t one of the kids`:"Nobody is picked to do it";case"days":return`The days (“${t}”) couldn’t be read`;case"title":return"It has no name";case"every":return`“Every ${t}” couldn’t be read`;case"take_turns":return`“Take turns: ${t}” couldn’t be read`;default:return`The ${e.replace(/_/g," ")} line (“${t}”) couldn’t be read`}}function et(s){if(Number.isInteger(s))return String(s);let n=Math.trunc(s);return Math.abs(Math.abs(s-n)-.5)<1e-9?`${s<0?"-":""}${Math.abs(n)||""}½`:String(Math.round(s*10)/10)}function bi(s,n){return!!s?.points?.leaders.includes(n)}function Or(s){let n=/\d+/.exec(s)?.[0];return n?Math.min(1e3,Number(n.slice(0,5))):null}function _d(s){let n=Math.max(1,s.every??1),e=(s.days??gn(s.repeats)).trim(),t;return s.repeats==="daily"?t=7/n:s.repeats==="monthly"?t=12/52/n:s.repeats==="school"?t=e?fn(e)?.size??5:5:t=e===""||e.toLowerCase()==="any"?1/n:(fn(e)?.size??1)/n,s.take_turns&&s.who.length>1?t/s.who.length:t}function Ir(s,n,e=1){let t=Object.fromEntries(n.map(o=>[o,0]));for(let o of s){if(o.paused||o.problems.length)continue;let i=(o.points??e)*_d(o);for(let r of o.who)r in t&&(t[r]=t[r]+i)}for(let o of n)t[o]=Math.round(t[o]*2)/2;return t}function as(s,n){return`${s}|${n}`}function zt(s,n){let[e,t,o]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,o+n)).toISOString().slice(0,10)}function ls(s){let[n,e,t]=s.split("-").map(Number);return(new Date(Date.UTC(n,e-1,t)).getUTCDay()+6)%7}function Br(s,n){return s.days_off.find(e=>e.first<=n&&n<=e.last)??null}function Nr(s,n){return ls(n)<5&&!Br(s,n)}function mn(s,n,e=new Map){if(!Nr(s,n))return null;let t=as(s.id,n);if(e.has(t)){let i=e.get(t);return i?{lunch:i,picked:!0}:{lunch:s.default,picked:!1}}let o=s.picks[n];return o?{lunch:o,picked:!0}:{lunch:s.default,picked:!1}}function Ht(s,n){return Nr(s,n)?s.menus?.[n]??null:null}var Ed="From the school's menu feed.";function Cd(s){let n=s.split(`
`).map(e=>e.trim()).filter(e=>e&&e!==Ed);return n.length?n.join(`
`):null}function Ie(s){return s.slice(0,7)}var Pd=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric",timeZone:"UTC"});function ds(s){let[n,e]=s.split("-").map(Number);return Pd.format(new Date(Date.UTC(n,e-1,1)))}function vi(s,n=1){let[e,t]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1+n,1)).toISOString().slice(0,7)}function jr(s){let n=[];for(let e=Ie(s.first);e<=Ie(s.last);e=vi(e))n.push(e);return n}function zr(s,n,e,t=new Map){let o=`${e}-01`,i=zt(o,-ls(o)),r=[];for(;Ie(i)<=e;){let a=[];for(let l=0;l<5;l++){let d=zt(i,l),h=Ie(d)!==e,c=h?null:Br(n,d),p=h?null:mn(n,d,t);a.push({date:d,day:Number(d.slice(8)),outside:h,off:c?c.title:null,lunch:p?.lunch??null,picked:p?.picked??!1,menu:h?null:Ht(n,d)?.dish??null,sides:h?null:Cd(Ht(n,d)?.details??""),past:d<s.today,today:d===s.today})}a.some(l=>!l.outside)&&r.push(a),i=zt(i,7)}return r}function Hr(s){return s.replace(/no[\s-]+school/i,"").replace(/^[\s:–—\-()]+|[\s()]+$/g,"")||"No school"}function Fr(s,n=!1){let e=0,t=0;for(let o of s.flat())o.outside||o.past&&!n||!o.lunch||(o.lunch==="bring"?e++:t++);return{bring:e,buy:t}}function Ur(s,n,e,t=new Map){let o=e<780?0:1;for(let i=o;i<8;i++){let r=zt(n,i),a=mn(s,r,t);if(!a)continue;let l=je(n,r);return{lunch:a.lunch,when:l===0?"today":l===1?"tomorrow":fe(r),date:r,menu:Ht(s,r)?.dish??null}}return null}var Ad={timeline:"timeline",full:"timeline",compact:"compact"};function _t(s){let n=new URLSearchParams(s),e={},t=Ad[(n.get("view")??"").trim().toLowerCase()];t&&(e.view=t),["off","no","false","0"].includes((n.get("keyboard")??"").trim().toLowerCase())&&(e.keyboard=!1),(n.get("cursor")??"").trim().toLowerCase()==="show"&&(e.cursor="show");let o=(n.get("page")??"").trim().toLowerCase();return(o==="rides"||o==="chores"||o==="lunch")&&(e.page=o),["show","yes","on","true","1"].includes((n.get("past")??"").trim().toLowerCase())&&(e.past="show"),["off","no","false","0","hide"].includes((n.get("daypicker")??"").trim().toLowerCase())&&(e.daypicker=!1),e}var Md=["auth_callback","code","state"];function yi(s){let n=new URLSearchParams(s);for(let t of Md)n.delete(t);let e=n.toString();return e?`?${e}`:""}function xi(s,n=0){return s==null||!Number.isFinite(s)?n:s}function Sd(s,n){let e=n.takes!=null&&n.planned!=null?n.planned+n.takes:n.end;if(n.attending===!1)return n.end;for(let t of s.rides)t.serves.includes(n.id)&&t.end!=null&&(e=Math.max(e,t.end));for(let t of Object.values(s.drivers))for(let o of t.segments)o.type==="home"||o.end==null||(o.serves===n.id||o.event===n.id)&&(e=Math.max(e,o.end));return e}function Dd(s,n){let e=[],t=[],o=()=>{let i=t[t.length-1];i&&xi(i.end)>n&&e.push(...t),t=[]};for(let i of s){if(i.start==null||i.end==null)continue;if(i.type==="home"||i.type==="stay"){o(),i.end>n&&e.push(i);continue}let r=t[t.length-1];r&&r.end!==i.start&&o(),t.push(i)}return o(),e}function Ld(s,n){let e=new Set(s.events.filter(i=>Sd(s,i)<=n).map(i=>i.id)),t=i=>xi(s.rides[i??-1]?.end,-1)<=n,o=i=>i.type==="act"?e.has(i.event??""):t(i.ride);return{...s,events:s.events.filter(i=>!e.has(i.id)),kids:Object.fromEntries(Object.entries(s.kids).map(([i,r])=>[i,{...r,items:r.items.filter(a=>!o(a))}])),drivers:Object.fromEntries(Object.entries(s.drivers).map(([i,r])=>[i,{...r,segments:Dd(r.segments,n),outings:r.outings.filter(a=>a.start==null||xi(a.end,a.start)>n),busy:r.busy.filter(a=>a.end>n)}])),clashes:s.clashes.filter(i=>!o(i.a)&&!o(i.b)),issues:s.issues.filter(i=>!i.event||!e.has(i.event)),done:e.size,from:n}}function Wr(s,n){return{...s,whole_week:s.whole_week??s.days,days:s.days.filter(e=>e.date>=n.date).map(e=>e.date===n.date?Ld(e,n.minutes):e)}}var Kr=ft`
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
`;function Rd(s,n,e,t,o=14){let i=s.top-o-8,r=e.h-s.bottom-o-8,a=n.h<=i,l=n.h<=r,d=t?a||!l&&i>r:!l&&(a||i>r),h=d?s.top-o-n.h:s.bottom+o,c=Math.max(8,Math.min(h,e.h-8-n.h)),p=Math.max(8,Math.min(s.x-n.w/2,e.w-8-n.w));return{left:Math.round(p),top:Math.round(c),above:d}}function bn(s,n){for(let e of s.composedPath()){if(e===n)break;if(e instanceof HTMLElement&&e.dataset.note)return e}return null}var cs=class{constructor(n,e){this.tip=null;this.anchor=null;this.held=!1;this.hoverTimer=null;this.hideTimer=null;this.hoverAt={x:0,y:0};this.hoverEl=null;this.press=null;this.eatUntil=0;this.hide=()=>{this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting")),this.anchor=null,this.held=!1,this.tip?.classList.remove("on")};this.onHover=n=>{if(n.pointerType==="touch"||n.buttons)return;let e=n.composedPath().includes(this.host)?bn(n,this.host):null;if(!e){this.clearHover(),this.laterHide();return}if(e===this.anchor){this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null;return}if(this.hoverAt={x:n.clientX,y:n.clientY},this.hoverEl!==e){if(this.anchor&&!this.held){this.show(e,this.pointAt(this.hoverAt),!1);return}this.clearHover(),this.hoverEl=e,this.hoverTimer=setTimeout(()=>{this.hoverTimer=null,this.hoverEl===e&&e.isConnected&&this.show(e,this.pointAt(this.hoverAt),!1)},400)}};this.onLeave=n=>{n.pointerType!=="touch"&&(this.clearHover(),this.held||this.hide())};this.onDown=n=>{if(this.eatUntil=0,this.endPress(),this.anchor&&this.hide(),this.clearHover(),n.pointerType!=="touch"||!n.isPrimary)return;let e=bn(n,this.host);if(!e)return;let t={x:n.clientX,y:n.clientY},o=setTimeout(()=>{let i=this.press;!i||i.el!==e||!e.isConnected||(i.done=!0,this.show(e,{x:t.x,top:t.y,bottom:t.y},!0,36),this.held=!0)},500);this.press={id:n.pointerId,x:t.x,y:t.y,el:e,timer:o,done:!1}};this.onMove=n=>{let e=this.press;e&&n.pointerId===e.id&&!e.done&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&this.endPress()};this.onUp=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done&&(this.eatUntil=performance.now()+700),this.endPress())};this.onCancel=n=>{let e=this.press;!e||n.pointerId!==e.id||(e.done?(this.endPress(),this.hide()):this.endPress())};this.onClick=n=>{if(!this.eatUntil)return;let e=performance.now()<this.eatUntil;this.eatUntil=0,e&&(n.stopPropagation(),n.preventDefault())};this.onContextMenu=n=>{let e=n.pointerType==="touch";(this.press||this.held&&this.anchor||e&&bn(n,this.host))&&n.preventDefault()};this.onFocusIn=n=>{let e=bn(n,this.host);if(!e||!e.matches(":focus-visible"))return;let t=e.getBoundingClientRect();this.show(e,{x:t.left+Math.min(t.width/2,120),top:t.top,bottom:t.bottom},!1,8)};this.onFocusOut=n=>{this.anchor&&bn(n,this.host)===this.anchor&&!this.held&&this.hide()};this.onKey=n=>{n.key!=="Escape"||!this.anchor||(this.hide(),n.stopImmediatePropagation())};this.host=n,this.root=e}connect(){let n=this.host;window.addEventListener("pointermove",this.onHover,{passive:!0}),document.documentElement.addEventListener("pointerleave",this.onLeave),n.addEventListener("pointerdown",this.onDown,{capture:!0}),n.addEventListener("pointermove",this.onMove,{capture:!0,passive:!0}),n.addEventListener("pointerup",this.onUp,{capture:!0}),n.addEventListener("pointercancel",this.onCancel,{capture:!0}),n.addEventListener("click",this.onClick,{capture:!0}),n.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.addEventListener("wheel",this.hide,{passive:!0}),n.addEventListener("focusin",this.onFocusIn),n.addEventListener("focusout",this.onFocusOut),n.addEventListener("keydown",this.onKey,{capture:!0}),window.addEventListener("resize",this.hide),window.addEventListener("blur",this.hide)}disconnect(){let n=this.host;window.removeEventListener("pointermove",this.onHover),document.documentElement.removeEventListener("pointerleave",this.onLeave),n.removeEventListener("pointerdown",this.onDown,{capture:!0}),n.removeEventListener("pointermove",this.onMove,{capture:!0}),n.removeEventListener("pointerup",this.onUp,{capture:!0}),n.removeEventListener("pointercancel",this.onCancel,{capture:!0}),n.removeEventListener("click",this.onClick,{capture:!0}),n.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),n.removeEventListener("wheel",this.hide),n.removeEventListener("focusin",this.onFocusIn),n.removeEventListener("focusout",this.onFocusOut),n.removeEventListener("keydown",this.onKey,{capture:!0}),window.removeEventListener("resize",this.hide),window.removeEventListener("blur",this.hide),this.endPress(),this.hide()}get shown(){return this.anchor!==null}sync(){let n=this.anchor;n&&(!n.isConnected||!n.dataset.note?this.hide():this.tip&&this.tip.textContent!==n.dataset.note&&(this.tip.textContent=n.dataset.note))}ensureTip(){if(this.tip?.isConnected)return this.tip;let n=document.createElement("div");return n.className="note-tip",n.id="note-tip",n.setAttribute("role","tooltip"),this.root.appendChild(n),this.tip=n,n}show(n,e,t,o){let i=n.dataset.note;if(!i)return;this.clearHover(),this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=null,this.anchor&&this.anchor!==n&&(this.anchor.removeAttribute("aria-describedby"),this.anchor.classList.remove("noting"));let r=this.ensureTip();r.textContent=i,r.classList.remove("on"),r.style.left="0px",r.style.top="0px";let a={w:r.offsetWidth,h:r.offsetHeight},l={w:window.innerWidth,h:window.innerHeight},d=Rd(e,a,l,t,o);r.style.left=`${d.left}px`,r.style.top=`${d.top}px`,r.classList.toggle("above",d.above),r.classList.add("on"),n.setAttribute("aria-describedby",r.id),n.classList.add("noting"),this.anchor=n}clearHover(){this.hoverTimer&&clearTimeout(this.hoverTimer),this.hoverTimer=null,this.hoverEl=null}laterHide(){this.hideTimer||!this.anchor||this.held||(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}pointAt(n){return{x:n.x,top:n.y-4,bottom:n.y+10}}endPress(){this.press&&clearTimeout(this.press.timer),this.press=null}};(()=>{if(typeof document>"u")return;let s=null,n=new Map;fr((e,t)=>{let o=`${t}|${e}`,i=n.get(o);if(i!==void 0)return i;if(!s){if(!document.body)return null;s=document.createElement("span"),s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;white-space:pre;letter-spacing:normal;word-spacing:normal;text-transform:none;contain:layout style",document.body.appendChild(s)}return s.style.font=t,s.style.font?(s.style.fontVariantNumeric="tabular-nums",s.textContent=e,i=s.getBoundingClientRect().width,n.size>2e4&&n.clear(),n.set(o,i),i):null})})();var uh=6e3,ph=1800,Ra="mydashlight.rides.view",fh=1100,gh=440,mh=700,bh=3*6e4,vh=2e4,zi=1200,yh=450,xh=110;function wh(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{return"UTC"}}var ys=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`,Ea=le`<svg class="note-mark" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>`,$h=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/></svg>`,Ca=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 17.3V20h2.7l9.9-9.9-2.7-2.7zM19.7 7a1 1 0 0 0 0-1.4l-1.3-1.3a1 1 0 0 0-1.4 0l-1.2 1.2 2.7 2.7z"/></svg>`,kh=new URL("emoji.json",import.meta.url).href,Pa=["🛏️","🍽️","🧺","👕","🧹","🧽","🗑️","♻️","🐕","🐈","🐟","🌱","🪥","🛁","🧸","📚","🎒","🎻","🎹","🚗","🥪","💊"],Aa=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,Ma=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/></svg>`,Th=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>`,_h=le`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>`,xn={bring:"Bring",buy:"Buy"};function Eh(s,n){let e={daily:"day",weekly:"week",monthly:"month",school:"school day"}[s];return n<=1?e:`${e}s${s==="monthly"&&n===3?" (quarterly)":s==="monthly"&&n===12?" (yearly)":""}`}function Ae(s){let n=/\p{L}|\p{N}/u.exec(s);return n?n[0].toUpperCase():"?"}function Hi(s){return pt(s)}function Ch(s,n){return ii(s,n)||Ne(s).split(",")[0]}function Ph(s){let n=s.map(e=>`${e}’s`);return n.length<2?n[0]??"":`${n.slice(0,-1).join(", ")} or ${n[n.length-1]}`}function Ah(){try{return localStorage.getItem(Ra)==="timeline"?"timeline":"compact"}catch{return"compact"}}function Mh(s){try{localStorage.setItem(Ra,s)}catch{}}function $n(s,n){return ae(s).includes(n)?ge(s,n):xe(s,n)}function Sa(s,n,e){let t=n.map(i=>$n(s,i)),o=t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} & ${t[t.length-1]}`;return!o||e.toLowerCase().startsWith(`${o.toLowerCase()} `)?e:`${o} ${e}`}function Sh(s){let n=`${fe(s.first)} ${pt(s.first)}`;return s.all_day?s.last!==s.first?`${n} to ${fe(s.last)} ${pt(s.last)}`:`${n} · all day`:`${n} · ${U(s.start)}–${U(s.end)}`}function Dh(s,n){if(n.driver==="none")return{driver:"none",riders:[],backRiders:[]};let e=Oa(s,n),t=l=>(l??[]).filter(d=>n.people.includes(d)&&d!==e),o=t(n.ownWay),i=t(n.ownBack),r=n.people.find(l=>ae(s).includes(l));if(!e||e===r&&!o.length&&!i.length)return{driver:"",riders:[],backRiders:[]};let a=l=>n.people.filter(d=>d!==e&&!l.includes(d));return{driver:e,riders:a(o),backRiders:a(i)}}function Oa(s,n){if(n.driver==="none")return null;let e=ae(s).filter(o=>n.people.includes(o)),t=n.people.filter(o=>e.includes(o));return n.driver&&t.includes(n.driver)?n.driver:t[0]??null}function wn(s){return s.days.every(n=>!n.events.length)}var kn=class extends Oe{constructor(){super();this.flipUntil=0;this.stopWatching=null;this.resize=null;this.clockTimer=null;this.shineTimer=null;this.idleTimer=null;this.moreTimer=null;this.toastTimer=null;this.toastUndo=null;this.arriveTimer=null;this.leaveTimer=null;this.startsTimer=null;this.holdTimer=null;this.holdRepeat=null;this.held=!1;this.railTimer=null;this.touchedAt=-1/0;this.railHeld=!1;this.drag=null;this.eatClick=!1;this.noteTip=null;this.board=null;this.minuteKey="";this.watchedScroller=null;this.boardPlan=null;this.boardKey="";this.keepAt=null;this.urlView=_t(location.search).view;this.urlPage=_t(location.search).page;this.urlPast=_t(location.search).past;this.urlDayPicker=_t(location.search).daypicker;this.shownFor=null;this.firstWeekOnly=!0;this.stopChores=null;this.stopLunch=null;this.scrolledOnce=!1;this.onScroll=()=>{this.noteTip?.hide(),this.syncDay(),(this.railShown||performance.now()-this.touchedAt<800)&&this.showRail()};this.onTouched=()=>{this.touchedAt=performance.now()};this.touchListener={handleEvent:this.onTouched,passive:!0};this.onDown=e=>{if(this.onTouched(),e.pointerType==="touch"||e.button!==0)return;let t=e.currentTarget;this.drag={el:t,x:e.clientX,y:e.clientY,top:t.scrollTop,left:t.scrollLeft,moved:!1,id:e.pointerId}};this.onMove=e=>{let t=this.drag;if(!t)return;let o=e.clientX-t.x,i=e.clientY-t.y;if(!t.moved){if(Math.abs(o)+Math.abs(i)<6)return;t.moved=!0;try{t.el.setPointerCapture(t.id)}catch{}t.el.classList.add("dragging"),this.noteTip?.hide()}this.onTouched(),t.el.scrollTop=t.top-i,t.el.scrollLeft=t.left-o};this.onUp=()=>{let e=this.drag;this.drag=null,e&&(e.el.classList.remove("dragging"),e.moved&&(this.eatClick=!0,setTimeout(()=>{this.eatClick=!1},0)))};this.onClickCapture=e=>{this.eatClick&&(e.stopPropagation(),e.preventDefault(),this.eatClick=!1)};this.onActivity=()=>{this.kiosk&&(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.noteTip?.hide(),this.closeEditor(),this.sheet=!1,this.page!==(this.urlPage??"rides")&&this.setPage(this.urlPage??"rides"),this.daysWanted!==ze&&this.showDays(ze),this.urlView&&this.mode!==this.urlView?(this.mode=this.urlView,this.scrolledOnce=!1):this.scrollToNow()},bh))};this.onKey=e=>{e.key==="Escape"&&(this.choreEdit||this.whoFor||this.forPick||this.outsideAdd?this.closeChorePanels():this.sel?this.closeEditor():this.sheet=!1)};this.toggleMenu=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))};this.backend=null,this.kiosk=!1,this.showMenu=!1,this.plan=null,this.pinDay=null,this.railShown=!1,this.daysWanted=ze,this.away=null,this.error=null,this.problemOpen=!1,this.mode=this.urlView??Ah(),this.sel=null,this.sheet=!1,this.width=1600,this.boardWidth=1160,this.pending=null,this.toast=null,this.scope="this",this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},this.tick=0,this.page=this.urlPage??"rides",this.chores=void 0,this.choreDraft=new Map,this.pointsFlash=new Map,this.manage=!1,this.totals=!1,this.choreEdit=null,this.choreBusy=!1,this.iconMore=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.lunch=void 0,this.lunchDraft=new Map,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.menuEdit=null,this.forPick=null,this.outsideAdd=null,this.removeAllArmed=null}connectedCallback(){super.connectedCallback(),this.clockTimer=setInterval(()=>{let e=this.today(),t=`${e.date}|${e.minutes}`;t!==this.minuteKey&&(this.minuteKey=t,this.tick++)},5e3),this.shineTimer=setInterval(()=>this.shineLeaders(),uh),this.addEventListener("pointerdown",this.onActivity,{capture:!0}),this.addEventListener("keydown",this.onKey),this.noteTip??=new cs(this,this.renderRoot),this.noteTip.connect(),this.watchBackend()}disconnectedCallback(){super.disconnectedCallback(),this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.resize?.disconnect(),this.resize=null;for(let e of[this.idleTimer,this.toastTimer,this.arriveTimer,this.leaveTimer,this.startsTimer,this.railTimer,this.moreTimer])e&&clearTimeout(e);this.stopHold(),this.clockTimer&&clearInterval(this.clockTimer),this.shineTimer&&clearInterval(this.shineTimer),this.removeEventListener("pointerdown",this.onActivity,{capture:!0}),this.removeEventListener("keydown",this.onKey),this.noteTip?.disconnect()}willUpdate(e){e.has("backend")&&this.isConnected&&this.watchBackend()}firstUpdated(){this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.measure()}updated(){this.noteTip?.sync();let e=this.scroller;if(e!==this.watchedScroller&&this.resize&&(this.watchedScroller&&this.resize.unobserve(this.watchedScroller),e&&this.resize.observe(e),this.watchedScroller=e),!(!e||!this.board)){if(this.firstWeekOnly&&this.plan){let t=()=>{this.firstWeekOnly=!1,this.requestUpdate()};typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:500}):setTimeout(t,50)}if(!this.scrolledOnce&&this.plan){this.scrolledOnce=!0,this.scrollToNow();return}if(this.keepAt!=null){let t=this.keepAt;this.keepAt=null,this.scrollToTime(t)}else this.syncDay()}}watchBackend(){this.stopWatching?.(),this.stopWatching=null,this.stopChores?.(),this.stopChores=null,this.stopLunch?.(),this.stopLunch=null,this.backend&&(this.stopLunch=this.backend.watchLunch(e=>{if(this.lunch=e,e&&this.lunchDraft.size){let t=new Map(this.lunchDraft);for(let[o,i]of this.lunchDraft){let[r,a]=o.split("|"),l=e.kids.find(d=>d.id===r);(!l||(l.picks[a]??null)===i||!mn(l,a))&&t.delete(o)}this.lunchDraft=t}e===null&&this.page==="lunch"&&this.setPage("rides")}),this.stopChores=this.backend.watchChores(e=>{if(this.chores=e,e&&this.choreDraft.size){let t=new Map(this.choreDraft);for(let o of e.chores){let i=t.get(o.id);i===void 0||!Da(o,i)||(t.delete(o.id),i===!0&&o.earned&&this.flashPoints(o.id,o.earned))}for(let o of t.keys())e.chores.some(i=>i.id===o)||t.delete(o);this.choreDraft=t}}),this.stopWatching=this.backend.watch(e=>{this.plan=vr(e),this.error=null,this.moreTimer&&e.days.length>=this.daysWanted&&(clearTimeout(this.moreTimer),this.moreTimer=null),this.sel&&!this.findEvent(this.sel)&&this.closeEditor()},e=>{this.error=e}))}shineLeaders(){if(!(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches))for(let e of this.renderRoot.querySelectorAll(".leader .name"))e.animate?.([{backgroundPosition:"100% 0"},{backgroundPosition:"0 0"}],{duration:ph,easing:"ease-in-out"})}measure(){this.width=this.clientWidth||window.innerWidth;let e=this.scroller;e&&(this.boardWidth=e.clientWidth)}get scroller(){return this.renderRoot.querySelector(".scroller")}get wide(){if(this.width<fh)return!1;let e=this.plan;return!e||this.width-gh>=Zs($e(e).length,ae(e).length)}today(){return Jt(this.plan?.time_zone??wh())}shownPlan(){let e=this.plan;if(!e||this.urlPast==="show")return e;let t=this.today(),o=this.firstWeekOnly&&e.days.length>os,i=`${t.date}|${t.minutes}|${o}`;if(this.shownFor?.plan!==e||this.shownFor.key!==i){let r=Wr(e,t);this.shownFor={plan:e,key:i,shown:o?{...r,days:oi(r.days)}:r}}return this.shownFor.shown}currentBoard(){let e=this.shownPlan();if(!e)return null;let t=this.today(),o=`${this.mode}|${this.boardWidth}|${t.date}|${t.minutes}`;if(this.board==null||e!==this.boardPlan||o!==this.boardKey){let i=this.board,r=this.boardPlan;this.board=br(e,this.mode,this.boardWidth,t),this.boardPlan=e,this.boardKey=o,i&&r&&this.keepPlace(i,r,e)}return this.board}keepPlace(e,t,o){let i=this.scroller;if(!i||!this.scrolledOnce||this.keepAt!=null||e.mode!==this.mode||i.scrollTop<=0)return;let r=e.dayHeads.find(h=>h.date===this.pinDay)?.h??pn,a=ni(e,i.scrollTop+r+4),l=t.days[Math.floor(a/1440)]?.date,d=l?o.days.findIndex(h=>h.date===l):-1;d>=0&&(this.keepAt=d*1440+(a-Math.floor(a/1440)*1440))}dayIndexOf(e){return this.boardPlan?this.boardPlan.days.findIndex(t=>t.date===e):-1}scrollToTime(e,t,o=!1){let i=this.scroller;if(!i||!this.board)return;let r=this.topFor(e,t);Math.abs(i.scrollTop-r)>=2&&(o&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i.scrollTo({top:r,behavior:"smooth"}):i.scrollTop=r),this.syncDay()}topFor(e,t){let o=this.board,i=o.dayHeads.find(r=>r.date===t)?.y??0;return Math.max(i,pr(o,e)-dr(o,e)-4)}nowSpot(){let e=this.boardPlan;if(!e)return null;let t=this.today(),o=Math.max(0,this.dayIndexOf(t.date));return{t:o*1440+(this.mode==="timeline"&&o===this.dayIndexOf(t.date)?t.minutes-45:0),date:e.days[o]?.date}}scrollToNow(e=!1){let t=this.nowSpot();t&&this.scrollToTime(t.t,t.date,e)}goToDay(e,t=!1){let o=this.boardPlan;if(!o)return;let i=this.today();if(e===i.date){this.scrollToNow(t);return}let r=this.dayIndexOf(e),a=o.days[r];if(!a)return;let l=1/0;if(this.mode==="timeline"){for(let d of a.events)l=Math.min(l,d.arrive_by??d.start);for(let d of Object.values(a.drivers))for(let h of d.outings)h.start!=null&&(l=Math.min(l,h.start))}this.scrollToTime(r*1440+(Number.isFinite(l)?Math.max(0,l-30):0),e,t)}syncDay(){let e=this.scroller;if(!e||!this.board||!this.board.dayHeads.length)return;let t=e.scrollTop,o=this.board.dayHeads[0];for(let p of this.board.dayHeads)p.y<=t+1&&(o=p);this.pinDay!==o.date&&(this.pinDay=o.date);let i=this.board.dayHeads[this.board.dayHeads.indexOf(o)+1],r=i?Math.min(0,i.y-t-o.h):0,a=this.renderRoot.querySelector(".pinned"),l=`${r}px`;a&&a.style.getPropertyValue("--pin-push")!==l&&a.style.setProperty("--pin-push",l);let d=null,h=this.nowSpot(),c=this.today().date;if(h){let p=t-Math.min(this.topFor(h.t,h.date),e.scrollHeight-e.clientHeight),u=p>0?"up":"down";this.board.dayHeads.some(g=>g.date===c)&&o.date!==c?d=`${u}|Today`:this.mode==="timeline"&&Math.abs(p)>e.clientHeight*.6&&(d=`${u}|${o.date===c?"Now":"Today"}`)}this.away!==d&&(this.away=d)}showRail(e=2500){this.urlDayPicker!==!1&&(this.railShown||(this.railShown=!0),this.railTimer&&clearTimeout(this.railTimer),this.railTimer=setTimeout(()=>{this.railTimer=null,this.railHeld?this.showRail(e):this.railShown=!1},e))}tapHead(e){this.goToDay(e,!0),this.showRail(4e3)}setPage(e){e!==this.page&&(this.closeEditor(),this.closeChorePanels(),this.manage=!1,this.totals=!1,this.lunchMonth=null,this.lunchKid=null,this.menuMode=!1,this.page=e,e==="rides"&&(this.scrolledOnce=!1,this.firstWeekOnly=!0))}tapChore(e){if(!this.choreDone(e)&&!this.chores?.people?.length){this.toggleChore(e);return}this.closeEditor(),this.closeChorePanels(),this.whoFor=e}async toggleChore(e,t,o){if(!this.backend)return;this.whoFor=null,this.whoOthers=!1;let i=o!==void 0||!this.choreDone(e),r=new Map(this.choreDraft);r.set(e.id,o??i),this.choreDraft=r;try{await this.backend.setChoreDone(e.id,i,t&&t!==e.kid?t:void 0,o)}catch(a){let l=new Map(this.choreDraft);l.delete(e.id),this.choreDraft=l;let d=a instanceof re?a:new re("error",String(a));this.showToast(d.code==="preview"?d.message:`Couldn’t save that. ${d.message}`)}}flashPoints(e,t){this.pointsFlash=new Map(this.pointsFlash).set(e,t),window.setTimeout(()=>{if(this.pointsFlash.get(e)!==t)return;let o=new Map(this.pointsFlash);o.delete(e),this.pointsFlash=o},2600)}renderScore(e,t=!1){let o=this.chores?.points,i=o?.scores[e];if(!o||i===void 0)return w;let r=o.leaders.includes(e),a=et(i),l=t?o.possible?.[e]:void 0,d=`${a} ${i===1?"point":"points"}${l!==void 0?` out of ${et(l)}`:""} in the last ${o.days} days${r?", the most":""}`;return f`<span class="score ${r?"lead":""}" role="img" aria-label=${d} title=${d}
      >${r?"★ ":""}${a}${l!==void 0?f`<span class="out-of">/${et(l)}</span>`:w}</span
    >`}choreDone(e){let t=this.choreDraft.get(e.id);return t===void 0?kt(e):t!==!1}editMenu(e,t){let o=this.lunch?.kids??[],i=Ht(e,t),r=o.filter(a=>a.id===e.id||i&&Ht(a,t)?.dish===i.dish).map(a=>a.id);this.closePanel(),this.menuEdit={kid:e.id,date:t,dish:i?.dish??"",details:i?.details??"",kids:r,had:!!i,busy:!1}}async saveMenu(e=!1){let t=this.menuEdit;if(!(!t||!this.backend||!t.kids.length)){this.menuEdit={...t,busy:!0};try{await this.backend.setLunchMenu(t.kids,t.date,e?"":t.dish.trim(),e?"":t.details.trim()),this.menuEdit=null}catch(o){this.menuEdit={...t,busy:!1};let i=o instanceof re?o:new re("error",String(o));this.showToast(i.code==="preview"?i.message:`Couldn’t save that. ${i.message}`)}}}async saveLunch(e,t,o){if(!this.backend||!t.length)return;let i=new Map(this.lunchDraft);for(let r of t)i.set(as(e,r),o);this.lunchDraft=i;try{await this.backend.setLunch(e,t,o)}catch(r){let a=new Map(this.lunchDraft);for(let d of t)a.delete(as(e,d));this.lunchDraft=a;let l=r instanceof re?r:new re("error",String(r));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}editChore(e){this.closeEditor(),this.closeChorePanels();let t=this.chores?.kids[0]?.id;this.choreEdit=e?Lr(e):Dr(this.chores?.kids.length===1&&t?[t]:[])}closeChorePanels(){this.forPick=null,this.outsideAdd=null,this.menuEdit=null,this.choreEdit=null,this.choreBusy=!1,this.removeArmed=!1,this.whoFor=null,this.whoOthers=!1,this.iconMore=!1}toggleIconMore(){this.iconMore=!this.iconMore,this.iconMore&&Promise.resolve().then(()=>(_a(),Ta))}changeDraft(e){this.choreEdit&&(this.choreEdit={...this.choreEdit,...e},this.removeArmed=!1)}async saveChoreEdit(){let e=this.choreEdit;if(!(!e||!this.backend||ui(e))){this.choreBusy=!0;try{await this.backend.saveChoreTemplate(Rr(e)),this.closeChorePanels(),this.showToast(e.template?"Saved.":`Added. ${e.title.trim()} shows on the board in a moment.`)}catch(t){this.choreBusy=!1;let o=t instanceof re?t:new re("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t save that. ${o.message}`)}}}async removeChoreEdit(){let e=this.choreEdit;if(!(!e?.template||!this.backend)){if(!this.removeArmed){this.removeArmed=!0;return}this.choreBusy=!0;try{await this.backend.removeChoreTemplate(e.template),this.closeChorePanels(),this.showToast(`Removed ${e.title.trim()||"the chore"}.`)}catch(t){this.choreBusy=!1,this.removeArmed=!1;let o=t instanceof re?t:new re("error",String(t));this.showToast(o.code==="preview"?o.message:`Couldn’t remove that. ${o.message}`)}}}setMode(e){if(e===this.mode)return;let t=this.scroller,o=this.board?.dayHeads.find(i=>i.date===this.pinDay)?.h??pn;this.keepAt=t&&this.board?ni(this.board,t.scrollTop+o+4):null,this.mode=e,this.urlView||Mh(e)}findUnplaced(e,t){return this.plan?.days.find(o=>o.date===e)?.unplaced?.find(o=>o.id===t)??null}openForPick(e,t){let o=this.findUnplaced(e,t),i=this.plan;if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...$e(i),...ae(i)]);this.forPick={day:e,id:t,placed:!1,label:`${U(o.at)} ${o.title}`,recurring:!!o.recurring,word:o.reason==="unknown"?o.word:null,fromNotes:!!o.from_notes,people:o.people.filter(a=>r.has(a)),scope:"this",busy:!1}}openStayPick(e,t){let o=this.plan,i=o?.days.find(l=>l.date===e)?.all_day?.find(l=>l.id===t);if(!o||!i)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let r=new Set([...$e(o),...ae(o)]),a=l=>i.driver&&i.driver!=="none"?i.people.filter(d=>r.has(d)&&d!==i.driver&&!(l??[]).includes(d)):[];this.forPick={day:e,id:t,placed:!1,label:`🏨 ${i.title}`,recurring:!1,word:null,fromNotes:!!i.from_notes,people:i.people.filter(l=>r.has(l)),scope:"this",busy:!1,stay:!0,timed:!!i.timed,driver:i.driver==="none"||ae(o).includes(i.driver??"")?i.driver??"":"",ownWay:a(i.riders),ownBack:a(i.back_riders??i.riders),noAddress:!!i.no_address,maybe:!i.stay}}changeForPick(e,t,o){let i=e.who?.[o.event_id],r=i?.people??[o.own??o.kid];this.closeEditor(),this.forPick={day:t.date,id:o.id,placed:!0,label:`${U(o.start)} ${o.title}`,recurring:o.recurring,word:null,fromNotes:!!i?.from_notes,people:r,scope:"this",busy:!1}}openOutside(e,t,o){let i=this.plan,r=Zn(i,e,t,o);if(!i||!r)return;this.closeEditor(),this.closeChorePanels(),this.sheet=!1;let a=new Set([...$e(i),...ae(i)]);this.outsideAdd={day:e,feed:t,key:o,people:r.people.filter(l=>a.has(l)),name:null,every:!1,early:r.arrive_early??0,later:r.built_in??0,busy:!1}}async saveOutsideAdd(){let e=this.outsideAdd,t=this.plan,o=this.backend,i=e&&Zn(t,e.day,e.feed,e.key);if(!e||!t||!o||!i)return;let r=(e.name??Sa(t,e.people,i.title)).trim()||i.title;this.outsideAdd={...e,busy:!0};try{let a=await o.addOutside(e.feed,e.key,e.people,r,e.every&&i.alike>1,e.early,e.later);this.outsideAdd=null,this.showToast(a>1?`Added ${a} to your calendar. They show on the board in a moment.`:`Added. ${r} is on your calendar now.`)}catch(a){this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t add it. ${l.message}`)}}removeAllOutside(e){let t=this.backend,o=this.plan;if(!t||!o)return;if(this.removeAllArmed!==e){this.removeAllArmed=e;return}this.removeAllArmed=null;let i=Ot(o,e);this.save("removeAll",e,async()=>{let r=await t.removeOutside(e);this.closeEditor(),this.showToast(`Removed ${r===1?"1 event":`${r} events`} added from ${i}. They show dashed again, so you can add any back.`)})}renderOutsideAdd(e){let t=this.plan,o=Zn(t,e.day,e.feed,e.key),i=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">Add to our calendar</span></div>
          ${i}
        </div>
        <p class="field-hint">This event is sorted now: it’s on your calendar already, or the outside calendar dropped it.</p>`;let r=e.busy,a=g=>{this.outsideAdd&&(this.outsideAdd={...this.outsideAdd,...g})},l=g=>a({people:e.people.includes(g)?e.people.filter(v=>v!==g):[...e.people,g]}),d=ke(t),h=$e(t),c=Ot(t,o.feed),p=e.name??Sa(t,e.people,o.title),u=(g,v,T,E)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${T.color};--rgb:${T.rgb}"
      aria-pressed=${e.people.includes(g)?"true":"false"}
      ?disabled=${r}
      @click=${()=>l(g)}
    >
      <span class="avatar ${E?"driver":""}" aria-hidden="true">${Ae(v)}</span>${v}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${o.title}</span>
          <span class="ed-meta">${Sh(o)}${o.place?` · ${o.place}`:""}</span>
          <span class="ed-meta">From ${c} · not on your calendar</span>
        </div>
        ${i}
      </div>
      ${o.notes?f`<p class="field-hint outside-notes">${o.notes}</p>`:w}
      <div class="field">
        <span class="field-label">Who it’s for</span>
        <div role="group" aria-label="Who it’s for" class="who-chips">
          ${h.map(g=>u(g,xe(t,g),d.get(g)??he(0),!1))}
          ${ae(t).map(g=>u(g,ge(t,g),Ke,!0))}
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
      ${o.all_day?w:this.outsideTimes(o,e,a)}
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
          </div>`:w}
      <p class="field-hint">
        It goes on your calendar like any event${!o.all_day&&e.people.some(g=>h.includes(g))?", with rides planned":""}. If ${c} moves
        it, yours moves too. Its notes say <strong>From: ${c}</strong>.
      </p>
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!p.trim()} @click=${()=>void this.saveOutsideAdd()}>
          ${r?"Adding to Google Calendar…":e.every&&o.alike>1?`Add all ${o.alike} to our calendar`:"Add to our calendar"}
        </button>
      </div>
    `}outsideTimes(e,t,o){let i=(a,l,d,h,c,p)=>f`<div
      class="field arrive"
    >
      <span class="arrive-text">
        <span class="field-label">${a}</span>
        <span class="field-hint">${l}</span>
      </span>
      <span class="stepper">
        <button type="button" class="step" aria-label="Five minutes less" ?disabled=${t.busy||h<=0} @click=${()=>o({[c]:Math.max(0,h-5)})}>
          −
        </button>
        <span class="arrive-value">${U(d)}</span>
        <button type="button" class="step" aria-label="Five minutes more" ?disabled=${t.busy||h+5>p} @click=${()=>o({[c]:h+5})}>
          +
        </button>
      </span>
    </div>`,r=Math.max(0,e.end-e.start);return f`${i("Arrive",t.early?`${t.early} min early`:"on time",e.start-t.early,t.early,"early",180)}
    ${t.later||(e.built_in??0)?i("Actual start",t.later?Qt(t.later):"on time",e.start+t.later,t.later,"later",r):w}`}async saveForPick(e="save"){let t=this.forPick,o=this.plan,i=this.backend;if(!t||!o||!i||e==="save"&&!t.people.length)return;let r=e==="clear"?[]:t.people;this.forPick={...t,busy:!0};try{e==="notStay"?await i.setPeople(t.id,null,"this",void 0,!1):await i.setPeople(t.id,r,t.scope,t.stay&&t.timed&&e==="save"?Dh(o,t):void 0,t.maybe&&e==="save"?!0:void 0),this.forPick=null;let a=t.label.replace(/^\S+ /,""),l=r.map(h=>$n(o,h)),d=ae(o).filter(h=>r.includes(h));this.showToast(e==="notStay"?`Saved. ${a} isn’t a stay now.`:e==="clear"?`Saved. ${a} goes by the names in its title again.`:t.stay?`Saved. ${Nt(d.map(h=>ge(o,h)))}’s rides start from ${a} now.`:`Saved. ${a} is in ${Nt(l)}’s ${l.length>1?"lanes":"lane"} now.`,e==="notStay"?()=>void i.setPeople(t.id,null,"this",void 0,null).catch(h=>this.showToast(`Couldn’t undo that. ${String(h)}`)):null)}catch(a){this.forPick&&(this.forPick={...this.forPick,busy:!1});let l=a instanceof re?a:new re("error",String(a));this.showToast(l.code==="preview"?l.message:`Couldn’t save that. ${l.message}`)}}renderForPick(e){let t=this.plan,o=e.stay?t?.days.some(y=>y.date===e.day&&y.all_day?.some(B=>B.id===e.id&&(B.stay||B.can_stay))):e.placed?t?.days.some(y=>y.date===e.day&&y.events.some(B=>B.id===e.id)):!!this.findUnplaced(e.day,e.id),i=e.stay?"Who’s staying?":"Who is this for?",r=f`<button type="button" class="btn" ?disabled=${e.busy} @click=${()=>this.closeChorePanels()}>Cancel</button>`;if(!t||!o&&!e.busy)return f`<div class="ed-head">
          <div class="ed-titles"><span class="ed-title">${i}</span></div>
          ${r}
        </div>
        <p class="field-hint">This event is sorted now: someone changed it in Google Calendar, or it’s over.</p>`;let a=e.busy,l=y=>{this.forPick&&(this.forPick={...this.forPick,...y})},d=y=>l({people:e.people.includes(y)?e.people.filter(B=>B!==y):[...e.people,y]}),h=ke(t),c=$e(t),p=c.length>1&&c.every(y=>e.people.includes(y)),g=[...c,...ae(t)].filter(y=>e.people.includes(y)),v=g.map(y=>$n(t,y)),T=!!e.stay&&!g.some(y=>ae(t).includes(y)),E=v.length<2?v.join(""):`${v.slice(0,-1).join(", ")} & ${v[v.length-1]}`,m=(y,B,W,ee)=>f`<button
      type="button"
      class="who-chip"
      style="--c:${W.color};--rgb:${W.rgb}"
      aria-pressed=${e.people.includes(y)?"true":"false"}
      ?disabled=${a}
      @click=${()=>d(y)}
    >
      <span class="avatar ${ee?"driver":""}" aria-hidden="true">${Ae(B)}</span>${B}
    </button>`;return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${i}</span>
          <span class="ed-meta">${Ne(e.day)} · ${e.label}</span>
        </div>
        ${r}
      </div>
      ${e.word?f`<p class="field-hint">“${e.word}” isn’t anyone in the family. Pick who it’s for instead.</p>`:!e.stay&&!e.fromNotes&&e.people.length?f`<p class="field-hint">Guessed from the names at the start of the title.</p>`:w}
      ${e.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${e.scope==="this"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"this"})}>
                Just ${fe(e.day)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${e.scope==="series"?"true":"false"} ?disabled=${a} @click=${()=>l({scope:"series"})}>
                Every time
              </button>
            </div>
          </div>`:w}
      <div class="field">
        <span class="field-label">Kids</span>
        <div role="group" aria-label="Kids it’s for" class="who-chips">
          ${c.map(y=>m(y,xe(t,y),h.get(y)??he(0),!1))}
        </div>
        ${c.length>1?f`<button
              type="button"
              class="chip all-kids"
              aria-pressed=${p?"true":"false"}
              ?disabled=${a}
              @click=${()=>l({people:p?e.people.filter(y=>!c.includes(y)):[...c,...e.people.filter(y=>!c.includes(y))]})}
            >
              All the kids
            </button>`:w}
      </div>
      <div class="field">
        <span class="field-label">Parents</span>
        <div role="group" aria-label="Parents it’s for" class="who-chips">
          ${ae(t).map(y=>m(y,ge(t,y),Ke,!0))}
        </div>
      </div>
      ${e.stay&&e.timed&&!T?this.renderStayDrive(t,e,l):w}
      <p class="field-hint">
        ${e.stay?f`${e.timed?f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} while they’re there. Pick the kids
                  going too, so they’re in the car on the drive.`:f`Rides for the parents you pick start and end at ${e.label.replace(/^\S+ /,"")} on every day of the stay. The kids
                  go wherever their driver goes, so picking just the parents is enough.`}${g.length?f` Saved in the event’s notes as <strong>For: ${E}</strong>.`:w}`:g.length?f`Saved in the event’s notes as <strong>For: ${E}</strong>, so its title stays as it is. It shows in ${g.length>1?"their lanes":`${v[0]}’s lane`}${g.some(y=>c.includes(y))?", and rides are planned for the kids":""}.`:"Saved in the event’s notes, so its title stays as it is."}
      </p>
      ${e.fromNotes?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("clear")}>
            Go by the names in the title instead
          </button>`:w}
      ${e.stay&&!e.maybe?f`<button type="button" class="chip clear" ?disabled=${a} @click=${()=>void this.saveForPick("notStay")}>Not a stay</button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${a||!g.length||T} @click=${()=>void this.saveForPick()}>
          ${a?"Saving to Google Calendar…":T?"Pick a parent too":g.length?"Save":"Pick who it’s for"}
        </button>
      </div>
    `}renderStayDrive(e,t,o){let i=t.people.filter(c=>ae(e).includes(c)),r=Oa(e,t),a=t.people.filter(c=>c!==r),l=ke(e),d=$e(e),h=(c,p)=>{let u=t[p]??[],g=!d.includes(c),v=g?Ke:l.get(c)??he(0),T=$n(e,c);return f`<button
        type="button"
        class="who-chip"
        style="--c:${v.color};--rgb:${v.rgb}"
        aria-pressed=${u.includes(c)?"false":"true"}
        ?disabled=${t.busy}
        @click=${()=>o({[p]:u.includes(c)?u.filter(E=>E!==c):[...u,c]})}
      >
        <span class="avatar ${g?"driver":""}" aria-hidden="true">${Ae(T)}</span>${T}
      </button>`};return f`<div class="field">
        <span class="field-label">Drives there and back</span>
        <div role="group" aria-label="Who drives there and back" class="choices" style="grid-template-columns:repeat(${i.length+1},1fr)">
          ${i.map(c=>f`<button type="button" class="choice" aria-pressed=${r===c?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:c})}>
              ${ge(e,c)}
            </button>`)}
          <button type="button" class="choice" aria-pressed=${r===null?"true":"false"} ?disabled=${t.busy} @click=${()=>o({driver:"none"})}>
            No drive
          </button>
        </div>
      </div>
      ${r&&a.length?f`<div class="field">
              <span class="field-label">In the car there with ${ge(e,r)}</span>
              <div role="group" aria-label="Who rides there" class="who-chips">${a.map(c=>h(c,"ownWay"))}</div>
            </div>
            <div class="field">
              <span class="field-label">In the car back home</span>
              <div role="group" aria-label="Who rides back" class="who-chips">${a.map(c=>h(c,"ownBack"))}</div>
              <p class="field-hint">Anyone not in the car makes their own way, and the hotel is home for them while it lasts.</p>
            </div>`:w}
      ${t.noAddress?f`<p class="field-hint">Add the hotel’s address to the event for exact drive times.</p>`:w}`}renderForLine(e,t,o){let i=e.who?.[o.event_id];if(!i)return w;let r=ke(e);return f`<span class="ed-for"
      >${i.people.map(a=>{let l=r.get(a)??Ke,d=$n(e,a);return f`<span class="for-who" style="--c:${l.color};--rgb:${l.rgb}"
          ><span class="avatar ${r.has(a)?"":"driver"}" aria-hidden="true">${Ae(d)}</span>${d}</span
        >`})}${i.from_notes?"":f`<span class="for-guess">from the title</span>`}<button
        type="button"
        class="ed-for-change"
        @click=${()=>this.changeForPick(e,t,o)}
      >
        Change
      </button></span
    >`}findEvent(e){let t=this.plan?.days.find(i=>i.date===e.day),o=t?.events.find(i=>i.id===e.event);return t&&o?{day:t,event:o}:null}open(e,t=!1){e&&(this.flushArrive(),this.flushLeave(),this.flushStarts(),this.closeChorePanels(),this.sel=e,this.scope="this",this.removeAllArmed=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1},t&&this.reveal(e))}reveal(e){let t=this.findEvent(e),o=this.dayIndexOf(e.day);!t||o<0||this.scrollToTime(o*1440+Math.max(0,(t.event.arrive_by??t.event.start)-30),e.day)}closeEditor(){this.flushArrive(),this.flushLeave(),this.flushStarts(),this.sel=null,this.arriveDraft=void 0,this.leaveDraft=void 0,this.startsDraft=void 0,this.timesOpen={arrive:!1,leave:!1,starts:!1}}showToast(e,t=null){this.toast=e,this.toastUndo=t,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null,this.toastUndo=null},t?1e4:7e3)}undoToast(){let e=this.toastUndo;this.toast=null,this.toastUndo=null,this.toastTimer&&clearTimeout(this.toastTimer),e?.()}async save(e,t,o){if(!this.pending){this.pending={key:e,value:t};try{await o()}catch(i){let r=i instanceof re?i:new re("error",String(i));this.showToast(r.code==="preview"?r.message:`Couldn’t save that. ${r.message}`)}finally{this.pending=null}}}setRide(e,t,o,i){if(!this.backend)return;let r=this.backend;if(e.stay&&e.drop===e.pick&&i.includes(e.drop)){i.includes(o)?this.save("both",o,()=>r.setRide(e.id,"both",o,this.scope)):this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope,!1));return}this.save(`${t}`,o,()=>r.setRide(e.id,t,o,this.scope))}setAttending(e,t){if(!this.backend||e.attending!==!1===t)return;let o=this.backend,i=this.plan,r=!t&&i?hr(i,e):null;if(r&&i){let a=Bt(i,e),l=i.who?.[e.event_id]?.people??[],d=this.findAnyCopy(e,r);this.save("attending",t,async()=>{await o.setPeople(e.id,r,"this"),this.closeEditor(),this.showToast(`Saved. ${a} is off ${e.title} now.`,d?()=>void this.save("attending",!0,()=>o.setPeople(d,l,"this")):null)});return}this.save("attending",t,()=>o.setAttending(e.id,t,"this"))}findAnyCopy(e,t){return this.plan?.days.find(r=>r.events.some(a=>a.id===e.id))?.events.find(r=>r.event_id===e.event_id&&r.id!==e.id&&t.includes(r.own??r.kid))?.id??null}toggleStay(e,t,o){if(!this.backend)return;let i=this.backend;if(t&&(e.drop!==o||e.pick!==o)){this.save("stay",!0,()=>i.setRide(e.id,"both",o,this.scope,!0));return}this.save("stay",t,()=>i.setStay(e.id,t,this.scope))}toggleAlong(e,t,o="drop"){if(!this.backend)return;let i=this.backend,r=o==="pick"?e.pick_along??[]:e.along,a=r.includes(t)?r.filter(l=>l!==t):[...r,t];this.save(`along-${o}`,a,()=>i.setTakeAlong(e.id,a,this.scope,o))}setTakes(e,t){if(!this.backend||(e.takes??null)===t)return;let o=this.backend;this.save("takes",t,()=>o.setTakes(e.id,t,this.scope))}nudgeArrive(e,t){let i=((this.arriveDraft!==void 0?this.arriveDraft:e.arrive_by)??e.start)+t;this.arriveDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,arrive:!0},this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=setTimeout(()=>this.flushArrive(),zi)}clearArrive(){this.arriveDraft=null,this.timesOpen={...this.timesOpen,arrive:!1},this.flushArrive()}flushArrive(){this.arriveTimer&&clearTimeout(this.arriveTimer),this.arriveTimer=null;let e=this.arriveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||o.event.arrive_by===e){this.arriveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("arrive",e,()=>i.setArriveBy(r,e,a)).then(()=>{this.arriveDraft=void 0})}nudgeLeave(e,t){let o=this.leaveDraft!==void 0?this.leaveDraft:e.leave_by??null,i=Math.max(e.start+5,(o??e.end)+t);this.leaveDraft=i===e.end?null:i,this.timesOpen={...this.timesOpen,leave:!0},this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=setTimeout(()=>this.flushLeave(),zi)}clearLeave(){this.leaveDraft=null,this.timesOpen={...this.timesOpen,leave:!1},this.flushLeave()}flushLeave(){this.leaveTimer&&clearTimeout(this.leaveTimer),this.leaveTimer=null;let e=this.leaveDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.leave_by??null)===e){this.leaveDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("leave",e,()=>i.setLeaveBy(r,e,a)).then(()=>{this.leaveDraft=void 0})}nudgeStarts(e,t){let o=this.startsDraft!==void 0?this.startsDraft:e.actual_start??null,i=Math.min(e.end,(o??e.start)+t);this.startsDraft=i===e.start?null:i,this.timesOpen={...this.timesOpen,starts:!0},this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=setTimeout(()=>this.flushStarts(),zi)}clearStarts(){this.startsDraft=null,this.timesOpen={...this.timesOpen,starts:!1},this.flushStarts()}flushStarts(){this.startsTimer&&clearTimeout(this.startsTimer),this.startsTimer=null;let e=this.startsDraft,t=this.sel;if(e===void 0||!t||!this.backend)return;let o=this.findEvent(t);if(!o||(o.event.actual_start??null)===e){this.startsDraft=void 0;return}let i=this.backend,r=o.event.id,a=this.scope;this.save("starts",e,()=>i.setActualStart(r,e,a)).then(()=>{this.startsDraft=void 0})}startHold(e){this.stopHold(),this.held=!1,this.holdTimer=setTimeout(()=>{this.held=!0,e(),this.holdRepeat=setInterval(e,xh)},yh)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.holdRepeat&&clearInterval(this.holdRepeat),this.holdTimer=this.holdRepeat=null}tapStep(e){this.held?this.held=!1:e()}apply(e){if(!this.backend)return;let t=this.backend,o=/^outside\|(add|notnow)\|(.+)$/.exec(e);if(o){let[,r,a]=o;this.save(`fix|${e}`,e,async()=>{let l=await t.answerOutside(a,r==="add");this.showToast(r==="add"?`Added ${l} to your calendar.`:"OK. Those stay off your calendar.")});return}let i=/^outside\|(keep|remove|theirs|ours)\|(.+)$/.exec(e);if(i){let[,r,a]=i;this.save(`fix|${e}`,e,async()=>{await t.settleOutside(a,r),r==="remove"&&this.showToast("Removed from your calendar.")});return}this.save(`fix|${e}`,e,()=>t.applySuggestion(e))}render(){let e=this.plan,t=this.currentBoard(),o=this.shownPlan(),i=o?yr(o,this.today()):{items:[],problems:0,unassigned:0,later:0,laterUnassigned:0},r=this.wide,a=this.chores?Sr(this.chores,this.today().minutes).filter(p=>!this.choreDone(p)):[],l=this.forPick?this.renderForPick(this.forPick):this.outsideAdd?this.renderOutsideAdd(this.outsideAdd):this.menuEdit?this.renderMenuEditor(this.menuEdit):this.choreEdit?this.renderChoreEditor(this.choreEdit):this.whoFor?this.renderWhoDidIt(this.whoFor):null,d=this.forPick?"Who is this for?":this.outsideAdd?"Add to our calendar":this.menuEdit?"Lunch menu":this.choreEdit?this.choreEdit.template?"Change a chore":"Add a chore":this.whoFor?this.choreDone(this.whoFor)?"Done chore":"Who did it":this.sel?"Change this ride":"Needs attention",h=f`<aside class="panel" aria-label=${d}>
      ${l??(this.sel&&e?this.renderEditor(e):this.renderAttention(i,a))}
    </aside>`,c=this.page==="rides";return f`
      <div class="app ${r?"wide":this.width<mh?"narrow phone":"narrow"}">
        <div class="col">
          ${this.renderHeader(e,i,a.length)} ${c?this.renderBanner(e):w}
          <main>
            ${""}
            ${Ko(c?f`<section class="board-area" aria-label="Everyone’s week">
                  ${t&&e?wn(e)?this.renderQuiet(e):this.renderBoard(t):this.renderEmpty()}
                  ${t&&o&&!wn(o)?this.renderDayRail(o):w}
                  ${t&&this.away?this.renderBackToToday(this.away):w}
                </section>`:this.page==="lunch"?f`<section class="board-area chores-area" aria-label="Lunch">${this.renderLunch()}</section>`:f`<section class="board-area chores-area" aria-label="Chores">${this.renderChores()}</section>`)}
            ${!r&&(this.sheet||this.sel||this.choreEdit||this.whoFor||this.menuEdit||this.forPick||this.outsideAdd)?f`<div class="backdrop" @click=${()=>this.closePanel()}></div>
                  ${h}`:w}
          </main>
        </div>
        ${r?h:w}
        ${this.toast?f`<div class="toast" role="status">
              ${this.toast}${this.toastUndo?f`<button type="button" class="toast-undo" @click=${()=>this.undoToast()}>Undo</button>`:w}
            </div>`:w}
      </div>
    `}closePanel(){this.closeEditor(),this.closeChorePanels(),this.sheet=!1}renderHeader(e,t,o){let i=t.problems+o;this.tick;let r=this.today(),a="",l=null;if(e){let p=e.time_zone,u=`Plan from ${Cs(new Date(e.updated),new Date,p)}`;if(this.error){let g=["connection_lost","timeout","not_running"].includes(this.error.code);l={short:vo(this.error),detail:g?null:this.error.message,age:u}}else e.status&&!e.status.ok?l={...yo(e.status.error),age:u}:this.backend?.live||(a=`Updated ${Cs(new Date(e.updated),new Date,p)}`)}let d=(p,u,g)=>f`
      <button type="button" class="seg-btn" aria-pressed=${this.page===p?"true":"false"} @click=${()=>this.setPage(p)}>
        ${g}<span class="seg-label">${u}</span>
      </button>
    `,h=Ye(r.minutes),c=!!e&&wn(e);return f`
      <header>
        ${this.showMenu?f`<button type="button" class="icon-btn" aria-label="Open the Home Assistant menu" @click=${this.toggleMenu}>
              ${le`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>`}
            </button>`:w}
        <div class="titles">
          <h1 class="clock" aria-label=${`${Ne(r.date)}, ${h}`}>
            <span class="hm">${h.slice(0,-3)}</span><span class="ampm">${h.slice(-2)}</span>
          </h1>
          <p class="today-line">
            ${Ne(r.date)}${a?f`<span class="status"> · ${a}</span>`:w}
          </p>
        </div>
        ${e&&!c?this.renderNext(e,wr(e,r),t):w}
        <div class="controls">
          ${this.wide||c&&!o?w:f`<button type="button" class="attn-btn ${i?"has":""}" @click=${()=>{this.sheet=!0}}>
                <span class="attn-label">Needs attention</span> <span class="count">${i}</span>
              </button>`}
          <div role="group" aria-label="Page" class="seg pages">
            ${d("rides","Rides",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1.1-3H8.3zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`)}
            ${d("chores","Chores",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/></svg>`)}
            ${this.lunch===null?w:d("lunch","Lunch",le`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`)}
          </div>
        </div>
      </header>
      ${l?this.renderProblem(l):w}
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
      </div>`}let i;t.ongoing?i="On the road now":t.ahead===0?i=t.inMinutes<180?`Next trip · in ${ut(t.inMinutes)}`:"Next trip · later today":t.ahead===1?i="Next trip · tomorrow":i=`Next trip · ${Es(t.date,this.today().date)}`;let r=!t.ongoing&&t.ahead===0&&t.inMinutes<=30,a=f`
      <span class="next-eyebrow">${i}</span>
      <span class="next-main">
        <span class="avatar driver" aria-hidden="true">${Ae(t.name)}</span>
        <span class="next-lead">${t.name} · ${t.lead}</span>
        <span class="next-kids">${t.kids.map(d=>f`<span class="kid-dot" style="background:${d.color}"></span>`)}</span>
        ${t.warn?f`<span class="next-stop warn">${t.warn}</span>`:t.stop?f`<span class="next-stop">${t.stop}</span>`:w}
      </span>
    `,l=`next ${t.ongoing?"ongoing":r?"soon":""}`;return t.target?f`<button type="button" class=${l} @click=${()=>this.open(t.target)}>${a}</button>`:f`<div class=${l}>${a}</div>`}renderDayRail(e){if(this.urlDayPicker===!1||e.days.length<2)return w;let t=this.today().date,o=ke(e),i=this.railShown;return f`<div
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
        ${e.days.map(r=>{let a=si(r),l=r.events.length,d=r.events.slice(0,4).map(c=>c.own?Ke.color:o.get(c.kid)?.color??he(0).color),h=`${Ne(r.date)}: ${l?`${l} ${l===1?"activity":"activities"}`:"nothing planned"}${a?`, ${a} to sort out`:""}`;return f`<button
            type="button"
            class="rail-day ${r.date===t?"today":""} ${r.date===this.pinDay?"here":""}"
            aria-label=${h}
            aria-current=${r.date===this.pinDay?"date":"false"}
            @click=${()=>{this.goToDay(r.date,!0),this.showRail()}}
          >
            <span class="rd-wd">${r.date===t?"Today":fe(r.date)}</span>
            <span class="rd-num">${Number(r.date.slice(8))}</span>
            <span class="rd-dots" aria-hidden="true">
              ${d.length?d.map(c=>f`<span class="rd-dot" style="background:${c}"></span>`):f`<span class="rd-free">free</span>`}
            </span>
            ${a?f`<span class="rd-badge" aria-hidden="true">${a}</span>`:w}
          </button>`})}
      </nav>
    </div>`}renderBoardEnd(e,t){let o=this.plan?.days.length??0,i=o<this.daysWanted&&this.moreTimer!==null,r=o<Nn&&this.backend!==null;return f`<div class="board-end" style="top:${t+14}px">
      <span class="empty">That’s everything through ${e}.</span>
      ${r?f`<button type="button" class="more-days" ?disabled=${i} @click=${()=>this.showDays(o+xo)}>
            ${i?"Getting next week…":"Show next week"}
          </button>`:w}
    </div>`}showDays(e){let t=Math.min(Nn,Math.max(ze,e));this.moreTimer&&clearTimeout(this.moreTimer),this.moreTimer=null,this.daysWanted=t,this.backend?.showDays(t),!((this.plan?.days.length??0)>=t)&&(this.moreTimer=setTimeout(()=>{this.moreTimer=null,this.daysWanted=Math.max(ze,this.plan?.days.length??ze)},vh))}renderBackToToday(e){let[t,o]=e.split("|");return f`<button type="button" class="back-today" @click=${()=>this.scrollToNow(!0)}>
      ${le`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style=${t==="down"?"transform:rotate(180deg)":""}><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>`}
      <span>${o==="Now"?"Back to now":"Today"}</span>
    </button>`}renderQuiet(e){let t=$e(e),o=ae(e),i=ke(e),r=t.map(a=>xe(e,a));return f`<div class="quiet-week">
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
          When something lands on ${Ph(r)} Google calendar, it shows up here within a minute, with who’s driving and when
          to leave.
        </p>
      </div>
      <div class="qw-people">
        ${t.map(a=>{let l=i.get(a);return f`<div class="qw-person" style="--c:${l.color};--rgb:${l.rgb}">
            <span class="avatar" aria-hidden="true">${Ae(xe(e,a))}</span>
            <span class="qw-name">${xe(e,a)}</span>
            <span class="qw-sub">Free all week</span>
          </div>`})}
        ${o.map(a=>f`<div class="qw-person driver">
            <span class="avatar driver" aria-hidden="true">${Ae(ge(e,a))}</span>
            <span class="qw-name">${ge(e,a)}</span>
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
    </div>`:w}renderEmpty(){return this.error?f`<div class="empty-state">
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
          <span class="label">${e.label}</span>${e.tag?f`<span class="tag">${e.tag}</span>`:w}
        </button>
        <span class="sub ${e.warn?"warn":""}">${e.sub}</span>
        ${e.inline?f`<div class="dh-chips">${e.allDay.slice(0,e.inline).map(o=>this.renderStripChip(e,o,t))}</div>`:w}
      </div>
      ${e.allDay.length>e.inline?f`<div class="day-strip" style="padding-left:${It}px">
            ${e.allDay.slice(e.inline).map(o=>this.renderStripChip(e,o,t))}
          </div>`:w}`}renderStripChip(e,t,o){let i=f`<span class="strip-title">${t.title}</span>${t.note?f`<span class="strip-note">${t.note}</span>`:w}${t.notes?Ea:w}`,r=t.pick,a=t.stay??t.canStay,l=t.outside;return l?f`<button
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
        data-note=${t.notes||w}
        aria-label=${`${t.title}: ${t.note}. ${t.stay?"Pick who’s staying":"Staying here? Pick who"}`}
        @click=${()=>this.openStayPick(e.date,a)}
      >
        ${i}
      </button>`:r?f`<button
          type="button"
          class="strip-chip warn plain pick"
          tabindex=${o?-1:0}
          data-note=${t.notes||w}
          aria-label=${`${t.title}: ${t.note} Pick who it’s for`}
          @click=${()=>this.openForPick(e.date,r)}
        >
          ${i}
        </button>`:f`<span
          class="strip-chip ${t.warn?"warn":""} ${t.cancelled?"skipped":""} ${t.color?"":"plain"} ${t.notes?"noted":""}"
          style=${t.color?`--c:${t.color.color};--rgb:${t.color.rgb};--ink:${t.color.ink}`:""}
          tabindex=${t.notes&&!o?0:w}
          data-note=${t.notes||w}
          >${i}</span
        >`}renderBoard(e){let t=this.sel,o=t?this.findEvent(t):null,i=new Set(o?o.event.own?[o.event.id]:o.day.events.filter(u=>!u.own&&u.event_id===o.event.event_id).map(u=>u.id):[]),r=u=>!!u&&!!t&&u.day===t.day&&i.has(u.event),a=e.dayHeads.find(u=>u.date===this.pinDay)??e.dayHeads[0],l=e.width,d=e.dayHeads[e.dayHeads.length-1],h=Math.max(e.height+8,192),c=100,p=[...e.links.map(u=>({t:"link",x:u,z:u.layer??0})),...e.preps.map(u=>({t:"prep",x:u,z:u.layer??c-1})),...e.cards.map(u=>({t:"card",x:u,z:u.layer??c})),...e.rides.map(u=>({t:"ride",x:u,z:u.layer??c+1}))].sort((u,g)=>u.z-g.z);return f`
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
          ${e.columns.map(u=>f`<div class="col-head ${u.kind} ${bi(this.chores,u.id)?"leader":""}" style="left:${u.x}px;width:${u.w}px;--c:${u.dot};--rgb:${u.rgb}">
              <span class="avatar ${u.kind}" aria-hidden="true">${Ae(u.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${u.name}</span>${this.renderScore(u.id)}</span>
                <span class="sub-row"
                  ><span class="sub ${u.subWarn?"warn":""}">${u.sub}</span>${u.kind==="kid"?this.renderLunchChip(u.id,!0):w}</span
                >
              </span>
            </div>`)}
        </div>
        ${a?f`<div class="pinned" aria-hidden="true" style="width:${l}px;height:${a.h}px;margin-bottom:${-a.h}px">
              ${this.renderHead(a,!0)}
            </div>`:w}
        <div class="canvas" style="width:${l}px;height:${Math.max(e.height+400,600)}px">
          ${e.columns.map(u=>f`<div
                class="col-bg ${u.kind}"
                style="left:${u.x}px;width:${u.w}px;height:${h}px;--rgb:${u.rgb}"
              ></div>`)}
          <span class="sep" style="left:${e.sepX}px;height:${h}px"></span>
          ${d?this.renderBoardEnd(d.label,h):w}
          ${e.dayHeads.map(u=>f`<div class="day-head" style="top:${u.y}px;width:${l}px;height:${u.h}px">${this.renderHead(u)}</div>`)}
          ${e.empties.map(u=>f`<span class="empty" style="top:${u.y}px">${u.text}</span>`)}
          ${e.grid.map(u=>f`<div class="grid ${u.strong?"strong":""}" style="top:${u.y}px;width:${l-60}px"></div>`)}
          ${e.hours.map(u=>f`<span class="hour" style="top:${u.y}px">${u.label}</span>`)}
          ${He(e.bands,u=>u.key,u=>f`<div
                class="band"
                aria-hidden="true"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;background:rgba(${u.color.rgb},0.10);border-color:rgba(${u.color.rgb},0.45)"
              ></div>`)}
          ${He(e.busy,u=>u.key,u=>f`<div class="busy" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span style="top:${u.labelY}px">${u.label}</span>
              </div>`)}
          ${He(e.windows,u=>u.key,u=>f`<div class="window" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px">
                <span>${u.label}</span>
              </div>`)}
          ${He(p,u=>u.x.key,u=>{if(u.t==="link"){let m=u.x;return f`<div
                  class="link"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface)"
                ></div>`}if(u.t==="prep"){let m=u.x;return f`<div
                  class="prep"
                  aria-hidden="true"
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-color:${m.color.color};background:linear-gradient(rgba(${m.color.rgb},0.11), rgba(${m.color.rgb},0.11)), var(--surface);color:${m.color.ink}"
                >
                  ${m.label}
                </div>`}if(u.t==="ride"){let m=u.x;return f`<button
                  type="button"
                  class="ride ${m.dashed?"dashed":""} ${m.clash?"clash":""} ${m.h>=120?"tall":""}"
                  aria-label=${m.aria}
                  style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;padding-top:${3+(m.tuckTop??0)}px;padding-bottom:${3+(m.tuckBottom??0)}px"
                  @click=${()=>this.open(m.target)}
                >
                  <span class="l1">${m.l1}</span>${m.show2?f`<span class="l2" style="-webkit-line-clamp:${m.lines2}">${m.l2}</span>`:w}
                </button>`}let g=u.x,v=g.color,T=g.skipped?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.10) 0px, rgba(${v.rgb},0.10) 6px, transparent 6px, transparent 12px), var(--surface)`:g.stayed?`repeating-linear-gradient(135deg, rgba(${v.rgb},0.24) 0px, rgba(${v.rgb},0.24) 6px, rgba(${v.rgb},0.08) 6px, rgba(${v.rgb},0.08) 12px), var(--surface)`:`linear-gradient(rgba(${v.rgb},0.15), rgba(${v.rgb},0.15)), var(--surface)`,E=g.outside?g.event.outside:void 0;return f`<button
                type="button"
                class="card ${g.wrap?"wrap":""} ${r(g.target)?"sel":""} ${g.clash?"clash":""} ${g.skipped?"skipped":""} ${g.cut?"cut":""} ${g.event.notes?"noted":""} ${E?"outside":""}"
                aria-label=${E?`${g.aria}. From ${E.name}, not on your calendar. Tap to add it`:g.aria}
                data-note=${g.event.notes||w}
                style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;${E?"":`background:${T};`}border-color:${g.clash?"var(--bad)":`rgba(${v.rgb},${E?.6:.45})`};--c:${v.color};--rgb:${v.rgb};--ring:${v.color}"
                @click=${()=>E?this.openOutside(g.target.day,E.feed,E.key):this.open(g.target)}
              >
                ${g.event.notes?Ea:w}
                <span class="top">
                  <span class="title">${g.title}</span>
                  <span class="time">${g.time}${g.inline&&g.drop?f`<span class="line tone-${g.drop.tone} inline"> · ${g.drop.text}</span>`:w}</span>
                  ${g.showDrop&&g.drop&&!g.inline?f`<span class="line tone-${g.drop.tone}">${g.drop.text}</span>`:w}
                </span>
                ${g.showPick&&g.pick?f`<span class="line tone-${g.pick.tone}">${g.pick.text}</span>`:w}
                ${g.flag?f`<span class="line flag tone-${g.flag.tone}">${g.flag.text}</span>`:w}
              </button>`})}
          ${He(e.stays,u=>u.key,u=>f`<button
                type="button"
                class="stay ${u.cut?"cut":""}"
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px;border-color:${u.color.color};background:repeating-linear-gradient(135deg, rgba(${u.color.rgb},0.28) 0px, rgba(${u.color.rgb},0.28) 5px, #fff 5px, #fff 10px)"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1" style="color:${u.color.ink}">${u.l1}</span><span class="l2">${u.l2}</span>
              </button>`)}
          ${He(e.trips,u=>u.key,u=>f`<button
                type="button"
                class="trip ${u.bad?"bad":""} ${u.stops?"list":""} ${u.h>=120?"tall":""}"
                aria-label=${u.aria}
                style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"
                @click=${()=>this.open(u.target)}
              >
                <span class="l1">${u.l1}${u.kids.map(g=>f`<span class="kid-dot" style="background:${g}"></span>`)}</span>
                ${u.show2?f`<span class="l2">${u.l2}</span>`:w}
                ${u.stops?u.stops.map(g=>f`<span class="stop ${g.warn?"warn":""}">${g.text}</span>`):w}
                ${u.show3?f`<span class="l3">${u.l3}</span>`:w}
              </button>`)}
          ${He(e.overlaps,u=>u.key,u=>f`<div class="overlap" aria-hidden="true" style="left:${u.x}px;top:${u.y}px;width:${u.w}px;height:${u.h}px"></div>`)}
          ${He(e.marks,u=>u.key,u=>f`<span class="mark" style="left:${u.x}px;top:${u.y}px;${u.right?"transform:translateX(-100%)":""}">${u.text}</span>`)}
          ${He(e.folds,u=>u.key,u=>f`<div class="fold" style="top:${u.y}px;width:${l-60}px;height:${u.h}px" aria-hidden="true">
                ${Lh(l-60,u.h)}
              </div>
              <span class="fold-label" style="top:${u.y+u.h/2-9}px" title="${Ye(u.from)} to ${Ye(u.to)}">${u.label}</span>`)}
          ${e.now?f`<div class="now-line" aria-hidden="true" style="top:${e.now.y-1.5}px;width:${l-56}px"></div>
                <span class="now-label" aria-hidden="true" style="top:${e.now.y-9}px">${e.now.label}</span>`:w}
        </div>
      </div>
    `}renderAttention(e,t){let{items:o,problems:i,later:r}=e,a=this.plan,l=i+t.length,d=this.chores,h=!!d&&!ci(d);return f`
      <div class="panel-head">
        <h2>Needs attention</h2>
        <span class="count-pill ${l?"bad":"ok"}">${l}</span>
        ${this.wide?w:f`<button type="button" class="btn dark" @click=${()=>this.sheet=!1}>Done</button>`}
      </div>
      ${h?f`<h3 class="panel-section">Chores <span class="panel-sub">Overdue and due today</span></h3>
            ${t.length?f`<div class="attn-chores">${t.map(c=>this.renderChoreRow(c,!0))}</div>`:f`<p class="section-clear">All of today’s chores are done.</p>`}
            <h3 class="panel-section">Rides <span class="panel-sub">Next two days</span></h3>`:f`<p class="panel-sub">Rides in the next two days</p>`}
      ${a&&!i?f`<div class="all-clear">
            <span class="check" aria-hidden="true">${le`<svg width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`}</span>
            <span><strong>All clear</strong>${wn(a)?"Nothing needs you this week.":r?`Nothing for the next two days. ${r} more later this week, marked on the days above.`:"Every ride is covered and nobody is double-booked."}</span>
          </div>`:w}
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
              </div>`:w}
        </div>`)}
      ${this.wide&&a&&!wn(a)&&this.page==="rides"?this.renderLegend():w}
    `}kidColorOf(e){let t=this.plan?ke(this.plan).get(e):void 0;if(t)return t;let o=this.lunch?.kids.findIndex(i=>i.id===e)??-1;return he(Math.max(0,o))}renderLunchChip(e,t=!1){let o=this.lunch,i=o?.kids.find(h=>h.id===e);if(!o||!i)return w;this.tick;let r=this.today(),a=Ur(i,r.date,r.minutes,this.lunchDraft);if(!a)return w;let l=xn[a.lunch],d=`${l} lunch ${a.when}${a.menu?`: ${a.menu}`:""}`;return f`<span class="lunch-chip ${a.lunch} ${t?"small":""}" title=${d}
      >${a.lunch==="bring"?Aa:Ma}<span class="lunch-chip-text"
        >${l}${t?w:` ${a.when}`}${!t&&a.menu?f`<span class="lunch-chip-menu"> · ${a.menu}</span>`:w}</span
      ></span
    >`}renderLunch(){let e=this.lunch;if(e===void 0)return f`<div class="chores-message"><p>Loading lunches…</p></div>`;if(e===null)return f`<div class="chores-message">
        <h2>Lunches aren’t available right now</h2>
        <p>MyDashLight may be restarting. If this stays, check that MyDashLight is up to date in HACS.</p>
      </div>`;let t=jr(e),o=this.lunchMonth&&t.includes(this.lunchMonth)?this.lunchMonth:Ie(e.today),i=t.indexOf(o),r=h=>{let c=t[i+h];c&&(this.lunchMonth=c)},a=e.kids.some(h=>h.id===this.lunchKid)?this.lunchKid:null,l=a?e.kids.filter(h=>h.id===a):e.kids,d=e.status&&!e.status.ok?f`<p class="field-hint bad">Couldn’t read the calendars just now${e.status.error?`: ${e.status.error}`:""}. Showing the last read.</p>`:w;return f`<div class="chores-scroll lunch-page">
      <div class="chores-bar">
        <div class="month-nav" role="group" aria-label="Month">
          <button type="button" class="icon-btn" aria-label="Previous month" ?disabled=${i<=0} @click=${()=>r(-1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>`}
          </button>
          <h2 class="month-title">${ds(o)}</h2>
          <button type="button" class="icon-btn" aria-label="Next month" ?disabled=${i<0||i>=t.length-1} @click=${()=>r(1)}>
            ${le`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>`}
          </button>
        </div>
        <span class="chores-hint"
          >${this.menuMode?"Tap a day to add or change what’s served.":o<Ie(e.today)?"This month is over, so its lunches can’t be changed.":"Tap a day to switch between Buy and Bring. Tap a weekday to set the whole month."}</span
        >
        <button
          type="button"
          class="btn ${this.menuMode?"dark":""}"
          aria-pressed=${this.menuMode?"true":"false"}
          @click=${()=>{this.menuMode=!this.menuMode,this.menuEdit=null}}
        >
          ${this.menuMode?"Done":f`${Ca} Edit menus`}
        </button>
      </div>
      ${d}
      <div class="chore-cols lunch-cols ${a?"wide":""}" style="--n:${l.length}">
        ${He(e.kids,h=>h.id,h=>this.renderLunchCard(e,h,o,h.id===a,a!==null&&h.id!==a))}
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
    </div>`}renderLunchCard(e,t,o,i,r=!1){let a=this.kidColorOf(t.id),l=zr(e,t,o,this.lunchDraft),d=o<Ie(e.today),h=Fr(l,d),c=l.flat(),p=c.filter(E=>!E.outside&&!E.past&&E.lunch),u=t.days_off.filter(E=>Ie(E.first)<=o&&o<=Ie(E.last)),g=E=>p.filter(m=>ls(m.date)===E),v=E=>{let m=g(E);if(!m.length)return;let y=m.every(B=>B.lunch==="bring")?"buy":"bring";this.saveLunch(t.id,m.map(B=>B.date),y)},T=h.bring+h.buy?`${h.bring} Bring · ${h.buy} Buy${o===Ie(e.today)?" left this month":""}`:d?"No school days this month":"No school days left this month";return f`<section ?hidden=${r} class="chore-col lunch-card ${i?"wide":""}" style="--c:${a.color};--rgb:${a.rgb};--k:${a.ink}" aria-label=${`${t.name}’s lunches`}>
      <div class="chore-head">
        <span class="avatar" aria-hidden="true">${Ae(t.name)}</span>
        <span class="ch-text">
          <span class="name">${t.name}</span>
          <span class="sub">${T}</span>
        </span>
        <span class="lunch-actions">
          <span class="lunch-default">${xn[t.default]} unless picked</span>
          ${e.kids.length<2?w:f`<button
                type="button"
                class="btn lunch-expand"
                aria-label=${i?"Show everyone’s lunches":`Expand ${t.name}’s lunches to show each day’s whole menu`}
                @click=${()=>this.lunchKid=i?null:t.id}
              >
                ${i?_h:Th}${i?"Show everyone":"Expand to pick"}
              </button>`}
        </span>
      </div>
      ${t.menu_feed&&!t.menu_feed.ok?f`<p class="field-hint bad">Couldn’t read the school menu feed${t.menu_feed.error?`: ${t.menu_feed.error}`:""}.</p>`:w}
      <div class="lunch-grid ${d?"over":""}" role="grid" aria-label=${`${t.name}, ${ds(o)}`}>
        ${["Mon","Tue","Wed","Thu","Fri"].map((E,m)=>f`<button
            type="button"
            class="lunch-wd"
            ?disabled=${!g(m).length}
            aria-label=${`${g(m).every(y=>y.lunch==="bring")?"Buy":"Bring"} every ${E} left in ${ds(o)} for ${t.name}`}
            @click=${()=>v(m)}
          >
            ${E}
          </button>`)}
        ${c.map(E=>this.renderLunchCell(t,E,i))}
      </div>
      ${u.length?f`<p class="lunch-offs">
            No school:
            ${u.map(E=>{let m=E.first<`${o}-01`?`${o}-01`:E.first,y=Ie(E.last)>o?zt(`${vi(o)}-01`,-1):E.last;return`${m===y?Hi(m):`${Hi(m)}–${Hi(y)}`} ${Hr(E.title)}`}).join(" · ")}
          </p>`:w}
    </section>`}renderLunchCell(e,t,o=!1){if(t.outside)return f`<span class="lunch-day outside" aria-hidden="true"></span>`;if(t.off!==null||!t.lunch)return f`<span class="lunch-day off ${t.today?"today":""}" title=${t.off??""}>
        <span class="lunch-num">${t.day}</span><span class="lunch-word">No school</span>
      </span>`;let i=t.lunch,r=i==="buy"?"bring":"buy",a=t.menu?`, ${t.menu}`:"",l=this.menuMode,d=this.menuEdit?.date===t.date&&this.menuEdit.kids.includes(e.id),h=l?`${e.name}, ${Ne(t.date)}${a||", no menu yet"}. Tap to ${t.menu?"change":"add"} the menu.`:`${e.name}, ${Ne(t.date)}: ${xn[i]}${t.picked?"":" (not picked yet)"}${a}. Tap to ${xn[r]}.`;return f`<button
      type="button"
      class="lunch-day ${i} ${t.picked?"picked":"unpicked"} ${t.past?"past":""} ${t.today?"today":""} ${l?"editing":""} ${d?"sel":""}"
      ?disabled=${t.past&&!l}
      aria-label=${h}
      @click=${()=>l?this.editMenu(e,t.date):void this.saveLunch(e.id,[t.date],r)}
    >
      <span class="lunch-num">${t.day}</span>
      <span class="lunch-word">${i==="bring"?Aa:Ma}${xn[i]}</span>
      ${t.menu?f`<span class="lunch-menu">${t.menu}</span>${o&&t.sides?f`<span class="lunch-sides">${t.sides}</span>`:w}`:l?f`<span class="lunch-menu add">${ys} Menu</span>`:w}
    </button>`}renderChoreRow(e,t=!1){let o=this.chores,i=this.choreDone(e),r=o.kids.findIndex(B=>B.id===e.kid),a=(this.plan?ke(this.plan).get(e.kid):void 0)??he(Math.max(0,r)),l=o.kids[r]?.name??"",d=this.choreDraft.get(e.id),h=d===void 0||Da(e,d)?e:{...e,state:d===!1?"open":d===!0?"done":d,done_at:d===!1?null:new Date().toISOString()},c=i&&h.done_by&&h.done_by!==e.kid?o.people?.find(B=>B.id===h.done_by)?.name??h.done_by_name??null:null,p=`${rs(h,o.today,o.time_zone)}${c?` · by ${c}`:""}`,u=i||Cr(e),g=i?this.pointsFlash.get(e.id):void 0,v=!i&&Pr(e,Date.now()),T=`${t?`${l}: `:""}${e.title}. ${p?`${p}. `:""}${v?"Up for grabs. ":""}${g?`Earned ${et(g)}. `:""}${i?"Done.":"Tap when it’s done."}`,E=f`<span class="box" aria-hidden="true"
        >${i?le`<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d=${jt(h.state)?"M6 12h12":"M5 12.5l4.5 4.5L19 7.5"}/></svg>`:w}</span
      >
      ${e.icon?f`<span class="chore-icon" aria-hidden="true">${e.icon}</span>`:w}
      <span class="chore-text">
        <span class="chore-title">${t?f`<span class="chore-kid">${l}</span> · `:w}${e.title}</span>
        ${p||v?f`<span class="chore-note">${p}${v?f`<span class="grabs">${p?" · ":""}up for grabs</span>`:w}</span>`:w}
      </span>
      ${g?f`<span class="pts-flash" aria-hidden="true">+${et(g)}</span>`:w}`,m=`chore ${i?"done":""} ${jt(h.state)?"skipped":""} ${e.state==="overdue"&&!i?"overdue":""} ${u?"":"later"}`,y=`--c:${a.color};--rgb:${a.rgb};--k:${a.ink}`;return u?f`<button type="button" class=${m} style=${y} aria-pressed=${i?"true":"false"} aria-label=${T} @click=${()=>this.tapChore(e)}>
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
      </div>`;if(this.manage)return this.renderManage(e);if(ci(e))return f`<div class="chores-message">
        <h2>No chores yet</h2>
        <p>Add the first one here: give it a name, pick who does it and which days.</p>
        <button type="button" class="btn dark big-btn" @click=${()=>this.editChore(null)}>${ys} Add a chore</button>
        <p class="message-aside">
          Or add a task to the Google Tasks list <strong>Chore seeds</strong>. It shows here to be set up.
        </p>
      </div>`;let t=e.templates.filter(r=>r.problems.length),o=t.length?f`<section class="setup" aria-label="Chores to set up">
          <h3 class="chore-group setup-head">${t.length===1?"1 chore needs setting up":`${t.length} chores need setting up`}</h3>
          <div class="setup-list">${t.map(r=>this.renderTemplateRow(r))}</div>
        </section>`:w;this.tick;let i=Mr(e,this.plan?ke(this.plan):void 0,this.today().minutes);return f`<div class="chores-scroll">
      <div class="chores-bar">
        <span class="chores-hint">${this.totals?`Points from the last ${e.points?.days??7} days, out of what each kid’s own chores were worth.`:"Tap a chore when it’s done."}</span>
        ${e.points?f`<button type="button" class="btn ${this.totals?"dark":""}" aria-pressed=${this.totals?"true":"false"} @click=${()=>{this.closeChorePanels(),this.flipUntil=Date.now()+400,this.totals=!this.totals}}>${this.totals?"Back to chores":f`${$h} Points this week`}</button>`:w}
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ys} Add a chore</button>
        <button type="button" class="btn" @click=${()=>{this.closeChorePanels(),this.manage=!0}}>${Ca} Manage chores</button>
      </div>
      ${o}
      <div class="chore-cols ${Date.now()<this.flipUntil?"flip":""}" style="--n:${i.length}">
        ${i.map(r=>{let a=r.overdue.filter(l=>!this.choreDone(l)).length+r.now.filter(l=>!this.choreDone(l)).length;return f`<section class="chore-col ${bi(e,r.kid)?"leader":""}" style="--c:${r.color.color};--rgb:${r.color.rgb};--k:${r.color.ink}" aria-label=${`${r.name}’s chores`}>
            <div class="chore-head">
              <span class="avatar" aria-hidden="true">${Ae(r.name)}</span>
              <span class="ch-text">
                <span class="name-row"><span class="name">${r.name}</span>${this.renderScore(r.kid,this.totals)}</span>
                <span class="sub-row"
                  ><span class="sub">${this.totals?Rh(li(e,r.kid).length):a?`${a} to do`:r.done.length?"All done for now":"Nothing to do now"}</span
                  >${this.renderLunchChip(r.kid)}</span
                >
              </span>
            </div>
            ${this.totals?this.renderPointsLog(e,r.kid):this.renderChoreList(e,r)}
          </section>`})}
      </div>
    </div>`}renderChoreList(e,t){return f`<div class="chore-list">
            ${t.overdue.length?f`<h3 class="chore-group overdue">Missed</h3>
                  ${t.overdue.map(o=>this.renderChoreRow(o))}`:w}
            ${t.now.length?f`<h3 class="chore-group">To do</h3>
                  ${t.now.map(o=>this.renderChoreRow(o))}`:w}
            ${t.done.length?f`<h3 class="chore-group">Done</h3>
                  ${t.done.map(o=>this.renderChoreRow(o))}`:w}
            ${t.later.map(o=>f`<h3 class="chore-group">${o.date===e.today?"Later today":Ch(o.date,e.today)}</h3>
                ${o.chores.map(i=>this.renderChoreRow(i))}`)}
            ${!t.overdue.length&&!t.now.length&&!t.done.length&&!t.later.length?f`<p class="chore-none">No chores this week.</p>`:w}
          </div>`}renderPointsLog(e,t){let o=li(e,t);return f`<div class="points-log">
      ${o.length?o.map(i=>f`<div class="log-row ${i.points?"":"nothing"}">
              ${i.icon?f`<span class="chore-icon" aria-hidden="true">${i.icon}</span>`:f`<span class="chore-icon"></span>`}
              <span class="chore-text">
                <span class="chore-title">${i.title}</span>
                <span class="chore-note">${kr(i,e)}</span>
              </span>
              <span class="log-pts">${i.points?`+${et(i.points)}`:"0"}</span>
            </div>`):f`<p class="chore-none">No chores done in the last ${e.points?.days??7} days.</p>`}
    </div>`}renderWeeklyPoints(e){let t=Ir(e.templates,e.kids.map(i=>i.id),e.points?.default??1),o=this.plan?ke(this.plan):void 0;return f`<section class="week-points" aria-label="Points a week">
      <span class="week-points-label">Points available per week</span>
      ${e.kids.map((i,r)=>{let a=o?.get(i.id)??he(r);return f`<span class="week-kid" style="--c:${a.color};--rgb:${a.rgb}"
          ><span class="avatar" aria-hidden="true">${Ae(i.name)}</span>${i.name} <strong>${et(t[i.id]??0)}</strong></span
        >`})}
    </section>`}renderTemplateRow(e){let t=this.chores,o=t.kids,i=this.plan?ke(this.plan):void 0,r=this.choreEdit?.template===e.id,a=e.problems.length?f`<span class="tmpl-note bad">${e.problems.map(mi).join(" · ")} · tap to set up</span>`:f`<span class="tmpl-note">${gi(e.who,o,e.take_turns)} · ${fi(e.repeats,e.days??"",e.every??1,!!e.night_before,!!e.bring_only)}${t.points?` · ${La(e.points??t.points.default)}`:""}${e.can_be_stolen===!1?" · only theirs":""}</span>`;return f`<button type="button" class="tmpl ${e.problems.length?"needs":""} ${e.paused?"paused":""} ${r?"sel":""}" @click=${()=>this.editChore(e)}>
      <span class="tmpl-icon" aria-hidden="true">${e.icon??"•"}</span>
      <span class="chore-text">
        <span class="chore-title">${e.title||"(no name)"}${e.paused?f` <span class="tag-paused">Paused</span>`:w}</span>
        ${a}
      </span>
      <span class="tmpl-dots" aria-hidden="true">
        ${e.who.map(l=>{let d=o.findIndex(c=>c.id===l),h=i?.get(l)??he(Math.max(0,d));return f`<span class="kid-dot" style="background:${h.color}"></span>`})}
      </span>
    </button>`}renderManage(e){let t=[["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["school","School days"]];return f`<div class="chores-scroll">
      <div class="chores-bar">
        <h2 class="manage-title">Manage chores</h2>
        <button type="button" class="btn" @click=${()=>this.editChore(null)}>${ys} Add a chore</button>
        <button type="button" class="btn dark" @click=${()=>{this.closeChorePanels(),this.manage=!1}}>Done</button>
      </div>
      ${e.points&&e.templates.length?this.renderWeeklyPoints(e):w}
      ${e.templates.length?t.map(([o,i])=>{let r=e.templates.filter(a=>a.repeats===o);return r.length?f`<section class="manage-group" aria-label=${i}>
                  <h3 class="chore-group">${i}</h3>
                  <div class="tmpl-list">${r.map(a=>this.renderTemplateRow(a))}</div>
                </section>`:w}):f`<p class="chore-none">No chores yet. Tap <strong>Add a chore</strong> to make the first one.</p>`}
      <p class="message-aside">
        Chores are kept in Google Tasks, on the list <strong>Chore seeds</strong>. A task added there by hand shows up
        here to be set up.
      </p>
    </div>`}renderChoreEditor(e){let t=this.chores;if(!t)return f``;let o=t.kids,i=this.plan?ke(this.plan):void 0,r=this.choreBusy,a=e.template?t.templates.find(v=>v.id===e.template):void 0,l=ui(e),d=(a?.problems??[]).filter(v=>v!=="who:"),h=(v,T,E,m=!1)=>f`<button type="button" class="choice ${m?"wide":""}" aria-pressed=${v?"true":"false"} ?disabled=${r} @click=${E}>${T}</button>`,c=(v,T,E,m)=>f`<button type="button" class="chip" aria-pressed=${v?"true":"false"} aria-label=${m??w} ?disabled=${r} @click=${E}>${T}</button>`,p=v=>{v!==e.repeats&&this.changeDraft({repeats:v,days:a&&a.repeats===v?a.days??gn(v):gn(v)})},u=v=>{let T=e.who.includes(v)?e.who.filter(E=>E!==v):o.filter(E=>E.id===v||e.who.includes(E.id)).map(E=>E.id);this.changeDraft({who:T})},g;if(e.repeats==="school"){let v=e.days===Tt?new Set:e.days===""?new Set([0,1,2,3,4]):fn(e.days)??new Set,T=E=>{let m=new Set(v);m.has(E)?m.delete(E):m.add(E),this.changeDraft({days:m.size===5?"":m.size?hi(m):Tt})};g=f`<div class="field">
          <span class="field-label">Which school days</span>
          <div role="group" aria-label="School days of the week" class="day-chips five">
            ${$t.slice(0,5).map((E,m)=>c(v.has(m),E.slice(0,2),()=>T(m),E))}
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
        </div>`}else if(e.repeats==="monthly"){let v=e.days.trim(),T=/^\d+$/.test(v)?Number(v):null,E=v&&v.toLowerCase()!=="any"&&v.toLowerCase()!=="last"&&T===null;g=f`<div class="field">
        <span class="field-label">When in the month</span>
        <div role="group" aria-label="When in the month" class="choices" style="grid-template-columns:repeat(${E?4:3}, minmax(0, 1fr))">
          ${h(v===""||v.toLowerCase()==="any","Any time",()=>this.changeDraft({days:"Any"}))}
          ${h(T!==null,"On a date",()=>this.changeDraft({days:String(T??1)}))}
          ${h(v.toLowerCase()==="last","Last day",()=>this.changeDraft({days:"last"}))}
          ${E?h(!0,v,()=>{}):w}
        </div>
        ${T!==null?f`<div class="field arrive">
              <span class="arrive-text"><span class="field-label">On the</span></span>
              <span class="stepper">
                <button type="button" class="step" aria-label="A day earlier" ?disabled=${r||T<=1} @click=${()=>this.changeDraft({days:String(T-1)})}>−</button>
                <span class="arrive-value">${pi(T)}</span>
                <button type="button" class="step" aria-label="A day later" ?disabled=${r||T>=31} @click=${()=>this.changeDraft({days:String(T+1)})}>+</button>
              </span>
            </div>`:f`<p class="field-hint">${v.toLowerCase()==="last"?"Due on the month’s last day.":E?"Set in Google Tasks; pick another to change it.":"Shows all month, due on its last day."}</p>`}
      </div>`}else if(e.repeats==="daily")g=f`<p class="field-hint">Picking days of the week? That’s <strong>Every week</strong>, on those days.</p>`;else{let v=e.days===""||e.days.toLowerCase()==="any",T=e.days===Tt?new Set:v?new Set:fn(e.days)??new Set,E=m=>{let y=new Set(T);y.has(m)?y.delete(m):y.add(m),this.changeDraft({days:y.size?hi(y)||"Mon-Sun":Tt})};g=f`<div class="field">
        <span class="field-label">Which days</span>
        <div role="group" aria-label="Any day" class="choices" style="grid-template-columns:1fr 1fr">
          ${h(v,"Any day that week",()=>this.changeDraft({days:"Any"}))}
          ${h(!v,"On set days",()=>this.changeDraft({days:v?"Sat":e.days}))}
        </div>
        ${v?f`<p class="field-hint">Shows all week, due on Sunday.</p>`:f`<div role="group" aria-label="Days of the week" class="day-chips">
                ${$t.map((m,y)=>c(T.has(y),m.slice(0,2),()=>E(y),m))}
              </div>
              <div class="chips">
                ${c(e.days==="Mon-Fri","Weekdays",()=>this.changeDraft({days:"Mon-Fri"}))}
                ${c(e.days==="Sat, Sun","Weekends",()=>this.changeDraft({days:"Sat, Sun"}))}
              </div>
              <p class="field-hint">Due each day picked.</p>`}
      </div>`}return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.template?e.title||"Set up a chore":"Add a chore"}</span>
          <span class="ed-meta">${e.who.length?gi(e.who,o,e.take_turns):"Nobody yet"} · ${e.days===Tt?"No days picked":fi(e.repeats,e.days,e.every,e.night_before,e.bring_only)}</span>
        </div>
        <button type="button" class="btn" ?disabled=${r} @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      ${d.length?f`<p class="field-hint bad">${d.map(mi).join(". ")}. Saving fixes it.</p>`:w}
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
          ${Pa.map(v=>c(e.icon===v,v,()=>this.changeDraft({icon:e.icon===v?null:v}),`Picture ${v}`))}
          ${e.icon&&!Pa.includes(e.icon)?c(!0,e.icon,()=>this.changeDraft({icon:null}),`Picture ${e.icon}`):w}
          <button type="button" class="chip more" aria-pressed=${this.iconMore?"true":"false"} aria-expanded=${this.iconMore?"true":"false"} ?disabled=${r} @click=${()=>this.toggleIconMore()}>More…</button>
        </div>
        ${this.iconMore?f`<emoji-picker
              class="emoji-more"
              .dataSource=${kh}
              @emoji-click=${v=>{let T=v.detail.unicode;T&&this.changeDraft({icon:T}),this.iconMore=!1}}
            ></emoji-picker>`:w}
      </div>
      <div class="field">
        <span class="field-label">Who does it</span>
        <div role="group" aria-label="Who does it" class="who-chips">
          ${o.map((v,T)=>{let E=i?.get(v.id)??he(T),m=e.who.includes(v.id);return f`<button type="button" class="who-chip" style="--c:${E.color};--rgb:${E.rgb}" aria-pressed=${m?"true":"false"} ?disabled=${r} @click=${()=>u(v.id)}>
              <span class="avatar" aria-hidden="true">${Ae(v.name)}</span>${v.name}
            </button>`})}
        </div>
        ${e.who.length>1?f`<div role="group" aria-label="Each or take turns" class="choices" style="grid-template-columns:1fr 1fr">
              ${h(!e.take_turns,"Each does it",()=>this.changeDraft({take_turns:!1}))}
              ${h(e.take_turns,"They take turns",()=>this.changeDraft({take_turns:!0}))}
            </div>`:w}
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
      ${e.repeats==="school"?w:f`<div class="field arrive every-row">
        <span class="field-label">Every</span>
        <span class="stepper">
          <button type="button" class="step" aria-label="More often" ?disabled=${r||e.every<=1} @click=${()=>this.changeDraft({every:e.every-1})}>−</button>
          <span class="arrive-value">${e.every}</span>
          <button type="button" class="step" aria-label="Less often" ?disabled=${r||e.every>=52} @click=${()=>this.changeDraft({every:e.every+1})}>+</button>
        </span>
        <span class="field-label every-unit">${Eh(e.repeats,e.every)}</span>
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
          @input=${v=>{let T=v.target,E=Or(T.value);T.value=E===null?"":String(E),this.changeDraft({points:E})}}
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
            </button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${r||!!l} @click=${()=>void this.saveChoreEdit()}>
          ${r?"Saving to Google Tasks…":l?l.replace(/\.$/,""):e.template?"Save":"Add this chore"}
        </button>
      </div>
    `}renderMenuEditor(e){let t=this.lunch;if(!t)return f``;let o=e.busy,i=h=>{this.menuEdit&&(this.menuEdit={...this.menuEdit,...h})},r=h=>i({kids:e.kids.includes(h)?e.kids.filter(c=>c!==h):[...e.kids,h]}),a=t.kids.filter(h=>mn(h,e.date)),l=e.dish.trim(),d=e.kids.length?l?null:"Type what’s served":"Pick who gets this menu";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.had?"Change the menu":"Add a menu"}</span>
          <span class="ed-meta">${Ne(e.date)}</span>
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
              <span class="avatar" aria-hidden="true">${Ae(h.name)}</span>${h.name}
            </button>`})}
        </div>
        <span class="field-hint">Saved as a <strong>Lunch: ${l||"…"}</strong> all-day event on each one’s calendar.</span>
      </div>
      ${e.had?f`<button type="button" class="chip clear remove" ?disabled=${o||!e.kids.length} @click=${()=>void this.saveMenu(!0)}>
            Remove this day’s menu
          </button>`:w}
      <div class="ed-foot">
        <button type="button" class="btn dark save" ?disabled=${o||!!d} @click=${()=>void this.saveMenu()}>
          ${o?"Saving to Google Calendar…":d??"Save"}
        </button>
      </div>
    `}renderWhoDidIt(e){let t=this.chores;if(!t)return f``;if(this.choreDone(e))return this.renderDoneChore(e,t);let o=t.people?.length?t.people:t.kids.map(c=>({...c,role:"kid"})),i=t.kids.findIndex(c=>c.id===e.kid),r=t.kids[i],a=this.plan?ke(this.plan):void 0,l=a?.get(e.kid)??he(Math.max(0,i)),d=o.filter(c=>c.id!==e.kid),h=c=>{let p=t.kids.findIndex(u=>u.id===c.id);return p>=0?(a?.get(c.id)??he(p)).color:"var(--dark)"};return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.title}</span>
          <span class="ed-meta">${r?.name??""} · ${rs(e,t.today,t.time_zone)}</span>
        </div>
        <button type="button" class="btn" @click=${()=>this.closeChorePanels()}>Cancel</button>
      </div>
      <div class="field">
        <span class="field-label">Who did it?</span>
        <button type="button" class="done-by main" style="--c:${l.color};--rgb:${l.rgb}" @click=${()=>void this.toggleChore(e)}>
          <span class="avatar" aria-hidden="true">${Ae(r?.name??"?")}</span>
          <span>${r?.name??"Done"} did it</span>
        </button>
        ${e.can_be_stolen===!1?f`<p class="field-hint">Only ${r?.name??"they"} can do this one.</p>`:this.whoOthers?f`<div role="group" aria-label="Who else did it" class="done-by-list">
              ${d.map(c=>f`<button type="button" class="done-by" style="--c:${h(c)}" @click=${()=>void this.toggleChore(e,c.id)}>
                  <span class="avatar ${c.role==="parent"?"driver":""}" aria-hidden="true">${Ae(c.name)}</span>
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
    `}renderDoneChore(e,t){let o=t.kids.find(l=>l.id===e.kid),i=e.done_by&&e.done_by!==e.kid?t.people?.find(l=>l.id===e.done_by)?.name??e.done_by_name:null,r=`${rs(e,t.today,t.time_zone)}${i?` · by ${i}`:""}`,a=!jt(e.state)&&e.earned!=null?` · ${La(e.earned)}`:"";return f`
      <div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title">${e.icon?f`<span class="ed-icon" aria-hidden="true">${e.icon}</span>`:w}${e.title}</span>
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
    </div>`}ownHint(e,t){let o=Bt(e,t);if(t.takes!=null){let r=t.planned!=null?`It’s fitted in at ${U(t.planned)}`:"It doesn’t fit anywhere yet";return`An errand: about ${t.takes} min any time from ${U(t.start)} to ${U(t.end)}. ${r}, around ${o}’s other trips. Errands go alone.`}let i=t.along.map(r=>ae(e).includes(r)?ge(e,r):xe(e,r));return`${o} drives there and back${i.length?`, with ${Nt(i)}`:""}.`}renderEditor(e){let t=this.findEvent(this.sel);if(!t)return f``;let{day:o,event:i}=t,r=ae(e),a=ur(e,i),l=Bt(e,i),d=!!this.pending,h=$=>this.pending?.key===$?this.pending.value:void 0,c=[...e.people?.carpools??[]];for(let $ of e.days)for(let D of $.events)for(let C of[D.drop,D.pick])C&&C!=="none"&&!r.includes(C)&&!c.some(j=>j.toLowerCase()===C.toLowerCase())&&c.push(C);let p=new Set(e.days.flatMap($=>$.events.filter(D=>D.title===i.title).flatMap(D=>[D.drop,D.pick].map(C=>(C??"").toLowerCase()))));c.sort(($,D)=>Number(p.has(D.toLowerCase()))-Number(p.has($.toLowerCase())));let u=$=>{if(!i.sides.includes($))return w;let D=h($)??h("both"),C=$==="drop"?i.drop:i.pick,j=D!==void 0?String(D):i.no_ride_unless_named&&C==="none"?"":C,L=j===""&&!(D===void 0&&i.no_ride_unless_named),G=j&&j!=="none"&&!r.includes(j)?j:"",X=M=>{this.otherOpen=null,this.setRide(i,$,j===M?"":M,r)},z=[...r.map(M=>[M,ei(e,M)]),["none","Not needed"]],Te=`${i.id}|${$}`,Ce=this.otherOpen===Te;return f`<div class="field ride-box">
        <span class="field-label">${$==="drop"?"Drop-off":"Pick-up"} ${L?f`<span class="nobody">· nobody yet</span>`:w}</span>
        <div role="group" aria-label=${$==="drop"?"Drop-off driver":"Pick-up driver"} class="choices" style="grid-template-columns:repeat(${z.length+1}, minmax(0, 1fr))">
          ${z.map(([M,Z])=>f`<button type="button" class="choice" aria-pressed=${j===M?"true":"false"} ?disabled=${d} @click=${()=>X(M)}>
                ${Z}
              </button>`)}
          <button
            type="button"
            class="choice"
            aria-pressed=${G?"true":"false"}
            aria-expanded=${Ce?"true":"false"}
            ?disabled=${d}
            @click=${()=>this.otherOpen=Ce?null:Te}
          >
            ${G||"Other"}
          </button>
        </div>
        ${Ce?f`${c.length?f`<div role="group" aria-label=${$==="drop"?"Drop-off: someone else":"Pick-up: someone else"} class="chips">
              ${c.map(M=>f`<button type="button" class="chip" aria-pressed=${j.toLowerCase()===M.toLowerCase()?"true":"false"} ?disabled=${d} @click=${()=>X(M)}>
                    ${M}
                  </button>`)}
            </div>`:w}
        <input
          type="text"
          .value=${G&&!c.some(M=>M.toLowerCase()===G.toLowerCase())?G:""}
          ?disabled=${d}
          aria-label=${$==="drop"?"Drop-off by someone else":"Pick-up by someone else"}
          placeholder="Someone else, e.g. Grandma"
          enterkeyhint="done"
          @change=${M=>{let Z=M.target.value.trim();Z&&Z!==j&&X(Z)}}
          @keydown=${M=>{M.key==="Enter"&&M.target.blur()}}
        />`:w}
        ${!m&&j!==""&&j!=="none"?g($,j):w}
      </div>`},g=($,D)=>{let C=h(`along-${$}`),j=C!==void 0?C:$==="pick"?i.pick_along??[]:i.along,L=new Set(o.events.filter(z=>z.event_id===i.event_id&&!z.own).map(z=>z.kid)),G=[...$e(e).filter(z=>z!==i.kid&&!L.has(z)),...r.filter(z=>z!==D)];return G.length?f`<div class="field-sub">
        <span class="field-label">${$==="both"?"Riding along, both ways":"Riding along"} <span class="field-hint">${$==="pick"?"Coming home too. Anyone already there just gets in.":$==="both"?"In the car there and back.":"In the car too, from home unless they’re already out."}</span></span>
        <div role="group" aria-label=${$==="drop"?"Riding along on the drop-off":$==="pick"?"Riding along on the pick-up":"Riding along both ways"} class="who-chips">
          ${G.map(z=>{let Te=r.includes(z),Ce=Te?ge(e,z):xe(e,z),M=Te?Ke:ke(e).get(z)??he(0);return f`<button
              type="button"
              class="who-chip"
              style="--c:${M.color};--rgb:${M.rgb}"
              aria-pressed=${j.includes(z)?"true":"false"}
              ?disabled=${d}
              @click=${()=>this.toggleAlong(i,z,$)}
            >
              <span class="avatar ${Te?"driver":""}" aria-hidden="true">${Ae(Ce)}</span>${Ce}
            </button>`})}
        </div>
      </div>`:w},v=r.includes(i.drop)?i.drop:r.includes(i.pick)?i.pick:"",T=i.drop===i.pick&&r.includes(i.drop),E=h("stay"),m=E!==void 0?!!E:i.stay&&T,y=h("along"),B=y!==void 0?y:i.along,W=i.own?[...$e(e),...r.filter($=>$!==i.own)]:[],ee=i.own!=null&&i.takes!=null,k=i.own!=null&&!ee,S=h("takes"),x=S!==void 0?S:i.takes??null,A=h("arrive"),P=this.arriveDraft!==void 0?this.arriveDraft:A!==void 0?A:i.arrive_by,O=h("leave"),H=this.leaveDraft!==void 0?this.leaveDraft:O!==void 0?O:i.leave_by??null,Y=h("starts"),ne=this.startsDraft!==void 0?this.startsDraft:Y!==void 0?Y:i.actual_start??null,J=($,D)=>{let C=$!=="leave",j=C?i.start:i.end,L=X=>()=>$==="arrive"?this.nudgeArrive(i,X):$==="starts"?this.nudgeStarts(i,X):this.nudgeLeave(i,X),G=(X,z,Te,Ce)=>f`<button
          type="button"
          class="step"
          aria-label=${z}
          ?disabled=${d||Ce}
          @pointerdown=${()=>this.startHold(L(X))}
          @pointerup=${()=>this.stopHold()}
          @pointerleave=${()=>this.stopHold()}
          @pointercancel=${()=>this.stopHold()}
          @click=${()=>this.tapStep(L(X))}
        >
          ${Te}
        </button>`;return f`<div class="field arrive">
        <span class="arrive-text">
          <span class="field-label">${$==="arrive"?"Arrive":$==="starts"?"Actual start":"Leave"}</span>
          <span class="field-hint">${$==="starts"?Qt(D-j):Rn(D-j)}</span>
        </span>
        <span class="stepper">
          ${G(-5,"Five minutes earlier","−",!C&&D-5<=i.start)}
          <span class="arrive-value">${U(D)}</span>
          ${G(5,"Five minutes later","+",$==="starts"&&D+5>i.end)}
          <button
            type="button"
            class="step clear-time"
            aria-label=${$==="arrive"?"Arrive on time":$==="starts"?"Starts at its start":"Leave at the end"}
            ?disabled=${d}
            @click=${()=>$==="arrive"?this.clearArrive():$==="starts"?this.clearStarts():this.clearLeave()}
          >
            ×
          </button>
        </span>
      </div>`},K=i.sides.includes("pick")||i.own!=null,te=P!=null||this.timesOpen.arrive,me=K&&(H!=null||this.timesOpen.leave),De=ne!=null||this.timesOpen.starts,Fe=$=>()=>{this.timesOpen={...this.timesOpen,[$]:!0}},Ge=()=>f`${te?J("arrive",P??i.start):w}
      ${me?J("leave",H??i.end):w}
      ${De?J("starts",ne??i.start):w}
      ${!te||!me&&K||!De?f`<div class="field time-chips">
            <div role="group" aria-label="Times" class="chips">
              ${te?w:f`<button type="button" class="chip" ?disabled=${d} @click=${Fe("arrive")}>Arrive early or late</button>`}
              ${!me&&K?f`<button type="button" class="chip" ?disabled=${d} @click=${Fe("leave")}>Leave early or late</button>`:w}
              ${De?w:f`<button type="button" class="chip" ?disabled=${d} @click=${Fe("starts")}>Really starts later</button>`}
            </div>
          </div>`:w}`,we=i.sides.includes("drop")&&i.sides.includes("pick"),Le=we&&(m||this.stayDraft===i.id),nt=()=>{let $=we?f`<div class="field">
            <span class="field-label">Ride</span>
            <div role="group" aria-label="Stay or not" class="choices" style="grid-template-columns:1fr 1fr">
            <button
              type="button"
              class="choice"
              aria-pressed=${Le?"false":"true"}
              ?disabled=${d}
              @click=${()=>{this.stayDraft=null,i.stay&&this.toggleStay(i,!1,v)}}
            >
              Drop off, pick up
            </button>
            <button
              type="button"
              class="choice"
              aria-pressed=${Le?"true":"false"}
              ?disabled=${d}
              @click=${()=>{v?this.toggleStay(i,!0,v):this.stayDraft=i.id}}
            >
              Stays the whole time
            </button>
          </div>
          </div>`:w;if(!Le)return f`${$} ${u("drop")} ${u("pick")}`;let D=m&&T?i.drop:"";return f`${$}
        <div class="field ride-box">
          <span class="field-label">Drop-off and pick-up ${D?w:f`<span class="nobody">· nobody yet</span>`}</span>
          <div role="group" aria-label="Driver, both ways" class="choices" style="grid-template-columns:repeat(${r.length}, minmax(0, 1fr))">
            ${r.map(C=>f`<button
                type="button"
                class="choice"
                aria-pressed=${D===C?"true":"false"}
                ?disabled=${d}
                @click=${()=>{if(D===C||!this.backend)return;let j=this.backend;this.stayDraft=null,this.save("stay",!0,()=>j.setRide(i.id,"both",C,this.scope,!0))}}
              >
                ${ge(e,C)}
              </button>`)}
          </div>
          ${D?g("both",D):w}
        </div>`},_e=[],ve=$=>$==="none"?"Not needed":ei(e,$),Se=$=>r.includes($)?ge(e,$):xe(e,$),qe=($,D,C)=>{D===""&&!C.length||_e.push(`${$}: ${[D===""?"TBD":ve(D),...C.map(Se)].join(", ")}`)},_=$=>i.no_ride_unless_named&&$==="none"?"":$;i.own||qe("Drop-off",_(i.drop),i.along),i.own||qe("Pick-up",_(i.pick),i.pick_along??[]),!i.own&&i.stay&&_e.push("Stay: yes"),ee&&_e.push(`Takes: ${i.takes} min`),i.own&&i.along.length&&_e.push(`Take along: ${i.along.map(Se).join(", ")}`),i.arrive_by!=null&&i.arrive_by!==i.start&&_e.push(`Arrive: ${Rn(i.arrive_by-i.start)}`),i.leave_by!=null&&i.leave_by!==i.end&&_e.push(`Leave: ${Rn(i.leave_by-i.end)}`),i.actual_start!=null&&i.actual_start!==i.start&&_e.push(`Actual start: ${Qt(i.actual_start-i.start)}`),i.actual_end!=null&&i.actual_end!==i.end&&_e.push(`Actual end: ${Qt(i.actual_end-i.end)}`);let I=h("attending"),F=I!==void 0?!!I:i.attending!==!1;i.attending===!1&&_e.splice(0,_e.length,"Attending: no");let V=dn(e,i);V&&_e.push(`From: ${V.feed_name}`);let se=this.renderAddedFrom(e,V),de=this.today().date,Ee=o.date===de?"":`${Es(o.date,de)} · `,Be=ss(i)+(ee?"":ti(i)),b=f`<div class="ed-head">
        <div class="ed-titles">
          <span class="ed-title"><span class="dot" style="background:${a.color}"></span>${l} · ${i.title}</span>
          <span class="ed-meta">${Ee}${ee?"any time ":""}${Be}${i.place_name&&!i.place.startsWith("?")?` · ${i.place_name}`:""}</span>
          ${this.renderForLine(e,o,i)}
        </div>
        <button type="button" class="btn dark" @click=${()=>this.closeEditor()}>Done</button>
      </div>`;if(i.busy_only){let $=i.place_name&&i.place_name!==i.title?i.place_name:"",D=i.busy_why==="days"?"It runs over more than a day, so no drive is planned for it.":i.busy_why==="home"?"It’s at home, so no drive is planned for it.":"It has no address, so no drive is planned for it.";return f`${b}
        ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:w}
        ${$?f`<div class="field"><span class="field-label">Where</span><span class="field-hint">${$}</span></div>`:w}
        <p class="field-hint">
          ${F?`This blocks ${l}’s time: ${l} can’t drive then, so a ride that needs ${l} shows as a problem.`:`Not going, so it doesn’t block ${l}’s time, and ${l} can drive then.`}
          ${D}
        </p>
        <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!F)}>
          ${F?`${l} isn’t going this time`:`${l} is going after all`}
        </button>
        ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:w}
        <details class="notes">
          <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
          <span class="notes-body">--- Rides ---\n${[...i.attending===!1?["Attending: no"]:[],...V?[`From: ${V.feed_name}`]:[]].join(`
`)||"(nothing yet)"}</span>
        </details>
        ${se}`}return i.where==="home"?f`${b}
        <p class="field-hint">It’s at home, so it doesn’t need a ride. If ${l} can’t get home in time, the board shows it as a clash.</p>
        ${se}`:f`
      ${b}
      ${this.pending?f`<p class="saving" role="status">Saving to Google Calendar…</p>`:w}
      ${i.recurring?f`<div class="field">
            <span class="field-label">Change</span>
            <div role="group" aria-label="Which ones to change" class="choices" style="grid-template-columns:1fr 1fr">
              <button type="button" class="choice" aria-pressed=${this.scope==="this"?"true":"false"} @click=${()=>this.scope="this"}>
                Just ${fe(o.date)}’s
              </button>
              <button type="button" class="choice" aria-pressed=${this.scope==="series"?"true":"false"} @click=${()=>this.scope="series"}>
                Every time
              </button>
            </div>
          </div>`:w}
      ${F?f`${i.where==="anywhere"?f`<p class="field-hint">
                  ${i.no_ride_unless_named?"No address, so it can happen anywhere and needs no ride. Pick a driver if it does.":"No address, so the drive time is a guess. Add the place to the event in Google Calendar for the real one."}
                </p>`:w}
            ${i.own?f`<p class="field-hint">${this.ownHint(e,i)}</p>`:nt()}
      ${i.own?f`<div class="field arrive">
            <span class="arrive-text">
              <span class="field-label">Errand</span>
              <span class="field-hint">${x!=null?`Takes ${x} min, any time ${U(i.start)}–${U(i.end)}`:"At its set time"}</span>
            </span>
            ${x!=null?f`<span class="stepper">
                  <button type="button" class="step" aria-label="Five minutes shorter" ?disabled=${d||x<=5} @click=${()=>this.setTakes(i,Math.max(5,x-5))}>−</button>
                  <span class="arrive-value">${x} min</span>
                  <button type="button" class="step" aria-label="Five minutes longer" ?disabled=${d||x+5>i.end-i.start} @click=${()=>this.setTakes(i,x+5)}>+</button>
                </span>`:w}
          </div>
          <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setTakes(i,x!=null?null:Math.min(10,Math.max(5,i.end-i.start)))}>
            ${x!=null?"Go at its set time instead":"Make it an errand: any time in this window"}
          </button>`:w}
      ${k&&W.length?f`<div class="field">
            <span class="field-label">Take along <span class="field-hint">They leave home in the same car</span></span>
            <div role="group" aria-label="Who goes along" class="chips">
              ${W.map($=>f`<button type="button" class="chip" aria-pressed=${B.includes($)?"true":"false"} ?disabled=${d} @click=${()=>this.toggleAlong(i,$)}>
                  ${r.includes($)?ge(e,$):xe(e,$)}
                </button>`)}
            </div>
          </div>`:w}
      ${ee?w:Ge()}
`:f`<p class="field-hint">
            Not going this time. It stays on the board, crossed out, with no rides planned, and it doesn’t count as a clash.
            Its ride settings stay saved, so they all come back when ${l} is going again.
          </p>`}
      <button type="button" class="chip clear" ?disabled=${d} @click=${()=>this.setAttending(i,!F)}>
        ${F?`${l} isn’t going this time`:`${l} is going after all`}
      </button>
      ${i.problems.length?f`<p class="field-hint bad">These lines in the notes couldn’t be read: ${i.problems.join("; ")}</p>`:w}
      <details class="notes">
        <summary class="notes-label">${this.backend?.saves===!1?"What would be saved":"What’s saved"} in the event’s notes</summary>
        <span class="notes-body">--- Rides ---\n${_e.length?_e.join(`
`):"(no ride lines yet)"}</span>
      </details>
      ${F&&!i.own?f`<p class="field-hint">Tap a selected driver again to clear it.</p>`:w}
      ${se}
    `}renderAddedFrom(e,t){if(!t)return w;let o=e.outside?.feeds.find(l=>l.id===t.feed),i=o?.added??0,r=this.removeAllArmed===t.feed,a=this.pending?.key==="removeAll";return f`<div class="added-from">
      <p class="field-hint">
        ${o?.auto?`${t.feed_name} added this by itself.`:`Added from ${t.feed_name}.`} When ${t.feed_name} moves it, it moves here
        too; its name and rides stay as you set them.
      </p>
      ${i>1?f`<button type="button" class="chip clear ${r?"armed":""}" ?disabled=${!!this.pending} @click=${()=>this.removeAllOutside(t.feed)}>
            ${a?"Removing…":r?`Tap again to remove all ${i}`:`Remove all ${i} added from ${t.feed_name}`}
          </button>`:w}
    </div>`}};kn.styles=Kr,kn.properties={backend:{attribute:!1},pinDay:{state:!0},railShown:{state:!0},daysWanted:{state:!0},away:{state:!0},kiosk:{type:Boolean},showMenu:{type:Boolean,attribute:"show-menu"},plan:{state:!0},error:{state:!0},problemOpen:{state:!0},mode:{state:!0},sel:{state:!0},sheet:{state:!0},width:{state:!0},boardWidth:{state:!0},pending:{state:!0},toast:{state:!0},scope:{state:!0},arriveDraft:{state:!0},leaveDraft:{state:!0},startsDraft:{state:!0},timesOpen:{state:!0},otherOpen:{state:!0},stayDraft:{state:!0},tick:{state:!0},page:{state:!0},chores:{state:!0},choreDraft:{state:!0},pointsFlash:{state:!0},manage:{state:!0},totals:{state:!0},choreEdit:{state:!0},choreBusy:{state:!0},removeArmed:{state:!0},whoFor:{state:!0},whoOthers:{state:!0},iconMore:{state:!0},lunch:{state:!0},lunchDraft:{state:!0},lunchMonth:{state:!0},lunchKid:{state:!0},menuMode:{state:!0},menuEdit:{state:!0},forPick:{state:!0},outsideAdd:{state:!0},removeAllArmed:{state:!0}};customElements.get("mydashlight-board")||customElements.define("mydashlight-board",kn);function Lh(s,n){let o=Math.max(1,Math.round(s/14)),i=s/o,r=[],a=[];for(let d=0;d<=o;d++){let h=+(d*i).toFixed(1);r.push(`${h},${d%2?5:0}`),a.push(`${h},${n-(d%2?0:5)}`)}let l=`M${r.join(" L")} L${[...a].reverse().join(" L")} Z`;return f`<svg width=${s} height=${n} viewBox="0 0 ${s} ${n}">
    ${le`<path class="fold-fill" d=${l}></path>
      <path class="fold-edge" d=${`M${r.join(" L")}`}></path>
      <path class="fold-edge" d=${`M${a.join(" L")}`}></path>`}
  </svg>`}function Da(s,n){return n===!1?!kt(s):n===!0?kt(s)&&!jt(s.state):s.state===n}function Rh(s){return`${s} ${s===1?"chore":"chores"} done`}function La(s){return`${et(s)} ${s===1?"point":"points"}`}function Oh(){let s=[document];for(let n of document.querySelectorAll("*"))n.shadowRoot&&s.push(n.shadowRoot);return s}function Ia(s=3e3){let n=new CSSStyleSheet;n.replaceSync("*, *::before, *::after { cursor: none !important; }"),n.disabled=!0;let e,t=i=>{if(i)for(let r of Oh())r.adoptedStyleSheets.includes(n)||(r.adoptedStyleSheets=[...r.adoptedStyleSheets,n]);n.disabled=!i},o=i=>{if(clearTimeout(e),i.pointerType==="touch"){t(!0);return}t(!1),e=setTimeout(()=>t(!0),s)};window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("pointerdown",o,{passive:!0}),e=setTimeout(()=>t(!0),s)}function Ba(s){try{return new URL(s).searchParams.get("v")}catch{return null}}function Na(s,n,e){if(!n)return()=>{};let t=e.everyMs??6e5,o=e.retryMs??3e4,i=e.idleMs??12e4,r=null,a=null,l=0,d=!1,h=g=>{if(d||a)return;let v=e.idleFor();if(v>=i){e.reload(g);return}a=setTimeout(()=>{a=null,h(g)},i-v)},c=async()=>{try{let g=await s.sendMessagePromise({type:"mydashlight/app_version"});l=0;let v=g["kiosk.js"];!d&&v&&v!==n&&h(v)}catch{if(d||r||++l>20)return;r=setTimeout(()=>{r=null,c()},o)}},p=()=>{l=0,c()};s.addEventListener?.("ready",p);let u=setInterval(()=>void c(),t);return()=>{d=!0,clearInterval(u),r&&clearTimeout(r),a&&clearTimeout(a),s.removeEventListener?.("ready",p)}}function ja(s,n=6e4,e=15e3){let t=null,o=setInterval(()=>{if(!s.connected||t)return;let i=!1;t=setTimeout(()=>{t=null,!i&&s.connected&&s.reconnect(!0)},e);let r=()=>{i=!0,t&&clearTimeout(t),t=null};s.ping().then(r,r)},n);return()=>{clearInterval(o),t&&clearTimeout(t),t=null}}var za=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["shift","z","x","c","v","b","n","m","backspace"],["layout",",","space",".","done"]],Ha=[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","(",")","&","@","'",'"'],["#","+","=","?","!","%","*","backspace"],["layout",",","space",".","done"]];function Fa(s,n,e,t){let o=Math.max(0,Math.min(n,s.length)),i=Math.max(o,Math.min(e,s.length));return{value:s.slice(0,o)+t+s.slice(i),caret:o+t.length}}function Ua(s,n,e){let t=Math.max(0,Math.min(n,s.length)),o=Math.max(t,Math.min(e,s.length));if(t!==o)return{value:s.slice(0,t)+s.slice(o),caret:t};if(t===0)return{value:s,caret:0};let i=Array.from(s.slice(0,t));i.pop();let r=i.join("");return{value:r+s.slice(t),caret:r.length}}function Wa(s,n){return n===0||/\s$/.test(s.slice(0,n))}var Ih=new Set(["text","search","email","url","tel","number","password"]);function Ka(s){return s instanceof HTMLTextAreaElement?!s.readOnly&&!s.disabled:s instanceof HTMLInputElement&&Ih.has(s.type)&&!s.readOnly&&!s.disabled}var Bh={shift:"⇧",backspace:"⌫",space:"space",done:"Done"},Nh={shift:"Shift",backspace:"Delete",space:"Space",done:"Done",layout:"Switch letters and symbols",hide:"Hide keyboard"},Tn=class extends Oe{constructor(){super();this.field=null;this.committed="";this.typed=!1;this.shiftLocked=!1;this.onNativeChange=()=>{this.field&&(this.committed=this.field.value),this.typed=!1};this.layout="letters",this.shift=!1,this.hidden=!0;let e=t=>t.preventDefault();this.addEventListener("mousedown",e),this.addEventListener("pointerdown",e)}get target(){return this.field}attach(e){this.field!==e&&(this.detach(),this.field=e,this.committed=e.value,this.typed=!1,this.layout=e instanceof HTMLInputElement&&(e.type==="number"||e.type==="tel")?"symbols":"letters",e.addEventListener("change",this.onNativeChange),this.hidden=!1,this.refreshShift(),this.updateComplete.then(()=>{document.documentElement.style.setProperty("--keyboard-height",`${this.offsetHeight}px`),requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",inline:"nearest"}))}))}detach(){let e=this.field;e&&(this.commit(),e.removeEventListener("change",this.onNativeChange),this.field=null,this.hidden=!0,document.documentElement.style.removeProperty("--keyboard-height"))}commit(){let e=this.field;!e||!this.typed||e.value===this.committed||(this.committed=e.value,this.typed=!1,e.dispatchEvent(new Event("change",{bubbles:!0})))}selection(e){try{let t=e.selectionStart,o=e.selectionEnd;if(t!==null&&o!==null)return[t,o]}catch{}return[e.value.length,e.value.length]}apply(e,t,o){e.value=t;try{e.setSelectionRange(o,o)}catch{}this.typed=!0,e.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}refreshShift(){if(this.shiftLocked||!this.field||this.layout!=="letters")return;let[e]=this.selection(this.field);this.shift=Wa(this.field.value,e)}press(e){let t=this.field;if(t){switch(e){case"hide":t.blur();return;case"done":this.commit(),t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,composed:!0})),t.blur();return;case"shift":this.shiftLocked=!this.shift,this.shift=!this.shift;return;case"layout":this.layout=this.layout==="letters"?"symbols":"letters",this.shiftLocked=!1,this.refreshShift();return;case"backspace":{let[o,i]=this.selection(t),r=Ua(t.value,o,i);this.apply(t,r.value,r.caret);break}default:{let o=e==="space"?" ":this.shift?e.toUpperCase():e,[i,r]=this.selection(t),a=Fa(t.value,i,r,o);this.apply(t,a.value,a.caret),this.shiftLocked=!1}}this.refreshShift()}}key(e){let t=e.length>1,o=e==="layout"?this.layout==="letters"?"123":"ABC":Bh[e]??(this.shift?e.toUpperCase():e);return f`<button
      type="button"
      tabindex="-1"
      class=${e==="space"?"space":e==="done"?"done":t?"wide":""}
      aria-label=${Nh[e]??o}
      aria-pressed=${e==="shift"?String(this.shift):w}
      @click=${()=>this.press(e)}
    >
      ${o}
    </button>`}render(){let e=this.layout==="letters"?za:Ha;return f`<div class="top">
        <button type="button" tabindex="-1" @click=${()=>this.press("hide")}>Hide keyboard ⌄</button>
      </div>
      <div class="rows" role="group" aria-label="On-screen keyboard">
        ${e.map(t=>f`<div class="row">${t.map(o=>this.key(o))}</div>`)}
      </div>`}};Tn.styles=ft`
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
  `,Tn.properties={layout:{state:!0},shift:{state:!0}};customElements.get("mydashlight-keyboard")||customElements.define("mydashlight-keyboard",Tn);function jh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function Va(s){let n=new WeakSet,e=r=>{let a=r.composedPath();i(a);let l=a[0];Ka(l)&&s.attach(l)},t=()=>{setTimeout(()=>{let r=jh();!s.target||r===s.target||(Ka(r)?s.attach(r):s.detach())},0)},o=r=>{n.has(r)||(n.add(r),r.addEventListener("focusin",e),r.addEventListener("focusout",t))},i=r=>{for(let a of r)a instanceof ShadowRoot&&o(a)};o(document),document.addEventListener("pointerdown",r=>i(r.composedPath()),{capture:!0}),setInterval(()=>{s.target&&!s.target.isConnected&&s.detach()},1e3)}var Fi="mydashlight",zh=`/api/${Fi}/pair`,Hh=`/api/${Fi}/pair/poll`,Ui=`/${Fi}`,Wi="pair";function Ga(s){return s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s}function qa(s,n){return`${s}${Ui}?${Wi}=${encodeURIComponent(n)}`}function Fh(s,n,e=Date.now()){return{hassUrl:s,clientId:n.client_id,access_token:n.access_token,refresh_token:n.refresh_token,expires_in:n.expires_in,expires:e+n.expires_in*1e3}}var Mt=class extends Error{constructor(n,e=!1){super(n),this.busy=e}};async function Ya(s=fetch){let n=await s(zh,{method:"POST",cache:"no-store"});if(n.status===429)throw new Mt("Too many screens are asking to pair right now.",!0);if(!n.ok)throw new Mt(`Home Assistant answered ${n.status}.`);return await n.json()}async function Xa(s,n,e=fetch){let t=await e(Hh,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});if(t.status===404)return{status:"expired"};if(!t.ok)throw new Mt(`Home Assistant answered ${t.status}.`);let o=await t.json();return o.status==="paired"&&o.auth?{status:"paired",auth:Fh(n,o.auth)}:{status:"pending"}}var Vt=function(s,n){let o=s,i=_n[n],r=null,a=0,l=null,d=[],h={},c=function(k,S){a=o*4+17,r=(function(x){let A=new Array(x);for(let P=0;P<x;P+=1){A[P]=new Array(x);for(let O=0;O<x;O+=1)A[P][O]=null}return A})(a),p(0,0),p(a-7,0),p(0,a-7),v(),g(),E(k,S),o>=7&&T(k),l==null&&(l=B(o,i,d)),m(l,S)},p=function(k,S){for(let x=-1;x<=7;x+=1)if(!(k+x<=-1||a<=k+x))for(let A=-1;A<=7;A+=1)S+A<=-1||a<=S+A||(0<=x&&x<=6&&(A==0||A==6)||0<=A&&A<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=A&&A<=4?r[k+x][S+A]=!0:r[k+x][S+A]=!1)},u=function(){let k=0,S=0;for(let x=0;x<8;x+=1){c(!0,x);let A=dt.getLostPoint(h);(x==0||k>A)&&(k=A,S=x)}return S},g=function(){for(let k=8;k<a-8;k+=1)r[k][6]==null&&(r[k][6]=k%2==0);for(let k=8;k<a-8;k+=1)r[6][k]==null&&(r[6][k]=k%2==0)},v=function(){let k=dt.getPatternPosition(o);for(let S=0;S<k.length;S+=1)for(let x=0;x<k.length;x+=1){let A=k[S],P=k[x];if(r[A][P]==null)for(let O=-2;O<=2;O+=1)for(let H=-2;H<=2;H+=1)O==-2||O==2||H==-2||H==2||O==0&&H==0?r[A+O][P+H]=!0:r[A+O][P+H]=!1}},T=function(k){let S=dt.getBCHTypeNumber(o);for(let x=0;x<18;x+=1){let A=!k&&(S>>x&1)==1;r[Math.floor(x/3)][x%3+a-8-3]=A}for(let x=0;x<18;x+=1){let A=!k&&(S>>x&1)==1;r[x%3+a-8-3][Math.floor(x/3)]=A}},E=function(k,S){let x=i<<3|S,A=dt.getBCHTypeInfo(x);for(let P=0;P<15;P+=1){let O=!k&&(A>>P&1)==1;P<6?r[P][8]=O:P<8?r[P+1][8]=O:r[a-15+P][8]=O}for(let P=0;P<15;P+=1){let O=!k&&(A>>P&1)==1;P<8?r[8][a-P-1]=O:P<9?r[8][15-P-1+1]=O:r[8][15-P-1]=O}r[a-8][8]=!k},m=function(k,S){let x=-1,A=a-1,P=7,O=0,H=dt.getMaskFunction(S);for(let Y=a-1;Y>0;Y-=2)for(Y==6&&(Y-=1);;){for(let ne=0;ne<2;ne+=1)if(r[A][Y-ne]==null){let J=!1;O<k.length&&(J=(k[O]>>>P&1)==1),H(A,Y-ne)&&(J=!J),r[A][Y-ne]=J,P-=1,P==-1&&(O+=1,P=7)}if(A+=x,A<0||a<=A){A-=x,x=-x;break}}},y=function(k,S){let x=0,A=0,P=0,O=new Array(S.length),H=new Array(S.length);for(let K=0;K<S.length;K+=1){let te=S[K].dataCount,me=S[K].totalCount-te;A=Math.max(A,te),P=Math.max(P,me),O[K]=new Array(te);for(let we=0;we<O[K].length;we+=1)O[K][we]=255&k.getBuffer()[we+x];x+=te;let De=dt.getErrorCorrectPolynomial(me),Ge=En(O[K],De.getLength()-1).mod(De);H[K]=new Array(De.getLength()-1);for(let we=0;we<H[K].length;we+=1){let Le=we+Ge.getLength()-H[K].length;H[K][we]=Le>=0?Ge.getAt(Le):0}}let Y=0;for(let K=0;K<S.length;K+=1)Y+=S[K].totalCount;let ne=new Array(Y),J=0;for(let K=0;K<A;K+=1)for(let te=0;te<S.length;te+=1)K<O[te].length&&(ne[J]=O[te][K],J+=1);for(let K=0;K<P;K+=1)for(let te=0;te<S.length;te+=1)K<H[te].length&&(ne[J]=H[te][K],J+=1);return ne},B=function(k,S,x){let A=Ja.getRSBlocks(k,S),P=Qa();for(let H=0;H<x.length;H+=1){let Y=x[H];P.put(Y.getMode(),4),P.put(Y.getLength(),dt.getLengthInBits(Y.getMode(),k)),Y.write(P)}let O=0;for(let H=0;H<A.length;H+=1)O+=A[H].dataCount;if(P.getLengthInBits()>O*8)throw"code length overflow. ("+P.getLengthInBits()+">"+O*8+")";for(P.getLengthInBits()+4<=O*8&&P.put(0,4);P.getLengthInBits()%8!=0;)P.putBit(!1);for(;!(P.getLengthInBits()>=O*8||(P.put(236,8),P.getLengthInBits()>=O*8));)P.put(17,8);return y(P,A)};h.addData=function(k,S){S=S||"Byte";let x=null;switch(S){case"Numeric":x=Uh(k);break;case"Alphanumeric":x=Wh(k);break;case"Byte":x=Kh(k);break;case"Kanji":x=Vh(k);break;default:throw"mode:"+S}d.push(x),l=null},h.isDark=function(k,S){if(k<0||a<=k||S<0||a<=S)throw k+","+S;return r[k][S]},h.getModuleCount=function(){return a},h.make=function(){if(o<1){let k=1;for(;k<40;k++){let S=Ja.getRSBlocks(k,i),x=Qa();for(let P=0;P<d.length;P++){let O=d[P];x.put(O.getMode(),4),x.put(O.getLength(),dt.getLengthInBits(O.getMode(),k)),O.write(x)}let A=0;for(let P=0;P<S.length;P++)A+=S[P].dataCount;if(x.getLengthInBits()<=A*8)break}o=k}c(!1,u())},h.createTableTag=function(k,S){k=k||2,S=typeof S>"u"?k*4:S;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+S+"px;",x+='">',x+="<tbody>";for(let A=0;A<h.getModuleCount();A+=1){x+="<tr>";for(let P=0;P<h.getModuleCount();P+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+k+"px;",x+=" height: "+k+"px;",x+=" background-color: ",x+=h.isDark(A,P)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(k,S,x,A){let P={};typeof arguments[0]=="object"&&(P=arguments[0],k=P.cellSize,S=P.margin,x=P.alt,A=P.title),k=k||2,S=typeof S>"u"?k*4:S,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-title":null;let O=h.getModuleCount()*k+S*2,H,Y,ne,J,K="",te;for(te="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",K+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',K+=P.scalable?"":' width="'+O+'px" height="'+O+'px"',K+=' viewBox="0 0 '+O+" "+O+'" ',K+=' preserveAspectRatio="xMinYMin meet"',K+=A.text||x.text?' role="img" aria-labelledby="'+W([A.id,x.id].join(" ").trim())+'"':"",K+=">",K+=A.text?'<title id="'+W(A.id)+'">'+W(A.text)+"</title>":"",K+=x.text?'<description id="'+W(x.id)+'">'+W(x.text)+"</description>":"",K+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',K+='<path d="',ne=0;ne<h.getModuleCount();ne+=1)for(J=ne*k+S,H=0;H<h.getModuleCount();H+=1)h.isDark(ne,H)&&(Y=H*k+S,K+="M"+Y+","+J+te);return K+='" stroke="transparent" fill="black"/>',K+="</svg>",K},h.createDataURL=function(k,S){k=k||2,S=typeof S>"u"?k*4:S;let x=h.getModuleCount()*k+S*2,A=S,P=x-S;return Xh(x,x,function(O,H){if(A<=O&&O<P&&A<=H&&H<P){let Y=Math.floor((O-A)/k),ne=Math.floor((H-A)/k);return h.isDark(ne,Y)?0:1}else return 1})},h.createImgTag=function(k,S,x){k=k||2,S=typeof S>"u"?k*4:S;let A=h.getModuleCount()*k+S*2,P="";return P+="<img",P+=' src="',P+=h.createDataURL(k,S),P+='"',P+=' width="',P+=A,P+='"',P+=' height="',P+=A,P+='"',x&&(P+=' alt="',P+=W(x),P+='"'),P+="/>",P};let W=function(k){let S="";for(let x=0;x<k.length;x+=1){let A=k.charAt(x);switch(A){case"<":S+="&lt;";break;case">":S+="&gt;";break;case"&":S+="&amp;";break;case'"':S+="&quot;";break;default:S+=A;break}}return S},ee=function(k){k=typeof k>"u"?2:k;let x=h.getModuleCount()*1+k*2,A=k,P=x-k,O,H,Y,ne,J,K={"██":"█","█ ":"▀"," █":"▄","  ":" "},te={"██":"▀","█ ":"▀"," █":" ","  ":" "},me="";for(O=0;O<x;O+=2){for(Y=Math.floor((O-A)/1),ne=Math.floor((O+1-A)/1),H=0;H<x;H+=1)J="█",A<=H&&H<P&&A<=O&&O<P&&h.isDark(Y,Math.floor((H-A)/1))&&(J=" "),A<=H&&H<P&&A<=O+1&&O+1<P&&h.isDark(ne,Math.floor((H-A)/1))?J+=" ":J+="█",me+=k<1&&O+1>=P?te[J]:K[J];me+=`
`}return x%2&&k>0?me.substring(0,me.length-x-1)+Array(x+1).join("▀"):me.substring(0,me.length-1)};return h.createASCII=function(k,S){if(k=k||1,k<2)return ee(S);k-=1,S=typeof S>"u"?k*2:S;let x=h.getModuleCount()*k+S*2,A=S,P=x-S,O,H,Y,ne,J=Array(k+1).join("██"),K=Array(k+1).join("  "),te="",me="";for(O=0;O<x;O+=1){for(Y=Math.floor((O-A)/k),me="",H=0;H<x;H+=1)ne=1,A<=H&&H<P&&A<=O&&O<P&&h.isDark(Y,Math.floor((H-A)/k))&&(ne=0),me+=ne?J:K;for(Y=0;Y<k;Y+=1)te+=me+`
`}return te.substring(0,te.length-1)},h.renderTo2dContext=function(k,S){S=S||2;let x=h.getModuleCount();for(let A=0;A<x;A++)for(let P=0;P<x;P++)k.fillStyle=h.isDark(A,P)?"black":"white",k.fillRect(P*S,A*S,S,S)},h};Vt.stringToBytes=function(s){let n=[];for(let e=0;e<s.length;e+=1){let t=s.charCodeAt(e);n.push(t&255)}return n};Vt.createStringToBytes=function(s,n){let e=(function(){let o=qh(s),i=function(){let l=o.read();if(l==-1)throw"eof";return l},r=0,a={};for(;;){let l=o.read();if(l==-1)break;let d=i(),h=i(),c=i(),p=String.fromCharCode(l<<8|d),u=h<<8|c;a[p]=u,r+=1}if(r!=n)throw r+" != "+n;return a})(),t=63;return function(o){let i=[];for(let r=0;r<o.length;r+=1){let a=o.charCodeAt(r);if(a<128)i.push(a);else{let l=e[o.charAt(r)];typeof l=="number"?(l&255)==l?i.push(l):(i.push(l>>>8),i.push(l&255)):i.push(t)}}return i}};var Me={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},_n={L:1,M:0,Q:3,H:2},lt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},dt=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n=1335,e=7973,t=21522,o={},i=function(r){let a=0;for(;r!=0;)a+=1,r>>>=1;return a};return o.getBCHTypeInfo=function(r){let a=r<<10;for(;i(a)-i(n)>=0;)a^=n<<i(a)-i(n);return(r<<10|a)^t},o.getBCHTypeNumber=function(r){let a=r<<12;for(;i(a)-i(e)>=0;)a^=e<<i(a)-i(e);return r<<12|a},o.getPatternPosition=function(r){return s[r-1]},o.getMaskFunction=function(r){switch(r){case lt.PATTERN000:return function(a,l){return(a+l)%2==0};case lt.PATTERN001:return function(a,l){return a%2==0};case lt.PATTERN010:return function(a,l){return l%3==0};case lt.PATTERN011:return function(a,l){return(a+l)%3==0};case lt.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case lt.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case lt.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case lt.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){let a=En([1],0);for(let l=0;l<r;l+=1)a=a.multiply(En([1,ct.gexp(l)],0));return a},o.getLengthInBits=function(r,a){if(1<=a&&a<10)switch(r){case Me.MODE_NUMBER:return 10;case Me.MODE_ALPHA_NUM:return 9;case Me.MODE_8BIT_BYTE:return 8;case Me.MODE_KANJI:return 8;default:throw"mode:"+r}else if(a<27)switch(r){case Me.MODE_NUMBER:return 12;case Me.MODE_ALPHA_NUM:return 11;case Me.MODE_8BIT_BYTE:return 16;case Me.MODE_KANJI:return 10;default:throw"mode:"+r}else if(a<41)switch(r){case Me.MODE_NUMBER:return 14;case Me.MODE_ALPHA_NUM:return 13;case Me.MODE_8BIT_BYTE:return 16;case Me.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+a},o.getLostPoint=function(r){let a=r.getModuleCount(),l=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1){let u=0,g=r.isDark(c,p);for(let v=-1;v<=1;v+=1)if(!(c+v<0||a<=c+v))for(let T=-1;T<=1;T+=1)p+T<0||a<=p+T||v==0&&T==0||g==r.isDark(c+v,p+T)&&(u+=1);u>5&&(l+=3+u-5)}for(let c=0;c<a-1;c+=1)for(let p=0;p<a-1;p+=1){let u=0;r.isDark(c,p)&&(u+=1),r.isDark(c+1,p)&&(u+=1),r.isDark(c,p+1)&&(u+=1),r.isDark(c+1,p+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(c,p)&&!r.isDark(c,p+1)&&r.isDark(c,p+2)&&r.isDark(c,p+3)&&r.isDark(c,p+4)&&!r.isDark(c,p+5)&&r.isDark(c,p+6)&&(l+=40);for(let c=0;c<a;c+=1)for(let p=0;p<a-6;p+=1)r.isDark(p,c)&&!r.isDark(p+1,c)&&r.isDark(p+2,c)&&r.isDark(p+3,c)&&r.isDark(p+4,c)&&!r.isDark(p+5,c)&&r.isDark(p+6,c)&&(l+=40);let d=0;for(let c=0;c<a;c+=1)for(let p=0;p<a;p+=1)r.isDark(p,c)&&(d+=1);let h=Math.abs(100*d/a/a-50)/5;return l+=h*10,l},o})(),ct=(function(){let s=new Array(256),n=new Array(256);for(let t=0;t<8;t+=1)s[t]=1<<t;for(let t=8;t<256;t+=1)s[t]=s[t-4]^s[t-5]^s[t-6]^s[t-8];for(let t=0;t<255;t+=1)n[s[t]]=t;let e={};return e.glog=function(t){if(t<1)throw"glog("+t+")";return n[t]},e.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return s[t]},e})(),En=function(s,n){if(typeof s.length>"u")throw s.length+"/"+n;let e=(function(){let o=0;for(;o<s.length&&s[o]==0;)o+=1;let i=new Array(s.length-o+n);for(let r=0;r<s.length-o;r+=1)i[r]=s[r+o];return i})(),t={};return t.getAt=function(o){return e[o]},t.getLength=function(){return e.length},t.multiply=function(o){let i=new Array(t.getLength()+o.getLength()-1);for(let r=0;r<t.getLength();r+=1)for(let a=0;a<o.getLength();a+=1)i[r+a]^=ct.gexp(ct.glog(t.getAt(r))+ct.glog(o.getAt(a)));return En(i,0)},t.mod=function(o){if(t.getLength()-o.getLength()<0)return t;let i=ct.glog(t.getAt(0))-ct.glog(o.getAt(0)),r=new Array(t.getLength());for(let a=0;a<t.getLength();a+=1)r[a]=t.getAt(a);for(let a=0;a<o.getLength();a+=1)r[a]^=ct.gexp(ct.glog(o.getAt(a))+i);return En(r,0).mod(o)},t},Ja=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],n=function(o,i){let r={};return r.totalCount=o,r.dataCount=i,r},e={},t=function(o,i){switch(i){case _n.L:return s[(o-1)*4+0];case _n.M:return s[(o-1)*4+1];case _n.Q:return s[(o-1)*4+2];case _n.H:return s[(o-1)*4+3];default:return}};return e.getRSBlocks=function(o,i){let r=t(o,i);if(typeof r>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+i;let a=r.length/3,l=[];for(let d=0;d<a;d+=1){let h=r[d*3+0],c=r[d*3+1],p=r[d*3+2];for(let u=0;u<h;u+=1)l.push(n(c,p))}return l},e})(),Qa=function(){let s=[],n=0,e={};return e.getBuffer=function(){return s},e.getAt=function(t){let o=Math.floor(t/8);return(s[o]>>>7-t%8&1)==1},e.put=function(t,o){for(let i=0;i<o;i+=1)e.putBit((t>>>o-i-1&1)==1)},e.getLengthInBits=function(){return n},e.putBit=function(t){let o=Math.floor(n/8);s.length<=o&&s.push(0),t&&(s[o]|=128>>>n%8),n+=1},e},Uh=function(s){let n=Me.MODE_NUMBER,e=s,t={};t.getMode=function(){return n},t.getLength=function(r){return e.length},t.write=function(r){let a=e,l=0;for(;l+2<a.length;)r.put(o(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?r.put(o(a.substring(l,l+1)),4):a.length-l==2&&r.put(o(a.substring(l,l+2)),7))};let o=function(r){let a=0;for(let l=0;l<r.length;l+=1)a=a*10+i(r.charAt(l));return a},i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return t},Wh=function(s){let n=Me.MODE_ALPHA_NUM,e=s,t={};t.getMode=function(){return n},t.getLength=function(i){return e.length},t.write=function(i){let r=e,a=0;for(;a+1<r.length;)i.put(o(r.charAt(a))*45+o(r.charAt(a+1)),11),a+=2;a<r.length&&i.put(o(r.charAt(a)),6)};let o=function(i){if("0"<=i&&i<="9")return i.charCodeAt(0)-48;if("A"<=i&&i<="Z")return i.charCodeAt(0)-65+10;switch(i){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+i}};return t},Kh=function(s){let n=Me.MODE_8BIT_BYTE,e=s,t=Vt.stringToBytes(s),o={};return o.getMode=function(){return n},o.getLength=function(i){return t.length},o.write=function(i){for(let r=0;r<t.length;r+=1)i.put(t[r],8)},o},Vh=function(s){let n=Me.MODE_KANJI,e=s,t=Vt.stringToBytes;(function(r,a){let l=t(r);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let o=t(s),i={};return i.getMode=function(){return n},i.getLength=function(r){return~~(o.length/2)},i.write=function(r){let a=o,l=0;for(;l+1<a.length;){let d=(255&a[l])<<8|255&a[l+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(l+1)+"/"+d;d=(d>>>8&255)*192+(d&255),r.put(d,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},i},Za=function(){let s=[],n={};return n.writeByte=function(e){s.push(e&255)},n.writeShort=function(e){n.writeByte(e),n.writeByte(e>>>8)},n.writeBytes=function(e,t,o){t=t||0,o=o||e.length;for(let i=0;i<o;i+=1)n.writeByte(e[i+t])},n.writeString=function(e){for(let t=0;t<e.length;t+=1)n.writeByte(e.charCodeAt(t))},n.toByteArray=function(){return s},n.toString=function(){let e="";e+="[";for(let t=0;t<s.length;t+=1)t>0&&(e+=","),e+=s[t];return e+="]",e},n},Gh=function(){let s=0,n=0,e=0,t="",o={},i=function(a){t+=String.fromCharCode(r(a&63))},r=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return o.writeByte=function(a){for(s=s<<8|a&255,n+=8,e+=1;n>=6;)i(s>>>n-6),n-=6},o.flush=function(){if(n>0&&(i(s<<6-n),s=0,n=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)t+="="}},o.toString=function(){return t},o},qh=function(s){let n=s,e=0,t=0,o=0,i={};i.read=function(){for(;o<8;){if(e>=n.length){if(o==0)return-1;throw"unexpected end of file./"+o}let l=n.charAt(e);if(e+=1,l=="=")return o=0,-1;if(l.match(/^\s$/))continue;t=t<<6|r(l.charCodeAt(0)),o+=6}let a=t>>>o-8&255;return o-=8,a};let r=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return i},Yh=function(s,n){let e=s,t=n,o=new Array(s*n),i={};i.setPixel=function(d,h,c){o[h*e+d]=c},i.write=function(d){d.writeString("GIF87a"),d.writeShort(e),d.writeShort(t),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(e),d.writeShort(t),d.writeByte(0);let h=2,c=a(h);d.writeByte(h);let p=0;for(;c.length-p>255;)d.writeByte(255),d.writeBytes(c,p,255),p+=255;d.writeByte(c.length-p),d.writeBytes(c,p,c.length-p),d.writeByte(0),d.writeString(";")};let r=function(d){let h=d,c=0,p=0,u={};return u.write=function(g,v){if(g>>>v)throw"length over";for(;c+v>=8;)h.writeByte(255&(g<<c|p)),v-=8-c,g>>>=8-c,p=0,c=0;p=g<<c|p,c=c+v},u.flush=function(){c>0&&h.writeByte(p)},u},a=function(d){let h=1<<d,c=(1<<d)+1,p=d+1,u=l();for(let m=0;m<h;m+=1)u.add(String.fromCharCode(m));u.add(String.fromCharCode(h)),u.add(String.fromCharCode(c));let g=Za(),v=r(g);v.write(h,p);let T=0,E=String.fromCharCode(o[T]);for(T+=1;T<o.length;){let m=String.fromCharCode(o[T]);T+=1,u.contains(E+m)?E=E+m:(v.write(u.indexOf(E),p),u.size()<4095&&(u.size()==1<<p&&(p+=1),u.add(E+m)),E=m)}return v.write(u.indexOf(E),p),v.write(c,p),v.flush(),g.toByteArray()},l=function(){let d={},h=0,c={};return c.add=function(p){if(c.contains(p))throw"dup key:"+p;d[p]=h,h+=1},c.size=function(){return h},c.indexOf=function(p){return d[p]},c.contains=function(p){return typeof d[p]<"u"},c};return i},Xh=function(s,n,e){let t=Yh(s,n);for(let a=0;a<n;a+=1)for(let l=0;l<s;l+=1)t.setPixel(l,a,e(l,a));let o=Za();t.write(o);let i=Gh(),r=o.toByteArray();for(let a=0;a<r.length;a+=1)i.writeByte(r[a]);return i.flush(),"data:image/gif;base64,"+i},el=Vt,Zp=Vt.stringToBytes;function tl(s){let n=el(0,"M");n.addData(s),n.make();let e=n.getModuleCount(),t="";for(let o=0;o<e;o++)for(let i=0;i<e;i++)n.isDark(o,i)&&(t+=`M${i} ${o}h1v1h-1z`);return{size:e,d:t}}var Jh=1e4,Cn=class extends Oe{constructor(){super();this.secret=null;this.expiresAt=0;this.running=!1;this.code=null,this.problem=null,this.remaining=0}start(){this.running||(this.running=!0,this.hidden=!1,this.ticker=setInterval(()=>{this.remaining=Math.max(0,Math.round((this.expiresAt-Date.now())/1e3))},1e3),this.newCode())}stop(){this.running=!1,clearTimeout(this.timer),clearInterval(this.ticker),this.secret=null}disconnectedCallback(){super.disconnectedCallback(),this.stop()}later(e,t){clearTimeout(this.timer),this.running&&(this.timer=setTimeout(e,t))}async newCode(){try{let e=await Ya();if(!this.running)return;this.code=e.code,this.secret=e.secret,this.expiresAt=Date.now()+e.expires_in*1e3,this.remaining=e.expires_in,this.problem=null,this.later(()=>void this.poll(e.interval*1e3),e.interval*1e3)}catch(e){this.code=null,this.problem=e instanceof Mt&&e.busy?"Too many screens are asking to pair. Trying again shortly.":"Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.newCode(),Jh)}}async poll(e){let t=this.secret;if(t)try{let o=await Xa(t,location.origin);if(!this.running||t!==this.secret)return;if(this.problem=null,o.status==="paired"){this.stop(),this.dispatchEvent(new CustomEvent("paired",{detail:o.auth}));return}if(o.status==="expired"||Date.now()>=this.expiresAt){this.newCode();return}this.later(()=>void this.poll(e),e)}catch{this.problem="Can’t reach Home Assistant. Trying again shortly.",this.later(()=>void this.poll(e),Math.max(e,5e3))}}qr(){if(!this.code)return w;let{size:e,d:t}=tl(qa(location.origin,this.code));return f`<svg viewBox="0 0 ${e} ${e}" role="img" aria-label="QR code to approve this screen" shape-rendering="crispEdges">
      ${le`<path d=${t} fill="#1c1e22" />`}
    </svg>`}render(){let e=Math.ceil(this.remaining/60);return f`<div class="card" role="main">
      <div>
        <h1>Pair this screen</h1>
        <p class="lead">Approve it once from your phone and it will open the family board from now on.</p>
        <p class="code ${this.code?"":"wait"}" aria-live="polite">${this.code?Ga(this.code):"····-····"}</p>
        <ol class="steps">
          <li><b>Scan the QR code</b> with your phone and press <b>Allow</b>.</li>
          <li>
            Or open <span class="addr">${location.host}${Ui}?${Wi}</span> and type the code.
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
    </div>`}};Cn.styles=ft`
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
  `,Cn.properties={code:{state:!0},problem:{state:!0},remaining:{state:!0}};customElements.get("mydashlight-pairing")||customElements.define("mydashlight-pairing",Cn);var Ki="hassTokens";function nl(){try{let s=localStorage.getItem(Ki);return s?JSON.parse(s):null}catch{return null}}function Vi(s){try{s?localStorage.setItem(Ki,JSON.stringify(s)):localStorage.removeItem(Ki)}catch{}}function Qh(s){let n=document.getElementById("problem");n&&(n.hidden=!1,n.querySelector("p").textContent=s)}function Zh(){let s=document.querySelector("mydashlight-pairing");return s?new Promise(n=>{let e=t=>{s.stop(),s.hidden=!0,n(t)};s.addEventListener("paired",t=>e(t.detail),{once:!0}),s.addEventListener("password",()=>e(null),{once:!0}),s.start()}):Promise.resolve(null)}async function eu(){let s=document.querySelector("mydashlight-board");if(!s)return;s.kiosk=!0;let n=location.search.includes("auth_callback");if(!n&&!nl()){let e=await Zh();e&&Vi(e)}try{let e=await uo({hassUrl:location.origin,loadTokens:async()=>nl(),saveTokens:Vi});n&&history.replaceState(null,"",location.pathname+yi(location.search));let t=await po({auth:e});s.backend=new Bn(t),ja(t),Na(t,Ba(import.meta.url),{reload:tu,idleFor:()=>Date.now()-rl}),t.addEventListener("reconnect-error",(o,i)=>{i===2&&il()})}catch(e){if(e===2){il();return}Qh(e===1?"Can’t reach Home Assistant. Trying again in a minute.":`Couldn’t sign in to Home Assistant (${String(e)}). Trying again in a minute.`),setTimeout(()=>location.reload(),6e4)}}var rl=Date.now();for(let s of["pointerdown","keydown","wheel"])document.addEventListener(s,()=>rl=Date.now(),{capture:!0,passive:!0});var sl="mydashlight-reloaded-for";function tu(s){try{if(sessionStorage.getItem(sl)===s)return;sessionStorage.setItem(sl,s)}catch{}location.reload()}function il(){Vi(null),location.replace(location.pathname+yi(location.search))}var al=_t(location.search),ol=document.querySelector("mydashlight-keyboard");ol&&al.keyboard!==!1&&Va(ol);al.cursor!=="show"&&Ia();eu();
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
