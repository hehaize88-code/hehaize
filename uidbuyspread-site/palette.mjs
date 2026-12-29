function palette({l,t,link,label}){
 const en=l==='en', [pop,short,paste,prompt,compare,convert]=paletteText[Object.keys(copy).indexOf(l)]
 const cats=['Shoes','T-shirts','Hoodies','Jackets','Pants','Shorts','Bags','Watches']
 const categories=['shoes','t-shirts','hoodies-sweaters','jackets']
 const drawings=[paths[0],paths[2],paths[1],paths[3],paths[4],'M4 4h16l2 15h-8l-2-8-2 8H2zM4 7h16','M4 8h16l2 13H2zM8 8V6a4 4 0 0 1 8 0v2','M8 5V2h8v3M8 19v3h8v-3M12 5a7 7 0 1 0 .1 0M12 8v4l3 1']
 const hot=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const glass=icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6')
 return `<dialog id="findbox" aria-label="${t.search}" data-id="${t.productId}" data-price="${t.price}" data-buy="${t.buy}" data-compare="${compare}" data-track="${esc(homeText[l][10])}" data-search="${t.search}" data-empty="${esc(t.empty)}">
 <form class="fbtop"><button aria-label="${t.search}">${glass}</button><input maxlength="400" type="search" autocomplete="off" aria-label="${t.search}" placeholder="${en?'Search items, brands, categories...':esc(t.placeholder)}"><button type="button" id="fbphoto" aria-label="${t.imgSearch}">${camera}</button><button type="button" id="fbclose">Esc</button></form>
 <div class="fbbody"><label id="drop">${camera}<span><strong>${en?'Search by image':t.imgSearch}</strong><small>${paste}</small></span><b>${en?'Choose image':t.uploadImage}</b><input hidden type="file" id="photo" accept="image/jpeg,image/png,image/webp,image/gif"></label>
 <button class="fbpaste">${icon('M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 8v8m3-8v8m4-8v8m3-8v8')}${prompt}</button>
 <img id="preview" hidden alt=""><p id="status" role="status" data-find="${t.searching}" data-matches="${t.matches}" data-fail="${esc(t.error)}" data-invalid="${esc(t.imageError)}"></p><progress hidden></progress><div id="hits"></div><div id="fbresults" aria-live="polite"></div>
 <div id="fbmenu"><h3>${pop}</h3><div class="fbpop">${hot.map(q=>'<a href="'+link({q})+'">'+q+'</a>').join('')}</div>
 <h3>${t.categories}</h3><div class="fbcats">${cats.map((n,i)=>'<a href="'+link(i<4?{cat:categories[i]}:{q:['pants','shorts','bag','watch'][i-4]})+'">'+icon(drawings[i])+(en?n:label(n))+'</a>').join('')}</div>
 <h3>${short}</h3><div class="fbshort"><a href="${link({p:1})}">${icon('M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10')}${en?'Product Base':t.sheet}</a><button data-mode="compare">${icon('M12 2v19m-6 0h12M3 6h18M6 6L2 15h8zM18 6l-4 9h8z')}${compare}</button><button data-mode="convert">${icon('M9 15l6-6M7 11l-3 3a5 5 0 0 0 7 7l3-3M17 13l3-3a5 5 0 0 0-7-7l-3 3')}${convert}</button></div></div></div>
 <div class="fbfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${en?'Navigate':t.categories}</span><span><kbd>↵</kbd> ${en?'Open':t.search}</span><span><kbd>Esc</kbd> ${en?'Close':t.back}</span><span><kbd>Ctrl</kbd> + <kbd>V</kbd> ${en?'Paste an image to search':t.imgSearch}</span></div></dialog>`
}
