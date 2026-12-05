const DATA_URL = "data.json";
const form = document.getElementById("verifyForm");
const resultBox = document.getElementById("result");
const numberInput = document.getElementById("recordNumber");
const typeSelect = document.getElementById("recordType");

const labels = {certificate:"Certificate",sticker:"Sticker",checklist:"Checklist",idtag:"ID / Tag",training:"Training ID Card"};

function normalize(value){return String(value || "").trim().toUpperCase().replace(/\s+/g,"");}
function showResult(kind,title,details){
  resultBox.className = "result show " + kind;
  resultBox.innerHTML = "";
  const heading = document.createElement("strong"); heading.textContent = title;
  const body = document.createElement("span"); body.textContent = details;
  resultBox.append(heading,body);
}
async function verifyRecord(event){
  event.preventDefault();
  const query = normalize(numberInput.value);
  const selectedType = typeSelect.value;
  if(!query){showResult("error","Reference number required","Please enter a valid reference number.");return;}
  const button = form.querySelector("button[type='submit']");
  button.disabled = true; button.textContent = "Checking…";
  try{
    const response = await fetch(DATA_URL,{cache:"no-store"});
    if(!response.ok) throw new Error("Verification register is unavailable.");
    const records = await response.json();
    const match = (records.records || []).find(item =>
      normalize(item.number) === query && (selectedType === "all" || item.type === selectedType)
    );
    if(!match){
      showResult("error","Record not found","No matching record was found in the published RAW Inspection register. Please check the number and try again.");
    }else if(match.status !== "valid"){
      showResult("error","Record is not valid",match.message || "This record is marked as inactive or invalid. Please contact RAW Inspection.");
    }else{
      const details = [
        "Type: " + (labels[match.type] || match.type),
        match.name ? "Name: " + match.name : "",
        match.course ? "Course / Service: " + match.course : "",
        match.issueDate ? "Issue date: " + match.issueDate : "",
        match.expiryDate ? "Expiry date: " + match.expiryDate : "",
        match.reference ? "Reference: " + match.reference : ""
      ].filter(Boolean).join("  •  ");
      showResult("success","✓ Verified — matching record found",details);
    }
  }catch(error){
    showResult("error","Verification temporarily unavailable",error.message + " Please try again later.");
  }finally{
    button.disabled = false; button.innerHTML = 'Verify <span aria-hidden="true">→</span>';
  }
}
form.addEventListener("submit",verifyRecord);
document.querySelectorAll(".quick-search").forEach(button=>{
  button.addEventListener("click",()=>{
    typeSelect.value = button.dataset.type;
    numberInput.focus();
    document.getElementById("verification").scrollIntoView({behavior:"smooth"});
  });
});
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));