/* Move the existing library so filters, selected cards and listeners stay intact. */
(() => {
  const material=document.querySelector('#material');
  const popup=document.querySelector('#materialDialog');
  const open=document.querySelector('#expandMaterial');
  const close=document.querySelector('#closeMaterialDialog');
  const home=document.createComment('Materialbereich');material.before(home);
  let scroll=0;
  open.addEventListener('click',()=>{
    scroll=document.querySelector('#cardGrid').scrollTop;
    document.querySelector('#materialDialogContent').append(material);open.hidden=true;
    popup.showModal();document.querySelector('#cardGrid').scrollTop=scroll;close.focus();
  });
  close.addEventListener('click',()=>popup.close());
  popup.addEventListener('close',()=>{
    scroll=document.querySelector('#cardGrid').scrollTop;
    home.after(material);open.hidden=false;document.querySelector('#cardGrid').scrollTop=scroll;open.focus({preventScroll:true});
  });
})();
