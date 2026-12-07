const months=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const week=['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'];
let view=new Date(2026,11,7), selected=new Date(2026,11,7), type='Общее';
let events=[
{title:'Вечер вместе',type:'Общее',date:'2026-12-07',time:'18:00',place:'',desc:'Провести время вдвоём ❤️'},
{title:'Тренировка',type:'Моё',date:'2026-12-07',time:'20:00',place:'Зал',desc:''},
{title:'Прогулка',type:'Её',date:'2026-12-12',time:'16:00',place:'',desc:'Если будет хорошая погода'}
];
const pad=n=>String(n).padStart(2,'0'), key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
document.getElementById('week').innerHTML=week.map(x=>`<div>${x}</div>`).join('');
function render(){
 const y=view.getFullYear(),m=view.getMonth();document.getElementById('monthTitle').textContent=months[m]+' '+y;
 const first=(new Date(y,m,1).getDay()+6)%7,start=new Date(y,m,1-first);
 let out='';for(let i=0;i<42;i++){let d=new Date(start);d.setDate(start.getDate()+i);let k=key(d),same=d.getMonth()===m,sel=k===key(selected),today=k==='2026-12-07';let ev=events.filter(e=>e.date===k);let dots=ev.slice(0,3).map(e=>`<i class="dot ${e.type==='Моё'?'you':e.type==='Её'?'her':''}"></i>`).join('');out+=`<button class="day ${same?'':'dim'} ${today?'today':''} ${sel?'selected':''}" onclick="selectDay('${k}')">${d.getDate()}<span class="dots">${dots}</span></button>`}
 document.getElementById('days').innerHTML=out;
 document.getElementById('selectedTitle').textContent=selected.getDate()+' '+months[selected.getMonth()].toLowerCase();
 document.getElementById('todayLabel').style.display=key(selected)==='2026-12-07'?'':'none';
 let list=events.filter(e=>e.date===key(selected)).sort((a,b)=>a.time.localeCompare(b.time));
 document.getElementById('events').innerHTML=list.length?list.map(e=>`<div class="event"><div class="event-icon ${e.type==='Моё'?'you':e.type==='Её'?'her':''}">${e.type==='Общее'?'♡':e.type==='Моё'?'🤎':'🤍'}</div><div class="event-main"><div class="event-title">${escapeHtml(e.title)}</div><div class="event-meta">${e.time} · ${e.type}${e.place?' · '+escapeHtml(e.place):''}</div>${e.desc?`<div class="event-desc">${escapeHtml(e.desc)}</div>`:''}</div></div>`).join(''):'<div class="empty">Сегодня пока нет планов.<br>Может, придумаете что-нибудь вместе? ♡</div>';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function selectDay(k){selected=new Date(k+'T12:00:00');view=new Date(selected.getFullYear(),selected.getMonth(),1);render()}
function changeMonth(n){view=new Date(view.getFullYear(),view.getMonth()+n,1);selected=new Date(view.getFullYear(),view.getMonth(),1);render()}
function setType(btn){type=btn.dataset.type;document.querySelectorAll('.types button').forEach(b=>b.classList.toggle('active',b===btn))}
function openModal(){document.getElementById('eventDate').value=key(selected);document.getElementById('eventName').value='';document.getElementById('eventPlace').value='';document.getElementById('eventDesc').value='';document.getElementById('modalBack').classList.add('open')}
function closeModal(){document.getElementById('modalBack').classList.remove('open')}
function saveEvent(){let title=document.getElementById('eventName').value.trim(),date=document.getElementById('eventDate').value;if(!title||!date){toast('Добавьте название и дату');return}events.push({title,type,date,time:document.getElementById('eventTime').value||'18:00',place:document.getElementById('eventPlace').value.trim(),desc:document.getElementById('eventDesc').value.trim()});selected=new Date(date+'T12:00:00');view=new Date(selected.getFullYear(),selected.getMonth(),1);closeModal();render();let stage=document.getElementById('bearStage');stage.classList.add('happy');setTimeout(()=>stage.classList.remove('happy'),1800);toast('План добавлен! Медвежата рады ♡')}
let toastTimer;function toast(s){let t=document.getElementById('toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
render();
