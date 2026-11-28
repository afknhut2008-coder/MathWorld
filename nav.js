(function(){
  var dds=[].slice.call(document.querySelectorAll('nav .dd'));
  function closeAll(ex){dds.forEach(function(d){if(d!==ex){d.classList.remove('open');d.querySelector('.dd-btn').setAttribute('aria-expanded','false')}})}
  dds.forEach(function(d){var b=d.querySelector('.dd-btn');
    b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
  document.addEventListener('click',function(){closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
})();
