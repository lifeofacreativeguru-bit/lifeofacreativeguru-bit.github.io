const IMGS=@@IMGS@@;
const SEED=@@PRODUCTS@@;
const BSEED=@@BANNERS@@;
const BRANDS0=[["Sporty","spt",'<b>SPORTY</b><em>GADGETS</em>'],["Samsung","sam","SAMSUNG"],["Tecno","tec","TECNO"],["Vivo","viv","vivo"],["Apple","app","&#63743; Apple"],["DIGIFON","dig","digifon"],["Infinix","inf","Infinix"],["ASUS","asu","ASUS"],["OPPO","opp","oppo"],["ITEL","ite","<i>itel</i>"],["INSTAX","ins","instax<em>FUJIFILM</em>"],["HONOR","hon","honor"],["HMD","hmd","HMD"]];
const PAGES={warranty:["Warranty Policy","Items sold by Marvorel International Limited come with a warranty against factory faults. If your item develops a fault within the warranty period, bring it to our store or contact us on WhatsApp with your receipt. We will repair or replace it. The warranty does not cover physical damage, water damage or misuse."],
privacy:["Privacy Policy","We collect only the details you give us when you order or create an account, such as your name, phone number, email and delivery address. We use them to process your order and support you after the sale. We do not sell your details to anyone."],
terms:["Terms and Conditions","By ordering from Marvorel International Limited you agree that prices and stock can change, that an order is confirmed only after we reply to you, and that delivery times depend on your location. Contact us if anything is unclear."],
bulk:["Bulk Sales","Buying many items for resale or for your office? We offer special prices for bulk orders. Message us on WhatsApp with the items and quantities you need and we will send you a quote."],
corporate:["Corporate Sales","We supply phones, laptops and accessories to companies, schools and organisations, with invoices and delivery to your office. Message us with your requirements for a quote."]};
const $=s=>document.querySelector(s);
const fmt=n=>"₦"+Number(n||0).toLocaleString("en-NG");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
if(LS.get("mv5_dv",null)!=="1"){["mv4_products","mv4_banners","mv4_cats","mv4_brands","mv4_stores","mv4_reviews","mv4_pages"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});LS.set("mv5_dv","1")}
let BRANDS=LS.get("mv4_brands",null)||BRANDS0;
const REVSEED=@@REVIEWS@@;
let REV=LS.get("mv4_reviews",null)||REVSEED;
let STORES=LS.get("mv4_stores",null)||[{n:"Aba flagship store",a:"25 St. Michael Road, Aba, Abia State",p:"+234 701 161 4112",h:"Monday to Saturday, 9am to 6pm"}];
let P=LS.get("mv4_products",null)||SEED;
let B=LS.get("mv4_banners",null)||BSEED;
let ST=Object.assign({bankName:"First Bank",bankNo:"2046601229",bankAcc:"Marvorel International Ltd",wa:"2347011614112",annc:"",freeFrom:100000,fee:3000,phone:"+234 701 161 4112",addr:"25 St. Michael Road, Aba, Abia State",Facebook:"https://facebook.com/marvorellimited",Instagram:"https://instagram.com/marvorellimited",X:"https://x.com/marvorellimited",TikTok:"https://tiktok.com/@marvorellimited"},LS.get("mv4_settings",{}));
let cart={};
const fdText=()=>"Free delivery on orders over "+fmt(ST.freeFrom)+".";
function applySettings(){
  $("#ftph").textContent=ST.phone;$("#ftad").textContent=ST.addr;document.querySelectorAll("[data-soc]").forEach(a=>a.href=ST[a.dataset.soc]||"#");
  $("#annc").textContent=ST.annc||(fdText()+" Welcome to Marvorel.");
  document.querySelectorAll(".wal").forEach(a=>{a.href="https://wa.me/"+ST.wa+"?text="+encodeURIComponent("Hello Marvorel, I have a question.");a.target="_blank";a.rel="noopener"});
  document.querySelectorAll(".fdt2").forEach(e=>e.textContent="On orders over "+fmt(ST.freeFrom));
  document.querySelectorAll(".fdt").forEach(e=>e.textContent=fdText()+" Below that, a delivery fee of "+fmt(ST.fee)+" applies.");
}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2400)}
function card(p){const tag=p.c==="Combos"?'<span class="tg cb">Combo</span>':(p.was?'<span class="tg hot">'+Math.round((1-p.p/p.was)*100)+'% off</span>':'<span class="tg">In stock</span>');return '<div class="pc" onclick="go(\'product-'+p.id+'\')" style="cursor:pointer">'+tag+'<div class="ph"><img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy"></div><h3>'+esc(p.n)+'</h3><div class="f"><div>'+(p.was?'<span class="was">'+fmt(p.was)+'</span>':'')+'<span class="pr">'+fmt(p.p)+'</span></div><button class="add" onclick="event.stopPropagation();add('+p.id+')" aria-label="Add to cart">+</button></div></div>'}
const has=(p,t)=>(p.t||[]).includes(t);
Object.assign(PAGES,LS.get("mv4_pages",{}));
const CATLIST0=[["Phones & Tablets","img/UAs4b708F-M.jpg"],["Laptops & Computing","img/1496181133206-80ce9b88a853.jpg"],["Appliances","img/1626806787461-102c1bfaaea1.jpg"],["Smart Home & Security","img/1549109926-58f039549485.jpg"],["Wearable Technology","img/kq1qYJsjfcM.jpg"],["Home Audio & Speakers","img/1608043152269-423dbba4e7e1.jpg"],["Power Solutions","img/oDd7pcgrwUs.jpg"],["Accessories","img/FbFr5L-tqJI.jpg"]];
let CATLIST=LS.get("mv4_cats",null)||CATLIST0;
function drawHome(){
  const single=P.filter(p=>p.c!=="Combos"),combos=P.filter(p=>p.c==="Combos");
  const pick6=(t,fb)=>{let l=single.filter(p=>has(p,t));if(l.length<6)l=l.concat(fb.filter(p=>!l.includes(p)));return l.slice(0,6)};
  $("#r0").innerHTML=pick6("ex",single.filter(p=>p.was)).map(card).join("");
  $("#r1").innerHTML=pick6("tr",single).map(card).join("");
  $("#r2").innerHTML=pick6("hot",single.filter(p=>p.was)).map(card).join("");
  $("#r3").innerHTML=combos.map(card).join("")||'<p class="mtp">No combo deals yet.</p>';
  $("#r4").innerHTML=single.filter(p=>p.c==="Appliances").slice(0,6).map(card).join("")||'<p class="mtp">No items yet.</p>';
  $("#ct").innerHTML=CATLIST.map(c=>'<div class="ct8" onclick="pickCat(\''+c[0].replace(/'/g,"")+'\')"><img src="'+c[1]+'" alt="" loading="lazy"><span>'+esc(c[0])+'</span></div>').join("");
  $("#brands").innerHTML=BRANDS.map(b=>'<div class="bi" onclick="pickBrand('+JSON.stringify(b[0]).replace(/"/g,"&quot;")+')" style="cursor:pointer"><div class="bt3 '+b[1]+'">'+(b[3]?'<img src="'+b[3]+'" alt="">':b[2])+'</div><small>'+esc(b[0])+'</small></div>').join("");
}
function drawSlides(){
  $("#slides").innerHTML=B.map((b,i)=>'<div class="slide'+(i===0?' on':'')+'"><img class="bg" src="'+esc(b.img)+'" alt=""><div class="wrap"><div class="bt"><span class="tag">'+esc(b.tag||"Marvorel")+'</span><h1>'+esc(b.title)+'</h1><p>'+esc(b.sub||"")+'</p><a class="btn" href="'+esc(b.href||"#shop")+'">'+esc(b.btn||"SHOP NOW")+'</a></div></div></div>').join("");
  $("#dots").innerHTML=B.map((_,i)=>'<button aria-label="Slide '+(i+1)+'" onclick="slide(0,'+i+')"></button>').join("");
  si=0;slide(0,0);
}
let si=0,stm;const SL=()=>document.querySelectorAll(".slide");
function slide(d,abs){const L=SL();if(!L.length)return;si=abs!==undefined?abs:(si+d+L.length)%L.length;L.forEach((s,i)=>s.classList.toggle("on",i===si));document.querySelectorAll("#dots button").forEach((b,i)=>b.classList.toggle("on",i===si));clearInterval(stm);stm=setInterval(()=>slide(1),5500)}
function search(term){const t=term.toLowerCase();const f=P.filter(p=>p.n.toLowerCase().includes(t)||p.c.toLowerCase().includes(t));$("#sr-l").textContent=f.length+" result"+(f.length===1?"":"s")+' for "'+term+'"';$("#rs").innerHTML=f.map(card).join("")||'<p class="mtp">No items found.</p>';show("search");window.scrollTo(0,0)}
function pickBrand(b){$("#q").value=b;const f=P.filter(p=>(p.b||"").toLowerCase()===b.toLowerCase()||p.n.toLowerCase().includes(b.toLowerCase()));$("#sr-l").textContent=f.length+" item"+(f.length===1?"":"s")+" from "+b;$("#rs").innerHTML=f.map(card).join("")||'<p class="mtp">No '+b+' products yet. Check back soon.</p>';show("search");window.scrollTo(0,0)}
function pickCat(c){$("#q").value=c;const t=c.toLowerCase();const f=P.filter(p=>p.c.toLowerCase()===t);$("#sr-l").textContent=f.length+" item"+(f.length===1?"":"s")+" in "+c;$("#rs").innerHTML=f.map(card).join("")||'<p class="mtp">No items yet in this category.</p>';show("search");window.scrollTo(0,0)}
$("#q").oninput=e=>{const v=e.target.value.trim();if(v)search(v);else go("home")};
$("#moreb").onclick=()=>{const o=$("#nv2").classList.toggle("open");$("#moreb").setAttribute("aria-expanded",o);$("#moreb").classList.toggle("on",o)};
function add(id){cart[id]=(cart[id]||0)+1;upd();open_()}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];upd()}
function total(){return Object.keys(cart).reduce((s,i)=>{const p=P.find(x=>x.id==i);return s+(p?p.p*cart[i]:0)},0)}
function fee(){const t=total();return t===0||t>=ST.freeFrom?0:ST.fee}
function lines(){return Object.keys(cart).map(i=>{const p=P.find(x=>x.id==i);return p?{n:p.n,q:cart[i],p:p.p}:null}).filter(Boolean)}
function waMsg(extra){const L=lines(),f=fee();return "Hello Marvorel, I would like to order:\n"+L.map(l=>"- "+l.q+" x "+l.n+" ("+fmt(l.p*l.q)+")").join("\n")+"\nDelivery: "+(f?fmt(f):"Free")+"\nTotal: "+fmt(total()+f)+(extra||"")+"\nPlease confirm availability."}
function upd(){
  const ids=Object.keys(cart).filter(i=>P.find(x=>x.id==i));let n=0;
  $("#di").innerHTML=ids.length?ids.map(i=>{const p=P.find(x=>x.id==i),q=cart[i];n+=q;return '<div class="it"><img src="'+esc(p.img)+'" alt=""><div>'+esc(p.n)+'<br><b>'+fmt(p.p)+'</b><div class="q"><button onclick="chg('+p.id+',-1)">&minus;</button>'+q+'<button onclick="chg('+p.id+',1)">+</button></div></div></div>'}).join(""):'<p class="mtp">Your cart is empty.</p>';
  const t=total(),f=fee();
  $("#cnt").textContent=n;$("#tt").textContent=fmt(t+f);
  $("#dlv").style.display=ids.length?"":"none";
  $("#dlv").innerHTML=ids.length?(f?('Delivery: '+fmt(f)+'. Add <b>'+fmt(ST.freeFrom-t)+'</b> more for free delivery.<div class="bar"><i style="width:'+Math.min(100,Math.round(t/ST.freeFrom*100))+'%"></i></div>'):'You get <b>free delivery</b> on this order.'):"";
  $("#send").href="https://wa.me/"+ST.wa+"?text="+encodeURIComponent(ids.length?waMsg():"Hello Marvorel, I have a question.");
  $("#gock").style.display=ids.length?"":"none";
}
function open_(){$("#dr").classList.add("open");$("#ov").classList.add("open")}
function close_(){$("#dr").classList.remove("open");$("#ov").classList.remove("open")}
$("#openCart").onclick=open_;$("#cl").onclick=close_;$("#ov").onclick=()=>{close_();closeM()};
$("#gock").onclick=()=>close_();
$("#fc2").onclick=open_;

/* accounts */
let U=LS.get("mv4_user",null);
function drawUser(){$("#acctx").textContent=U?("Hi, "+U.name.split(" ")[0]):"Sign in"}
$("#acc").onclick=()=>{if(U)go("account");else openM()};
$("#fa").onclick=()=>{if(U)go("account");else openM()};
let mode="in";
function setMode(m){mode=m;$("#t1").classList.toggle("on",m==="in");$("#t2").classList.toggle("on",m==="up");$("#nmw").style.display=m==="up"?"block":"none";$("#ab").textContent=m==="in"?"Log in":"Create account"}
$("#t1").onclick=()=>setMode("in");$("#t2").onclick=()=>setMode("up");
function openM(){$("#md").classList.add("open");$("#ov").classList.add("open")}
function closeM(){$("#md").classList.remove("open");if(!$("#dr").classList.contains("open"))$("#ov").classList.remove("open")}
$("#af").onsubmit=e=>{e.preventDefault();const em=$("#ae").value.trim().toLowerCase();let users=LS.get("mv4_users",[]);
  if(mode==="up"){const nm=$("#an").value.trim()||em.split("@")[0];if(!users.find(u=>u.email===em))users.push({name:nm,email:em,joined:new Date().toISOString().slice(0,10)});LS.set("mv4_users",users);U={name:nm,email:em}}
  else{const f=users.find(u=>u.email===em);U={name:f?f.name:em.split("@")[0],email:em}}
  LS.set("mv4_user",U);drawUser();closeM();toast("Welcome, "+U.name.split(" ")[0]);if(location.hash==="#checkout")fillCk()};
$("#lo").onclick=()=>{U=null;LS.set("mv4_user",null);drawUser();go("home")};
$("#nl").onsubmit=e=>{e.preventDefault();const s=LS.get("mv4_subs",[]);s.push(e.target.querySelector("input").value);LS.set("mv4_subs",s);e.target.reset();toast("Thanks for signing up")};
$("#fr").onsubmit=e=>{e.preventDefault();const m="Hello Marvorel, I would like to enquire about a franchise.\nName: "+$("#fn").value+"\nPhone: "+$("#fp").value+"\nCity: "+$("#fc").value;window.open("https://wa.me/"+ST.wa+"?text="+encodeURIComponent(m),"_blank")};

/* businesses */
let BIZ=LS.get("mv4_biz",null)||[{n:"Marvorel Store",d:"Our shop for phones, laptops, gadgets and accessories.",u:"#shop",l:""},{n:"Marvorel Pay",d:"Pay bills and make everyday payments quickly.",u:"https://marvorelpay.com",l:""}];
function drawBiz(){const el=$("#bz");if(!el)return;el.innerHTML=BIZ.map(b=>{const ext=/^https?:/.test(b.u||"");return '<a class="bzc" href="'+esc(b.u||"#")+'"'+(ext?' target="_blank" rel="noopener"':'')+'><div class="lgo">'+(b.l?'<img src="'+esc(b.l)+'" alt="">':'<div class="ini">'+esc((b.n||"?").charAt(0))+'</div>')+'</div><b>'+esc(b.n)+'</b><span>'+esc(b.d||"")+'</span><u>Visit &rarr;</u></a>'}).join("")}
/* invoice and receipt */
function docOrder(id,kind){const o=orders().find(x=>x.id===id);if(!o)return;
  const L=o.lines&&o.lines.length?o.lines:null;const fee=o.fee||0;
  const rows=L?L.map(l=>'<tr><td>'+esc(l.n)+'</td><td style="text-align:center">'+l.q+'</td><td style="text-align:right">'+fmt(l.p)+'</td><td style="text-align:right">'+fmt(l.p*l.q)+'</td></tr>').join("")+(fee?'<tr><td colspan="3" style="text-align:right">Delivery</td><td style="text-align:right">'+fmt(fee)+'</td></tr>':''):o.items.split(", ").map(t=>'<tr><td colspan="4">'+esc(t)+'</td></tr>').join("");
  const paid=o.pay==="Paid";const title=kind==="receipt"?"RECEIPT":"INVOICE";
  const note=kind==="receipt"?(paid?'<p class="ok">PAID IN FULL. Thank you for shopping with Marvorel.</p>':'<p class="due">Payment on delivery. Receipt becomes final once payment is received.</p>'):(paid?'<p class="ok">This order has been paid.</p>':'<p class="due">Please pay <b>'+fmt(o.total)+'</b> to the account below and send your proof of payment on WhatsApp quoting <b>'+o.id+'</b>.</p>');
  const bank=(kind==="invoice"&&!paid)?'<div class="bk"><b>Payment account</b><br>'+esc(ST.bankName)+'<br><span>'+esc(ST.bankNo)+'</span><br>'+esc(ST.bankAcc)+'</div>':'';
  const h='<!doctype html><meta charset="utf-8"><title>'+title+' '+o.id+'</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:0;background:#eee}.pg{max-width:760px;margin:20px auto;background:#fff;padding:36px;border-radius:6px}h1{margin:0;font-size:30px;letter-spacing:.06em}.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #fcc21b;padding-bottom:16px;margin-bottom:18px}.hd img{height:46px}.m{display:flex;justify-content:space-between;gap:20px;font-size:14px;line-height:1.6;margin-bottom:18px}table{width:100%;border-collapse:collapse;font-size:14px}th{background:#111;color:#fff;text-align:left;padding:9px}td{padding:9px;border-bottom:1px solid #ddd}.tt{text-align:right;font-size:20px;font-weight:700;margin:14px 0}.ok{color:#1a7a32;font-weight:700}.due{color:#a33}.bk{background:#faf6e6;border:1px solid #e6dba8;border-radius:8px;padding:12px 16px;font-size:14px;line-height:1.6;margin:10px 0}.bk span{font-size:20px;font-weight:700;letter-spacing:.06em}.ft{font-size:12.5px;color:#666;margin-top:22px;border-top:1px solid #ddd;padding-top:12px}button{background:#fcc21b;border:0;padding:12px 24px;border-radius:30px;font-weight:700;cursor:pointer;margin-bottom:14px}@media print{body{background:#fff}button{display:none}.pg{margin:0;padding:0}}</style><div class="pg"><button onclick="window.print()">Print or save as PDF</button><div class="hd"><div><b style="font-size:18px">Marvorel International Limited</b><br><span style="font-size:13px;color:#555">'+esc(ST.addr)+'<br>'+esc(ST.phone)+'</span></div><h1>'+title+'</h1></div><div class="m"><div><b>Billed to</b><br>'+esc(o.cust)+'<br>'+esc(o.email||"")+'</div><div style="text-align:right"><b>'+title+' no.</b> '+o.id+'<br><b>Date</b> '+esc(o.d)+'<br><b>Payment</b> '+esc(o.pay)+'</div></div><table><tr><th>Item</th><th style="text-align:center;width:60px">Qty</th><th style="text-align:right;width:110px">Price</th><th style="text-align:right;width:120px">Amount</th></tr>'+rows+'</table><div class="tt">Total: '+fmt(o.total)+'</div>'+note+bank+'<div class="ft">Marvorel International Limited. Technology. Retail. Innovation. www.marvorel.ng</div></div>';
  const w=window.open("","_blank");if(!w){toast("Allow pop-ups to view the "+kind);return}w.document.write(h);w.document.close()}
const docBtns=id=>'<button class="btn ol sm doc" onclick="docOrder(\''+id+'\',\'invoice\')">Invoice</button><button class="btn ol sm doc" onclick="docOrder(\''+id+'\',\'receipt\')">Receipt</button>';
/* checkout + orders */
const SEEDO=[{id:"MV-1006",cust:"Chidera Okafor",email:"chidera@example.com",items:"Wireless earbuds x1",total:18500,pay:"Paid",st:"Delivered",d:"2026-11-04"},{id:"MV-1005",cust:"Emeka Nwosu",email:"emeka@example.com",items:"Samsung Galaxy smartphone x1",total:285000,pay:"Paid",st:"Shipped",d:"2026-11-04"},{id:"MV-1004",cust:"Blessing Udo",email:"blessing@example.com",items:"Fast charger 20W x2",total:18000,pay:"Pay on delivery",st:"Pending",d:"2026-11-03"},{id:"MV-1003",cust:"Ifeanyi Eze",email:"ifeanyi@example.com",items:"Black wrist watch x1",total:41000,pay:"Paid",st:"Delivered",d:"2026-11-02"},{id:"MV-1002",cust:"Ngozi Obi",email:"ngozi@example.com",items:"Leather phone case x3",total:28500,pay:"Paid",st:"Delivered",d:"2026-11-01"}];
const SEEDC=[{name:"Chidera Okafor",email:"chidera@example.com",joined:"2026-10-12"},{name:"Emeka Nwosu",email:"emeka@example.com",joined:"2026-10-20"},{name:"Blessing Udo",email:"blessing@example.com",joined:"2026-10-28"},{name:"Ifeanyi Eze",email:"ifeanyi@example.com",joined:"2026-10-29"},{name:"Ngozi Obi",email:"ngozi@example.com",joined:"2026-10-31"}];
let lastOrd="";
const orders=()=>LS.get("mv4_orders",[]).concat(SEEDO);
function fillCk(){if(U){$("#cn").value=U.name;$("#ce").value=U.email}
  const L=lines(),tt=total(),f=fee();
  $("#cks").innerHTML=(L.map(l=>'<div class="l"><span>'+l.q+' x '+esc(l.n)+'</span><span>'+fmt(l.p*l.q)+'</span></div>').join("")||'<p class="mtp">Your cart is empty.</p>')+'<div class="l"><span>Delivery</span><span>'+(f?fmt(f):"Free")+'</span></div>'+(f?'<div class="l"><span style="font-size:12.5px;color:var(--mt)">Add '+fmt(ST.freeFrom-tt)+' more for free delivery</span><span></span></div>':'')+'<div class="l t"><span>Total</span><span>'+fmt(tt+f)+'</span></div>';
  $("#ckwa").href="https://wa.me/"+ST.wa+"?text="+encodeURIComponent(waMsg("\nName: "+($("#cn").value||"")+"\nAddress: "+($("#ca").value||"")))}
document.querySelectorAll('input[name=pm]').forEach(r=>r.onchange=()=>document.querySelectorAll(".pay").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked)));
["cn","ca"].forEach(i=>$("#"+i).addEventListener("input",fillCk));
$("#ck").onsubmit=e=>{e.preventDefault();const L=lines();if(!L.length){toast("Your cart is empty");return}
  const pm=document.querySelector('input[name=pm]:checked').value;const all=LS.get("mv4_orders",[]);const id="MV-"+(1007+all.length);
  all.unshift({id,cust:$("#cn").value,email:$("#ce").value.toLowerCase(),items:L.map(l=>l.n+" x"+l.q).join(", "),total:total()+fee(),pay:pm==="Online"?"Paid":"Pay on delivery",st:"Pending",d:new Date().toISOString().slice(0,10),lines:L.map(l=>({n:l.n,q:l.q,p:l.p})),fee:fee()});lastOrd=id;
  LS.set("mv4_orders",all);cart={};upd();$("#dn").textContent="Thank you, "+$("#cn").value.split(" ")[0]+". Your order "+id+" has been received. We will confirm it shortly on "+$("#cp").value+".";go("done");$("#dn").insertAdjacentHTML("afterend",'<p id="dnd" style="margin:0 0 16px">'+docBtns(id)+'</p>');const old=document.querySelectorAll("#dnd");if(old.length>1)old[0].remove()};

