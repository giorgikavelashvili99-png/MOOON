/* MOON: ვინ რომელ პანელს იყენებს, ვინ შევიდა სტუდიოში, ვინ დაპოსტა TikTok-ზე -> ტელეფონში.
   საკუთარი ვიზიტების გამოსართავად ერთხელ გახსენი: moonfull4k.xyz/?noact=1  (ჩასართავად ?noact=0) */
(function(){
  'use strict';
  var URL_='https://bot2-88ps.onrender.com/api/activity';
  var NAMES={home:'მთავარი',optimizer:'მეთოდი',checker:'ჩექერი',quality:'ხარისხი',community:'საზოგადოება',compress:'შეკუმშვა',format:'ფორმატი',
    plans:'გეგმები',transfer:'გადაგზავნა',audio:'აუდიო',stems:'სტემები',tools:'ხელსაწყოები',help:'დახმარება',contact:'კონტაქტი',order:'შეკვეთა',upload:'ატვირთვა',rules:'წესები'};
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  var q=/[?&]noact=([01])/.exec(location.search); if(q)ls('moon_act_off',q[1]);

  function who(){
    var u=null;try{u=JSON.parse(ls('moon_discord_user_cache')||'null')}catch(e){}
    if(u&&u.id)return {id:String(u.id),username:u.username||'',avatarUrl:u.avatarUrl||''};
    var g=ls('moon_guest_id'); if(!g){g='g'+Math.random().toString(36).slice(2,8);ls('moon_guest_id',g)}
    return {id:g,username:'სტუმარი '+g.slice(1,5),avatarUrl:''};
  }
  /* იგივე მოვლენა 10 წუთში ერთხელ, რომ ტელეფონი არ აგივსოს */
  function fresh(key){
    try{var k='moon_act:'+key,t=+sessionStorage.getItem(k)||0;if(Date.now()-t<600000)return false;sessionStorage.setItem(k,Date.now())}catch(e){}
    return true;
  }
  function send(type,detail){
    if(ls('moon_act_off')==='1')return;
    var u=who();
    try{fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain'},keepalive:true,
      body:JSON.stringify({type:type,username:u.username,discordId:u.id,avatarUrl:u.avatarUrl,detail:String(detail||'').slice(0,200)})}).catch(function(){})}catch(e){}
  }
  window.moonAct=send;

  /* ---- სტუდია ---- */
  if(/\/studio(\.html)?$/.test(location.pathname)){
    /* index.html-იდან დაწყებული TikTok შესვლა აქ მხოლოდ გაივლის და მთავარზე ბრუნდება: არ ითვლება */
    try{var st=new URLSearchParams(location.search).get('state'),r=JSON.parse(ls('moon_tt')||'null');if(st&&r&&r.state===st)return}catch(e){}
    if(fresh('studio'))send('studio','სტუდიოს გვერდი გახსნა');
    return;
  }

  /* ---- პანელები (index.html) ---- */
  function page(){
    if(document.querySelector('#hzLinks .hz-link.is-active .m4l'))return 'order';
    var a=document.querySelector('#hzLinks .hz-link.is-active[data-hz-go]')||document.querySelector('#hzMenu .hzm-row.is-active[data-hz-go]');
    return a?(a.getAttribute('data-hz-go')||a.getAttribute('data-mn-go')):'home';
  }
  function adminOpen(){var d=document.getElementById('adminDashboard');return !!(d&&d.style.display&&d.style.display!=='none')}
  var cur=null,since=0;
  setInterval(function(){
    if(document.hidden||adminOpen())return;
    var p=page(),now=Date.now();
    if(p!==cur){cur=p;since=now;return}
    /* "მთავარი" არ ითვლება; პანელზე მინიმუმ 6 წამი უნდა გაჩერდეს */
    if(p!=='home'&&now-since>=6000&&fresh('open:'+p))send('panel',(NAMES[p]||p)+' · გახსნა და ათვალიერებს');
  },1000);
  /* რეალური გამოყენება: პანელში ფაილი აირჩია ან ჩააგდო */
  function used(files){
    if(!files||!files.length||adminOpen())return;
    var p=page(),f=files[0];
    if(fresh('use:'+p+':'+f.name))send('panel',(NAMES[p]||p)+' · იყენებს, ფაილი: '+f.name+' ('+(f.size/1048576).toFixed(1)+' MB)');
  }
  document.addEventListener('change',function(e){var t=e.target;if(t&&t.type==='file')used(t.files)},true);
  document.addEventListener('drop',function(e){used(e.dataTransfer&&e.dataTransfer.files)},true);
})();
