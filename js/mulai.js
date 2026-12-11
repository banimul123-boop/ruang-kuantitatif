var latihanAsli=latihan;
latihan=function(){if(S&&S.campur){campur();return}latihanAsli();if(!S){app.insertAdjacentHTML('afterbegin','<section class="sheet"><h2>Simulasi 4 bentuk soal</h2><p>20 soal dengan hitung mundur. Pembahasan muncul setelah dikumpulkan.</p><button class="btn" id="cpk">PK (20 menit)</button> <button class="btn" id="cpm">PM (42,5 menit)</button></section>');$('#cpk').onclick=function(){mulaiCampur('PK')};$('#cpm').onclick=function(){mulaiCampur('PM')}}};
render();
Object.keys(ST).forEach(function(k){var x=ST[k];if(!x||!(x.n>0)||!(x.b>=0))delete ST[k]});