/* router */
const VIEWS=["home","search","about","locations","franchise","faq","checkout","done","account","page","product"];
function show(v){VIEWS.forEach(x=>$("#v-"+x).style.display=x===v?"":"none");document.querySelectorAll(".nv a[data-r],.nv2 a[data-r]").forEach(a=>a.classList.toggle("on",a.dataset.r===v));$("#nv2").classList.remove("open");$("#moreb").classList.remove("on")}
function go(h){location.hash=h;route()}
function route(){
  const h=(location.hash||"#home").slice(1);
  document.body.classList.toggle("adm",h==="admin");
  if(h==="admin"){drawAdmin();window.scrollTo(0,0);return}
  if(["shop","hot","combos","cats","businesses"].includes(h)){show("home");const el=document.getElementById(h);if(el)setTimeout(()=>el.scrollIntoView({behavior:"smooth"}),30);return}
  if(h.startsWith("page-")){const pg=PAGES[h.slice(5)];if(pg){$("#pg-t").textContent=pg[0];$("#pg-b").innerHTML='<p style="margin-top:6px">'+esc(pg[1])+'</p>';show("page");window.scrollTo(0,0);return}}
  if(h.startsWith("product-")){drawProduct(+h.slice(8));show("product");window.scrollTo(0,0);return}
  if(h==="checkout"){if(!lines().length){toast("Add something to your cart first");show("home");return}fillCk()}
  if(h==="account"){if(!U){show("home");openM();return}$("#ac-l").textContent=U.name+" ("+U.email+")";const o=orders().filter(x=>x.email===U.email);$("#ac-o").innerHTML=o.length?'<table class="tb"><tr><th>Order</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr>'+o.map(x=>'<tr><td>'+x.id+'</td><td>'+esc(x.items)+'</td><td>'+fmt(x.total)+'</td><td><span class="pill '+x.st+'">'+x.st+'</span></td><td style="white-space:nowrap">'+docBtns(x.id)+'</td></tr>').join("")+'</table>':'<p class="mtp">No orders yet.</p>'}
  if(h==="locations")drawLocs();
  show(VIEWS.includes(h)&&h!=="page"?h:"home");window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);

