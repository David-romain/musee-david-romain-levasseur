const scenes=[...document.querySelectorAll('.scene')];
function show(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));}
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.go)));
document.querySelectorAll('[data-img]').forEach(btn=>btn.addEventListener('click',()=>document.getElementById('main-sculpture').src=btn.dataset.img));
document.querySelectorAll('[data-zoom]').forEach(btn=>btn.addEventListener('click',()=>document.getElementById('zoom-image').src=btn.dataset.zoom));
