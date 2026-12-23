// FIREBASE CONFIGURATION

const firebaseConfig = {
    apiKey: "AIzaSyBXeKMekb_5a9YWB9U6MNT-ldRT2j3xwnI",
    authDomain: "restaurant-x-3e0ee.firebaseapp.com",
    projectId: "restaurant-x-3e0ee",
    storageBucket: "restaurant-x-3e0ee.firebasestorage.app",
    messagingSenderId: "22991443974",
    appId: "1:22991443974:web:6604003642464590ae4b87"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();

console.log("Firebase Connected Successfully!")
  
"use strict";

const KEY = "restaurantXData";
const $ = id => document.getElementById(id);

const defaultData = {
  tables: Array.from({length:10}, (_,i) => ({
    id:i+1,
    name:"Table "+(i+1)
  })),

   menu: [
{id:1,name:"Americano",price:110,category:"Coffee"},
{id:2,name:"Cappuccino",price:135,category:"Coffee"},
{id:3,name:"Cafe Latte",price:150,category:"Coffee"},
{id:4,name:"Mocha",price:150,category:"Coffee"},
{id:5,name:"Hazelnut",price:150,category:"Coffee"},
{id:6,name:"Caramel",price:150,category:"Coffee"},
{id:7,name:"Tiramisu",price:170,category:"Coffee"},
{id:8,name:"Hot Chocolate",price:150,category:"Hot Beverages"},
{id:9,name:"Hot Nutella",price:150,category:"Hot Beverages"},
{id:10,name:"Hot Bournvita",price:150,category:"Hot Beverages"},

{id:11,name:"Sp. Cold Coffee",price:95,category:"Cold Coffee"},
{id:12,name:"Cold Choco",price:99,category:"Cold Coffee"},
{id:13,name:"Choco Coffee Mix",price:95,category:"Cold Coffee"},
{id:14,name:"3 In 1 Choco",price:99,category:"Cold Coffee"},
{id:15,name:"Chocolate",price:99,category:"Cold Coffee"},
{id:16,name:"Bournvita",price:109,category:"Cold Coffee"},
{id:17,name:"Oreo Shake",price:209,category:"Thick Shake"},
{id:18,name:"Oreo Coffee",price:209,category:"Thick Shake"},
{id:19,name:"Oreo Choco",price:209,category:"Thick Shake"},
{id:20,name:"Coffee With Brownie",price:209,category:"Thick Shake"},
{id:21,name:"Choco With Brownie",price:209,category:"Thick Shake"},
{id:22,name:"Mocha Coffee",price:209,category:"Thick Shake"},
{id:23,name:"Choco Chips",price:209,category:"Thick Shake"},
{id:24,name:"Cappuccino Cold",price:209,category:"Thick Shake"},
{id:25,name:"Kitkat Shake",price:209,category:"Premium Shake"},
{id:26,name:"Dark Passion Thick Shake",price:209,category:"Premium Shake"},
{id:27,name:"Ferraro Rocher",price:219,category:"Premium Shake"},
{id:28,name:"Nutella Shake",price:219,category:"Premium Shake"},
{id:29,name:"Monster Thick Shake",price:280,category:"Premium Shake"},

{id:30,name:"Lemon Ice Tea",price:90,category:"Ice Tea"},
{id:31,name:"Peach Ice Tea",price:90,category:"Ice Tea"},
{id:32,name:"Blue Berry Slush",price:95,category:"Slush"},
{id:33,name:"Orange Tang Slush",price:95,category:"Slush"},
{id:34,name:"Mango Slush",price:95,category:"Slush"},
{id:35,name:"Kala Khatta Slush",price:95,category:"Slush"},
{id:36,name:"Rose Milk Shake",price:95,category:"Milk Shake"},
{id:37,name:"Butter Scotch Shake",price:95,category:"Milk Shake"},
{id:38,name:"Strawberry Shake",price:95,category:"Milk Shake"},
{id:39,name:"Mango Shake",price:95,category:"Milk Shake"},
{id:40,name:"Bubblegum Shake",price:95,category:"Milk Shake"},
{id:41,name:"Kesar Shake",price:95,category:"Milk Shake"},
{id:42,name:"Blue Lagoon Fizz",price:125,category:"Mocktails"},
{id:43,name:"Green Apple",price:125,category:"Mocktails"},
{id:44,name:"Cranberry Crush",price:125,category:"Mocktails"},
{id:45,name:"Emerald Frost",price:149,category:"Mocktails"},
{id:46,name:"Mango Chilli Kick",price:149,category:"Mocktails"},
{id:47,name:"The Tropical Medley",price:149,category:"Mocktails"},
{id:48,name:"Orange Blast",price:149,category:"Mocktails"},
{id:49,name:"Red Bull Mojito",price:359,category:"Mocktails"},
{id:50,name:"Vanilla Muffin",price:49,category:"Dessert"},
{id:51,name:"Chocolate Muffin",price:59,category:"Dessert"},
{id:52,name:"Nutella Muffin",price:69,category:"Dessert"},
{id:53,name:"Classic Brownie",price:149,category:"Dessert"},
{id:54,name:"Midnight Sizzling",price:179,category:"Dessert"},
{id:55,name:"Cheese Cake Pastry",price:150,category:"Dessert"},

{id:56,name:"Regular Burger",price:89,category:"Burger"},
{id:57,name:"Veg Burger",price:119,category:"Burger"},
{id:58,name:"Paneer Burger",price:129,category:"Burger"},
{id:59,name:"Tandoori Paneer Burger",price:149,category:"Burger"},
{id:60,name:"Premium Double Tikki Burger",price:219,category:"Burger"},
{id:61,name:"French Fries",price:99,category:"Fries"},
{id:62,name:"Cheese French Fries",price:134,category:"Fries"},
{id:63,name:"Peri Peri Fries",price:139,category:"Fries"},
{id:64,name:"Mayo Tandoori Fries",price:149,category:"Fries"},

{id:65,name:"Masala Maggi",price:89,category:"Maggi"},
{id:66,name:"Butter Masala Maggi",price:99,category:"Maggi"},
{id:67,name:"Veg Masala Maggi",price:99,category:"Maggi"},
{id:68,name:"Cheese Masala Maggi",price:115,category:"Maggi"},

{id:69,name:"Veg Frankie",price:99,category:"Frankie"},
{id:70,name:"Mayonnaise Frankie",price:109,category:"Frankie"},
{id:71,name:"Chole Frankie",price:119,category:"Frankie"},
{id:72,name:"Noodles Frankie",price:129,category:"Frankie"},
{id:73,name:"Manchurian Frankie",price:139,category:"Frankie"},
{id:74,name:"Peri Peri Paneer Frankie",price:149,category:"Frankie"},
{id:75,name:"Schezwan Paneer Frankie",price:150,category:"Frankie"},
{id:76,name:"Tandoori Paneer Frankie",price:150,category:"Frankie"},

{id:77,name:"Indian Red Sauce Pasta",price:199,category:"Pasta"},
{id:78,name:"Cheesy White Sauce Pasta",price:199,category:"Pasta"},
{id:79,name:"Pink Sauce Pasta",price:199,category:"Pasta"},

{id:80,name:"Italian Pizza",price:139,category:"Pizza"},
{id:81,name:"Cheese Baked Pizza",price:149,category:"Pizza"},
{id:82,name:"Mexican Baked Pizza",price:149,category:"Pizza"},
{id:83,name:"Margherita Pizza",price:129,category:"Pizza"},
{id:84,name:"Sweet Corn Pizza",price:129,category:"Pizza"},
{id:85,name:"Masala Pizza",price:149,category:"Pizza"},
{id:86,name:"Mexican Pizza",price:149,category:"Pizza"},
{id:87,name:"Veggie Pizza",price:149,category:"Pizza"},
{id:88,name:"American Pizza",price:149,category:"Pizza"},
{id:89,name:"Indian Hot Pizza",price:169,category:"Pizza"},
{id:90,name:"Tandoori Paneer Pizza",price:169,category:"Pizza"},
{id:91,name:"Farmhouse Pizza",price:169,category:"Pizza"},
{id:92,name:"Fresh Veggie Pizza",price:179,category:"Pizza"},
{id:93,name:"Chef's Sp. Pizza",price:179,category:"Pizza"},
{id:94,name:"Spice Hub Sp. Pizza",price:179,category:"Pizza"},

{id:95,name:"Bread Butter Sandwich",price:65,category:"Sandwich"},
{id:96,name:"Vegetable Sandwich",price:75,category:"Sandwich"},
{id:97,name:"Aloo Mutter Sandwich",price:75,category:"Sandwich"},
{id:98,name:"Aloo + Veg Mix Sandwich",price:89,category:"Sandwich"},
{id:99,name:"Aloo Mutter Cheese",price:99,category:"Sandwich"},
{id:100,name:"Cheese Sandwich",price:99,category:"Sandwich"},
{id:101,name:"Cheese Veg Sandwich",price:99,category:"Sandwich"},
{id:102,name:"Cheese Chatani Sandwich",price:99,category:"Sandwich"},
{id:103,name:"Cheese Jam Sandwich",price:99,category:"Sandwich"},
{id:104,name:"Mexican Grill Sandwich",price:179,category:"Grill Sandwich"},
{id:105,name:"Sp. Tandoori Paneer Grill",price:179,category:"Grill Sandwich"},
{id:106,name:"Garlic Bonanza",price:179,category:"Grill Sandwich"},
{id:107,name:"Sp. Spicy Grill",price:179,category:"Grill Sandwich"},
{id:108,name:"Pahadi Grill",price:179,category:"Grill Sandwich"},
{id:109,name:"Cheese Chilly Grill",price:179,category:"Grill Sandwich"},
{id:110,name:"Pizza Cheese Grill",price:179,category:"Grill Sandwich"},
{id:111,name:"Schezwan Grill",price:179,category:"Grill Sandwich"},
{id:112,name:"Makhani Grill",price:179,category:"Grill Sandwich"},
{id:113,name:"Three In One Club Sandwich",price:209,category:"Club Sandwich"},
{id:114,name:"American Club",price:209,category:"Club Sandwich"},
{id:115,name:"Spice Hub Sp. Club",price:209,category:"Club Sandwich"},
{id:116,name:"Chilly Paneer Club",price:280,category:"Club Sandwich"},
{id:117,name:"Spicy Curry Club",price:280,category:"Club Sandwich"},

{id:118,name:"Exotic Veg Panini",price:140,category:"Panini"},
{id:119,name:"Spinach Corn Panini",price:140,category:"Panini"},
{id:120,name:"Cheese Chilly Panini",price:140,category:"Panini"},
{id:121,name:"Russian Panini",price:150,category:"Panini"},
{id:122,name:"Garlic Bread",price:89,category:"Hot Bread"},
{id:123,name:"Cheese Garlic Bread",price:129,category:"Hot Bread"},
{id:124,name:"Premium Bread",price:139,category:"Hot Bread"},
{id:125,name:"Butter Toast",price:70,category:"Toast"},
{id:126,name:"Cheese Toast",price:140,category:"Toast"},
{id:127,name:"Cheese Chilly Toast",price:149,category:"Toast"},
{id:128,name:"Cheese Garlic Toast",price:149,category:"Toast"},
{id:129,name:"Hilly Chilly Toast",price:149,category:"Toast"},

{id:130,name:"Hot & Sour Soup",price:119,category:"Soup"},
{id:131,name:"Veg Manchow Soup",price:119,category:"Soup"},
{id:132,name:"Veg Pulav",price:139,category:"Pulav"},
{id:133,name:"Butter Pulav",price:149,category:"Pulav"},
{id:134,name:"Cheese Pulav",price:169,category:"Pulav"},
{id:135,name:"Veg Fried Rice",price:159,category:"Rice"},
{id:136,name:"Schezwan Rice",price:169,category:"Rice"},
{id:137,name:"Manchurian Rice",price:219,category:"Rice"},
{id:138,name:"Sp. Healthy Rice",price:239,category:"Rice"},
{id:139,name:"Veg Hakka Noodles",price:179,category:"Noodles"},
{id:140,name:"Chinese Bhel",price:199,category:"Chinese"},
{id:141,name:"Cheese Shot",price:149,category:"Chinese"},
{id:142,name:"Veg Manchurian Dry",price:209,category:"Chinese"},
{id:143,name:"Veg Manchurian Gravy",price:249,category:"Chinese"},
{id:144,name:"Bhaji Pav",price:139,category:"Bhaji Pav"},
{id:145,name:"Butter Bhaji Pav",price:159,category:"Bhaji Pav"},
{id:146,name:"Cheese Bhaji Pav",price:179,category:"Bhaji Pav"}
],

  orders:[],
  stock:[],
  staff:[],
  attendance:[]
};

const clone = value => JSON.parse(JSON.stringify(value));

function loadData(){
  try{
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");

    if(!saved) return clone(defaultData);

    const result = {
      ...clone(defaultData),
      ...saved
    };

    ["tables","menu","orders","stock","staff","attendance"].forEach(key=>{
      if(!Array.isArray(result[key])){
        result[key] = clone(defaultData[key]);
      }
    });

    const tableMap = new Map();

    [...defaultData.tables,...result.tables].forEach(t=>{
      if(t && Number.isFinite(Number(t.id))){
        tableMap.set(Number(t.id),{...t,id:Number(t.id)});
      }
    });

    result.tables = [...tableMap.values()].sort((a,b)=>a.id-b.id);

    return result;

  }catch(error){
    console.error(error);
    return clone(defaultData);
  }
}

let data = loadData();
let cart = [];
let selectedQR = null;
let customerQRMode = false;

let selectedCustomerCategory = "All";
// CUSTOMER SECURITY AND REWARDS

let tableVerified = false;

let rewardPoints = Number(
  localStorage.getItem("restaurantXRewards") || 0
);

function updateRewardPoints() {
  $("rewardPoints").textContent = rewardPoints;
  localStorage.setItem("restaurantXRewards", rewardPoints);
}

function verifyTablePIN() {
  const pin = $("tablePin").value.trim();

  // DEMO ONLY: Replace with Firebase server verification.
  if (pin.length !== 4) {
    alert("Enter the 4-digit PIN provided by staff.");
    return false;
  }

  alert("PIN format accepted in demo mode.");
  tableVerified = true;
  return true;
}

function renderCustomerCategories(){

    const categories = [
        "All",
        ...new Set(data.menu.map(f => f.category).filter(Boolean))
    ];

    $("customerCategory").innerHTML = categories.map(category => `
        <option value="${safe(category)}"
        ${selectedCustomerCategory === category ? "selected" : ""}>
        ${category === "All" ? "All Items" : safe(category)}
        </option>
    `).join("");
}

function filterCustomerCategory(category){

    selectedCustomerCategory = category;
    renderCustomer();
}

function saveData(){
  try{
    localStorage.setItem(KEY,JSON.stringify(data));
  }catch(error){
    alert("Data save error. Browser storage unavailable.");
  }
}

function money(n){
  return "₹"+Number(n||0).toLocaleString("en-IN",{
    maximumFractionDigits:2
  });
}

function safe(s){
  return String(s??"").replace(/[&<>"']/g,c=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[c]));
}

// LOGIN

function login(){

  const username = $("username").value.trim();
  const password = $("password").value;

  if(username==="admin" && password==="1234"){

    $("loginScreen").classList.add("hidden");
    $("app").classList.remove("hidden");

    customerQRMode = false;
    init();

  }else{
    $("loginError").textContent="Incorrect username or password";
  }
}

function logout(){
  location.reload();
}

// INITIALIZATION

function init(){

  $("todayDate").textContent =
    new Date().toLocaleDateString("en-IN",{dateStyle:"full"});

  document.querySelectorAll(".nav[data-page]").forEach(button=>{
    button.addEventListener("click",()=>{
      showPage(button.dataset.page);
    });
  });

  $("attendanceDate").value=new Date().toISOString().slice(0,10);
  $("salaryMonth").value=new Date().toISOString().slice(0,7);

  $("attendanceDate").addEventListener("change",renderAttendance);
  $("salaryMonth").addEventListener("change",renderSalary);

  refreshAll();
  showPage("dashboard");
}

function showPage(page){

  const target=$(page);

  if(!target || !target.classList.contains("page")) return;

  document.querySelectorAll(".page").forEach(p=>{
    p.classList.add("hidden");
  });

  target.classList.remove("hidden");

  document.querySelectorAll(".nav[data-page]").forEach(b=>{
    b.classList.toggle("active",b.dataset.page===page);
  });

  $("pageTitle").textContent=page.toUpperCase();

  if(page==="attendance") renderAttendance();
  if(page==="salary") renderSalary();
  if(page==="inventory") renderStock();
  if(page==="staff") renderStaff();
  if(page==="billing") renderBillingOptions();
}

function refreshAll(){

  renderDashboard();
  renderOrders();
  renderKitchen();
  renderTables();
  renderMenu();
  renderCustomer();
  renderReports();
  renderStock();
  renderStaff();
  renderAttendance();
  renderSalary();
  renderBillingOptions();

}

// DASHBOARD

function makeOrderTable(list){

  if(!list.length) return "<p>No orders yet.</p>";

  return `
  <div class="table-wrap">
  <table>
  <tr>
  <th>Order</th>
  <th>Customer</th>
  <th>Type</th>
  <th>Total</th>
  <th>Status</th>
  </tr>

  ${list.map(o=>`
  <tr>
  <td>#${o.id}</td>
  <td>${safe(o.customer)}</td>
  <td>${o.orderType==="delivery"?"Delivery":"Table "+safe(o.table)}</td>
  <td>${money(o.total)}</td>
  <td>${safe(o.status)}</td>
  </tr>
  `).join("")}

  </table>
  </div>`;
}

function renderDashboard(){

  const paid=data.orders.filter(o=>o.paymentStatus==="Paid");

  const active=data.orders.filter(o=>
    !["Served","Delivered","Cancelled"].includes(o.status)
  );

  const occupied=new Set(
    active.filter(o=>o.orderType!=="delivery").map(o=>Number(o.table))
  );

  $("totalRevenue").textContent=money(
    paid.reduce((s,o)=>s+Number(o.total||0),0)
  );

  $("totalOrders").textContent=data.orders.length;

  $("availableTables").textContent=Math.max(
    0,data.tables.length-occupied.size
  );

  $("pendingOrders").textContent=active.length;

  $("recentOrders").innerHTML=
    makeOrderTable(data.orders.slice(-5).reverse());
}

// ORDERS

function renderOrders(){

  $("ordersList").innerHTML=data.orders.length?`
  <div class="table-wrap">
  <table>
  <tr>
  <th>Order</th>
  <th>Customer</th>
  <th>Details</th>
  <th>Total</th>
  <th>Status</th>
  <th>Update</th>
  </tr>

  ${[...data.orders].reverse().map(o=>`
  <tr>
  <td>#${o.id}</td>
  <td>${safe(o.customer)}<br>${safe(o.phone||"")}</td>
  <td>${o.orderType==="delivery"?safe(o.address):"Table "+safe(o.table)}</td>
  <td>${money(o.total)}</td>
  <td>${safe(o.status)}</td>

  <td>
  <select onchange="updateOrder(${Number(o.id)},this.value)">
  ${["Pending","Preparing","Ready","Out for Delivery","Served","Delivered","Cancelled"]
  .map(s =>` <option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}
  </select>
  </td>
  </tr>
  `).join("")}

  </table>
  </div>`:"<p>No orders found.</p>";
}

function updateOrder(id,status){

  const order=data.orders.find(o=>Number(o.id)===Number(id));

  if(!order) return;

  order.status=status;

  saveData();
  refreshAll();
}

// KITCHEN

function renderKitchen(){

  const active=data.orders.filter(o=>
    !["Served","Delivered","Cancelled"].includes(o.status)
  );

  $("kitchenOrders").innerHTML=active.map(o=>`
  <div class="kitchen-card">
  <h3>Order #${o.id}</h3>

  <p>${safe(o.customer)} ·
  ${o.orderType==="delivery"?"Delivery":"Table "+safe(o.table)}</p>

  ${(o.items||[]).map(i=>`
  <p>${safe(i.name)} × ${Number(i.qty)}</p>
  `).join("")}

  <p>${safe(o.status)}</p>

  <button onclick="updateOrder(${Number(o.id)},'Preparing')">Preparing</button>
  <button onclick="updateOrder(${Number(o.id)},'Ready')">Ready</button>

  </div>
  `).join("")||"<p>No active orders.</p>";
}

// TABLES

function renderTables(){

  const occupied=new Set(
    data.orders.filter(o=>
      o.orderType!=="delivery" &&
      !["Served","Delivered","Cancelled"].includes(o.status)
    ).map(o=>Number(o.table))
  );

  $("tableGrid").innerHTML=data.tables.map(t=>`
  <div class="table-card">
  <h3>${safe(t.name)}</h3>

  <p class="${occupied.has(Number(t.id))?"occupied":"free"}">
  ${occupied.has(Number(t.id))?"Occupied":"Available"}
  </p>

  <button onclick="generateQR(${Number(t.id)})">Generate QR</button>
  </div>
  `).join("");

  $("customerTable").innerHTML=data.tables.map(t=>`
  <option value="${Number(t.id)}">${safe(t.name)}</option>
  `).join("");
}

function addTable(){

  const id=Math.max(0,...data.tables.map(t=>Number(t.id)||0))+1;

  data.tables.push({
    id,
    name:"Table "+id
  });

  saveData();
  refreshAll();
}

// QR CODE

function generateQR(id){

  if(typeof QRCode==="undefined"){
    return alert("QR Code library not loaded. Check internet.");
  }

  selectedQR=Number(id);

  $("qrArea").innerHTML=`
  <h3>Table ${selectedQR}</h3>
  <div id="qrCode"></div>
  <button onclick="printQR()">Print QR</button>
  `;

  const url=location.href.split("#")[0]+"#customer-table-"+selectedQR;

  new QRCode($("qrCode"),{
    text:url,
    width:200,
    height:200
  });
}

function printQR(){

  const image=$("qrCode")?.querySelector("img");
  const canvas=$("qrCode")?.querySelector("canvas");

  const src=image?.src || (canvas?canvas.toDataURL("image/png"):"");

  if(!src) return alert("QR code not ready.");

  const w=window.open("","_blank");

  if(!w) return alert("Allow popups.");

  w.document.write(`
  <html>
  <body style="text-align:center;font-family:Arial">
  <h2>Restaurant X - Table ${selectedQR}</h2>
  <img src="${src}">
  <script>window.onload=function(){window.print()}<\/script>
  </body>
  </html>
  `);

  w.document.close();
}

// FOOD MENU

function renderMenu(){

  $("menuGrid").innerHTML=data.menu.map(f=>`
  <div class="food-card">

  <img src="${safe(f.image)}" alt="${safe(f.name)}"
  onerror="this.src='https://placehold.co/500x300?text=Food'">

  <h3>${safe(f.name)}</h3>

  <p>${money(f.price)}</p>

  <button onclick="editFood(${Number(f.id)})">Edit</button>

  <button onclick="deleteFood(${Number(f.id)})">Delete</button>

  </div>
  `).join("")||"<p>No food items.</p>";
}

function addFood(){

  const name=prompt("Food name");

  if(!name||!name.trim()) return;

  const input=prompt("Price");

  if(input===null) return;

  const price=Number(input);

  if(!Number.isFinite(price)||price<=0){
    return alert("Invalid price");
  }

  const category=prompt("Category")||"Other";

  const image=prompt("Image URL")||
  "https://placehold.co/500x300?text=Food";

  data.menu.push({
    id:Date.now(),
    name:name.trim(),
    price,
    category,
    image
  });

  saveData();
  refreshAll();
}

function editFood(id){

  const f=data.menu.find(x=>Number(x.id)===Number(id));

  if(!f) return;

  const name=prompt("Food name",f.name);

  if(name===null||!name.trim()) return;

  const input=prompt("Price",f.price);

  if(input===null) return;

  const price=Number(input);

  if(!Number.isFinite(price)||price<=0){
    return alert("Invalid price");
  }

  f.name=name.trim();
  f.price=price;
  f.category=prompt("Category",f.category)||f.category;
  f.image=prompt("Image URL",f.image)||f.image;

  saveData();
  refreshAll();
}

function deleteFood(id){

  if(!confirm("Delete food?")) return;

  data.menu=data.menu.filter(f=>Number(f.id)!==Number(id));

  cart=cart.filter(f=>Number(f.id)!==Number(id));

  saveData();
  refreshAll();
}

// CUSTOMER ORDERING

function renderCustomer(){

  renderCustomerCategories();

  const filteredMenu = selectedCustomerCategory === "All"
    ? data.menu
    : data.menu.filter(f =>
        f.category === selectedCustomerCategory
      );

  $("customerMenu").innerHTML = filteredMenu.map(f=>`
  <div class="food-card">

  <img src="${safe(f.image)}" alt="${safe(f.name)}"
  onerror="this.src='https://placehold.co/500x300?text=Food'">

  <h3>${safe(f.name)}</h3>

  <p>${money(f.price)}</p>

  <button onclick="addToCart(${Number(f.id)})">Add to Cart</button>

  </div>
  `).join("") || "<p>No food items in this category.</p>";

  renderCart();
}

function addToCart(id){

  const f=data.menu.find(x=>Number(x.id)===Number(id));

  if(!f) return;

  const item=cart.find(x=>Number(x.id)===Number(id));

  if(item) item.qty++;
  else cart.push({...f,qty:1});

  renderCart();
}

function changeQty(id,n){

  const item=cart.find(x=>Number(x.id)===Number(id));

  if(!item) return;

  item.qty+=n;

  if(item.qty<=0){
    cart=cart.filter(x=>Number(x.id)!==Number(id));
  }

  renderCart();
}

function renderCart(){

  $("cartItems").innerHTML=cart.map(i=>`
  <div class="cart-row">

  <span>${safe(i.name)}</span>

  <span>
  <button onclick="changeQty(${Number(i.id)},-1)">−</button>
  ${i.qty}
  <button onclick="changeQty(${Number(i.id)},1)">+</button>
  </span>

  <b>${money(i.price*i.qty)}</b>

  </div>
  `).join("")||"Your cart is empty.";

  $("cartTotal").textContent=money(
    cart.reduce((s,i)=>s+i.price*i.qty,0)
  );
}

function toggleDelivery(){

  const delivery=$("orderType").value==="delivery";

  $("deliveryFields").classList.toggle("hidden",!delivery);
  $("tableFields").classList.toggle("hidden",delivery);
}

// PLACE ORDER

function placeOrder(){

  if(!cart.length) return alert("Add food to cart first.");
  if (
  $("orderType").value === "table" &&
  !tableVerified &&
  !verifyTablePIN()
) {
  return;
}

  const type=$("orderType").value;
  const customer=$("customerName").value.trim()||"Guest";
  const table=type==="table"?Number($("customerTable").value):null;
  const phone=$("customerPhone").value.trim();
  const address=$("customerAddress").value.trim();

  if(type==="delivery"&&(!phone||!address)){
    return alert("Enter mobile number and delivery address.");
  }

  if(type==="table"&&!data.tables.some(t=>Number(t.id)===table)){
    return alert("Select valid table.");
  }

  if(type==="table"&&data.orders.some(o=>
    Number(o.table)===table &&
    o.orderType!=="delivery" &&
    !["Served","Delivered","Cancelled"].includes(o.status)
  )){
    return alert("This table already has an active order.");
  }

  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const gst=Math.round(subtotal*0.05*100)/100;

  data.orders.push({

    id:Date.now(),
    customer,
    table,
    phone,
    address,
    orderType:type,

    items:cart.map(i=>({...i})),

    subtotal,
    gst,
    total:subtotal+gst,

    status:"Pending Approval",
    approvalStatus:"Pending",
    paymentStatus:"Unpaid",
    paymentMethod:"Not selected",
    date:new Date().toISOString()

  });

  cart=[];

  saveData();
  refreshAll();

  $("customerName").value="";
  $("customerPhone").value="";
  $("customerAddress").value="";

  alert("Order placed successfully.");

  if(customerQRMode){
    showPage("customer");
  }else{
    showPage("orders");
  }
}

// BILLING

function renderBillingOptions(){

  const unpaid=data.orders.filter(o=>o.paymentStatus!=="Paid");

  $("billOrder").innerHTML=unpaid.map(o=>`
  <option value="${Number(o.id)}">
  #${o.id} - ${money(o.total)}
  </option>
  `).join("")||`<option value="">No unpaid orders</option>`;

  renderBill();
}

function getBill(){

  const id=Number($("billOrder").value);

  return data.orders.find(o=>Number(o.id)===id);
}

function renderBill(){

  const o=getBill();

  if(!o){
    $("billDetails").innerHTML="<p>No unpaid bills.</p>";
    return;
  }

  $("billDetails").innerHTML=`
  <div class="panel">

  <h3>Invoice #${o.id}</h3>

  <p>Customer: ${safe(o.customer)}</p>

  <p>${o.orderType==="delivery"?safe(o.address):"Table "+safe(o.table)}</p>

  ${(o.items||[]).map(i=>`
  <p>${safe(i.name)} × ${i.qty} — ${money(i.price*i.qty)}</p>
  `).join("")}

  <p>Subtotal: ${money(o.subtotal)}</p>
  <p>GST: ${money(o.gst)}</p>

  <h3>Total: ${money(o.total)}</h3>

  <p>Payment: ${safe(o.paymentStatus)}</p>

  </div>
  `;
}

function completePayment(){

  const o=getBill();

  if(!o) return alert("No unpaid order.");

  if(!confirm("Mark this order as paid?")) return;

  o.paymentStatus="Paid";
  o.paymentMethod=$("paymentMethod").value;

  saveData();
  refreshAll();

  alert("Payment marked as paid.");
}

function printBill(){

  const o=getBill();

  if(!o) return alert("Select order.");

  const w=window.open("","_blank");

  if(!w) return alert("Allow popups.");

  w.document.write(`
  <html>
  <head><title>Restaurant Invoice</title></head>
  <body style="font-family:Arial;padding:25px">

  <h1 style="text-align:center">RESTAURANT X</h1>

  <h2>Invoice #${o.id}</h2>

  <p>Customer: ${safe(o.customer)}</p>

  ${(o.items||[]).map(i=>`
  <p>${safe(i.name)} × ${i.qty}: ${money(i.price*i.qty)}</p>
  `).join("")}

  <hr>

  <p>Subtotal: ${money(o.subtotal)}</p>
  <p>GST: ${money(o.gst)}</p>

  <h2>Total: ${money(o.total)}</h2>

  <script>window.onload=function(){window.print()}<\/script>

  </body>
  </html>
  `);

  w.document.close();
}

// REPORTS

function renderReports(){

  const paid=data.orders.filter(o=>o.paymentStatus==="Paid");

  const sales=paid.reduce((s,o)=>s+Number(o.total||0),0);

  $("reportSales").textContent=money(sales);
  $("paidOrders").textContent=paid.length;

  $("averageOrder").textContent=money(
    paid.length?sales/paid.length:0
  );

  $("salesSummary").innerHTML=`
  <p>Total Orders: ${data.orders.length}</p>
  <p>Paid Sales: ${money(sales)}</p>
  `;
}

// INVENTORY

function addStock(){

  const name=$("stockName").value.trim();
  const qty=Number($("stockQty").value);
  const unit=$("stockUnit").value.trim()||"units";

  if(!name||!Number.isFinite(qty)||qty<=0){
    return alert("Enter item name and positive quantity.");
  }

  const item=data.stock.find(s=>
    s.name.toLowerCase()===name.toLowerCase()
  );

  if(item){
    item.quantity=Number(item.quantity)+qty;
    item.unit=unit;
  }else{
    data.stock.push({
      id:Date.now(),
      name,
      quantity:qty,
      unit
    });
  }

  $("stockName").value="";
  $("stockQty").value="";
  $("stockUnit").value="";

  saveData();
  renderStock();
}

function renderStock(){

  if(!$("stockList")) return;

  $("stockList").innerHTML=data.stock.map(s=>`
  <div class="cart-row">

  <span>${safe(s.name)}</span>

  <span>${s.quantity} ${safe(s.unit)}</span>

  <button onclick="useStock(${Number(s.id)})">Remove Stock</button>

  </div>
  `).join("")||"<p>No stock added.</p>";
}

function useStock(id){

  const s=data.stock.find(x=>Number(x.id)===Number(id));

  if(!s) return;

  const input=prompt("Quantity to remove","1");

  if(input===null) return;

  const qty=Number(input);

  if(!Number.isFinite(qty)||qty<=0||qty>s.quantity){
    return alert("Invalid quantity.");
  }

  s.quantity-=qty;

  saveData();
  renderStock();
}

// STAFF

function addStaff(){

  const name=$("staffName").value.trim();
  const phone=$("staffPhone").value.trim();
  const salary=Number($("staffSalary").value);

  if(!name||!Number.isFinite(salary)||salary<=0){
    return alert("Enter staff name and valid salary.");
  }

  data.staff.push({
    id:Date.now(),
    name,
    phone,
    salary
  });

  $("staffName").value="";
  $("staffPhone").value="";
  $("staffSalary").value="";

  saveData();

  renderStaff();
  renderAttendance();
  renderSalary();
}

function renderStaff(){

  if(!$("staffList")) return;

  $("staffList").innerHTML=data.staff.map(s=>`
  <div class="cart-row">

  <span>${safe(s.name)}<br>${safe(s.phone)}</span>

  <b>${money(s.salary)}/month</b>

  <button onclick="deleteStaff(${Number(s.id)})">Delete</button>

  </div>
  `).join("")||"<p>No staff added.</p>";
}

function deleteStaff(id){

  if(!confirm("Delete staff member?")) return;

  data.staff=data.staff.filter(s=>Number(s.id)!==Number(id));

  data.attendance=data.attendance.filter(
    a=>Number(a.staffId)!==Number(id)
  );

  saveData();

  renderStaff();
  renderAttendance();
  renderSalary();
}

// ATTENDANCE

function setAttendance(id,status){

  const date=$("attendanceDate").value||
    new Date().toISOString().slice(0,10);

  let a=data.attendance.find(x=>
    Number(x.staffId)===Number(id)&&x.date===date
  );

  if(a){
    a.status=status;
  }else{
    data.attendance.push({
      staffId:Number(id),
      date,
      status
    });
  }

  saveData();

  renderAttendance();
  renderSalary();
}

function renderAttendance(){

  if(!$("attendanceList")) return;

  const date=$("attendanceDate").value||
    new Date().toISOString().slice(0,10);

  $("attendanceList").innerHTML=data.staff.map(s=>{

    const a=data.attendance.find(x=>
      Number(x.staffId)===Number(s.id)&&x.date===date
    );

    return `
    <div class="cart-row">

    <b>${safe(s.name)}</b>

    <span>${a?safe(a.status):"Not marked"}</span>

    <span>
    <button onclick="setAttendance(${Number(s.id)},'Present')">Present</button>
    <button onclick="setAttendance(${Number(s.id)},'Absent')">Absent</button>
    </span>

    </div>
    `;

  }).join("")||"<p>Add staff first.</p>";
}

// SALARY REPORT

function renderSalary(){

  if(!$("salaryReport")) return;

  const month=$("salaryMonth").value;

  $("salaryReport").innerHTML=data.staff.map(s=>{

    const records=data.attendance.filter(a=>
      Number(a.staffId)===Number(s.id)&&
      String(a.date).startsWith(month)
    );

    const present=records.filter(a=>a.status==="Present").length;
    const absent=records.filter(a=>a.status==="Absent").length;

    const payable=Math.max(
      0,
      Math.round(s.salary-(absent*s.salary/30))
    );

    return `
    <div class="cart-row">

    <span>
    <b>${safe(s.name)}</b><br>
    Present: ${present} | Absent: ${absent}
    </span>

    <b>Salary: ${money(payable)}</b>

    </div>
    `;

  }).join("")||"<p>No staff added.</p>";
}

// CUSTOMER QR LOGIN

function openCustomerQR(){

  const match=location.hash.match(/^#customer-table-(\d+)$/);

  if(!match) return false;

  const id=Number(match[1]);

  if(!data.tables.some(t=>Number(t.id)===id)){
    alert("Invalid table QR code.");
    return false;
  }

  customerQRMode=true;

  $("loginScreen").classList.add("hidden");
  $("app").classList.remove("hidden");

  document.querySelector(".sidebar").classList.add("hidden");
  document.querySelector(".topbar").classList.add("hidden");
  document.querySelector("footer").classList.add("hidden");

  showPage("customer");

  $("orderType").value="table";
  toggleDelivery();

  $("customerTable").value=String(id);

  return true;
}

// START WEBSITE

document.addEventListener("DOMContentLoaded",()=>{

  openCustomerQR();

});

window.addEventListener("hashchange",()=>{
  location.reload();
});

// =================================
// RESTAURANT X CUSTOMER GAMES
// DEMO REWARD SYSTEM
// =================================

function awardPoints(points) {

  rewardPoints += points;

  updateRewardPoints();

  alert("Congratulations! You won " + points + " points.");
}

// SPIN & WIN

function playSpin() {

  const rewards = [0, 5, 10, 15, 20];

  const reward = rewards[
    Math.floor(Math.random() * rewards.length)
  ];

  $("spinResult").textContent = reward + " Points";

  if (reward > 0) {
    awardPoints(reward);
  }
}

// GUESS NUMBER

function playGuessNumber() {

  const input = Number($("guessNumber").value);

  if (!Number.isInteger(input) || input < 1 || input > 10) {
    $("guessResult").textContent =
      "Enter a number between 1 and 10.";
    return;
  }

  const answer = Math.floor(Math.random() * 10) + 1;

  if (input === answer) {

    $("guessResult").textContent = "Correct! You won 10 points.";

    awardPoints(10);

  } else {

    $("guessResult").textContent =
      "Wrong number! Correct answer was " + answer;
  }
}

// MEMORY MATCH

let memoryValues = [];
let memorySelected = [];
let memoryMatched = [];

function startMemoryGame() {

  const symbols = ["🍕", "🍔", "☕", "🍟"];

  memoryValues = [...symbols, ...symbols].sort(
    () => Math.random() - 0.5
  );

  memorySelected = [];
  memoryMatched = [];

  renderMemoryGame();
}

function renderMemoryGame() {

  $("memoryGame").innerHTML = memoryValues.map(
    (symbol, index) => {

      const visible =
        memorySelected.includes(index) ||
        memoryMatched.includes(index);

      return `
        <button
          class="memory-card ${memoryMatched.includes(index) ? "matched" : ""}"
          onclick="selectMemoryCard(${index})">
          ${visible ? symbol : "❓"}
        </button>
      `;
    }
  ).join("");
}

function selectMemoryCard(index) {

  if (
    memorySelected.includes(index) ||
    memoryMatched.includes(index) ||
    memorySelected.length >= 2
  ) return;

  memorySelected.push(index);

  renderMemoryGame();

  if (memorySelected.length === 2) {

    const [first, second] = memorySelected;

    if (memoryValues[first] === memoryValues[second]) {

      memoryMatched.push(first, second);

      memorySelected = [];

      renderMemoryGame();

      if (memoryMatched.length === memoryValues.length) {
        awardPoints(15);
      }

    } else {

      setTimeout(() => {
        memorySelected = [];
        renderMemoryGame();
      }, 800);
    }
  }
}

// SCRATCH & WIN - DEMO

function playScratch() {

  const rewards = [0, 5, 10, 15, 20];

  const reward = rewards[
    Math.floor(Math.random() * rewards.length)
  ];

  $("scratchResult").textContent =
    "You won " + reward + " points!";

  if (reward > 0) {
    awardPoints(reward);
  }
}

// INITIALIZE REWARDS

document.addEventListener("DOMContentLoaded", () => {

  updateRewardPoints();

});