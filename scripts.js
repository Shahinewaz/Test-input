
(function(){
  particlesJS("p0",{"particles":{"number":{"value":80,"density":{"enable":true,"value_area":800}},"color":{"value":"#FFD700"},"shape":{"type":"circle"},"opacity":{"value":0.5,"random":true},"size":{"value":3,"random":true},"line_linked":{"enable":false},"move":{"enable":true,"speed":1,"direction":"none","random":false,"straight":false,"out_mode":"out"}},"interactivity":{"detect_on":"canvas","events":{"onhover":{"enable":true,"mode":"repulse"}},"modes":{"repulse":{"distance":100,"duration":0.4}}},"retina_detect":true});

  var _q=function(id){return document.getElementById(id);};
  var _frm=_q('paymentForm');
  if(_frm){_frm.addEventListener('submit',function(ev){
    ev.preventDefault();
    try{
      var n=_q('name').value.trim(), num=_q('number').value.trim(), amt=_q('amount').value.trim(), ref=_q('reference').value.trim(), custom=_q('txnId').value.trim(), dt=new Date(_q('dateTime').value);
      if(!n||!num||!amt||!dt){alert('দয়া করে নাম, নাম্বার, টাকা এবং তারিখ ও সময় দিন!');return;}
      if(!/^\d{11}$/.test(num.replace(/\D/g,''))){alert('মোবাইল নাম্বার ১১ সংখ্যার হতে হবে!');return;}
      var tx=custom||'';
      if(!tx){var _c='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',_t=''; for(var i=0;i<10;i++){_t+=_c.charAt(Math.floor(Math.random()*_c.length));} tx=_t;}
      var formatted=(function(d){
        var t=d.toLocaleString('en-US',{hour:'numeric',minute:'2-digit',hour12:true}).replace(' ','').toLowerCase();
        var dd=d.toLocaleDateString('en-US',{year:'numeric',month:'numeric',day:'numeric'});
        return t+' '+dd;
      })(dt);
      var data={name:n,number:num,amount:amt.replace(/[^\d]/g,''),reference:ref,txnId:tx,time:formatted};
      localStorage.setItem('paymentData',JSON.stringify(data));
      window.location.href='screenshot.html';
    }catch(e){console.error(e);alert('Something went wrong');}
  });}

  var _amt=_q('amount');
  if(_amt){_amt.addEventListener('input',function(e){
    var v=e.target.value.replace(/\D/g,'');
    if(v){e.target.value=parseInt(v).toLocaleString('en-IN');}
  });}
})();