/* admin (preview) */
let tab="Overview",adm=LS.get("mv4_adm",false);
const NAVS=["Overview","Products","Orders","Customers","Banners","Brands","Categories","Stores","Reviews","Businesses","Pages","Settings"];
const LOGO='<img src="img/logo-full.png" alt="Marvorel">';
function drawAdmin(){
  const A=$("#admin");
  if(!adm){A.innerHTML='<div class="lgn"><img src="img/logo-full.png" alt="" style="width:150px;border-radius:10px"><h2 style="margin:10px 0 4px">Admin dashboard</h2><p style="color:var(--mt);font-size:14px;margin-bottom:16px">Preview version. Click below to look around.</p><button class="btn" style="width:100%" id="al">Open dashboard</button><p style="margin-top:14px"><a href="#home" style="font-size:13px;text-decoration:underline">Back to store</a></p></div>';$("#al").onclick=()=>{adm=true;LS.set("mv4_adm",true);drawAdmin()};return}
  let body="";
  const O=orders(),C=SEEDC.concat(LS.get("mv4_users",[])),rev=O.filter(o=>o.pay==="Paid").reduce((s,o)=>s+o.total,0);
  if(tab==="Overview"){
    const bars=[40,65,50,85,60,100,75],days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
    body='<h1>Overview</h1><p class="sub">How the store is doing.</p><div class="kp"><div><small>Revenue</small><b>'+fmt(rev)+'</b></div><div><small>Orders</small><b>'+O.length+'</b></div><div><small>Customers</small><b>'+C.length+'</b></div><div><small>Products</small><b>'+P.length+'</b></div></div>'
    +'<div class="panel"><h3>Sales this week (sample)</h3><div class="chart" style="margin-bottom:26px">'+bars.map((b,i)=>'<div style="height:'+b+'%"><span>'+days[i]+'</span></div>').join("")+'</div></div>'
    +'<div class="panel"><h3>Recent orders</h3>'+ordTable(O.slice(0,5),false)+'</div>'}
  if(tab==="Products"){body='<h1>Products</h1><p class="sub">Add, edit or remove items. Changes show on the store.</p><div class="panel"><div style="margin-bottom:12px"><button class="btn" onclick="editP(0)">+ Add product</button></div><table class="tb"><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th></th></tr>'+P.map(p=>'<tr><td><img src="'+esc(p.img)+'" alt=""></td><td>'+esc(p.n)+'</td><td>'+esc(p.c)+'</td><td>'+fmt(p.p)+(p.was?' <s style="color:var(--mt)">'+fmt(p.was)+'</s>':'')+'</td><td style="white-space:nowrap"><button class="btn ol sm" onclick="editP('+p.id+')">Edit</button> <button class="btn ol sm" onclick="delP('+p.id+')">Delete</button></td></tr>').join("")+'</table></div><div id="pf"></div>'}
  if(tab==="Orders"){body='<h1>Orders</h1><p class="sub">Orders placed on the store appear here.</p><div class="panel">'+ordTable(O,true)+'</div>'}
  if(tab==="Customers"){body='<h1>Customers</h1><p class="sub">People who created an account.</p><div class="panel"><table class="tb"><tr><th>Name</th><th>Email</th><th>Joined</th></tr>'+C.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.email)+'</td><td>'+(c.joined||"")+'</td></tr>').join("")+'</table></div><div class="panel"><h3>Newsletter subscribers</h3>'+(LS.get("mv4_subs",[]).map(s=>'<div>'+esc(s)+'</div>').join("")||'<p style="color:var(--mt)">No sign-ups yet.</p>')+'</div>'}
  if(tab==="Banners"){body='<h1>Slideshow banners</h1><p class="sub">These are the big pictures at the top of the store. Change them any time.</p><div class="panel"><div style="margin-bottom:12px"><button class="btn" onclick="editB(-1)">+ Add banner</button></div><table class="tb"><tr><th>Picture</th><th>Headline</th><th>Text</th><th></th></tr>'+B.map((b,i)=>'<tr><td><img class="thb" src="'+esc(b.img)+'" alt=""></td><td>'+esc(b.title)+'</td><td>'+esc(b.sub||"")+'</td><td style="white-space:nowrap"><button class="btn ol sm" onclick="moveB('+i+')">Up</button> <button class="btn ol sm" onclick="editB('+i+')">Edit</button> <button class="btn ol sm" onclick="delB('+i+')">Delete</button></td></tr>').join("")+'</table></div><div id="bf"></div>'}
  if(tab==="Brands"){body='<h1>Brands</h1><p class="sub">The brands shown in Shop by Brand. Add or remove any time.</p><div class="panel" style="max-width:640px"><div>'+BRANDS.map((b,i)=>'<div class="bdr"><span>'+esc(b[0])+'</span><button class="btn ol sm" onclick="delBr('+i+')">Delete</button></div>').join("")+'</div><label>Add a brand</label><input class="f" id="nb" placeholder="Brand name"><label>Brand logo (optional picture)</label><input type="file" id="nbf" accept="image/*"><button class="btn" style="margin-top:12px" onclick="addBr()">Add brand</button></div>'}
  if(tab==="Categories"){body='<h1>Categories</h1><p class="sub">The category pictures on the home page.</p><div class="panel" style="max-width:640px"><div>'+CATLIST.map((c,i)=>'<div class="bdr"><span><img class="thb" src="'+esc(c[1])+'" alt="" style="width:54px;height:40px;margin-right:10px;vertical-align:middle">'+esc(c[0])+'</span><button class="btn ol sm" onclick="delCat('+i+')">Delete</button></div>').join("")+'</div><label>Add a category</label><input class="f" id="nc" placeholder="Category name"><label>Category picture</label><input type="file" id="ncf" accept="image/*"><button class="btn" style="margin-top:12px" onclick="addCat()">Add category</button></div>'}
  if(tab==="Stores"){body='<h1>Stores</h1><p class="sub">The branches listed on the Store Locations page. Add a new one whenever you open it.</p><div class="panel"><div style="margin-bottom:12px"><button class="btn" onclick="editS(-1)">+ Add store</button></div><table class="tb"><tr><th>Name</th><th>Address</th><th>Phone</th><th></th></tr>'+STORES.map((s,i)=>'<tr><td>'+esc(s.n)+'</td><td>'+esc(s.a)+'</td><td>'+esc(s.p)+'</td><td style="white-space:nowrap"><button class="btn ol sm" onclick="editS('+i+')">Edit</button> <button class="btn ol sm" onclick="delS('+i+')">Delete</button></td></tr>').join("")+'</table></div><div id="sf"></div>'}
  if(tab==="Reviews"){const all=[];Object.keys(REV).forEach(k=>{const p=P.find(x=>x.id==k);REV[k].forEach((r,i)=>all.push({k,i,pn:p?p.n:"(deleted product)",r}))});body='<h1>Customer reviews</h1><p class="sub">Reviews customers leave on products. Remove any you do not want shown.</p><div class="panel"><table class="tb"><tr><th>Product</th><th>Customer</th><th>Stars</th><th>Review</th><th></th></tr>'+all.map(a=>'<tr><td>'+esc(a.pn)+'</td><td>'+esc(a.r.n)+'</td><td>'+a.r.s+'</td><td>'+esc(a.r.t)+'</td><td><button class="btn ol sm" onclick="delRev('+a.k+','+a.i+')">Delete</button></td></tr>').join("")+'</table></div>'}
  if(tab==="Businesses"){body='<h1>Businesses</h1><p class="sub">Your group of businesses. Each one shows as a card on the home page with a link, so customers reach it quickly. Add a new business whenever you start one.</p><div class="panel" style="max-width:700px"><div>'+BIZ.map((b,i)=>'<div class="bdr"><span><b>'+esc(b.n)+'</b><br><small>'+esc(b.u)+'</small></span><span style="white-space:nowrap"><button class="btn ol sm" onclick="editBz('+i+')">Edit</button> <button class="btn ol sm" onclick="delBz('+i+')">Delete</button></span></div>').join("")+'</div><div style="margin-top:14px"><button class="btn" onclick="editBz(-1)">+ Add business</button></div></div><div id="bzf"></div>'}
  if(tab==="Pages"){body='<h1>Pages</h1><p class="sub">Edit the text of your store pages (policies, bulk sales and so on).</p>'+Object.keys(PAGES).map(k=>'<div class="panel" style="max-width:720px;margin-bottom:14px"><label>Page title</label><input class="f" id="pt_'+k+'" value="'+esc(PAGES[k][0])+'"><label>Page text</label><textarea class="f" id="pb_'+k+'" rows="5">'+esc(PAGES[k][1])+'</textarea><button class="btn" style="margin-top:10px" onclick="saveG(\''+k+'\')">Save page</button></div>').join("")}
  if(tab==="Settings"){body='<h1>Settings</h1><p class="sub">Change store details.</p><div class="panel" style="max-width:520px"><label>Shop WhatsApp number (with country code)</label><input class="f" id="s1" value="'+esc(ST.wa)+'"><label>Top bar message (leave empty for the default)</label><input class="f" id="s2" value="'+esc(ST.annc)+'"><div class="grid2"><div><label>Free delivery from (₦)</label><input class="f" id="s3" type="number" value="'+ST.freeFrom+'"></div><div><label>Delivery fee below that (₦)</label><input class="f" id="s4" type="number" value="'+ST.fee+'"></div></div><label>Phone number shown on the site</label><input class="f" id="s5" value="'+esc(ST.phone)+'"><label>Shop address</label><input class="f" id="s6" value="'+esc(ST.addr)+'"><label>Facebook link</label><input class="f" id="s7" value="'+esc(ST.Facebook)+'"><label>Instagram link</label><input class="f" id="s8" value="'+esc(ST.Instagram)+'"><label>X (Twitter) link</label><input class="f" id="s9" value="'+esc(ST.X)+'"><label>TikTok link</label><input class="f" id="s10" value="'+esc(ST.TikTok)+'"><label>Invoice bank name</label><input class="f" id="s11" value="'+esc(ST.bankName)+'"><label>Invoice account number</label><input class="f" id="s12" value="'+esc(ST.bankNo)+'"><label>Invoice account name</label><input class="f" id="s13" value="'+esc(ST.bankAcc)+'"><button class="btn" style="margin-top:16px" onclick="saveS()">Save settings</button></div>'}
  A.innerHTML='<aside class="sd"><div class="lg"><img src="img/logo-icon.png" alt="Marvorel"></div>'+NAVS.map(n=>'<button class="'+(n===tab?'on':'')+'" onclick="tab=\''+n+'\';drawAdmin()">'+n+'</button>').join("")+'<button onclick="location.hash=\'#home\'" style="margin-top:auto">&larr; View store</button></aside><section class="am"><div class="demo">Preview dashboard. Anything you change here is saved only in this browser. The live version saves to a real database.</div>'+body+'</section>';
}
function ordTable(O,edit){return '<table class="tb"><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Documents</th></tr>'+O.map(o=>'<tr><td>'+o.id+'</td><td>'+esc(o.cust)+'</td><td>'+esc(o.items)+'</td><td>'+fmt(o.total)+'</td><td>'+esc(o.pay)+'</td><td>'+(edit?'<select class="f" style="padding:6px" onchange="setSt(\''+o.id+'\',this.value)">'+["Pending","Shipped","Delivered"].map(s=>'<option'+(s===o.st?' selected':'')+'>'+s+'</option>').join("")+'</select>':'<span class="pill '+o.st+'">'+o.st+'</span>')+'</td><td style="white-space:nowrap">'+docBtns(o.id)+'</td></tr>').join("")+'</table>'}
(function(){const s=LS.get("mv4_seedst",{});SEEDO.forEach(o=>{if(s[o.id])o.st=s[o.id]})})();
function setSt(id,v){const a=LS.get("mv4_orders",[]);const o=a.find(x=>x.id===id);if(o){o.st=v;LS.set("mv4_orders",a)}else{const s=LS.get("mv4_seedst",{});s[id]=v;LS.set("mv4_seedst",s);const so=SEEDO.find(x=>x.id===id);if(so)so.st=v}toast("Status updated")}
function editBz(i){const b=i>=0?BIZ[i]:{n:"",d:"",u:"https://",l:""};bzLogo=b.l||"";$("#bzf").innerHTML='<div class="panel" style="max-width:560px;margin-top:14px"><h3>'+(i>=0?"Edit":"Add")+' business</h3><label>Business name</label><input class="f" id="z1" value="'+esc(b.n)+'"><label>Short description</label><input class="f" id="z2" value="'+esc(b.d)+'"><label>Link (website or page)</label><input class="f" id="z3" value="'+esc(b.u)+'"><label>Logo (optional picture)</label><input type="file" id="z4" accept="image/*"><button class="btn" style="margin-top:14px" onclick="saveBz('+i+')">Save business</button></div>';$("#z4").onchange=e=>{if(e.target.files[0])picImg(e.target.files[0],d=>{bzLogo=d;toast("Logo added")},300,true)};$("#bzf").scrollIntoView({behavior:"smooth"})}
let bzLogo="";
function saveBz(i){const o={n:$("#z1").value.trim(),d:$("#z2").value.trim(),u:$("#z3").value.trim(),l:bzLogo};if(!o.n){toast("Enter a business name");return}if(i>=0)BIZ[i]=o;else BIZ.push(o);LS.set("mv4_biz",BIZ);drawBiz();drawAdmin();toast("Business saved")}
function delBz(i){BIZ.splice(i,1);LS.set("mv4_biz",BIZ);drawBiz();drawAdmin();toast("Business removed")}
function saveG(k){PAGES[k]=[$("#pt_"+k).value,$("#pb_"+k).value];const o=LS.get("mv4_pages",{});o[k]=PAGES[k];LS.set("mv4_pages",o);toast("Page saved")}
function saveS(){ST.wa=$("#s1").value.replace(/\D/g,"");ST.annc=$("#s2").value;ST.freeFrom=+$("#s3").value||0;ST.fee=+$("#s4").value||0;ST.phone=$("#s5").value;ST.addr=$("#s6").value;ST.Facebook=$("#s7").value;ST.Instagram=$("#s8").value;ST.X=$("#s9").value;ST.TikTok=$("#s10").value;ST.bankName=$("#s11").value;ST.bankNo=$("#s12").value;ST.bankAcc=$("#s13").value;LS.set("mv4_settings",ST);applySettings();upd();toast("Settings saved")}
function addBr(){const n=$("#nb").value.trim();if(!n){toast("Enter a brand name");return}const f=$("#nbf").files[0];const done=img=>{BRANDS.push([n,"gen",esc(n),img||""]);LS.set("mv4_brands",BRANDS);drawHome();drawAdmin();toast("Brand added")};if(f)picImg(f,done,300,true);else done("")}
function delBr(i){BRANDS.splice(i,1);LS.set("mv4_brands",BRANDS);drawHome();drawAdmin();toast("Brand removed")}
function addCat(){const n=$("#nc").value.trim();if(!n){toast("Enter a category name");return}const f=$("#ncf").files[0];const done=img=>{CATLIST.push([n,img||IMGS[0]]);LS.set("mv4_cats",CATLIST);drawHome();drawAdmin();toast("Category added")};if(f)picImg(f,done,700);else done("")}
function delCat(i){CATLIST.splice(i,1);LS.set("mv4_cats",CATLIST);drawHome();drawAdmin();toast("Category removed")}
function editS(i){const s=i>=0?STORES[i]:{n:"",a:"",p:ST.phone,h:"Monday to Saturday, 9am to 6pm"};$("#sf").innerHTML='<div class="panel" style="max-width:560px"><h3>'+(i>=0?"Edit":"Add")+' store</h3><label>Store name</label><input class="f" id="x1" value="'+esc(s.n)+'"><label>Address</label><input class="f" id="x2" value="'+esc(s.a)+'"><label>Phone</label><input class="f" id="x3" value="'+esc(s.p)+'"><label>Opening hours</label><input class="f" id="x4" value="'+esc(s.h)+'"><button class="btn" style="margin-top:14px" onclick="saveS2('+i+')">Save store</button></div>';$("#sf").scrollIntoView({behavior:"smooth"})}
function saveS2(i){const o={n:$("#x1").value.trim(),a:$("#x2").value.trim(),p:$("#x3").value,h:$("#x4").value};if(!o.n||!o.a){toast("Enter a name and address");return}if(i>=0)STORES[i]=o;else STORES.push(o);LS.set("mv4_stores",STORES);drawAdmin();toast("Store saved")}
function delS(i){STORES.splice(i,1);LS.set("mv4_stores",STORES);drawAdmin();toast("Store removed")}
function delRev(k,i){REV[k].splice(i,1);LS.set("mv4_reviews",REV);drawReviewsHome();drawAdmin();toast("Review removed")}
let pImg="",pImgs=[];
function pPrev(){$("#pim").innerHTML='<div class="pimg"><img src="'+esc(pImg)+'" alt=""><small>Main</small></div>'+pImgs.map((m,i)=>'<div class="pimg"><img src="'+esc(m)+'" alt=""><button onclick="pImgs.splice('+i+',1);pPrev()">&times;</button></div>').join("")}
function editP(id){const p=P.find(x=>x.id===id)||{n:"",c:CATLIST[0][0],p:"",was:"",img:IMGS[0],d:"",t:["tr"],b:""};pImg=p.img;pImgs=(p.imgs||[]).slice();const t=p.t||[];
  $("#pf").innerHTML='<div class="panel" style="max-width:620px"><h3>'+(id?"Edit":"Add")+' product</h3><label>Name</label><input class="f" id="p1" value="'+esc(p.n)+'"><div class="grid2"><div><label>Category</label><select class="f" id="p2">'+CATLIST.map(c=>'<option'+(c[0]===p.c?' selected':'')+'>'+esc(c[0])+'</option>').join("")+'<option'+(p.c==="Combos"?' selected':'')+'>Combos</option></select></div><div><label>Price (₦)</label><input class="f" id="p3" type="number" value="'+p.p+'"></div></div><div class="grid2"><div><label>Brand</label><select class="f" id="p6"><option value="">None</option>'+BRANDS.map(b=>'<option'+((p.b||"")===b[0]?' selected':'')+'>'+esc(b[0])+'</option>').join("")+'</select></div><div><label>Old price (optional, shows as a deal)</label><input class="f" id="p4" type="number" value="'+(p.was||"")+'"></div></div>'
  +'<label>Description and specifications</label><textarea class="f" id="p7" rows="7" placeholder="Write a short description. For specs, use one line each like  Memory: 8GB RAM">'+esc(p.d||"")+'</textarea>'
  +'<label>Show this product in</label><div class="chk"><label><input type="checkbox" class="tg2" value="ex"'+(t.includes("ex")?' checked':'')+'> Exclusive Offers</label><label><input type="checkbox" class="tg2" value="tr"'+(t.includes("tr")?' checked':'')+'> Trending</label><label><input type="checkbox" class="tg2" value="hot"'+(t.includes("hot")?' checked':'')+'> Hot Deals</label></div>'
  +'<label>Main photo</label><input type="file" id="p8" accept="image/*"><select class="f" id="p5" style="margin-top:8px"><option value="">Or pick a sample photo</option>'+IMGS.map((m,i)=>'<option value="'+m+'">Photo '+(i+1)+'</option>').join("")+'</select><label>More photos (gallery)</label><input type="file" id="p9" accept="image/*" multiple><div id="pim" class="pims"></div><button class="btn" style="margin-top:14px" onclick="saveP('+id+')">Save product</button></div>';
  $("#p8").onchange=e=>{if(e.target.files[0])picImg(e.target.files[0],d=>{pImg=d;pPrev()})};
  $("#p5").onchange=e=>{if(e.target.value){pImg=e.target.value;pPrev()}};
  $("#p9").onchange=e=>{[...e.target.files].forEach(f=>picImg(f,d=>{pImgs.push(d);pPrev()}))};
  pPrev();$("#pf").scrollIntoView({behavior:"smooth"})}
