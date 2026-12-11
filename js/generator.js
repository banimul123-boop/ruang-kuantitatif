function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[rnd(0,a.length-1)]}
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function rp(v){return 'Rp'+v.toLocaleString('id-ID')}
function sup(n){return String(n).split('').map(function(d){return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]}).join('')}
function isP(n){if(n<2)return false;for(var d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function sb(n){return String(n).split('').map(function(d){return '₀₁₂₃₄₅₆₇₈₉'[d]}).join('')}
function mc(q,a,p,sub,fm,ds){fm=fm||String;var st=Math.max(1,Math.round(Math.abs(a)/10)),of=[-2,-1,1,2,3,-3,4],s=[a].concat(ds||[]);for(var i=0;i<of.length&&s.length<5;i++){var v=a+of[i]*st;if(v>=0&&s.indexOf(v)<0)s.push(v)}for(i=s.length-1;i>0;i--){var j=rnd(0,i),x=s[i];s[i]=s[j];s[j]=x}return{q:q,o:s.map(function(v){return fm(v)}),k:s.indexOf(a),p:p,sub:sub}}
function gbr(l,b){return '<br><svg viewBox="0 0 240 150" role="img" aria-label="'+l+'" style="display:block;max-width:280px;width:100%;height:auto;fill:none;stroke:currentColor;stroke-width:2;font-size:13px">'+b+'</svg>'}
function tx(x,y,v){return '<text x="'+x+'" y="'+y+'" style="fill:currentColor;stroke:none">'+v+'</text>'}
function batang(v){var m=Math.max.apply(null,v);return gbr('Diagram batang A '+v[0]+', B '+v[1]+', C '+v[2],'<path d="M20 125H225"/>'+v.map(function(n,i){var x=40+i*65,h=n/m*95;return '<path d="M'+x+' 125v-'+h+'h30v'+h+'"/>'+tx(x+5,119-h,n)+tx(x+10,143,'ABC'[i])}).join(''))}
function M(q,a,p,f,d){return mc(q,a,p,'PM',f,d)}
function fpb(a,b){return b?fpb(b,a%b):a}
function K(q,a,p,sub,fm){return mc(q,a,p,sub||'PK',fm)}
function jam(menit){var h=rnd(1,12),m=menit[rnd(0,menit.length-1)],v=Math.abs(30*(h%12)-5.5*m);v=Math.min(v,360-v);return K('Sudut terkecil antara kedua jarum jam pada pukul '+(h<10?'0':'')+h+'.'+(m<10?'0':'')+m+' adalah ...',v,'Jarum pendek '+(30*(h%12)+m/2)+'°, jarum panjang '+6*m+'°.','PM',function(x){return x+'°'})}
function pasangan(){var a,b;do{a=rnd(2,9);b=rnd(2,9)}while(fpb(a,b)!==1);return[a,b,rnd(2,12)]}
