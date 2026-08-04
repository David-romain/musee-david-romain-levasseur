const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>show(el.dataset.go)));
document.getElementById('open-main').addEventListener('click',()=>show('porte'));
document.getElementById('pass-threshold').addEventListener('click',()=>show('vestibule'));
document.getElementById('enter-guardians').addEventListener('click',()=>show('gardiens-room'));
document.querySelector('.featured').addEventListener('click',()=>show('oeuvre'));
document.querySelectorAll('.thumbs button').forEach(b=>b.addEventListener('click',()=>document.getElementById('main-art').src=b.dataset.img));
document.getElementById('toggle-gallery').addEventListener('click',()=>document.getElementById('oeuvre').classList.toggle('gallery-mode'));