function saveP(id){const n=$("#p1").value.trim();if(!n){toast("Enter a name");return}const t=[...document.querySelectorAll(".tg2")].filter(x=>x.checked).map(x=>x.value);const o={n,c:$("#p2").value,p:+$("#p3").value||0,was:+$("#p4").value||0,img:pImg,imgs:pImgs.slice(),b:$("#p6").value,d:$("#p7").value,t};
  if(id){Object.assign(P.find(x=>x.id===id),o)}else{o.id=Math.max(0,...P.map(x=>x.id))+1;P.unshift(o)}
  LS.set("mv4_products",P);drawHome();drawSlides();upd();drawReviewsHome();drawAdmin();toast("Product saved")}
function delP(id){P=P.filter(x=>x.id!==id);LS.set("mv4_products",P);drawHome();drawAdmin();toast("Product deleted")}
function editB(i){const b=i>=0?B[i]:{title:"",sub:"",btn:"SHOP NOW",img:IMGS[0],tag:"Marvorel",href:"#shop"};
  $("#bf").innerHTML='<div class="panel" style="max-width:560px"><h3>'+(i>=0?"Edit":"Add")+' banner</h3><label>Small tag</label><input class="f" id="b0" value="'+esc(b.tag||"")+'"><label>Headline</label><input class="f" id="b1" value="'+esc(b.title)+'"><label>Text under it</label><input class="f" id="b2" value="'+esc(b.sub||"")+'"><div class="grid2"><div><label>Button text</label><input class="f" id="b3" value="'+esc(b.btn||"")+'"></div><div><label>Picture</label><select class="f" id="b4">'+IMGS.map((m,k)=>'<option value="'+m+'"'+(m===b.img?' selected':'')+'>Photo '+(k+1)+'</option>').join("")+'</select></div></div><p style="font-size:12px;color:var(--mt);margin-top:6px">On the live version you upload your own banner pictures.</p><button class="btn" style="margin-top:14px" onclick="saveB('+i+')">Save banner</button></div>';$("#bf").scrollIntoView({behavior:"smooth"})}
