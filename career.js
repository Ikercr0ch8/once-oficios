const jobs={
 Futbolista:[['Practicar remates',3,-3,-9,2],['Trabajar el pase',2,-1,-5,2],['Recuperar energía',0,0,20,0]],
 Entrenador:[['Ensayar presión alta',4,-4,-11,2],['Organizar el bloque bajo',2,-1,-3,1],['Rotar el once',-1,0,18,1]],
 Presidente:[['Invertir en cantera',4,-12,2,3],['Negociar patrocinio',-1,14,0,1],['Mejorar instalaciones',2,-7,8,2]],
 Periodista:[['Contrastar una exclusiva',1,-5,-5,6],['Publicar crónica táctica',1,2,-3,3],['Entrevistar a la cantera',0,3,4,2]],
 Ojeador:[['Seguir un torneo juvenil',3,-5,-6,3],['Estudiar vídeo',2,-1,-2,1],['Vender un informe',0,7,2,2]],
 'Director deportivo':[['Fichar un titular',5,-14,0,3],['Ceder un suplente',-1,8,2,1],['Renovar contratos',2,-4,4,2]],
 Fisioterapeuta:[['Prevenir sobrecargas',1,-2,9,2],['Recuperación intensiva',2,-6,16,2],['Evaluar la plantilla',1,1,3,1]]
};
const rivals=['Unión del Río','Deportivo Linde','Sporting del Puerto','Atlético Pinar','Faro CF','Racing del Sur','Club Aurora','Deportivo Roble','Ciudad del Mar'];
const $=id=>document.getElementById(id);let state=JSON.parse(localStorage.getItem('once.v1')||'null');
Object.keys(jobs).forEach(j=>$('role').add(new Option(j,j)));
$('setup').onsubmit=e=>{e.preventDefault();state={name:$('name').value.trim(),job:$('role').value,season:1,week:0,quality:55,money:35,energy:85,rep:10,points:0,log:[]};save()};
function save(){localStorage.setItem('once.v1',JSON.stringify(state));render()}
const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
function goals(force){const mean=limit(force,.25,3.8);let p=1,n=-1;do{p*=Math.random();n++}while(p>Math.exp(-mean));return n}
function take([action,quality,money,energy,rep]){
 if(state.money+money<0||state.week>=18)return;
 state.quality=limit(state.quality+quality,25,95);state.money+=money;state.energy=limit(state.energy+energy,5,100);
 const rival=rivals[state.week%9],away=state.week>=9;
 const scored=goals((state.quality+state.energy*.32)/57+(away?0:.25)),against=goals(1.05+(state.week%9)/18+(away?.2:0));
 state.week++;state.points+=scored>against?3:scored===against?1:0;state.rep+=rep+(scored>against?1:0);state.money+=2;state.energy=limit(state.energy+1,0,100);
 state.log.unshift('J'+state.week+' · '+action+' · '+(away?'Visitante':'Local')+' contra '+rival+' · '+scored+'–'+against);save()}
function button(text,handler,disabled=false){const b=document.createElement('button');b.textContent=text;b.onclick=handler;b.disabled=disabled;$('actions').append(b)}
function render(){$('setup').hidden=!!state;$('desk').hidden=!state;if(!state)return;
 $('title').textContent=state.name+' · '+state.job;$('status').textContent='Temporada '+state.season+' · '+state.week+'/18 jornadas · '+state.points+' puntos · Nivel '+state.quality+' · Energía '+state.energy+' · Fondos '+state.money+' · Reputación '+state.rep;
 $('actions').replaceChildren();if(state.week===18)button('Renovar para otra temporada',()=>{state.week=0;state.points=0;state.season++;state.energy=85;state.money+=15;save()});
 else jobs[state.job].forEach(a=>button(a[0]+' ('+(a[2]>=0?'+':'')+a[2]+' fondos)',()=>take(a),state.money+a[2]<0));
 $('news').replaceChildren(...state.log.slice(0,18).map(t=>{const li=document.createElement('li');li.textContent=t;return li}))}
$('restart').onclick=()=>{if(confirm('¿Sustituir la carrera guardada?')){state=null;save()}};render();
