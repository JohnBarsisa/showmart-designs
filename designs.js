'use strict';
const designs=[
  ['Market Blue','Smart Bag',['#1346e4','#94c5ff','#ff782a'],[7,1,2,0,3,6,4,5]],
  ['The Edit','Monogram',['#623121','#c9652a','#f5ead6'],[6,2,14,1,11,3,13,8]],
  ['After Hours','Signal',['#161617','#fb631d','#9c9d9e'],[0,7,13,4,10,9,1,14]],
  ['Street Rush','Speedmark',['#153825','#cefb41','#ff5d23'],[1,13,14,0,2,6,7,11]],
  ['At Home','Arch',['#614633','#b48b65','#e4dac5'],[5,12,15,8,9,10,4,2]],
  ['Glow Market','Bloom',['#be194d','#ffadbd','#a693ed'],[3,11,2,7,14,1,13,6]]
].map(([name,logo,swatches,order],i)=>({name,logo,swatches,order,i}));
const cats=['Electronics','Fashion','Beauty','Home','Computing','Energy'];
const goods=[
 ['Studio headphones',0,89000,110000,'Graphite over-ear headphones with soft padded ear cushions.'],
 ['Sprint mesh runners',1,48000,60000,'White mesh, forest green panels and lime laces on a cushioned sole.',['39','40','41','42','43','44']],
 ['Cocoa shoulder bag',1,36500,0,'A structured shoulder bag with a curved flap and gold-tone clasp.'],
 ['Rose glow serum',2,12500,16500,'A lightweight facial serum in a frosted pink dropper bottle. 30 ml.'],
 ['Air 14 laptop',4,650000,0,'A slim, silver 14-inch laptop with a compact keyboard for everyday work.'],
 ['Cloud bouclé sofa',3,420000,0,'A soft, curved two-seater in cream bouclé with a rust accent cushion.'],
 ['Terra pleated dress',1,58000,72500,'An occasion dress with a draped waist and sculptural sleeves.',['XS','S','M','L','XL']],
 ['Midnight smartphone',0,495000,550000,'A deep blue smartphone with three rear cameras. Choose a storage capacity.',['128 GB','256 GB']],
 ['Olive ceramic vase',3,24000,0,'A rounded, hand-finished vase in warm bronze tones. Stem included.'],
 ['Portable power station',5,325000,390000,'A compact backup power unit with a carry handle, USB ports and AC outlets.'],
 ['Cloud keyboard',4,38000,0,'A compact mechanical keyboard with cream keycaps and blue accents.'],
 ['Coral satin lipstick',2,9500,12500,'A warm coral-red lip colour with a soft satin finish. 3.5 g.'],
 ['Walnut coffee table',3,145000,0,'A low circular table with a dark walnut finish and sculpted legs.'],
 ['Active smartwatch',0,42000,50000,'An everyday watch with a dark green sports strap and a square display.'],
 ['Tortoise sunglasses',1,18500,0,'Polished tortoiseshell frames with dark lenses and rounded corners.'],
 ['Rattan pendant',3,54500,0,'A woven dome pendant that casts warm patterns of light.']
].map(([name,c,price,old,desc,options],id)=>({id,name,c,price,old,desc,options}));
const paths={
 palette:'<path d="M12 3C6.2 3 2 7.2 2 12s4.6 9 9 9c3.4 0 1.8-3.1 3-4.5 1.3-1.6 5.7.4 7.3-2.3C23.2 10.5 19.4 3 12 3Z"/><g fill="currentColor" stroke="none"><circle cx="6.4" cy="12.7" r="1.3"/><circle cx="9.1" cy="8.2" r="1.3"/><circle cx="14.3" cy="7.8" r="1.3"/><circle cx="17.6" cy="11.4" r="1.3"/></g>',
 original:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
 undo:'<path d="M8 4 3 9l5 5M3 9h12a6 6 0 1 1 0 12h-4"/>',
 shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2.6 0 3.7-2.1 4.5-3.3M14 9c1.3-2 2.5-3 5-3h2m-3-3 3 3-3 3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 shapes:'<path d="M8 10 12.5 2l4.6 8Z"/><rect x="2.5" y="14" width="7.5" height="7.5" rx="1"/><circle cx="17.8" cy="17.7" r="4.1"/>',
 desktop:'<rect x="2" y="3.5" width="20" height="13.6" rx="2"/><path d="M12 17v4m-4 0h8"/>',
 mobile:'<rect x="5.5" y="1.8" width="13" height="20.4" rx="2.4"/><path d="M11 19h2"/>',
 heart:'<path d="M20.87 5.45a5.67 5.67 0 0 0-8.03 0l-.84.87-.84-.87a5.68 5.68 0 0 0-8.04 8.03L12 22l8.87-8.52a5.67 5.67 0 0 0 0-8.03Z"/>',
 bag:'<path d="M4.4 6.5h15.2l1.5 14H2.9Z"/><path d="M8.4 9V5.4a3.6 3.6 0 0 1 7.2 0V9"/>',
 search:'<circle cx="10.7" cy="10.6" r="7.4"/><path d="m16.2 16 5.2 5.3"/>',
 truck:'<path d="M5 17H2V5h13v12H9m6-9h4l3 5v4h-1.8m-5.2 0h1.2M15 13h7"/><circle cx="7" cy="17.6" r="2"/><circle cx="18.3" cy="17.6" r="2"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 shield:'<path d="M12 2Q7 5 3.5 5q-1 13 8.5 17Q21.5 18 20.5 5 17 5 12 2Z"/><path d="m8.3 11.5 2.6 2.6 5-5"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10M7 4.8l9 5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h14"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16h-.5A1.5 1.5 0 0 1 3 14.5v-10A1.5 1.5 0 0 1 4.5 3h10A1.5 1.5 0 0 1 16 4.5V5"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="5" cy="12" r="3"/><path d="m8 10.5 7-4m-7 7 7 4"/>',
 audio:'<path d="M3 15v-3a9 9 0 1 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
 watch:'<rect x="5" y="5" width="14" height="14" rx="4"/><path d="m8 5 1-3h6l1 3M8 19l1 3h6l1-3m-4-11v4l2 1"/>',
 bolt:'<path d="M14 1 3 14h8l-1 9 11-13h-8Z"/>', tag:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1"/>',
 sparkle:'<path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" fill="currentColor" stroke="none"/>',
 back:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
 filter:'<path d="M2 6h6m5 0h9M2 18h10m5 0h5"/><circle cx="10.5" cy="6" r="2.5"/><circle cx="14.5" cy="18" r="2.5"/>'
};
const icon=(name,size=20,fill=false)=>`<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const num=i=>'0'+(i+1), price=n=>'₦'+n.toLocaleString('en-NG'), esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const img=(file,alt='',cl='')=>`<img class="${cl}" src="media/${file}.webp" alt="${esc(alt)}" draggable="false">`;
const marks=[
 '<path d="M13 16V11a9 9 0 0 1 18 0v5" fill="none" stroke="currentColor" stroke-width="3.8"/><path d="M5 15q.4-4 5-4h24q4.6 0 5 4l2 21q.2 6-5 6H8q-5.2 0-5-6Z"/><path d="M29 18h-9q-5 0-5 4t5 4h4q5 0 5 4t-5 4H14" fill="none" stroke="var(--cut,#fff)" stroke-width="3.8" stroke-linecap="round"/>',
 '<g fill="none" stroke="currentColor"><ellipse cx="22" cy="22" rx="18" ry="21"/><path stroke-width="2.8" d="M30 13C30 4 11 7 15 16s19 7 15 16c-3 6-16 5-17-1"/><path stroke-width="1.3" d="M11 30V14l11 16 11-16v16"/></g>',
 '<g transform="skewX(-16) translate(6 0)"><rect x="2" y="14" width="7" height="16" rx="3.5"/><rect x="12" y="6" width="7" height="30" rx="3.5"/><rect x="22" y="1" width="7" height="42" rx="3.5"/><rect x="32" y="10" width="7" height="23" rx="3.5"/></g>',
 '<path d="M3 22 17 5h27L32 16H18l-4 4h26L25 39H0l11-11h11l4-4H3Z"/>',
 '<path fill="none" stroke="currentColor" stroke-width="2.5" d="M4 40V20a18 18 0 0 1 36 0v20H4Zm6 0V20a12 12 0 0 1 24 0v20m-18 0V20a6 6 0 0 1 12 0v20m-6 0V20"/>',
 Array.from({length:8},(_,i)=>`<ellipse cx="22" cy="12" rx="6.2" ry="11.5" transform="rotate(${i*45} 22 22)"/>`).join('')+'<circle cx="22" cy="22" r="5" fill="var(--cut,#fff)"/>'
];
function brand(i){return `<span class="brand mark${i}"><svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">${marks[i]}</svg><span>${[0,5].includes(i)?(i?'showmart':'Showmart'):[1,2,3].includes(i)?'SHOWMART':'Showmart'}</span></span>`}
const btn=(a,content,cl='',label='')=>`<button type="button" class="${cl}" data-a="${a}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${content}</button>`;
const ib=(a,ic,title,sz=21,cl='')=>btn(a,icon(ic,sz),'ib '+cl,title);
const navs=[
 [['grid','Departments'],['sale','Price drops'],['cat:1','Fashion'],['cat:0','Electronics'],['cat:3','Home'],['cat:2','Beauty']],
 [['list','Shop all'],['cat:1','Fashion'],['cat:2','Beauty'],['cat:3','Home']],
 [['list','Shop'],['cat:0','Electronics'],['cat:4','Computing'],['cat:5','Power'],['sale','Deals']],
 [['list','Shop all'],['cat:1','Apparel'],['cat:0','Tech'],['sale','Sale']],
 [['room','Shop the room'],['cat:3','Homeware'],['list','All products']],
 [['list','Shop all'],['cat:2','Beauty'],['cat:1','Fashion'],['sale','Offers']]
];
const searchField=()=>`<form class="searchline" data-search>${icon('search',19)}<input aria-label="Search products" placeholder="Search products and categories" type="search"><button aria-label="Submit search">Search</button></form>`;
function head(i,l){
 const mark=btn('top',brand(l),'homeLogo','Showmart home');
 const links=`<nav class="navLinks">${navs[i].map(([a,t])=>btn(a,(a==='grid'?icon('grid',17):'')+t)).join('')}</nav>`;
 const menu=ib('menu','menu','Menu',23,'smallMenu');
 const actions=`<div class="navTools">${ib('search','search','Search products',22,i===0?'smallMenu':'')}${ib('wish','heart','Saved products',22,'wishBtn')}${btn('bag',icon('bag',22)+'<b class="count" hidden></b>','ib bagBtn','Shopping bag')}</div>`;
 return `<header class="shopnav"><div class="shopline">${menu}${i===1?links+mark:mark+(i===0?searchField():links)}${i===0?btn('guide',icon('truck',21)+'Delivery','delivery'):''}${actions}</div>${i===0?'<div class="catnav">'+links+btn('seller','Sell on Showmart')+'</div>':''}</header>`;
}
const cta=(a,t)=>btn(a,t,'cta');
function mast(i,slide=0){
 const photo=(file,alt)=>img(file,alt,'heroImage');
 const pip=(id,x,y)=>`<button type="button" class="pin" style="left:${x}%;top:${y}%" data-a="item:${id}" aria-label="View ${goods[id].name}">${icon('plus',18)}<span>${goods[id].name}</span></button>`;
 const edit=[['The Lagos','Edit','fashion','Model in a pleated burnt orange dress',6],['In the','Bag','c1','A tan leather shoulder bag',2],['Finishing','Touches','c2','Rose skincare bottles',3]][slide];
 return [
 `<section class="hero blue">${photo('blue','Smiling shopper with bright paper bags and white headphones')}<div class="pitch"><div class="eyebrow">${icon('shield',18)} Verified Nigerian marketplace</div><h1>Shop smart.<br>Live better<span>.</span></h1><p>Everyday finds from verified sellers,<br>delivered across Nigeria.</p>${cta('list','Shop now')}</div></section>`,
 `<section class="hero fashion"><div class="pitch"><div class="eyebrow">${['The new collection','Everyday accessories','Beauty essentials'][slide]}</div><h1>${edit[0]}<br><i>${edit[1]}</i></h1>${cta('item:'+edit[4],['Shop the edit','Shop the bag','Shop skincare'][slide])}</div><div class="fshot">${photo(edit[2],edit[3])}${pip(edit[4],60,72)}</div><div class="pagers">${[0,1,2].map(k=>btn('slide:'+k,'',k===slide?'active':'','Collection '+(k+1))).join('')}</div></section>`,
 `<section class="hero audio">${photo('audio','Graphite headphones in an amber spotlight')}<div class="pitch"><div class="eyebrow">${icon('audio',17)} Featured audio</div><h1>TURN IT<br><em>UP.</em></h1><p>Studio headphones <span class="slash">&nbsp; / &nbsp;</span> <span>₦89,000</span></p>${cta('item:0','Shop headphones')}${btn('cat:0','All electronics','under')}</div></section>`,
 `<section class="hero rush">${photo('rush','Forest green and white mesh running shoe')}<div class="pitch"><div class="eyebrow">New drop &nbsp; / &nbsp; Sprint series</div><h1>FRESH<br>KICKS.</h1>${cta('item:1','Shop the drop')}</div>${btn('sale','20%<br>OFF','burst','Browse price drops')}</section><div class="ticker"><div>${Array(4).fill(['New arrivals','Shop the drop','Verified sellers','Nationwide delivery'].map(x=>x+icon('sparkle',20)).join('')).join('')}</div></div>`,
 `<section class="hero living">${photo('living','Sunlit living space with a cream sofa, walnut table and rattan pendant')}<div class="pitch"><div class="eyebrow">The home collection</div><h1>Room to<br><i>breathe.</i></h1>${cta('room','Shop the room')}</div>${pip(15,73,16)}${pip(5,78,64)}${pip(12,47,84)}${pip(8,36,66)}</section>`,
 `<section class="glow"><div class="hero pink">${photo('beauty','Pink face serum, satin lipstick and moisturiser')}<div class="pitch"><div class="eyebrow">${icon('sparkle',18)} Beauty picks</div><h1>Get that<br>glow.</h1>${cta('cat:2','Shop beauty')}</div></div>${btn('cat:0',img('c0','')+'<span>New<br>tech</span><u>Explore</u>','mini blueTile')}${btn('cat:1',img('c1','')+'<span>It bags</span><u>Shop now</u>','mini peachTile')}</section>`
 ][i];
}
function departmentRow(){return `<section class="depart"><div class="sectionTitle"><h2>Shop by category</h2>${btn('grid','View all','textBtn')}</div><div class="catgrid">${cats.map((c,n)=>btn('cat:'+n,img('c'+n)+`<span>${c}</span>`)).join('')}</div></section>`}
const techLinks=[['audio','Audio','item:0'],['mobile','Phones','item:7'],['desktop','Computers','cat:4'],['watch','Wearables','item:13'],['bolt','Power','cat:5']];
function extra(i){return i===0?departmentRow():i===2?`<div class="techlinks">${techLinks.map(([ic,t,a])=>btn(a,icon(ic,25)+t)).join('')}</div>`:''}
const sectionNames=['Picked for you','The collection','Tech highlights','Trending now','Shop the details','Today’s picks'];
function titleBar(i){return `<div class="sectionTitle"><h2>${i===5?icon('sparkle',30):''}${sectionNames[i]}</h2>${btn('list','View all products','textBtn')}</div>`}
function aboveFold(i,l,mini=false){
 return head(i,l)+`<div class="campaign">${mast(i)}</div>`+extra(i)+(mini&&i!==0&&i!==2?`<section class="stock">${titleBar(i)}<div class="productGrid">${designs[i].order.slice(0,4).map(n=>img('p'+n)).join('')}</div></section>`:'');
}
