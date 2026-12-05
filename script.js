const form=document.getElementById("verifyForm"),input=document.getElementById("recordNumber"),count=document.getElementById("characterCount"),resultBox=document.getElementById("result");
function norm(v){return String(v||"").trim().toUpperCase().replace(/\\s+/g,"")}
input.addEventListener("input",()=>{count.textContent=input.value.length+" of 60 max characters.";});
function field(label,value){const wrap=document.createElement("div");wrap.className="result-field";const title=document.createElement("strong"),text=document.createElement("span");title.textContent=label;text.textContent=value||"—";wrap.append(title,text);return wrap}
function showRecord(record){
 resultBox.className="result show success";resultBox.replaceChildren();
 const card=document.createElement("div");card.className="result-card";
 const logo=document.createElement("img");logo.className="result-card-logo";logo.src="assets/raw-logo.jpg";logo.alt="RAW Inspection";card.append(logo);
 if(record.photo){const photo=document.createElement("img");photo.className="result-card-photo";photo.src=record.photo;photo.alt=record.name||"Certificate holder";photo.onerror=()=>photo.remove();card.append(photo)}
 const name=document.createElement("h2");name.textContent=record.name||"VERIFIED RECORD";card.append(name);
 const grid=document.createElement("div");grid.className="result-grid";
 [["Name",record.name],["ID NO",record.idNo],["Company Name",record.companyName],["Training Name",record.trainingName],["Level/Specialization",record.level],["Issue Date",record.issueDate],["Validity",record.validity],["Expiry Date",record.expiryDate]].forEach(([label,value])=>grid.append(field(label,value)));
 card.append(grid);resultBox.append(card);
}
function showMessage(title,message){resultBox.className="result show error";resultBox.replaceChildren();const box=document.createElement("div");box.className="result-message";const heading=document.createElement("strong"),detail=document.createElement("p");heading.textContent=title;detail.textContent=message;box.append(heading,detail);resultBox.append(box)}
form.addEventListener("submit",async e=>{e.preventDefault();const number=norm(input.value);if(!number)return;const button=form.querySelector("button");button.disabled=true;button.textContent="Checking...";
 try{const response=await fetch("data.json",{cache:"no-store"});if(!response.ok)throw new Error("Verification register unavailable.");const data=await response.json();const match=(data.records||[]).find(r=>norm(r.number)===number);
 if(!match)showMessage("Record not found","No matching reference was found in the published verification register.");
 else if(match.status!=="valid")showMessage("Record is not valid",match.message||"This record is marked inactive or invalid.");
 else showRecord(match);
 }catch(err){showMessage("Verification unavailable","Please try again later.");}
 finally{button.disabled=false;button.textContent="Verify";}
});
const menu=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});