const $ = (id) => document.getElementById(id);
const names = ["LunaVibes","Mateo_07","SofiMoon","AlexPlayz","DaniStar","MiaCloud","Leo_Heart","ValenSky","ChrisNova","KarlaBloom"];
const comments = [
 ["LunaVibes","Nahomy, que este año nuevo te traiga muchísima felicidad y sueños cumplidos. ✨"],
 ["Mateo_07","¡Feliz año nuevo, Nahomy! Que nunca te falten motivos para sonreír. ❤️"],
 ["SofiMoon","Te deseo un año lleno de paz, alegría y momentos hermosos. 🌷"],
 ["AlexPlayz","WII me dijo que te diga que el te ama mucho, y yo te deseo lo mejor son mi pareja favorita❤️"],
 ["DaniStar","¡Que tengas un año increíble, Nahomy! Que todo lo bonito te encuentre. 💗"],
 ["ChrisNova","HOLAAAAAA, FELIZ AÑO NUEVO A TODOS , Ke la pases bien WII y naho."]
];
function show(id){$(id).classList.add('open');$(id).setAttribute('aria-hidden','false');}
function hide(id){$(id).classList.remove('open');$(id).setAttribute('aria-hidden','true');}
$('peopleList').innerHTML = names.map(n=>`<span class="person">${n}</span>`).join('');
$('commentsList').innerHTML = comments.map(([n,t])=>`<article class="comment"><strong>${n}</strong><p>${t}</p></article>`).join('');
$('openGift').addEventListener('click',()=>show('messagesModal'));
$('closeModal').addEventListener('click',()=>hide('messagesModal'));
$('doneModal').addEventListener('click',()=>hide('messagesModal'));
$('passwordButton').addEventListener('click',()=>{show('passwordModal');setTimeout(()=>$('passwordInput').focus(),150);});
$('closePassword').addEventListener('click',()=>hide('passwordModal'));
$('closeCodes').addEventListener('click',()=>hide('codesModal'));
$('passwordForm').addEventListener('submit',e=>{
 e.preventDefault();
 if($('passwordInput').value==='Happy2027'){
  hide('passwordModal');$('passwordInput').value='';$('passwordError').textContent='';show('codesModal');
 }else{$('passwordError').textContent='Esa no es la contraseña. Inténtalo de nuevo ♡';$('passwordInput').select();}
});
document.querySelectorAll('.copy-button').forEach(btn=>btn.addEventListener('click',async()=>{
 const value=$(btn.dataset.copy).textContent.trim();
 try{await navigator.clipboard.writeText(value);btn.textContent='¡Copiado! ✓';}
 catch{btn.textContent=value;}
 setTimeout(()=>btn.textContent='Copiar código',1800);
}));
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',e=>{if(e.target===backdrop)hide(backdrop.id);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal-backdrop.open').forEach(m=>hide(m.id));});