function saveB(i){const o={tag:$("#b0").value,title:$("#b1").value.trim(),sub:$("#b2").value,btn:$("#b3").value||"SHOP NOW",img:$("#b4").value,href:"#shop"};if(!o.title){toast("Enter a headline");return}
  if(i>=0)B[i]=Object.assign(B[i],o);else B.push(o);LS.set("mv4_banners",B);drawSlides();drawAdmin();toast("Banner saved")}
function delB(i){if(B.length<=1){toast("Keep at least one banner");return}B.splice(i,1);LS.set("mv4_banners",B);drawSlides();drawAdmin();toast("Banner deleted")}
function moveB(i){if(i<1)return;const t=B[i];B[i]=B[i-1];B[i-1]=t;LS.set("mv4_banners",B);drawSlides();drawAdmin()}

function stars(n){let s="";for(let i=1;i<=5;i++)s+=i<=Math.round(n)?"★":"☆";return '<span class="st">'+s+'</span>'}
function picImg(f,cb,max,png){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=max||900,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(png?"image/png":"image/jpeg",.72))};im.src=r.result};r.readAsDataURL(f)}
let pq=1;
function drawProduct(id){const p=P.find(x=>x.id===id);if(!p){go("home");return}
 const imgs=[p.img].concat(p.imgs||[]),rv=REV[id]||[],avg=rv.length?rv.reduce((s,r)=>s+r.s,0)/rv.length:0;
 const L=(p.d||"").split("\n").filter(Boolean),isS=l=>/^[^:]{2,28}: /.test(l),spec=L.filter(isS),txt=L.filter(l=>!isS(l));
 $("#pd").innerHTML='<div class="pdg"><div><div class="pdm"><img id="pdi" src="'+esc(imgs[0])+'" alt=""></div><div class="pdt">'+imgs.map(m=>'<img src="'+esc(m)+'" onclick="document.getElementById(\'pdi\').src=this.src" alt="">').join("")+'</div></div>'
 +'<div><h1>'+esc(p.n)+'</h1><p class="skul">SKU: '+esc(p.n.toUpperCase())+'</p><div class="stl"><span class="stk">In stock</span>'+(p.b?'<b>Brand: '+esc(p.b.toUpperCase())+'</b>':'')+'</div><div class="stars">'+stars(avg)+' <small>'+(rv.length?avg.toFixed(1)+' ('+rv.length+' review'+(rv.length>1?'s':'')+')':'No reviews yet')+'</small></div>'
 +'<div class="pdp">'+(p.was?'<s>'+fmt(p.was)+'</s> ':'')+'<span>'+fmt(p.p)+'</span></div>'
 +(spec.length?'<ul class="spec">'+spec.map(l=>{const k=l.indexOf(": ");return '<li><b>'+esc(l.slice(0,k))+':</b> '+esc(l.slice(k+2))+'</li>'}).join("")+'</ul>':'')
 +'<div class="pdb"><div class="q2"><button onclick="pq=Math.max(1,pq-1);$(\'#pqn\').textContent=pq">&minus;</button><span id="pqn">1</span><button onclick="pq++;$(\'#pqn\').textContent=pq">+</button></div><button class="btn" onclick="addN('+p.id+')">Add to Cart</button></div></div></div>'
 +'<div class="tabs2"><button class="on" onclick="pdTab(this,\'pt1\')">Description</button><button onclick="pdTab(this,\'pt2\')">Warranty</button><button onclick="pdTab(this,\'pt3\')">Reviews ('+rv.length+')</button></div>'
 +'<div class="tp" id="pt1">'+(txt.map(l=>'<p>'+esc(l)+'</p>').join("")||'<p>No description yet.</p>')+'</div><div class="tp" id="pt2" style="display:none"><p>'+esc(PAGES.warranty[1])+'</p></div><div class="tp" id="pt3" style="display:none">'+reviewsHtml(id)+'</div>';pq=1}
