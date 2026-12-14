const plans = [
  ["General Member","For individuals interested in supporting the association."],
  ["Professional Member","For eligible yoga, naturopathy and AYUSH professionals."],
  ["Life Member","Long-term association membership category."],
  ["Student Member","For students pursuing relevant education."],
  ["Institutional Member","For eligible institutions and organizations."],
  ["Associate Member","For supporters and allied wellness professionals."],
  ["Patron Member","For patrons supporting the association's initiatives."]
];
const planRoot=document.getElementById("plans");
plans.forEach((p,i)=>{const card=document.createElement("article");card.className="plan";card.innerHTML=`<h3>${p[0]}</h3><p>${p[1]}</p><div class="price">Fee to be announced</div><button class="btn primary apply-btn" data-plan="${p[0]}">Apply Now</button>`;planRoot.appendChild(card)});
const modal=document.getElementById("modal");
document.querySelectorAll(".apply-btn").forEach(b=>b.addEventListener("click",()=>{document.getElementById("selectedPlan").textContent=b.dataset.plan;document.querySelector('[name="plan"]').value=b.dataset.plan;modal.classList.add("open")}));
document.getElementById("closeModal").onclick=()=>modal.classList.remove("open");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
let language="en";document.getElementById("langToggle").onclick=()=>{language=language==="en"?"mr":"en";document.documentElement.lang=language;document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[language]);document.getElementById("langToggle").textContent=language==="en"?"मराठी":"English";};
function mailto(subject,body){return `mailto:mykneeconnect@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;}
document.getElementById("applicationForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const body=Object.entries(d).map(([k,v])=>`${k}: ${v}`).join("\n");document.getElementById("applicationMessage").textContent="Your email application is ready. Please send it from your email app.";window.location.href=mailto("AYNAA Membership Application - "+d.plan,body);});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));window.location.href=mailto("AYNAA Website Enquiry",`Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}`);});
document.getElementById("loginForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("loginMessage").textContent="Secure member login is not active in this preview. Please contact mykneeconnect@gmail.com.";});
