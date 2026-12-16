const initialProducts = [
{"name": "Gai Chaap", "supplierName": "GAYCHAP", "rate": 425},
{"name": "Bada Om Puri", "supplierName": "OM BIG", "rate": 215},
{"name": "Bada Advance Double", "supplierName": "M ADV (20)", "rate": 444},
{"name": "Bada Advance Single", "supplierName": "M ADV (10)", "rate": 222},
{"name": "Chota Advance", "supplierName": "M ADV COMP", "rate": 116},
{"name": "Chota Gold Flake", "supplierName": "GF PREMIUM", "rate": 122},
{"name": "Chota Gold Flake Button", "supplierName": "GF PREMIUM MINT", "rate": 125},
{"name": "Chota Light", "supplierName": "GF PREMIUM LITE", "rate": 117},
{"name": "Chota Light Button", "supplierName": "GF FRESH MINT", "rate": 117},
{"name": "Bada Light", "supplierName": "GOLDFLAKE LIGHT", "rate": 222},
{"name": "Marlboro Double Switch Single", "supplierName": "M MINT (10)", "rate": 222},
{"name": "Marlboro Light Single", "supplierName": "M LIGHT (10)", "rate": 222},
{"name": "Marlboro Blue", "supplierName": "M ADV BLUE", "rate": 360},
{"name": "Black Filter", "supplierName": "M BLACK", "rate": 249},
{"name": "Classic Connect", "supplierName": "CLASSIC CONNECT", "rate": 396},
{"name": "American Club", "supplierName": "AMERICAN", "rate": 325},
{"name": "Indiement", "supplierName": "ENDI MINT", "rate": 122},
{"name": "Special / Four Square", "supplierName": "SPECIAL", "rate": 105},
{"name": "White Crush", "supplierName": "SPECIAL CRUSH", "rate": 105},
{"name": "Black Crush / Clove Crush", "supplierName": "CLOVE CRUSH", "rate": 115},
{"name": "Shift", "supplierName": "STELLAR SHIFT", "rate": 342},
{"name": "Shift Duos", "supplierName": "STELLA LIGHT", "rate": 360},
{"name": "Flake", "supplierName": "LIBERTY", "rate": 53},
{"name": "Bristol", "supplierName": "BRISTOL", "rate": 81.25},
{"name": "Super Star", "supplierName": "SUPERSTAR", "rate": 83.25},
{"name": "Ice Burst Single", "supplierName": "ICEBURST (10)", "rate": 222},
{"name": "Bangali", "supplierName": "HALDAR BIG", "rate": 170},
{"name": "Total", "supplierName": "TOTAL", "rate": 70},
{"name": "Centre Fresh", "supplierName": "CENTER FRESH", "rate": 200},
{"name": "Happy Dent", "supplierName": "HAPPY DENT", "rate": 186},
{"name": "Aunty", "supplierName": "AUNTY SUPARI", "rate": 55},
{"name": "Raju", "supplierName": "RAJU", "rate": 55},
{"name": "Kachha Mawa", "supplierName": "KACCHA MAVA", "rate": 160},
{"name": "Pakka Mawa", "supplierName": "PAKKA MAVA", "rate": 160},
{"name": "Kashmeri", "supplierName": "K.M. (1)", "rate": 35},
{"name": "Rajesh Chuna", "supplierName": "CHUNA RAJESH", "rate": 30},
{"name": "Pan", "supplierName": "PAN", "rate": 45},
{"name": "Pan Panni", "supplierName": "PAN PANNI", "rate": 30},
{"name": "Tooth Pick", "supplierName": "TOOTH PICK", "rate": 15},
{"name": "Tuti Frooti", "supplierName": "TUTI FROOTI", "rate": 35},
{"name": "Chaini", "supplierName": "CHAINI", "rate": 300},
{"name": "Mix Masala", "supplierName": "MIXTURE", "rate": 35},
{"name": "Hara Patti", "supplierName": "HARA PATTA", "rate": 40},
{"name": "Choco Dip", "supplierName": "CHOCO DIP", "rate": 250},
{"name": "Katri Supari", "supplierName": "KATRI", "rate": 80},
{"name": "Wills", "supplierName": "WILLS", "rate": 115},
{"name": "Viks", "supplierName": "VIKS", "rate": 125},
{"name": "Match Box", "supplierName": "MATCH BOX", "rate": 100},
{"name": "Rizla", "supplierName": "RIZLA", "rate": 200},
{"name": "Gogo", "supplierName": "GOGO", "rate": 120},
{"name": "Clove Mix", "supplierName": "CLOVE CRUSH", "rate": 115},
{"name": "Mixpod Single", "supplierName": "MIXPOD SINGLE", "rate": 222},
{"name": "Finetouch", "supplierName": "M FINETOUCH", "rate": 180}
];
const $=id=>document.getElementById(id), money=n=>"₹"+Number(n||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
function readStoredJSON(key,fallback){
  try{
    const raw=localStorage.getItem(key);
    return raw===null?fallback:JSON.parse(raw);
  }catch(error){
    console.warn("Ignoring invalid saved data for",key,error);
    return fallback;
  }
}
let products=readStoredJSON("aps_products",null)||initialProducts.map(p=>({...p}));
products=Array.isArray(products)?products.map(p=>Array.isArray(p)?({name:p[0],supplierName:p[0],rate:p[1]}):({supplierName:p.supplierName||p.name,...p})):initialProducts.map(p=>({...p}));
let bill=[], history=readStoredJSON("aps_history",[]), selected=null;
if(!Array.isArray(history)) history=[];
const persist=()=>{
  localStorage.setItem("aps_products",JSON.stringify(products));
  localStorage.setItem("aps_history",JSON.stringify(history));
};
function renderProducts(){let q=$("rateSearch").value.toLowerCase();$("productList").innerHTML=products.map((p,i)=>({p,i})).filter(x=>(x.p.name+" "+(x.p.supplierName||"")).toLowerCase().includes(q)).map(({p,i})=>`<div class="productitem"><div><strong>${esc(p.supplierName||p.name)}</strong><small>${esc(p.name)} · Supplier item name</small></div><div class="productbuttons"><b>${money(p.rate)}</b><button class="mini" data-edit="${i}">Edit</button></div></div>`).join("")||'<p class="empty">No products found.</p>';}
function renderBill(){let qty=bill.reduce((s,x)=>s+x.qty,0),total=bill.reduce((s,x)=>s+x.qty*x.rate,0);$("itemCount").textContent=bill.length;$("totalQty").textContent=qty;$("grandTotal").textContent=money(total);$("footerTotal").textContent=money(total);$("billRows").innerHTML=bill.length?bill.map((x,i)=>`<tr><td><b>${esc(x.name)}</b></td><td>${x.qty}</td><td>${money(x.rate)}</td><td><b>${money(x.qty*x.rate)}</b></td><td><button class="remove" data-remove="${i}">×</button></td></tr>`).join(""):'<tr><td colspan="5" class="empty">Your bill is empty. Add a product to begin.</td></tr>';}
function renderHistory(){$("historyList").innerHTML=history.length?history.map((h,i)=>`<div class="historyrow"><div><strong>${esc(h.id)}</strong><small>${esc(h.date)} · ${h.count} products · ${esc(h.note||"No note")}</small></div><div class="right"><b>${money(h.total)}</b><button class="mini" data-history="${i}">View</button></div></div>`).join(""):'<p class="empty">No saved purchases yet.</p>';}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showSuggestions(){let q=$("productSearch").value.toLowerCase();let found=products.filter(p=>(p.name+" "+(p.supplierName||"")).toLowerCase().includes(q)).slice(0,8);$("suggestions").innerHTML=q?`<div class="suggestionbox">${found.map((p)=>`<div class="suggestion" data-pick="${esc(p.name)}"><span><b>${esc(p.supplierName||p.name)}</b><small style="display:block;color:#7b8796">${esc(p.name)}</small></span><small>${money(p.rate)}</small></div>`).join("")||'<div class="suggestion">No match. Add it from Product rates.</div>'}</div>`:"";selected=found[0]||null;}
function addItem(){let name=$("productSearch").value.trim(),p=products.find(x=>x.name.toLowerCase()===name.toLowerCase()||(x.supplierName||"").toLowerCase()===name.toLowerCase());let qty=Number($("qtyInput").value);if(!p){alert("Please select a saved product from the search suggestions.");return;}if(!qty||qty<=0){alert("Enter a valid quantity.");return;}let existing=bill.find(x=>x.name===p.name);if(existing)existing.qty+=qty;else bill.push({name:p.name,qty,rate:Number(p.rate)});$("productSearch").value="";$("suggestions").innerHTML="";$("qtyInput").value=1;renderBill();}
$("productSearch").addEventListener("input",showSuggestions);$("suggestions").addEventListener("click",e=>{const el=e.target.closest("[data-pick]");if(el){$("productSearch").value=el.dataset.pick;$("suggestions").innerHTML="";$("qtyInput").focus();}});$("productSearch").addEventListener("keydown",e=>{if(e.key==="Enter")addItem();});
$("billRows").addEventListener("click",e=>{let b=e.target.closest("[data-remove]");if(b){bill.splice(+b.dataset.remove,1);renderBill();}});
$("rateSearch").addEventListener("input",renderProducts);
$("productList").addEventListener("click",e=>{
  const button=e.target.closest("button[data-edit]");
  if(!button)return;
  e.preventDefault();
  const index=Number(button.dataset.edit);
  if(Number.isInteger(index)&&products[index]) openProduct(index);
});
$("addBtn").addEventListener("click",e=>{e.preventDefault();addItem();});
function openProduct(i=-1){
  const dialog=$("productDialog");
  $("editIndex").value=i<0?"":String(i);
  $("dialogTitle").textContent=i<0?"Add product":"Edit product";
  $("newName").value=i<0?"":products[i].name;
  $("newSupplierName").value=i<0?"":(products[i].supplierName||products[i].name);
  $("newRate").value=i<0?"":products[i].rate;
  if(typeof dialog.showModal==="function") dialog.showModal();
  else dialog.setAttribute("open","");
  setTimeout(()=>$("newName").focus(),50);
}
$("addProductBtn").addEventListener("click",e=>{e.preventDefault();openProduct();});
$("productForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("newName").value.trim();
  const supplierName=$("newSupplierName").value.trim()||name;
  const rate=Number($("newRate").value);
  const rawIndex=$("editIndex").value;
  const i=rawIndex===""?-1:Number(rawIndex);
  if(!name){alert("Product name required.");$("newName").focus();return;}
  if(!Number.isFinite(rate)||rate<0){alert("Enter a valid purchase rate.");$("newRate").focus();return;}
  const found=products.findIndex((p,index)=>index!==i&&p.name.toLowerCase()===name.toLowerCase());
  if(found>=0){alert("This product already exists. Edit its rate instead.");return;}
  if(i>=0&&products[i]) products[i]={...products[i],name,supplierName,rate};
  else products.push({name,supplierName,rate});
  persist();
  renderProducts();
  $("productDialog").close();
});
$("clearBill").onclick=()=>{if(confirm("Clear the current bill?")){bill=[];renderBill();}};
$("saveBill").onclick=()=>{if(!bill.length){alert("Add products first.");return;}let total=bill.reduce((s,x)=>s+x.qty*x.rate,0);history.unshift({id:"APS-"+String(Date.now()).slice(-6),date:new Date().toLocaleString("en-IN"),count:bill.length,total,note:$("supplierNote").value,items:bill.map(x=>({...x}))});persist();renderHistory();alert("Purchase saved successfully.");bill=[];$("supplierNote").value="";renderBill();};
$("printBtn").onclick=()=>{if(!bill.length){alert("Add products first.");return;}window.print();};
$("historyList").addEventListener("click",e=>{let b=e.target.closest("[data-history]");if(b){let h=history[+b.dataset.history];bill=h.items.map(x=>({...x}));$("supplierNote").value=h.note||"";renderBill();window.scrollTo({top:0,behavior:"smooth"});}});
function makeBackup(){
  return {
    app:"Aryan Pan Shop",
    version:2,
    createdAt:new Date().toISOString(),
    products,
    history
  };
}

