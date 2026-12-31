'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const app=$('#app'), panel=$('#panel');
const load=(key,def)=>{try{return JSON.parse(localStorage.getItem('sm1'+key))??def}catch{return def}};
const save=(key,value)=>{try{localStorage.setItem('sm1'+key,JSON.stringify(value))}catch{}};
const valid=StudioStyle.valid;
let shortlist=load('picks',[]).filter(valid), wishes=load('wish',[]), bag=load('bag',[]), chosen=load('logos',[0,1,2,3,4,5]);
let selected=-1, logo=-1, phone=false, page='sites', slide=0, searchText='', filter='featured', sort='default', toastId, shareData=[], galleryScroll=0, returnTo='', focusReturn;
let detailId=0,variant='',amount=1;
const key=(i=selected,l=logo)=>StudioStyle.identify(i,l);
function toast(t){const x=$('#notice');x.textContent=t;x.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>x.classList.remove('show'),2400)}
const isShop=()=>selected>=0;
const favBtn=(i,l,wide=false,k=key(i,l))=>{
 const on=shortlist.includes(k);
 const label=(on?'Remove from shortlist':'Save to shortlist')+' · '+designs[i].name+' / '+designs[l].logo;
 return `<button data-a="save:${k}" class="saveBtn ${wide?'wide':''} ${on?'on':''}" aria-pressed="${on}" aria-label="${label}" title="${label}">${icon('heart',wide?19:21,on)}${wide?'<span>'+(on?'Saved':'Save')+'</span>':''}</button>`;
}
const devices=()=>`<div class="devices" role="group" aria-label="Preview size">${['desktop','mobile'].map((d,k)=>`<button data-a="device:${k}" aria-pressed="${k===+phone}" class="${k===+phone?'active':''}">${icon(d,18)}<span>${k?'Mobile':'Desktop'}</span></button>`).join('')}</div>`;
const studioHead=()=>`<header class="studioBar"><div class="wrap">${btn('sites',brand(0)+'<span class="studioLabel">Design Studio</span>','studioBrand','Showmart Design Studio')}<nav aria-label="Studio views">${btn('sites',icon('grid',18)+'Storefronts',page==='sites'?'active':'')}${btn('logos',icon('shapes',20)+'Logos',page==='logos'?'active':'')}</nav><div class="studioActions">${StudioStyle.switchTheme()}${btn('shortlist',icon('heart',18)+'Shortlist <b>'+shortlist.length+'</b>','shortBtn '+(page==='shortlist'?'here':''))}</div></div></header>`;
const layoutObserver=new ResizeObserver(entries=>{for (const {target,contentRect:{width}} of entries){
 const screen=target.querySelector('.screen');if(!screen)continue;
 const mobile=target.classList.contains('phonePreview');
 const scale=mobile?Math.min(width*.88/390,.94):width/1180;
 screen.style.transform='scale('+scale+')';
}});
function card(i,l,combo=false,id=key(i,l)){
 const d=designs[i], description=StudioStyle.describeKey(id);
 return `<article class="concept" data-look="${id}">
 <div class="thumb ${phone?'phonePreview':''}" style="--tint:${d.swatches[0]}">
 <div class="screen" inert aria-hidden="true"><div class="store s${i}">${aboveFold(i,l,true)}</div></div>
 <a href="#design/${id}" class="cover" aria-label="Open ${d.name} storefront"><span>Open design</span></a>
 </div><div class="caption"><a href="#design/${id}"><span class="index">${num(i)}</span><div>${d.name}${combo?'<small>Logo '+num(l)+' · '+designs[l].logo+'</small>'+(description?'<small>'+description+'</small>':''):''}</div></a>${combo?'':`<div class="swatches" aria-hidden="true">${d.swatches.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`}${favBtn(i,l,false,id)}</div></article>`
}
function logoCard(d){
 return `<article class="concept logoCard"><button class="logoSample" data-a="pair:${d.i}" style="--ink:${d.swatches[0]}">${brand(d.i)}<span class="glyph">${brand(d.i)}</span></button><div class="caption">${btn('pair:'+d.i,`<span class="index">${num(d.i)}</span>${d.logo}`,'logoname')}${btn('pair:'+d.i,'Try logo','outline')}</div></article>`;
}
const solid=(action,t,ic)=>btn(action,(ic?icon(ic,18):'')+t,'primary');
function gallery(){
 const saved=page==='shortlist',shared=page==='picks',logos=page==='logos',picks=shared?shareData:shortlist;
 const name=logos?'Logo concepts':shared?'Shared shortlist':saved?'Your shortlist':'Storefront concepts';
 const desc=logos?'Try any of these six logos on the storefront of your choice.':shared?'Open a pairing to explore it or save it to your own shortlist.':saved?'Your saved designs include the logo, colours, type and layout you chose.':'Personalise all six or open a design to style it individually.';
 document.title='Showmart — '+name;
 const items=logos?designs.map(logoCard).join(''):saved||shared?picks.map(k=>card(+k[0],+k[1],true,k)).join(''):designs.map(d=>card(d.i,chosen[d.i])).join('');
 app.innerHTML=studioHead()+`<main class="wrap gallery"><div class="intro"><div><h1>${name}</h1><p>${desc}</p></div>${logos?'':saved?(items?solid('share','Share shortlist','share'):''):shared?devices():'<div class="previewActions">'+devices()+StudioStyle.toggler('galleryPaint')+'</div>'}</div>
 ${items?`<div class="deck ${phone?'mobileDeck':''}">${items}</div>`:empty('heart','No designs saved yet','Tap the heart on a design to keep it here.','sites','Browse storefronts')}
 <footer class="studioFoot"><span>Showmart Nigeria · Design preview</span><span>Sample catalogue and prices. No real orders.</span></footer></main>`;
 $$('.thumb').forEach(el=>layoutObserver.observe(el));StudioStyle.refreshStudio();
}
function empty(ic,title,desc,action,t){return `<section class="empty">${icon(ic,36)}<h3>${title}</h3><p>${desc}</p>${solid(action,t)}</section>`}
function toolbar(){return `<header class="reviewBar">
 ${btn('gallery',icon('grid',18)+'<span>All designs</span>','goGallery','All designs')}
 <div class="switcher">${ib('prev','left','Previous design',17)}<label class="selector"><span>${num(selected)} &nbsp; ${designs[selected].name}</span>${icon('down',14)}<select aria-label="Switch storefront" id="designSelect">${designs.map(d=>`<option value="${d.i}" ${d.i===selected?'selected':''}>${num(d.i)} · ${d.name}</option>`).join('')}</select></label>${ib('next','right','Next design',17)}</div>
 <div class="reviewActions">${StudioStyle.toggler("shopPaint")}${btn('choose',icon('shapes',18)+'<span>Switch logo</span>','changeLogo','Switch logo')}${favBtn(selected,logo,true)}${ib('share','share','Share this design',18)}</div></header>`}
const wishButton=id=>btn('wishItem:'+id,icon('heart',19,wishes.includes(id)),'itemWish ib '+(wishes.includes(id)?'liked':''),(wishes.includes(id)?'Unsave ':'Save ')+goods[id].name);
function tile(id){
 const p=goods[id];return `<article class="product"><div class="pPhoto">${btn('item:'+id,img('p'+id,p.name),'photoBtn')}${wishButton(id)}${p.old?`<span class="discount">−${Math.round(100*(1-p.price/p.old))}%</span>`:''}</div><div class="pInfo"><div><small>${cats[p.c]}</small>${btn('item:'+id,p.name,'pName')}<strong>${price(p.price)}</strong> ${p.old?'<del>'+price(p.old)+'</del>':''}</div>${ib('add:'+id,'plus','Add '+p.name+' to bag',18,'quick')}</div></article>`
}
function catalogue(){
 let rows=[...goods].filter(p=>{
 const matches=filter==='featured'?designs[selected].order.includes(p.id):filter==='sale'?p.old:filter==='all'?true:p.c===+filter;
 return matches && (!searchText||[p.name,cats[p.c],p.desc].join(' ').toLowerCase().includes(searchText.toLowerCase()));
 });
 if(filter==='featured')rows.sort((a,b)=>designs[selected].order.indexOf(a.id)-designs[selected].order.indexOf(b.id));
 if(sort==='low')rows.sort((a,b)=>a.price-b.price);if(sort==='high')rows.sort((a,b)=>b.price-a.price);
 const heading=searchText?`Results for “${esc(searchText)}”`:filter==='featured'?sectionNames[selected]:filter==='sale'?'Price drops':filter==='all'?'All products':cats[filter];
 const content=`<div class="sectionTitle"><h2>${selected===5?icon('sparkle',30):''}${heading}</h2><label class="sort">${icon('filter',17)}<span>${{default:'Sort by',low:'Price ↑',high:'Price ↓'}[sort]}</span>${icon('down',15)}<select id="sort" aria-label="Sort products">${[['default','Featured'],['low','Lowest price'],['high','Highest price']].map(([v,t])=>`<option value="${v}" ${v===sort?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <nav class="filters" aria-label="Filter products">${[['featured','Featured'],['all','Shop all'],...cats.map((c,i)=>[i,c]),['sale','Price drops']].map(([k,c])=>`<button class="${String(k)===filter?'current':''}" data-a="filter:${k}" aria-pressed="${String(k)===filter}">${c}</button>`).join('')}${searchText?btn('list',icon('close',16)+'Clear search'):''}</nav>
 ${rows.length?`<div class="productGrid">${rows.map(p=>tile(p.id)).join('')}</div>`:empty('search','No matches','Try another search or browse the full collection.','list','See all products')}`;
 return content;
}
function shopping(){
 const i=selected, l=logo;
 document.title='Showmart · '+designs[i].name;
 app.innerHTML=toolbar()+`<div class="viewport"><main class="store live s${i}">${aboveFold(i,l)}
 <section id="catalogue" class="stock">${catalogue()}</section>
 ${i?departmentRow():''}
 <div class="benefits">${[['shield','Verified sellers'],['bag','Escrow protection'],['truck','36 states & FCT'],['back','7-day returns']].map(([ic,t])=>btn('guide',icon(ic,23)+t)).join('')}</div>
 <footer class="storeFoot">${btn('top',brand(l),'homeLogo','Back to top')}<nav>${btn('grid','All departments')}${btn('guide','Delivery & returns')}${btn('seller','Sell on Showmart')}${btn('gallery','All designs')}</nav>
 <div>Showmart Nigeria · Interactive concept. Sample products and prices. No purchases are processed.</div></footer></main></div>`;
 updateCount();
}
function view(){
 $('#notice').classList.remove('show');closePanel();layoutObserver.disconnect();
 const path=location.hash.slice(1).split('/');
 if(path[0]==='design'&&valid(path[1])){
  if(!isShop()){galleryScroll=scrollY;returnTo=page==='picks'?locationForPicks():page}
  selected=+path[1][0];logo=+path[1][1];StudioStyle.selectedStyle(path[1]);slide=0;filter='featured';searchText='';sort='default';shopping();window.scrollTo(0,0);
 }else{
  const wasShop=isShop();selected=-1;logo=-1;
  page=['logos','shortlist','picks'].includes(path[0])?path[0]:'sites';
  shareData=[...new Set((path[1]||'').split('-').filter(valid))].slice(0,96);
  gallery();window.scrollTo(0,wasShop&&path[0]===returnTo.split('/')[0]?galleryScroll:0)
 }
 StudioStyle.routeUpdate();
}
const locationForPicks=()=>'picks/'+shareData.join('-');
function route(str,replace=false){
 if(replace){history.replaceState(null,'','#'+str);view()}
 else if(location.hash==='#'+str)view();else location.hash=str;
}
function toDesign(i){i=(i+6)%6;route('design/'+key(i,chosen[i]),isShop())}
function updateCount(){$$('.count').forEach(el=>{el.hidden=!bag.length;el.textContent=bag.reduce((s,b)=>s+b.qty,0)})}
function closePanel(){if(panel.open)panel.close();document.body.classList.remove('modal');}
function show(title,content,style=''){
 if(!panel.open)focusReturn=document.activeElement;
 panel.className=style;
 panel.innerHTML=`<div class="dialogHead"><h2 id="dialogTitle">${esc(title)}</h2>${ib('close','close','Close',21)}</div><div class="inner">${content}</div>`;
 if(!panel.open)panel.showModal();document.body.classList.add('modal');panel.scrollTop=0;
}
function pickLogo(){
 show('Switch logo',`<p>Try a new logo on ${designs[selected].name}. Your saved pairings will stay in your shortlist.</p><div class="logoChoices">${designs.map(d=>btn('logo:'+d.i,`${brand(d.i)}<small>${num(d.i)} · ${d.logo}</small>${d.i===logo?icon('check',16):''}`,d.i===logo?'picked':'')).join('')}</div>`,'logosDialog')
}
function pair(n){
 show('Try '+designs[n].logo,`<div class="demoLogo">${brand(n)}</div><p>Choose a storefront for this logo.</p><div class="pairList">${designs.map(d=>btn('pairWith:'+d.i+''+n,`<i style="background:${d.swatches[0]}"></i>${num(d.i)} · ${d.name}${icon('right',16)}`)).join('')}</div>`)
}
function saveChoice(k){
 const added=!shortlist.includes(k);shortlist=added?[...shortlist,k]:shortlist.filter(x=>x!==k);save('picks',shortlist);
 if(page==='shortlist'&&!isShop()){layoutObserver.disconnect();gallery()}
 else{
 $$('[data-a="save:'+k+'"]').forEach(el=>el.outerHTML=favBtn(+k[0],+k[1],isShop(),k));
 if($('.shortBtn b'))$('.shortBtn b').textContent=shortlist.length;
 }
 toast(added?'Saved '+designs[+k[0]].name+' with '+designs[+k[1]].logo:'Removed from shortlist')
}
function share(){
 const pairs=isShop()?[key()]:shortlist;
 const url=location.href.split('#')[0]+'#'+(isShop()?'design/'+key():'picks/'+pairs.join('-'));
 const text=['My Showmart '+(pairs.length>1?'picks':'pick'),...pairs.map(k=>num(+k[0])+' '+designs[+k[0]].name+' + logo '+num(+k[1])+' '+designs[+k[1]].logo+(StudioStyle.describeKey(k)?' ('+StudioStyle.describeKey(k)+')':'')),url].join('\n');
 show(isShop()?'Share this design':'Share your shortlist',`<p>Copy your selection or open a WhatsApp draft. Your shopping bag and saved products stay on this device.</p><textarea id="shareText" readonly rows="6">${esc(text)}</textarea><div class="spread">${solid('copy','Copy selection','copy')}<a class="outline" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>`)
}
function goStock(f,query=''){
 closePanel();filter=String(f);searchText=query.trim();sort='default';
 const searchInput=$('.shopnav input');
 if (searchInput){searchInput.value=searchText;searchInput.blur()}
 const results=$('#catalogue');
 results.innerHTML=catalogue();
 const bar=$('.filters'),active=$('.filters .current');
 if(active)bar.scrollLeft=active.getBoundingClientRect().left-bar.getBoundingClientRect().left-16;
 results.scrollIntoView({block:'start',behavior:document.documentElement.dataset.motion==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function search(){
 show('Search Showmart',`${searchField()}<p>Browse by department</p><div class="dialogCats">${cats.map((c,i)=>btn('cat:'+i,img('c'+i)+c)).join('')}</div>`);
 $('#panel input').focus()
}
function item(id,keep=false){
 const p=goods[id];if(!keep){detailId=id;amount=1;variant=p.options?.[0]||''}
 show(p.name,`<div class="detail"><div class="detailimg">${img('p'+id,p.name)}${wishButton(id)}</div><div class="dInfo"><small>${cats[p.c]} · Sample listing</small>
 <h3>${price(p.price)} ${p.old?'<del>'+price(p.old)+'</del>':''}</h3><p>${p.desc}</p>
 ${p.options?`<strong>${id===7?'Storage':'Size'}</strong><div class="sizes">${p.options.map(v=>btn('option:'+v,v,v===variant?'picked':'')).join('')}</div>`:''}
 <div class="quantity">Quantity ${stepper('amount',amount)}</div>
 ${solid('addDetail','Add to bag','bag')}</div></div>`,'detailPanel')
}
function stepper(a,n){return `<div class="stepper">${ib(a+':minus','minus','Decrease quantity',16)}<span>${n}</span>${ib(a+':plus','plus','Increase quantity',16)}</div>`}
function add(id,option='',qty=1){
 const entry=bag.find(b=>b.id===id&&b.option===option);
 if(entry)entry.qty+=qty;else bag.push({id,option,qty});
 save('bag',bag);updateCount();showBag()
}
function productLines(ids){return ids.map(id=>btn('item:'+id,img('p'+id)+`<span>${goods[id].name}<small>${price(goods[id].price)}</small></span>`+icon('right',18),'productLine')).join('')}
function showBag(summary=false){
 const total=bag.reduce((sum,b)=>sum+goods[b.id].price*b.qty,0);
 const contents=bag.map(({id,qty,option},k)=>`<div class="bagRow">${img('p'+id,goods[id].name)}<div>${goods[id].name}${option?' · '+option:''}<small>${price(goods[id].price)} ${summary?'× '+qty:''}</small>${summary?'':stepper('qty'+k,qty)}</div>${summary?'':ib('remove:'+k,'close','Remove '+goods[id].name,18)}</div>`).join('');
 show(summary?'Demo order summary':'Shopping bag',!bag.length?empty('bag','Your bag is empty','Explore the sample collection and try adding a product.','list','Explore products'):contents+`<div class="total"><span>Subtotal</span>${price(total)}</div><p>${summary?'Preview complete. No order was placed and no payment was collected.':'Sample prices exclude delivery. This demo cannot process purchases.'}</p>${summary?solid('close','Continue browsing'):solid('summary','Preview order')}`);
}
function flipWish(id){
 const had=wishes.includes(id);wishes=had?wishes.filter(i=>i!==id):[...wishes,id];save('wish',wishes);
 $$('[data-a="wishItem:'+id+'"]').forEach(el=>el.outerHTML=wishButton(id));
 if(panel.open&&$('.listOfWishes'))wishList();
 else if(!panel.open)toast(had?'Removed from saved products':'Product saved');
}
function wishList(){
 show('Saved products',wishes.length?`<div class="listOfWishes">${wishes.map(id=>`<div>${productLines([id])}${wishButton(id)}</div>`).join('')}</div>`:empty('heart','No saved products','Tap a heart on a product to save it for later.','list','Browse products'))
}
function guide(seller){
 show(seller?'Sell on Showmart':'Shopping on Showmart',seller?`<p>The Showmart vendor programme connects Nigerian sellers with shoppers nationwide.</p><h3>Getting started</h3><p>Prepare your business registration and identity details, then select “Become a Vendor” on the live website to apply.</p>`:`<h3>Verified sellers</h3><p>Showmart describes business registration and identity checks for its marketplace sellers.</p><h3>Payment and delivery</h3><p>The live store offers Paystack escrow, order tracking and delivery to all 36 states and the FCT.</p><h3>Returns</h3><p>Check your order on arrival. Contact Customer Care on Showmart within the stated seven-day return window.</p>`);
 $('.inner').insertAdjacentHTML('beforeend','<a class="primary" target="_blank" rel="noopener" href="https://www.showmart.com.ng/">Visit live Showmart</a>')
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-a]');
 if(!el)return;
 const [a,v]=el.dataset.a.split(':'),n=+v;
 if(a.startsWith('qty')){
  const row=Number(a.slice(3));bag[row].qty+=v==='plus'?1:-1;if(!bag[row].qty)bag.splice(row,1);save('bag',bag);updateCount();showBag();return
 }
 switch(a){
 case 'switchmode':StudioStyle.quick();break;
 case 'sites':case 'logos':case 'shortlist':route(a);break;
 case 'gallery':route('sites');break;
 case 'device':phone=!!n;layoutObserver.disconnect();gallery();break;
 case 'pair':pair(n);break;
 case 'pairWith':chosen[v[0]]=+v[1];save('logos',chosen);route('design/'+key(+v[0],+v[1]));break;
 case 'choose':pickLogo();break;
 case 'logo':{
  logo=n;chosen[selected]=n;save('logos',chosen);history.replaceState(null,'','#design/'+key());closePanel();
  $$('.homeLogo').forEach(b=>b.innerHTML=brand(n));$('.reviewBar').outerHTML=toolbar();window.scrollTo(0,0);toast('Logo '+num(n)+' · '+designs[n].logo);break;
 }
 case 'save':saveChoice(v);break;
 case 'prev':toDesign(selected-1);break;
 case 'next':toDesign(selected+1);break;
 case 'share':share();break;
 case 'copy':{
 const t=$('#shareText');t.select();try{await navigator.clipboard.writeText(t.value);el.textContent='Copied'}catch{el.textContent=document.execCommand('copy')?'Copied':'Select and copy text'}break}
 case 'top':window.scrollTo({top:0,behavior:document.documentElement.dataset.motion==='1'?'instant':'smooth'});break;
 case 'close':closePanel();break;
 case 'slide':slide=n;$('.campaign').innerHTML=mast(selected,n);break;
 case 'search':search();break;
 case 'menu':show('Showmart',`<div class="pairList">${[['list','All products'],['grid','All departments'],['sale','Price drops'],['wish','Saved products'],['guide','Delivery & returns'],['seller','Sell on Showmart']].map(([act,t])=>btn(act,t+icon('right',18))).join('')}</div>`);break;
 case 'grid':show('All departments',`<div class="dialogCats">${cats.map((c,id)=>btn('cat:'+id,img('c'+id)+c)).join('')}</div>${solid('list','Browse all products')}`);break;
 case 'cat':case 'filter':goStock(v,a==='filter'?searchText:'');break;
 case 'list':goStock('all');break;
 case 'sale':goStock('sale');break;
 case 'guide':case 'seller':guide(a==='seller');break;
 case 'item':item(n);break;
 case 'add':goods[n].options?item(n):add(n);break;
 case 'addDetail':add(detailId,variant,amount);break;
 case 'option':variant=v;item(detailId,true);break;
 case 'amount':amount=Math.max(1,amount+(v==='plus'?1:-1));$('.quantity .stepper span').textContent=amount;break;
 case 'remove':bag.splice(n,1);save('bag',bag);updateCount();showBag();break;
 case 'summary':case 'bag':showBag(a==='summary');break;
 case 'wish':wishList();break;
 case 'wishItem':flipWish(n);break;
 case 'room':show('Shop the room',img('living','Warm, naturally lit living room','roomPhoto')+productLines([5,12,8,15])+solid('cat:3','See all homeware'));break;
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='designSelect')toDesign(+e.target.value);
 if(e.target.id==='sort'){sort=e.target.value;$('#catalogue').innerHTML=catalogue()}
});
document.addEventListener('submit',e=>{
 if(e.target.matches('[data-search]')){e.preventDefault();goStock('all',e.target.querySelector('input').value)}
});
panel.addEventListener('close',()=>{document.body.classList.remove('modal');if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true})});
panel.addEventListener('click',e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()});
window.addEventListener('hashchange',view);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open&&isShop()&&!['INPUT','SELECT'].includes(e.target.tagName))route(returnTo||'sites')});
history.scrollRestoration='manual';view();
