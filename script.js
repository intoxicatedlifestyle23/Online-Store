const WA="27677898051";

const products=[

{id:"south-side-tee",name:"South Side Tee",cat:"Tee Collection",collections:["Men"],price:299.99,status:"In stock",limited:"Drop 002 · Exclusive",file:"south-side-tee.jpg",desc:"Drop 002 Heritage Tee Collection. South Side graphic tee. Limited edition."},

{id:"finaj-tee",name:"F.I.N.A.J Tee",cat:"Tee Collection",collections:["Men"],price:299.99,status:"In stock",limited:"Drop 002 · Exclusive",file:"finaj-tee.jpg",desc:"Drop 002 Heritage Tee Collection. F.I.N.A.J graphic tee. Limited edition."},

{id:"cityscape-tee",name:"Cityscape Tee",cat:"Tee Collection",collections:["Men"],price:279.99,status:"In stock",limited:"Drop 002 · Exclusive",file:"cityscape-tee.jpg",desc:"Drop 002 Heritage Tee Collection. Cityscape graphic tee. Limited edition."},

{id:"ekasi-tee",name:"eKasi Tee",cat:"Tee Collection",collections:["Men"],price:299.99,status:"In stock",limited:"Drop 002 · Exclusive",file:"ekasi-tee.jpg",desc:"Drop 002 Heritage Tee Collection. eKasi graphic tee. Limited edition."},

{id:"polo",name:"Polo T-shirts",cat:"Tops",collections:["Men"],price:179.99,status:"In stock",file:"polo-tshirts.jpg",desc:"Intoxicated Lifestyle polo shirts. A clean everyday staple."},

{id:"tank",name:"Tank Tops",cat:"Tops",collections:["Men"],price:99.95,status:"In stock",file:"tank-tops.jpg",desc:"The IL tank top. Minimal streetwear for everyday rotation."},

{id:"jeans",name:"Double-waist Jeans",cat:"Bottoms",collections:["Men"],price:299.95,status:"Sold out",file:"double-waist-jeans.jpg",desc:"Double-waist denim from the Intoxicated Lifestyle collection."},

{id:"joggers",name:"Joggers",cat:"Bottoms",collections:["Men"],price:249.99,status:"In stock",file:"joggers.jpg",desc:"Comfort-led streetwear joggers from the IL collection."},

{id:"hoodie",name:"Intoxicated Hoodie",cat:"Hoodies",collections:["Men"],price:399.99,status:"In stock",limited:"Limited edition",file:"hoodie.jpg",desc:"A limited-edition Intoxicated Lifestyle hoodie."},

{id:"caps5",name:"5 Panel Caps",cat:"Headwear",collections:["Men","Accessories"],price:149.99,status:"In stock",file:"5-panel-caps.jpg",desc:"The IL 5 panel cap. Finish your uniform with the details."},

{id:"trucker",name:"Trucker Caps",cat:"Headwear",collections:["Men","Accessories"],price:179.99,status:"In stock",file:"trucker-caps.jpg",desc:"Intoxicated Lifestyle trucker caps."},

{id:"women-low-rise-jeans",name:"Women's Low-rise Jeans",cat:"Women's Denim",collections:["Women"],price:299.99,status:"Enquire",file:"women-low-rise-jeans.jpg",desc:"Intoxicated Lifestyle women's low-rise denim. Sizes XS, S, M, L and XL."},

{id:"women-baby-tee",name:"Women's Cropped Baby Tee",cat:"Women's Tops",collections:["Women"],price:199.99,status:"Enquire",file:"women-baby-tee.jpg",desc:"Intoxicated Lifestyle cropped baby tee. Sizes XS, S, M, L and XL."},

{id:"women-leggings",name:"Women's Leggings",cat:"Women's Bottoms",collections:["Women"],price:149.99,status:"Enquire",file:"women-leggings.jpg",desc:"Intoxicated Lifestyle women's leggings. Sizes XS, S, M, L and XL."},

{id:"women-trucker-cap",name:"Women's Trucker Cap",cat:"Women's Accessories",collections:["Women","Accessories"],price:179.99,status:"Enquire",file:"women-trucker-caps.jpg",desc:"Intoxicated Lifestyle women's trucker cap."},

{id:"women-headband",name:"Women's Headband",cat:"Women's Accessories",collections:["Women","Accessories"],price:29.99,status:"Enquire",file:"women-headband.jpg",desc:"Intoxicated Lifestyle women's headband."}
];

const cash=n=>"R"+n.toFixed(2),$=s=>document.querySelector(s);
let cart=[];try{cart=JSON.parse(localStorage.getItem("il-bag")||"[]")}catch{}
let current=null,filter="All",collection="All";