const DRIVE_BACKUP_NAME = "aryan-pan-shop-backup.json";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
let driveTokenClient = null;
let driveAccessToken = null;
let driveTokenExpiry = 0;
let pendingDriveAction = null;

function setCloudStatus(message){
  $("cloudStatus").textContent = message;
}
function getGoogleClientId(){
  const id = window.ARYAN_PAN_SHOP_GOOGLE_CLIENT_ID;
  if(!id || id.includes("PASTE_")){
    throw new Error("Google OAuth Client ID abhi set nahi hai. drive-config.js mein Client ID add karo.");
  }
  return id;
}
function requestDriveToken(){
  return new Promise((resolve,reject)=>{
    if(!window.google?.accounts?.oauth2){
      reject(new Error("Google sign-in library load nahi hui. Internet connection check karo."));
      return;
    }
    try{
      if(!driveTokenClient){
        driveTokenClient = google.accounts.oauth2.initTokenClient({
          client_id:getGoogleClientId(),
          scope:DRIVE_SCOPE,
          include_granted_scopes:true,
          callback:response=>{
            if(response.error){ reject(new Error(response.error_description||response.error)); return; }
            driveAccessToken=response.access_token;
            driveTokenExpiry=Date.now()+(Number(response.expires_in||3600)*1000)-60000;
            resolve(driveAccessToken);
          },
          error_callback:error=>reject(new Error(error?.message||"Google permission window open nahi hui."))
        });
      }
      if(driveAccessToken && Date.now()<driveTokenExpiry){
        resolve(driveAccessToken);
      }else{
        driveTokenClient.requestAccessToken({prompt:""});
      }
    }catch(error){ reject(error); }
  });
}
async function driveFetch(url,options={}){
  const token=await requestDriveToken();
  const response=await fetch(url,{
    ...options,
    headers:{...(options.headers||{}),Authorization:"Bearer "+token}
  });
  if(!response.ok){
    let detail="";
    try{detail=(await response.json()).error?.message||"";}catch{}
    throw new Error(detail||`Google Drive error (${response.status})`);
  }
  return response;
}
async function findDriveBackup(){
  const q=encodeURIComponent(`name='${DRIVE_BACKUP_NAME}' and 'appDataFolder' in parents and trashed=false`);
  const response=await driveFetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime)&pageSize=10`);
  const data=await response.json();
  return (data.files||[]).sort((a,b)=>new Date(b.modifiedTime)-new Date(a.modifiedTime))[0]||null;
}
async function uploadDriveBackup(){
  const backup=makeBackup();
  const existing=await findDriveBackup();
  const metadata=existing?{name:DRIVE_BACKUP_NAME}:{name:DRIVE_BACKUP_NAME,parents:["appDataFolder"]};
  const boundary="aps_drive_boundary_"+Date.now();
  const body=[
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify(metadata),
    `--${boundary}`,
    "Content-Type: application/json",
    "",
    JSON.stringify(backup),
    `--${boundary}--`
  ].join("\r\n");
  const url=existing
    ?`https://www.googleapis.com/upload/drive/v3/files/${existing.id}?uploadType=multipart`
    :"https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
  await driveFetch(url,{method:existing?"PATCH":"POST",headers:{"Content-Type":`multipart/related; boundary=${boundary}`},body});
  setCloudStatus("● Backup saved to Google Drive");
  alert("Backup Google Drive par successfully save ho gaya!");
}
async function restoreDriveBackup(){
  const file=await findDriveBackup();
  if(!file){
    alert("Google Drive mein abhi koi Aryan Pan Shop backup nahi mila. Pehle Backup dabao.");
    setCloudStatus("● No Drive backup found");
    return;
  }
  if(!confirm("Google Drive ka latest backup restore karna hai? Isse is device ke current product rates aur purchase history replace ho jayenge."))return;
  const response=await driveFetch(`https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`);
  const data=await response.json();
  if(!Array.isArray(data.products)||!Array.isArray(data.history))throw new Error("Drive backup file valid nahi hai.");
  products=data.products;
  history=data.history;
  persist();
  renderProducts();
  renderHistory();
  setCloudStatus("● Latest Drive backup restored");
  alert("Latest backup successfully restore ho gaya!");
}
$("driveBackupBtn").onclick=async()=>{
  $("driveBackupBtn").disabled=true;
  setCloudStatus("● Connecting to Google Drive...");
  try{await uploadDriveBackup();}
  catch(error){setCloudStatus("● Backup failed");alert("Backup nahi ho paya: "+error.message);}
  finally{$("driveBackupBtn").disabled=false;}
};
$("driveRestoreBtn").onclick=async()=>{
  $("driveRestoreBtn").disabled=true;
  setCloudStatus("● Checking Google Drive...");
  try{await restoreDriveBackup();}
  catch(error){setCloudStatus("● Restore failed");alert("Restore nahi ho paya: "+error.message);}
  finally{$("driveRestoreBtn").disabled=false;}
};

$("closeProductDialog").onclick=()=>$("productDialog").close();
$("cancelProductDialog").onclick=()=>$("productDialog").close();
renderProducts();renderBill();renderHistory();

// Mobile toolbar controls mirror the main Google Drive actions.
const mobileBackup=$("mobileBackupBtn"), mobileRestore=$("mobileRestoreBtn");
if(mobileBackup) mobileBackup.onclick=()=>$("driveBackupBtn").click();
if(mobileRestore) mobileRestore.onclick=()=>$("driveRestoreBtn").click();
const mobileStatus=$("mobileCloudStatus");
if(mobileStatus){
  const originalSetCloudStatus=setCloudStatus;
  setCloudStatus=(message)=>{originalSetCloudStatus(message);mobileStatus.textContent=message;};
}
