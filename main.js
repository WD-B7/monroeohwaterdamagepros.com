(function(){
var b=document.getElementById('burger'),m=document.getElementById('mmenu');
if(!b||!m)return;
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');}
b.addEventListener('click',function(){set(!m.classList.contains('open'));});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