function render(){

 const collectionProducts=products.filter(p=>
   p.era==="2027" && (
  collection==="All" || (p.collections||[]).includes(collection)
)
 );

 const cats=["All",...new Set(collectionProducts.map(p=>p.cat))];

 if(!cats.includes(filter)) filter="All";

 $("#filters").innerHTML=`
 <div class="collection-filters">
 ${["All","Men","Women","Accessories"].map(c=>
 `<button class="${collection===c?"active":""}" data-collection="${c}">${c.toUpperCase()}</button>`
 ).join("")}
 </div>
 <div class="category-filters">
 ${cats.map(c=>
 `<button class="${filter===c?"active":""}" data-filter="${c}">${c.toUpperCase()}</button>`
 ).join("")}
 </div>
 `;

 const visibleProducts=collectionProducts.filter(p=>
   filter==="All" || p.cat===filter
 );

 $("#products").innerHTML=visibleProducts.length
 ? visibleProducts.map(p=>`
 <article class="product-card" data-id="${p.id}" tabindex="0">
 <div class="product-image">
 <img src="/Online-Store/images/products/${p.file}" alt="${p.name}" loading="lazy"
 onerror="this.outerHTML='<div class=placeholder>ADD PRODUCT PHOTO<br>${p.name.toUpperCase()}</div>'">
 <span class="tag ${p.status==="Sold out"?"sold":""}">${p.status.toUpperCase()}</span>
 </div>
 <div class="product-meta">
 <span class="product-name">${p.name}</span>
 <span class="price">${cash(p.price)}</span>
 </div>
 <div class="product-sub">${p.limited?p.limited.toUpperCase()+" · ":""}LIMITED QUANTITY / 50 PIECES</div>
 </article>
 `).join("")
 : `<p class="empty-collection">NEW ${collection.toUpperCase()} COLLECTION COMING SOON.</p>`;

 document.querySelectorAll(".count").forEach(x=>
 x.textContent=cart.reduce((n,i)=>n+i.qty,0)
 );

}

$("#filters").addEventListener("click",e=>{
 const collectionButton=e.target.closest("[data-collection]");
 const categoryButton=e.target.closest("[data-filter]");

 if(collectionButton){
   collection=collectionButton.dataset.collection;
   filter="All";
   render();
   return;
 }

 if(categoryButton){
   filter=categoryButton.dataset.filter;
   render();
 }
});

document.querySelectorAll(".main-nav a").forEach(link=>{
 link.addEventListener("click",()=>{
   const target=link.getAttribute("href");

   if(target==="#men" || target==="#women" || target==="#accessories"){
     collection=target==="#men"?"Men":
       target==="#women"?"Women":"Accessories";
     filter="All";
     render();
     $("#shop").scrollIntoView({behavior:"smooth"});
   }
 });
});

$("#products").addEventListener("click",e=>{let c=e.target.closest("[data-id]");if(c)openProduct(c.dataset.id)});
$("#products").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.dataset.id)openProduct(e.target.dataset.id)});
function openProduct(id){current=products.find(p=>p.id===id);$("#modal-name").textContent=current.name;$("#modal-cat").textContent=current.cat.toUpperCase()+" / INTOXICATED LIFESTYLE";$("#modal-price").textContent=cash(current.price);$("#modal-desc").textContent=current.desc;$("#modal-status").textContent=current.status==="Sold out"?"CURRENTLY SOLD OUT":"LIMITED QUANTITY — MAXIMUM 20 PIECES";$("#modal-img").src="/Online-Store/images/products/"+current.file;$("#modal-img").alt=current.name;$("#modal-size").value="";$("#modal-qty").value=1;$("#add").disabled=current.status==="Sold out";$("#add").textContent=current.status==="Sold out"?"CURRENTLY SOLD OUT":"ADD TO ENQUIRY BAG ↗";$("#modal").classList.add("open");document.body.classList.add("lock")}
function closeModal(){$("#modal").classList.remove("open");document.body.classList.remove("lock")}
$("#modal-close").onclick=closeModal;$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
$("#add").onclick=()=>{if(!current||current.status==="Sold out")return;let size=$("#modal-size").value.trim(),qty=Math.max(1,Math.min(20,parseInt($("#modal-qty").value)||1));let item=cart.find(i=>i.id===current.id&&i.size===size);if(item)item.qty=Math.min(20,item.qty+qty);else cart.push({id:current.id,name:current.name,price:current.price,qty,size});save();closeModal();$("#toast").textContent="ADDED TO YOUR ENQUIRY BAG";$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2000)};
function save(){localStorage.setItem("il-bag",JSON.stringify(cart));render();renderBag()}
function renderBag(){let n=cart.reduce((a,i)=>a+i.qty,0);document.querySelectorAll(".count").forEach(x=>x.textContent=n);$("#bag-items").innerHTML=cart.length?cart.map((i,k)=>`<div class="bag-row"><div><b>${i.name}</b><small>QTY ${i.qty}${i.size?" · "+i.size:""} · ${cash(i.price*i.qty)}</small></div><button class="remove" data-remove="${k}">REMOVE</button></div>`).join(""):"Your bag is currently empty.";let total=cart.reduce((a,i)=>a+i.price*i.qty,0);$("#subtotal").textContent=cart.length?"ESTIMATED SUBTOTAL: "+cash(total):"";let message="Hi Intoxicated Lifestyle, I'd like to enquire about:\n"+cart.map(i=>`${i.name} x${i.qty}${i.size?" (Size/notes: "+i.size+")":""} — ${cash(i.price*i.qty)}`).join("\n")+"\nEstimated subtotal: "+cash(total)+"\nPlease confirm availability, sizing, delivery and payment.";$("#send").href="https://wa.me/"+WA+"?text="+encodeURIComponent(message)}
$("#bag-items").addEventListener("click",e=>{if(e.target.dataset.remove!==undefined){cart.splice(+e.target.dataset.remove,1);save()}});
$(".bag-open").onclick=()=>{$("#drawer").classList.add("open");document.body.classList.add("lock")};$("#drawer-close").onclick=()=>{$("#drawer").classList.remove("open");document.body.classList.remove("lock")};
$("#drawer").addEventListener("click",e=>{if(e.target.id==="drawer"){$("#drawer").classList.remove("open");document.body.classList.remove("lock")}});
$(".menu").onclick=()=>$(".main-nav").classList.toggle("open");document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>$(".main-nav").classList.remove("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();$("#drawer").classList.remove("open");document.body.classList.remove("lock")}});
$("#year").textContent=new Date().getFullYear();render();renderBag();

