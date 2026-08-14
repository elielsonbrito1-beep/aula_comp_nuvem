const productsData=[
 {id:1,name:"Smart TV 55” 4K",category:"TV e Áudio",price:2499.90,old:2999.90,icon:"📺"},
 {id:2,name:"Geladeira Frost Free",category:"Refrigeração",price:3299.90,old:3799.90,icon:"🧊"},
 {id:3,name:"Máquina de Lavar 12kg",category:"Lavanderia",price:1899.90,old:2199.90,icon:"🧺"},
 {id:4,name:"Micro-ondas 32L",category:"Cozinha",price:699.90,old:849.90,icon:"🍲"},
 {id:5,name:"Air Fryer 5,5L",category:"Cozinha",price:449.90,old:549.90,icon:"🍟"},
 {id:6,name:"Ar-condicionado 12.000 BTUs",category:"Refrigeração",price:2199.90,old:2599.90,icon:"❄️"},
 {id:7,name:"Soundbar Bluetooth",category:"TV e Áudio",price:599.90,old:749.90,icon:"🔊"},
 {id:8,name:"Secadora de Roupas",category:"Lavanderia",price:1599.90,old:1899.90,icon:"👕"}
];
let cart=JSON.parse(localStorage.getItem("eletrolar-cart")||"[]"), activeCategory="Todos";
const money=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const productsEl=document.getElementById("products");
function renderProducts(){
 const term=document.getElementById("search").value.toLowerCase();
 const list=productsData.filter(p=>(activeCategory==="Todos"||p.category===activeCategory)&&p.name.toLowerCase().includes(term));
 productsEl.innerHTML=list.map(p=>`<article class="product"><div class="product-img">${p.icon}</div><div class="product-info"><span class="product-cat">${p.category}</span><h3>${p.name}</h3><div class="old">${money(p.old)}</div><div class="price">${money(p.price)}</div><button class="add" onclick="addToCart(${p.id})">Adicionar ao carrinho</button></div></article>`).join("")||"<p>Nenhum produto encontrado.</p>";
}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();openCart()}
function save(){localStorage.setItem("eletrolar-cart",JSON.stringify(cart));renderCart()}
function renderCart(){
 const el=document.getElementById("cartItems"), count=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("cartCount").textContent=count;
 if(!cart.length){el.innerHTML="<p>Seu carrinho está vazio.</p>";document.getElementById("cartTotal").textContent=money(0);return}
 el.innerHTML=cart.map(x=>{const p=productsData.find(y=>y.id===x.id);return `<div class="cart-item"><div class="mini">${p.icon}</div><div><strong>${p.name}</strong><span>${x.qty} × ${money(p.price)}</span><br><button onclick="removeFromCart(${p.id})">Remover</button></div></div>`}).join("");
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+productsData.find(p=>p.id===x.id).price*x.qty,0));
}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);save()}
function openCart(){document.getElementById("cart").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cart").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
document.querySelectorAll(".category").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeCategory=btn.dataset.category;renderProducts()}));
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("cartBtn").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.querySelector(".menu-toggle").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.getElementById("checkout").onclick=()=>alert(cart.length?"Demonstração: checkout pronto para integrar a um sistema de pagamento.":"Seu carrinho está vazio.");
renderProducts();renderCart();
