const $ = id => document.getElementById(id);
const names = ["LunaVibes","Mateo_07","SofiMoon","AlexPlayz","DaniStar","MiaCloud","Leo_Heart","ValenSky","ChrisNova","KarlaBloom"];
const comments = [
["LunaVibes","Nahomy, que este año nuevo te traiga muchísima felicidad y sueños cumplidos. ✨"],
["Mateo_07","¡Feliz año nuevo, Nahomy! Que nunca te falten motivos para sonreír. ❤️"],
["SofiMoon","Te deseo un año lleno de paz, alegría y momentos hermosos. 🌷"],
["AlexPlayz","WII me dijo que te diga que el te ama mucho, y yo te deseo lo mejor son mi pareja favorita❤️"],
["DaniStar","¡Que tengas un año increíble, Nahomy! Que todo lo bonito te encuentre. 💗"],
["ChrisNova","HOLAAAAAA, FELIZ AÑO NUEVO A TODOS , Ke la pases bien WII y naho."]
];
function show(id){$(id).classList.add("open");$(id).setAttribute("aria-hidden","false");}
function hide(id){$(id).classList.remove("open");$(id).setAttribute("aria-hidden","true");}
$("peopleList").innerHTML=names.map(n=>'<span class="person">'+n+'</span>').join("");
$("commentsList").innerHTML=comments.map(([n,t])=>'<article class="comment"><strong>'+n+'</strong><p>'+t+'</p></article>').join("");
$("openGift").onclick=()=>show("messagesModal");
$("closeModal").onclick=()=>hide("messagesModal");
$("doneModal").onclick=()=>hide("messagesModal");
$("passwordButton").onclick=()=>show("passwordModal");
$("closePassword").onclick=()=>hide("passwordModal");
$("closeCodes").onclick=()=>hide("codesModal");
$("passwordForm").onsubmit=e=>{
e.preventDefault();
if($("passwordInput").value==="Happy2027"){
hide("passwordModal");
$("passwordInput").value="";
show("codesModal");
}else{
$("passwordError").textContent="Contraseña incorrecta. Inténtalo otra vez ♡";
}
};
document.querySelectorAll(".copy-button").forEach(btn=>{
btn.onclick=async()=>{
const value=$(btn.dataset.copy).textContent.trim();
try{await navigator.clipboard.writeText(value);btn.textContent="¡Copiado! ✓";}
catch{btn.textContent=value;}
};
});
document.querySelectorAll(".modal-backdrop").forEach(modal=>{
modal.onclick=e=>{if(e.target===modal)hide(modal.id);};
});
