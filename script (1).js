const PHONE="919176766866";
const MENU={
"Starters":[
["Chicken 65","Crisp, spicy and fiery. The house signature.",180,0],
["Mutton Samosa","Minced mutton filling in a crunchy shell.",60,0],
["Chicken Tikka","Charred in the tandoor with yogurt and spice.",220,0],
["Paneer Tikka","Marinated paneer, grilled with peppers.",200,1]],
"Biryani":[
["Mutton Biryani","Tender mutton on fragrant seeraga samba rice.",280,0],
["Chicken Biryani","Dum-cooked chicken, served with raita.",200,0],
["Veg Biryani","Vegetables and spices cooked on dum.",150,1]],
"Curries & Breads":[
["Butter Chicken","Rich tomato gravy with butter and cream.",240,0],
["Mutton Kurma","Slow-cooked, mild and creamy.",290,0],
["Paneer Butter Masala","Soft paneer in a velvety gravy.",210,1],
["Butter Naan","Soft tandoor bread brushed with butter.",45,1],
["Parotta","Flaky layered Madras parotta.",20,1]],
"Cafe & Tea":[
["Bun Butter Jam","The downstairs cafe classic.",50,1],
["Dum Tea","Strong, aromatic, slow-brewed.",25,1],
["Egg Omelette","Spiced and served hot.",40,0]]
};
const $=s=>document.querySelector(s);
const cart={};let cat=Object.keys(MENU)[0];
const rs=n=>"₹"+n;
const all={};Object.entries(MENU).forEach(([c,l])=>l.forEach(i=>all[i[0]]={n:i[0],p:i[2]}));

// hours (IST, 11:30–02:30)
function hours(){
  const ist=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));
  const m=ist.getHours()*60+ist.getMinutes();
  const open=m>=690||m<150;
  const el=$("#status");el.className="status "+(open?"open":"closed");
  $("#statusTxt").textContent=open?(m<150?"Open now, until 2:30 AM":"Open now, until 2:30 AM tonight"):"Closed now, opens at 11:30 AM";
}
hours();setInterval(hours,60000);$("#yr").textContent=new Date().getFullYear();

// menu
function renderTabs(){
  $("#tabs").innerHTML=Object.keys(MENU).map(c=>`<button class="tab" role="tab" aria-selected="${c===cat}" data-c="${c}">${c}</button>`).join("");
}
function renderMenu(){
  $("#menuGrid").innerHTML=MENU[cat].map(i=>`<article class="item"><h3>${i[0]}</h3><span class="${i[3]?'veg':'nv'}">${i[3]?'Vegetarian':'Non-vegetarian'}</span><p>${i[1]}</p><div class="foot"><span class="price">${rs(i[2])}</span><button class="btn add" data-n="${i[0]}" aria-label="Add ${i[0]} to order">Add</button></div></article>`).join("");
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;cat=b.dataset.c;renderTabs();renderMenu()});
$("#menuGrid").addEventListener("click",e=>{const b=e.target.closest(".add");if(!b)return;cart[b.dataset.n]=(cart[b.dataset.n]||0)+1;renderCart();b.textContent="Added";setTimeout(()=>b.textContent="Add",700)});
renderTabs();renderMenu();

// cart
function renderCart(){
  const names=Object.keys(cart);
  let count=0,total=0;
  $("#lines").innerHTML=names.length?names.map(n=>{const q=cart[n],p=all[n].p;count+=q;total+=q*p;return `<div class="line"><strong>${n}</strong><span>${rs(q*p)}</span><div class="qty"><button data-d="-1" data-n="${n}" aria-label="Remove one ${n}">−</button><span>${q}</span><button data-d="1" data-n="${n}" aria-label="Add one ${n}">+</button></div><span></span></div>`}).join(""):'<div class="empty">Your order is empty. Add dishes from the menu.</div>';
  $("#cartCount").textContent=count;$("#total").textContent=rs(total);
}
$("#lines").addEventListener("click",e=>{const b=e.target.closest("button[data-n]");if(!b)return;const n=b.dataset.n;cart[n]+=+b.dataset.d;if(cart[n]<=0)delete cart[n];renderCart()});
function drawer(on){$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on);$("#drawer").setAttribute("aria-hidden",!on);if(on)$("#closeCart").focus()}
$("#cartBtn").onclick=()=>drawer(true);$("#closeCart").onclick=$("#scrim").onclick=()=>drawer(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")drawer(false)});
$("#sendOrder").onclick=()=>{
  const names=Object.keys(cart);
  if(!names.length){$("#oErr").textContent="Add at least one dish before sending.";return}
  const nm=$("#oName").value.trim();
  if(!nm){$("#oErr").textContent="Enter your name so we can find your order.";return}
  $("#oErr").textContent="";
  let t=0;const lines=names.map(n=>{t+=cart[n]*all[n].p;return `${cart[n]} x ${n} (${rs(cart[n]*all[n].p)})`});
  const msg=`Hi Spice Route Kitchen, I'd like to order (${$("#oType").value}):\n${lines.join("\n")}\nTotal: ${rs(t)}\nName: ${nm}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
};
renderCart();

// reservation
const g=$("#rGuests");for(let i=1;i<=12;i++)g.add(new Option(i+(i===1?" guest":" guests"),i));g.value=2;
const today=new Date().toISOString().slice(0,10);$("#rDate").min=today;$("#rDate").value=today;
$("#resForm").addEventListener("submit",e=>{
  e.preventDefault();
  const n=$("#rName").value.trim(),d=$("#rDate").value,t=$("#rTime").value;
  if(!n||!d||!t){$("#rErr").textContent="Enter your name, date and time.";return}
  const [h,m]=t.split(":").map(Number),mins=h*60+m;
  if(mins<150?false:mins<690){$("#rErr").textContent="Pick a time between 11:30 AM and 2:30 AM.";return}
  $("#rErr").textContent="";
  const msg=`Hi Spice Route Kitchen, table request:\nName: ${n}\nDate: ${d}\nTime: ${t}\nGuests: ${g.value}\nSeating: ${$("#rSeat").value}${$("#rNotes").value.trim()?"\nNotes: "+$("#rNotes").value.trim():""}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