function reviewsHtml(id){const rv=REV[id]||[];return (rv.map(r=>'<div class="rv"><b>'+esc(r.n)+'</b> '+stars(r.s)+' <small>'+esc(r.d)+'</small><p>'+esc(r.t)+'</p></div>').join("")||'<p class="mtp">Be the first to review this product.</p>')+'<form class="rvf" onsubmit="addRev(event,'+id+')"><h4>Write a review</h4><input class="f" id="rn" placeholder="Your name" required value="'+esc(U?U.name:"")+'"><select class="f" id="rs5"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select><textarea class="f" id="rt" rows="3" placeholder="Share your experience" required></textarea><button class="btn">Submit review</button></form>'}
function addRev(e,id){e.preventDefault();(REV[id]=REV[id]||[]).unshift({n:$("#rn").value,s:+$("#rs5").value,t:$("#rt").value,d:new Date().toISOString().slice(0,10)});LS.set("mv4_reviews",REV);drawProduct(id);pdTab(document.querySelectorAll(".tabs2 button")[2],"pt3");drawReviewsHome();toast("Thanks for your review")}
function pdTab(b,id){document.querySelectorAll(".tabs2 button").forEach(x=>x.classList.toggle("on",x===b));["pt1","pt2","pt3"].forEach(t=>$("#"+t).style.display=t===id?"":"none")}
function addN(id){cart[id]=(cart[id]||0)+pq;upd();open_()}
function drawReviewsHome(){const all=[];Object.keys(REV).forEach(k=>{const p=P.find(x=>x.id==k);if(p)REV[k].forEach(r=>all.push(Object.assign({pn:p.n,pid:p.id},r)))});all.sort((a,b)=>b.d.localeCompare(a.d));$("#rvh").innerHTML=all.slice(0,6).map(r=>'<div class="rvc">'+stars(r.s)+'<p>&ldquo;'+esc(r.t)+'&rdquo;</p><b>'+esc(r.n)+'</b><small onclick="go(\'product-'+r.pid+'\')">on '+esc(r.pn)+'</small></div>').join("")||'<p class="mtp">No reviews yet.</p>'}
function drawLocs(){$("#v-locations .wrap").innerHTML='<h1>Store Locations</h1><p class="lead">Come and see our products in person. Tap a store to see more.</p>'+STORES.map((s,i)=>'<details class="loc"'+(i===0?' open':'')+'><summary><b>'+esc(s.n)+'</b><span>'+esc(s.a)+'</span></summary><div class="lb"><p>Phone: <b>'+esc(s.p)+'</b></p><p>Opening hours: '+esc(s.h)+'</p><a class="btn dk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.a)+'">Get directions</a></div></details>').join("")+'<div class="card" style="margin-top:14px"><h3>More branches coming</h3><p>New store locations are listed here as they open.</p><a class="btn ol" href="#franchise">Own a Marvorel store</a></div>'}

applySettings();drawHome();drawSlides();upd();drawUser();drawReviewsHome();drawBiz();route();
