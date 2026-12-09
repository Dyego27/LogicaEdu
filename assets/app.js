
'use strict';

const icons = {
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M12 5a8 8 0 0 0-9-1v15a9 9 0 0 1 9 1 9 9 0 0 1 9-1V4a8 8 0 0 0-9 1v15"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  users:'<path d="M15.5 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M16 3.3a4 4 0 0 1 0 7.4"/><circle cx="8.7" cy="7" r="4"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1z"/>',
  brain:'<path d="M12 18V5a3 3 0 0 0-5.8-1.1A4.2 4.2 0 0 0 4 11a4 4 0 0 0 1 6.7 3.7 3.7 0 0 0 7 .3Zm0 0V5a3 3 0 0 1 5.8-1.1A4.2 4.2 0 0 1 20 11a4 4 0 0 1-1 6.7 3.7 3.7 0 0 1-7 .3ZM7 4c-.3 1.2.2 2.4 1.2 3m8.8-3c.3 1.2-.2 2.4-1.2 3M4 11c1.4-.7 3-.3 4 .8m12-1c-1.4-.7-3-.3-4 .8"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  chat:'<path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.7-4.5A9 9 0 1 1 21 11.5Z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2"/>',
  unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1M12 15v2"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  trophy:'<path d="M6 3h12v8a6 6 0 0 1-12 0zm0 2H2v3a3 3 0 0 0 4 3m12-6h4v3a3 3 0 0 1-4 3m-6 6v3m-5 2 1-2h8l1 2M4 22h16"/>',
  medal:'<circle cx="12" cy="8" r="5"/><path d="m8.5 12-2 9 5.5-3 5.5 3-2-9"/>',
  flame:'<path d="M12 22c-4 0-7-3-7-7 0-3 2-5 3-6-.5 3 1 4 2 4 2 0 3-3 1-7-.4-.8.2-3 1-4 2 4 7 7 7 13 0 4-3 7-7 7Z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8z"/>',
  plug:'<path d="m9 3 4 4m2-6 4 4M4 9l5 5m1-7 4 4 5-6M5 11l-2 2a3 3 0 0 0 4 4l2-2m2-2 2 2m-8 2-3 4"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  box:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 9v10m9-14-9 5-9-5m4-2 9 5"/>',
  rocket:'<path d="M5 12c2-5 8-10 16-10 0 8-5 14-10 16L5 12Zm4-4H5l-3 5 4-.5m10 2v4l-5 3 .5-4m-6 0-3 4 4-1"/><circle cx="15.5" cy="7.5" r="2"/>',
  heart:'<path d="M20.7 4.9a5 5 0 0 0-7 0L12 6.6l-1.7-1.7a5 5 0 0 0-7 7.1l1.6 1.6L12 21l7.1-7.4 1.6-1.6a5 5 0 0 0 0-7.1Z"/>',
  bookmark:'<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
  folder:'<path d="M3 6h6l3 3h9v10H3z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 3 7 3 8H3c0-1 3-2 3-8m4 11a2 2 0 0 0 4 0"/>',
  settings:'<path d="m10 2-.5 3-2 .9-2.5-1.5L3 7l2 2-.5 2.2-2.5 1v3l3 1 .8 1.8-1.2 2.6 2.6 1.5 2-2 2.2.3 1 2.6 3-.5.5-3 1.7-1.2 2.8 1 1.5-2.6-2-2v-2l2.6-1.4-.5-3-3-.3L17 6l1-2.7-2.8-1.4-2 2z"/><circle cx="12" cy="12" r="3"/>',
  logout:'<path d="M9 3H3v18h6m-2-9h14m-5-5 5 5-5 5"/>',
  upload:'<path d="M3 15v5h18v-5m-9 1V3m-5 5 5-5 5 5"/>',
  download:'<path d="M3 16v5h18v-5M12 3v13m-5-5 5 5 5-5"/>',
  play:'<path d="m7 4 14 8-14 8z"/>',
  pause:'<path d="M8 4v16m8-16v16"/>',
  share:'<path d="M12 15V3m-5 5 5-5 5 5M5 13v7h14v-7"/>'
};
const icon = (name, extra = '') => '<svg class="icon '+extra+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const app = document.getElementById('app');
const sheet = document.getElementById('sheet');
const native = window.LogicaAndroid;
const defaultProfile = role => ({name:role==='teacher'?'Ana Souza':'Estudante',school:role==='teacher'?'Escola Municipal João XXIII':'',level:1,axis:false,completed:{},attempts:{},saved:[],likes:[],history:[]});
function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem('logicaedu-v1') || '{}');
    return {
      role:saved.role === 'student' ? 'student' : 'teacher', started:!!saved.started,
      teacher:{...defaultProfile('teacher'),...saved.teacher}, student:{...defaultProfile('student'),...saved.student},
      posts:Array.isArray(saved.posts)?saved.posts:[], sound:saved.sound!==false, motion:saved.motion!==false
    };
  } catch { return readStateDefaults(); }
}
function readStateDefaults() {
  return {role:'teacher',started:false,teacher:defaultProfile('teacher'),student:defaultProfile('student'),posts:[],sound:true,motion:true};
}
const state = readState();
const profile = () => state[state.role];
const teacher = () => state.role === 'teacher';
const moduleName = i => MODULES[i].short || MODULES[i].title;
const number = i => '1.'+(i+1);
const completeCount = () => Object.keys(profile().completed).length;
const percentage = () => Math.round(100 * completeCount() / MODULES.length);
const nextModule = () => MODULES.findIndex((_,i) => !profile().completed[i]);
const isAvailable = i => profile().axis && (Boolean(profile().completed[i]) || i === nextModule());
const resourceById = id => [...EXAMPLES,...state.posts].find(item=>item.id===id);
const allResources = () => [...state.posts.slice().reverse(),...EXAMPLES];
const save = () => localStorage.setItem('logicaedu-v1',JSON.stringify(state));
function dateKey(date = new Date()) {
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
}
function streak() {
  const days = new Set(Object.values(profile().completed).map(time => dateKey(new Date(time))));
  const day = new Date();
  if (!days.has(dateKey(day))) day.setDate(day.getDate()-1);
  let count = 0;
  while(days.has(dateKey(day))) { count++; day.setDate(day.getDate()-1); }
  return count;
}
let page = {name:state.started?'home':'welcome'};
let noticeTimeout, videoTimer, confettiAnimation, draft;
const filters = {
  explore:{q:'',axis:'',level:'',format:'',mode:'',collection:''},
  community:{q:'',axis:'',level:'',format:'',mode:'Desplugada'}
};
function toast(message) {
  const notice = document.getElementById('notice');
  notice.textContent = message;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => { notice.textContent=''; },2900);
}
window.nativeNotice = toast;
function nav() {
  const current = ({welcome:'home',axes:'axes',trail:'axes',lesson:'axes',quiz:'axes',success:'axes',explore:'explore',community:'community',publish:'community'})[page.name] || (page.name==='home'?'home':'account');
  return '<nav class="nav" aria-label="Navegação principal">'+[
    ['home','home','Início'],['axes','book','BNCC'],['explore','search','Explorar'],['community','users','Comunidade'],['account','user','Conta']
  ].map(([screen,glyph,text])=>'<button data-go="'+screen+'"'+(current===screen?' aria-current="page"':'')+'>'+icon(glyph)+esc(text)+'</button>').join('')+'</nav>';
}
function header() {
  return '<header class="header"><button class="brand" data-go="home">LogicaEdu</button><button class="xp" data-go="xp" aria-label="'+(completeCount()*XP_PER_MODULE)+' XP, ver conquistas">'+icon('star')+completeCount()*XP_PER_MODULE+' XP</button></header>';
}
const button = (label,action,value='',variant='',glyph='',disabled=false) => '<button type="button" class="btn fill '+variant+'" data-act="'+action+'" data-val="'+esc(value)+'"'+(disabled?' disabled':'')+'>'+esc(label)+(glyph?icon(glyph):'')+'</button>';
const back = (label,action,value='') => '<button class="back" data-act="'+action+'" data-val="'+esc(value)+'">'+icon('back')+esc(label)+'</button>';
const progress = p => '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="Módulos concluídos"><i style="width:'+p+'%"></i></div>';
const levelOptions = (value,detail=false,prefix='') => LEVELS.map((name,i)=>'<option value="'+i+'" '+(value===i?'selected':'')+'>'+prefix+name+(detail?[' (1º ao 5º ano)',' (6º ao 9º ano)','',''][i]:'')+'</option>').join('');
const modeButtons = (value, action) => '<div class="mode-row">'+['Plugada','Desplugada'].map((name,i)=>'<button type="button" class="mode '+(value===name?'on':'')+'" aria-pressed="'+(value===name)+'" data-act="'+action+'" data-val="'+name+'">'+icon(i?'plug':'bolt')+name+'</button>').join('')+'</div>';
function welcome() {

  return '<main class="onboarding"><div class="brand">LogicaEdu</div><div class="intro">'+(teacher()?'Aprenda a ensinar computação na sua escola':'Aprenda computação no seu ritmo')+'</div><div class="tag">Seu primeiro passo</div><h1>'+(teacher()?'Qual nível você leciona?':'Em qual nível você estuda?')+'</h1><p class="muted">Vamos personalizar sua jornada.</p><div class="stack">'+
  LEVELS.map((level,i)=>'<label class="card radio-row"><input type="radio" name="onboarding-level" value="'+i+'"'+(profile().level===i?' checked':'')+'>'+level+[' (1º ao 5º ano)',' (6º ao 9º ano)','',''][i]+'</label>').join('')+
  '</div><div class="start-bar">'+button('Começar','start','','','arrow')+'<small class="muted">'+(teacher()?'No seu ritmo. Para a sua sala de aula.':'No seu ritmo. Uma atividade por vez.')+'</small><button class="back" data-act="switch-role">'+(teacher()?'Sou estudante':'Sou professor(a)')+'</button></div></main>';
}
function home() {
  const i=nextModule(), name=esc(profile().name.trim().split(/\s+/)[0] || (teacher()?'Professor(a)':'Estudante'));
  const days = streak();
  return '<main class="wrap home"><span class="eyebrow">Sua jornada continua</span><h1 class="hello">Olá, '+(teacher()&&name==='Ana'?'Professora ':'')+name+'! 👋</h1><p class="subtitle">'+(teacher()?'Um pouco a cada dia. Muito para ensinar.':'Um pouco a cada dia. Muito para aprender.')+'</p><div class="stack">'+
  '<section class="card material"><div class="split"><strong>Material</strong><span class="round-icon mini">'+icon('folder')+'</span></div><button class="material-item" data-go="explore">'+icon('book')+(teacher()?'Planos de aula e atividades':'Atividades e materiais')+icon('right','end')+'</button><button class="material-item" data-go="saved">'+icon('bookmark')+'Materiais salvos'+icon('right','end')+'</button></section>'+
  '<button class="card row" data-go="xp">'+ '<span class="round-icon mini gold">'+icon('flame')+'</span>'+(days?days+(days===1?' dia de formação':' dias seguidos'):'Comece sua sequência de estudos')+'</button>'+
  '<button class="card resume paper-button" data-act="resume"><span class="eyebrow">'+(profile().axis&&completeCount()?'Continuar onde parou':'Formação BNCC de Computação')+'</span><h2>'+(i<0?'Trilha concluída':number(i)+' '+esc(moduleName(i)))+'</h2><span class="muted">Pensamento Computacional</span><span class="action">'+(i<0?'Revisar os módulos':profile().axis?'Retomar a jornada':'Escolher eixo')+' '+icon('arrow')+'</span></button>'+
  '<button class="card row" data-go="xp"><span class="round-icon gold">'+icon('trophy')+'</span><div><strong>'+(completeCount()?esc(MODULES[Object.keys(profile().completed).at(-1)].medal):'Sua primeira conquista')+'</strong><br><span class="muted">'+(completeCount()?'Veja suas conquistas da trilha.':'Conclua um módulo para desbloquear.')+'</span></div></button>'+
  '<h2>Sugestão para você</h2><div class="quick-cards"><button class="card" data-act="axis" data-val="0">'+icon('brain')+'Pensamento Computacional'+progress(percentage())+'</button><button class="card" data-act="axis" data-val="2">'+icon('lock')+'Cultura Digital<span class="muted">Bloqueado</span></button></div></div></main>';
}
function axes() {
  return '<main class="wrap axes-page"><span class="eyebrow">Currículo na prática</span><h1>BNCC de Computação</h1><p class="subtitle">Escolha um eixo para explorar</p><div class="stack axes">'+AXES.map(([name,desc,glyph],i)=>'<button class="card axis paper-button '+(i?'locked':'')+'" data-act="axis" data-val="'+i+'"><div class="row"><span class="round-icon">'+icon(glyph)+'</span><h2>'+name+'</h2></div><p class="muted">'+desc+'</p><div class="row">'+progress(i?0:percentage())+'<span class="score">'+(i?icon('lock'):percentage()+'%')+'</span></div>'+(i?'<small class="muted">Bloqueado</small>':profile().axis?'<span class="eyebrow">Eixo escolhido</span>':'')+'</button>').join('')+'</div><p class="footer-note">Cada eixo é um novo jeito de transformar sua aula.</p></main>';
}
function trail() {
  const i=nextModule();
  return '<main class="wrap trail">'+back('BNCC de Computação','go','axes')+'<h1>Pensamento Computacional</h1><label class="select-holder"><select class="select-box" aria-label="Nível de ensino" id="trail-level">'+levelOptions(profile().level,false,'Nível: ')+'</select>'+icon('down')+'</label><div class="stack trail-list">'+MODULES.map((m,j)=>{
    const done=Boolean(profile().completed[j]), active=i===j;
    return '<button class="card module '+(active?'active':done?'':'closed')+'" data-act="module" data-val="'+j+'" aria-label="'+number(j)+' '+esc(m.title)+(done?' — concluído':active?' — disponível':' — bloqueado')+'"><span class="module-icon '+(done?'finished':active?'ready':'')+'">'+icon(done?'check':active?'unlock':'lock')+'</span><span><em>'+number(j)+'</em>'+esc(m.title)+'</span>'+icon('right')+'</button>';
  }).join('')+'</div><p class="footer-note">Progresso: '+completeCount()+' de '+MODULES.length+' módulos concluídos</p><div class="gap20">'+progress(percentage())+'</div><p class="footer-note">Uma nova ideia para cada aula.</p></main>';
}
function adaptation() {
  return [
    'Use exemplos concretos, instruções curtas e materiais manipuláveis. Demonstre um caso antes da prática em duplas.',
    'Peça que a turma justifique a estratégia, compare duas soluções e registre o caso em que cada uma funciona.',
    'Proponha um problema interdisciplinar. Inclua casos-limite e peça uma revisão da solução a partir dos testes.',
    'Mantenha o mesmo objetivo. Ajuste a quantidade de passos, a autonomia e a exigência da justificativa para cada turma.'
  ][profile().level];
}
function details(glyph,title,caption,content) {
  return '<details class="card"><summary>'+icon(glyph)+'<span>'+title+'<small>'+caption+'</small></span>'+icon('down','chevron')+'</summary><p>'+esc(content)+'</p></details>';
}
function lesson() {
  const {i,tab='explain'}=page, m=MODULES[i];
  let content='';
  if(tab==='video') {
    content = '<div class="video-stage" id="video-stage" aria-live="off"></div><div class="video-controls"><button data-act="video-play" aria-label="Reproduzir miniaula">'+icon('play')+'</button><input id="video-progress" type="range" min="0" max="24" value="0" aria-label="Posição da miniaula"><button data-act="video-next" aria-label="Próxima cena">'+icon('right')+'</button></div><p class="muted">Miniaula visual de 24 segundos com legendas.</p><div class="card"><strong>Transcrição</strong><p>'+esc(m.idea)+' '+esc(m.example)+' '+esc(m.concept)+'</p></div>';
  } else if(tab==='activities') {
    content = '<h2>Pratique o que aprendeu</h2><p class="explain">São três exercícios com situações da escola. Confira a explicação depois de responder.</p>'+details('target','Objetivo da atividade','Pensamento Computacional',m.evidence)+details('download','Material do módulo','Plano em PDF',teacher()?m.unplugged:m.why);
  } else {
    content='<h2>O que é?</h2><p class="explain">'+esc(m.idea)+'</p><div class="card example"><span class="eyebrow">Na sua escola</span>'+esc(m.example)+'</div><p class="explain">'+esc(m.why)+'</p><p class="explain gap20">'+esc(m.concept)+'</p>'+details('bolt',teacher()?'Como ensinar com tecnologia':'Pratique com tecnologia','(Plugada)',m.plugged)+details('plug',teacher()?'Como ensinar sem tecnologia':'Pratique sem tecnologia','(Desplugada)',m.unplugged)+details('book','Aplicação por nível',LEVELS[profile().level],adaptation());
  }
  return '<main class="wrap lesson">'+back('Voltar ao eixo','go','trail')+'<h1>'+number(i)+' '+esc(moduleName(i))+'</h1><span class="eyebrow">Pensamento Computacional</span><div class="tabs" role="tablist">'+[['explain','Explicação'],['video','Vídeo'],['activities','Atividades']].map(([key,text])=>'<button role="tab" aria-selected="'+(key===tab)+'" data-act="lesson-tab" data-val="'+key+'">'+text+'</button>').join('')+'</div>'+content+'<div class="gap20">'+button(tab==='activities'?'Começar exercícios':'Ver atividades','quiz-start',i,'','arrow')+'</div></main>';
}
function quiz() {
  const {i,step,selected,feedback}=page;
  const [example,question,answers,correct,explanation]=MODULES[i].questions[step];
  return '<main class="wrap quiz">'+back('Voltar ao conteúdo','module',i)+'<h1>Atividades — '+number(i)+'</h1><span class="tag">'+icon('target')+' Exercício '+(step+1)+' de 3</span><div class="card question"><span class="tag">PENSE NA SUA ESCOLA</span><p class="quote">'+esc(example)+'</p><fieldset><legend>'+esc(question)+'</legend>'+

  answers.map((answer,j)=>'<label class="radio-row"><input type="radio" name="answer" value="'+j+'"'+(selected===j?' checked':'')+(feedback==='correct'?' disabled':'')+'>'+esc(answer)+'</label>').join('')+'</fieldset></div>'+
  button('Confirmar','quiz-confirm','','','',selected==null||feedback==='correct')+
  (feedback?'<div class="feedback '+(feedback==='wrong'?'bad':'')+'" role="status">'+(feedback==='correct'?'✓ Correto! Veja o gabarito.':'Tente outra resposta.')+'<small>'+esc(feedback==='correct'?explanation:'Releia a situação e escolha outra opção.')+'</small></div>':'<div class="gap20"></div>')+
  (step<2?button('Próximo','quiz-next','','line','arrow',feedback!=='correct'):'')+'</main>';
}
function success() {
  const {i,fresh}=page, m=MODULES[i], all=nextModule()<0;
  return '<main class="success '+(fresh&&state.motion?'fresh':'')+'"><button class="brand" data-go="home">LogicaEdu</button><div class="trophy-wrap"><div class="trophy">'+icon('trophy')+'</div><span class="star">'+icon('star')+'</span><span class="star right">'+icon('star')+'</span></div><h1>'+(all?'Formação concluída!':'Módulo concluído!')+'</h1><p class="muted">Você terminou: '+esc(moduleName(i))+' ('+number(i)+')</p><div class="reward">'+(fresh?'+'+XP_PER_MODULE+' XP conquistados':'Módulo revisado')+'</div><div class="card row medal"><span class="round-icon gold">'+icon('medal')+'</span><div><span class="eyebrow">'+(fresh?'Nova conquista':'Conquista do módulo')+'</span><div>'+esc(m.medal)+'</div></div></div>'+
  button(teacher()?'Baixar plano de aula':'Baixar material de estudo','download-module',i,'line')+
  button(all?'Ver trilha':'Próximo módulo',all?'go':'module',all?'trail':Math.min(i+1,MODULES.length-1),'','arrow')+
  button('Voltar ao eixo','go','trail','plain')+'</main>'+(fresh&&state.motion?'<canvas class="confetti" id="confetti" aria-hidden="true"></canvas>':'');
}
function filterControls(kind) {
  const f=filters[kind];
  return '<div class="filters"><label class="searchbar">'+icon('search')+'<input id="search" type="search" role="searchbox" aria-label="Buscar '+(kind==='explore'?'conteúdo':'recursos')+'" placeholder="Buscar '+(kind==='explore'?'conteúdo':'recursos')+'..." value="'+esc(f.q)+'"></label><div class="filter-row">'+[['axis','Eixo'],['level','Nível'],['format',kind==='explore'?'Formato':'Tipo']].map(([k,label])=>'<button class="tag '+(f[k]!==''?'on':'')+'" data-act="filter" data-val="'+k+'">'+label+' '+icon('down')+'</button>').join('')+'</div>'+modeButtons(f.mode,'filter-mode')+'</div>';
}
function explore() {
  return '<main class="wrap"><span class="eyebrow">Ideias que viram aula</span><h1>Explorar</h1>'+filterControls('explore')+'<div id="results">'+exploreResults()+'</div></main>';
}
function resultsEmpty() {
  return '<div class="card">Nenhum material corresponde aos filtros.</div>';
}
function exploreResults() {
  const f=filters.explore;
  if(!f.q&&f.axis===''&&f.level===''&&!f.format&&!f.mode&&!f.collection) {
    return '<section class="collections"><h2>Coleções em destaque</h2><button class="card gold" data-act="collection" data-val="offline">'+icon('box')+'<div><h3>Sem internet?<br>Sem problema.</h3><span>13 atividades desplugadas</span><span class="caption">Explorar coleção '+icon('arrow')+'</span></div></button><button class="card violet" data-act="collection" data-val="sixth">'+icon('rocket')+'<div><h3>Começar do zero<br>com o 6º ano</h3><span>8 módulos</span><span class="caption">Explorar coleção '+icon('arrow')+'</span></div></button></section><p class="footer-note">Conteúdo para a sua realidade. Dentro e fora da tela.</p>';
  }
  const results=MODULES.map((m,i)=>({m,i})).filter(({m,i})=>
    (f.axis===''||f.axis==='0') && (!f.q || normalize(m.title+' '+m.idea+' '+m.plugged+' '+m.unplugged).includes(normalize(f.q))) &&
    (f.collection!=='sixth'||i<8));
  const mode=f.collection==='offline'?'Desplugada':f.mode;
  const chosenLevel=f.collection==='sixth'?1:f.level===''?profile().level:Number(f.level);
  return '<div class="split gap24"><h2>'+(f.collection==='offline'?'Sem internet?':f.collection==='sixth'?'Começar no 6º ano':'Materiais encontrados')+'</h2><button class="back" data-act="clear-filters">Limpar</button></div><div class="stack gap20">'+(results.length?results.map(({m,i})=>'<button class="card list-item" data-act="material" data-val="'+i+'"><span><strong>'+esc(m.title)+'</strong><br><small class="muted">'+esc(mode||f.format||'Material da formação')+' · '+LEVELS[chosenLevel]+'</small></span>'+icon('right')+'</button>').join(''):resultsEmpty())+'</div>';
}
function normalize(text) {
  return String(text).trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
}
function community() {
  return '<main class="wrap community"><span class="eyebrow">Professores que compartilham</span><h1>Comunidade</h1>'+filterControls('community')+'<div id="results">'+communityResults()+'</div><div class="split publish-launch">'+button('+ Publicar','publish')+'</div><p class="footer-note">Os seus recursos ficam neste aparelho. Abra um recurso para compartilhar.</p></main>';
}
function communityResults() {
  const f=filters.community;
  const results=allResources().filter(r=>(!f.q||normalize(r.title+' '+r.description).includes(normalize(f.q)))&&
    (f.axis===''||f.axis==='0')&&(f.level===''||f.level===String(r.level))&&(!f.format||f.format===r.type)&&(!f.mode||f.mode===r.mode));
  return '<div class="heading">'+icon('star')+'<h2>'+(f.q?'Resultados':'Mais populares esta semana')+'</h2></div><div class="stack">'+(results.length?results.map(resourceCard).join(''):resultsEmpty())+'</div>';
}
function resourceCard(r) {
  const liked=profile().likes.includes(r.id), saved=profile().saved.includes(r.id);
  return '<article class="card resource"><div class="row"><span class="round-icon mini">'+icon('brain')+'</span><h3>'+esc(r.title)+'</h3></div><small class="muted">'+LEVELS[r.level]+' · '+esc(r.type)+'</small><small class="muted">Por: '+esc(r.author)+'</small><button class="back" data-act="resource" data-val="'+esc(r.id)+'">'+esc(r.mode)+' '+icon('right')+'</button><div class="split actions"><button aria-label="'+(liked?'Remover curtida':'Curtir')+'" aria-pressed="'+liked+'" data-act="like" data-val="'+esc(r.id)+'">'+icon('heart')+' '+(liked?'1':'0')+'</button><button class="btn line" data-act="get-resource" data-val="'+esc(r.id)+'">Baixar</button><button aria-label="'+(saved?'Remover dos salvos':'Salvar material')+'" aria-pressed="'+saved+'" data-act="bookmark" data-val="'+esc(r.id)+'">'+icon('bookmark')+(saved?' ✓':'')+'</button></div></article>';
}
const field = (label,content)=>'<label class="field"><span>'+label+'</span>'+content+'</label>';
const types = ['Atividade','Plano de aula','Vídeo','Material de apoio'];
function publish() {
  return '<main class="wrap publish">'+back('Voltar à comunidade','go','community')+'<h1>Publicar recurso</h1><form id="publish-form" class="form-stack">'+
  field('Título do material','<input name="title" value="'+esc(draft.title)+'" placeholder="Cartões de Sequências" required maxlength="80">')+
  field('Tipo de recurso','<select name="type">'+types.map(name=>'<option '+(name===draft.type?'selected':'')+'>'+name+'</option>').join('')+'</select>')+
  field('Eixo da BNCC-C','<select name="axis"><option>Pensamento Computacional</option></select>')+
  field('Nível de ensino','<select name="level">'+levelOptions(Number(draft.level))+'</select>')+
  '<div><span class="small muted">Modalidade</span>'+modeButtons(draft.mode,'publish-mode')+'</div>'+
  field('Descrição breve do material','<textarea name="description" rows="2" maxlength="800" placeholder="Descreva como usar o recurso." required>'+esc(draft.description)+'</textarea>')+
  button(draft.fileName?'Alterar anexo: '+draft.fileName:'+ Anexar arquivo','attach','','line','upload')+
  field('Anexar link','<input type="url" inputmode="url" name="link" value="'+esc(draft.link)+'" placeholder="https://exemplo.com/seu-recurso" maxlength="500">')+
  '<p id="form-error" class="form-error" hidden></p><button type="submit" class="btn fill">Publicar recurso</button></form></main>';
}
function account() {
  const p=profile();
  const avatar=teacher()&&p.name==='Ana Souza'?'<img src="avatar.jpg" alt="">':'<span class="avatar-placeholder">'+esc(p.name.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase())+'</span>';

  return '<main class="wrap account"><h1>Minha Conta</h1><div class="card profile"><div class="row">'+avatar+'<div><h2>'+esc(p.name)+'</h2><span class="muted">'+esc(p.school||(teacher()?'Professor(a)':'Estudante'))+'</span></div></div><button class="tag" data-go="settings">'+LEVELS[p.level]+'</button></div><section class="stats">'+
  [['trophy',completeCount()+'/'+MODULES.length,'Conquistas','xp'],['book',completeCount(),'Módulos','trail'],['flame',streak()+' dias','Sequência','xp']].map(([glyph,value,label,go])=>'<button class="card" data-go="'+go+'"><span class="round-icon mini gold">'+icon(glyph)+'</span><strong>'+value+'</strong><span class="muted">'+label+'</span></button>').join('')+'</section><div class="account-links">'+
  [['folder','Materiais salvos','saved'],['clock','Histórico de acesso','history'],['bell','Notificações','notifications'],['settings','Configurações','settings'],['logout','Sair','signout']].map(([glyph,label,go])=>'<button '+(go==='signout'?'class="danger"':'')+' data-act="'+(go==='signout'?'signout':'go')+'" data-val="'+go+'">'+icon(glyph)+label+icon('right','end')+'</button>').join('')+'</div><small class="muted">LogicaEdu · Aprender para transformar</small></main>';
}
function secondary(title,body,returnTo='account') {
  return '<main class="wrap">'+back(returnTo==='home'?'Voltar ao início':'Voltar à conta','go',returnTo)+'<h1>'+title+'</h1><div class="stack gap24">'+body+'</div></main>';
}
function xp() {
  const count=completeCount();
  return secondary('Conquistas','<div class="card"><div class="split"><h2>'+count*XP_PER_MODULE+' XP</h2><span class="round-icon gold">'+icon('trophy')+'</span></div><p class="gap20">'+(teacher()?'Ganhe 50 XP ao concluir um módulo da sua formação. Seu XP acompanha seus estudos de BNCC e fica no seu perfil docente.':'Ganhe 50 XP ao concluir cada módulo pela primeira vez. Use suas conquistas para acompanhar a prática.')+'</p><small class="muted">Os pontos registram participação. As atividades têm feedback próprio.</small></div><div class="card row"><span class="round-icon gold">'+icon('flame')+'</span><div><strong>'+streak()+' dias seguidos</strong><br><small>Conclua um módulo em dias consecutivos para manter sua sequência.</small></div></div>'+
  (count?Object.keys(profile().completed).map(i=>'<div class="card row"><span class="round-icon mini gold">'+icon('medal')+'</span><span>'+esc(MODULES[i].medal)+'</span></div>').join(''):'<p class="muted">Sua primeira conquista aparece quando você termina um módulo.</p>'),
  page.from==='home'?'home':'account');
}
function settings() {
  return secondary('Configurações','<form id="settings-form" class="form-stack">'+
  field('Nome','<input name="name" required maxlength="60" value="'+esc(profile().name)+'">')+
  field(teacher()?'Escola':'Escola (opcional)','<input name="school" maxlength="80" value="'+esc(profile().school)+'">')+
  field('Perfil','<select name="role"><option value="teacher" '+(teacher()?'selected':'')+'>Professor(a)</option><option value="student" '+(!teacher()?'selected':'')+'>Estudante</option></select>')+
  field('Nível de ensino','<select name="level">'+levelOptions(profile().level)+'</select>')+
  '<label class="card radio-row"><input type="checkbox" name="sound" '+(state.sound?'checked':'')+'> Som de conclusão</label><label class="card radio-row"><input type="checkbox" name="motion" '+(state.motion?'checked':'')+'> Animação e confetes</label><button class="btn fill" type="submit">Salvar configurações</button></form>'+
  button('Referência da BNCC no MEC','open-link',MEC,'line'));
}
function saved() {
  const resources=profile().saved.map(resourceById).filter(Boolean);
  return secondary('Materiais salvos',resources.length?resources.map(resourceCard).join(''):'<div class="card">Os recursos que você salvar na Comunidade aparecem aqui.</div>'+button('Ver comunidade','go','community','','arrow'));
}
function history() {
  return secondary('Histórico de acesso',profile().history.length?profile().history.slice().reverse().map(({i,at})=>'<button class="card list-item" data-act="module" data-val="'+i+'"><span><strong>'+number(i)+' '+esc(moduleName(i))+'</strong><br><small class="muted">'+new Date(at).toLocaleString('pt-BR')+'</small></span>'+icon('right')+'</button>').join(''):'<div class="card">Os módulos que você abrir aparecem aqui.</div>');
}
function notifications() {
  return secondary('Notificações',completeCount()?Object.entries(profile().completed).sort((a,b)=>b[1]-a[1]).map(([i,at])=>'<div class="card row"><span class="round-icon mini gold">'+icon('bell')+'</span><div><strong>'+esc(moduleName(i))+' concluído</strong><br><small class="muted">+'+XP_PER_MODULE+' XP · '+new Date(at).toLocaleDateString('pt-BR')+'</small></div></div>').join(''):'<div class="card">As suas conquistas recentes aparecerão aqui.</div>');
}
const pages = {welcome,home,axes,trail,lesson,quiz,success,explore,community,publish,account,xp,settings,saved,history,notifications};
function render(keepScroll=false) {
  stopVideo();
  cancelAnimationFrame(confettiAnimation);
  const offset=window.scrollY;
  app.innerHTML='<div class="app-shell">'+(page.name==='welcome'||page.name==='success'?'':header())+pages[page.name]()+nav()+'</div>';
  window.scrollTo(0,keepScroll?offset:0);
  if(page.name==='lesson'&&page.tab==='video') updateVideo(0);
}
function go(name,props={}) {
  if(!Object.hasOwn(pages,name))return;
  if(!state.started&&name==='home')name='welcome';
  if(name==='trail'&&!profile().axis)name='axes';
  if(sheet.open)sheet.close();
  page={name,...props};
  render();
}
function openSheet(title,body) {
  if(sheet.open)sheet.close();
  sheet.innerHTML='<h2>'+esc(title)+'</h2>'+body+'<div class="gap20">'+button('Fechar','close-sheet','','plain')+'</div>';
  sheet.showModal();
}
function unlocked(i) {
  if(isAvailable(i))return true;
  toast(profile().axis?'Conclua o módulo anterior para avançar.':'Escolha o eixo Pensamento Computacional primeiro.');
  return false;
}
function openModule(i) {
  if(!unlocked(i))return;
  const h=profile().history.filter(item=>item.i!==i);
  h.push({i,at:Date.now()});
  profile().history=h.slice(-30);
  save();
  go('lesson',{i});
}
function startQuiz(i) {
  if(!unlocked(i))return;
  const step=profile().attempts[i] || 0;
  go('quiz',{i,step,selected:null,feedback:''});
}
function finishModule(i) {
  const fresh=!profile().completed[i];
  delete profile().attempts[i];
  if(fresh)profile().completed[i]=Date.now();
  save();
  go('success',{i,fresh});
  if(fresh&&state.sound) {
    if(native)native.celebrate();
    else new Audio('celebrate.wav').play().catch(()=>{});
  }
  if(fresh&&state.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches) confetti();
}
function confetti() {
  const canvas=document.getElementById('confetti'), c=canvas.getContext('2d');
  const w=innerWidth, h=innerHeight, ratio=Math.min(devicePixelRatio,2);
  canvas.width=w*ratio;
  canvas.height=h*ratio;
  c.scale(ratio,ratio);
  const trophy=document.querySelector('.trophy').getBoundingClientRect();
  const palette=['#f6ca40','#493d99','#37c88c','#ee7b93','#69b7ec','#a092e6'];
  const particles=Array.from({length:104},(_,i)=>{
    const angle=Math.PI*(1.13+Math.random()*.74), speed=180+Math.random()*310;
    return {
      x:trophy.left+trophy.width/2, y:trophy.top+trophy.height/2,
      vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed,
      color:palette[i%palette.length], spin:(Math.random()-.5)*16, size:4+Math.random()*7,
      circle:i%5===0, rotation:Math.random()*Math.PI
    };
  });
  const start=performance.now();
  function frame(now) {
    const dt=(now-start)/1000;
    c.clearRect(0,0,w,h);
    c.globalAlpha=Math.max(0,1-Math.max(0,dt-1.3)/.9);
    for(const p of particles) {
      c.save();
      c.translate(p.x+p.vx*dt,p.y+p.vy*dt+235*dt*dt);
      c.rotate(p.rotation+p.spin*dt);
      c.fillStyle=p.color;
      if(p.circle){c.beginPath();c.arc(0,0,p.size*.48,0,Math.PI*2);c.fill();}
      else c.fillRect(-p.size/2,-p.size/3,p.size,p.size*.64);
      c.restore();
    }
    if(dt<2.25) confettiAnimation=requestAnimationFrame(frame);
    else canvas.remove();
  }
  confettiAnimation=requestAnimationFrame(frame);
}




let videoTime=0;
function stopVideo() {
  clearInterval(videoTimer);
  videoTimer=null;
}
function updateVideo(time) {
  const display=document.getElementById('video-stage');
  if(!display)return;
  videoTime=time;
  const m=MODULES[page.i];
  const scenes=[['brain','A ideia',m.idea],['chat','Um exemplo',m.example],['check','Como aplicar',m.concept]];
  const index=Math.min(2,Math.floor(time/8));
  if(display.dataset.scene!==String(index)) {
    display.dataset.scene=String(index);
    const [glyph,title,copy]=scenes[index];
    display.innerHTML=icon(glyph)+'<h2>'+title+'</h2><p>'+esc(copy)+'</p>';
  }
  document.getElementById('video-progress').value=time;
}
function toggleVideo() {
  const button=document.querySelector('[data-act="video-play"]');
  if(videoTimer){
    stopVideo();
    button.innerHTML=icon('play');
    button.setAttribute('aria-label','Reproduzir miniaula');
    return;
  }
  if(videoTime>=24) updateVideo(0);
  button.innerHTML=icon('pause');
  button.setAttribute('aria-label','Pausar miniaula');
  videoTimer=setInterval(()=>{
    updateVideo(videoTime+1);
    if(videoTime>=24)toggleVideo();
  },1000);
}
function selectAxis(i) {
  if(i!==0) {
    openSheet(AXES[i][0],'<p>A formação disponível é Pensamento Computacional. Este eixo está bloqueado.</p>');
    return;
  }
  if(profile().axis) {
    go('trail');
    return;
  }
  openSheet('Escolher este eixo?','<p>Sua trilha de formação será <strong>Pensamento Computacional</strong>. Os demais eixos ficam bloqueados nesta edição.</p>'+button('Confirmar eixo','confirm-axis'));
}
function plan(i,level=profile().level) {
  const m=MODULES[i];
  const format=teacher()?'Plano de aula':'Material de estudo';
  savePdf(format+' - '+moduleName(i),[
    ['Formação em BNCC de Computação', 'Pensamento Computacional · Módulo '+number(i)+' · '+LEVELS[level]],
    [teacher()?'Objetivo de aprendizagem':'O que você vai praticar',m.evidence],
    ['Conceito',m.idea+' '+m.concept],
    ['Disparador · 5 min',m.example+' '+m.why],
    ['Prática plugada · 20 min',m.plugged],
    ['Prática desplugada · 20 min',m.unplugged],
    ['Fechamento · 10 min','Compare duas respostas e peça uma justificativa. Registre uma melhoria para a próxima aula.'],
    ['Verificação',m.evidence+' '+m.questions[0][1]+' Gabarito: '+m.questions[0][2][m.questions[0][3]]+'.'],
    ['Referência',MEC]
  ]);
}
function savePdf(title,sections) {
  if(native) native.savePdf(title,JSON.stringify(sections));
  else toast('O PDF pode ser salvo no aplicativo Android.');
}
function showMaterial(i) {
  const m=MODULES[i], f=filters.explore;
  const level=f.collection==='sixth'?1:f.level===''?profile().level:Number(f.level);
  openSheet(m.title,
    '<p>'+esc(m.idea)+'</p><p>'+esc(f.mode==='Plugada'?m.plugged:f.mode==='Desplugada'||f.collection==='offline'?m.unplugged:m.example)+'</p>'+
    button('Baixar material em PDF','material-plan',i+'|'+level,'line','download')+
    '<div class="gap20">'+button(isAvailable(i)?'Abrir módulo':'Ver trilha',isAvailable(i)?'module':'axis',isAvailable(i)?i:0)+'</div>');
}
function showResource(id) {
  const r=resourceById(id);
  if(!r)return;
  openSheet(r.title,'<p>'+esc(r.description)+'</p><p>'+LEVELS[r.level]+' · '+esc(r.mode)+'</p>'+
    button('Baixar recurso','get-resource',id,'line','download')+
    '<div class="gap20">'+button('Compartilhar','share-resource',id,'line','share')+'</div>');
}
function downloadResource(r) {
  if(!r)return;
  if(r.attachment&&native) { native.copyAttachment(r.attachment,r.fileName,r.mime); return; }
  if(r.link) { openLink(r.link); return; }
  if(Number.isInteger(r.module)) { plan(r.module,r.level); return; }
  savePdf(r.title,[['Descrição',r.description],['Nível e modalidade',LEVELS[r.level]+' · '+r.mode],['Autor',r.author]]);
}
function openLink(link) {
  let url;
  try { url=new URL(link); } catch { toast('Endereço indisponível.'); return; }
  if(url.protocol!=='https:'&&url.protocol!=='http:') {toast('Use um endereço http ou https.');return;}
  if(native)native.openLink(url.href);
  else window.open(url.href,'_blank','noopener,noreferrer');
}
function toggleItem(list,id) {
  const index=list.indexOf(id);
  if(index<0)list.push(id);
  else list.splice(index,1);
  save();
}
function filterDialog(key) {
  const kind=page.name, f=filters[kind];
  const list={
    axis:AXES.map(([name],i)=>[String(i),name]),
    level:LEVELS.map((level,i)=>[String(i),level]),
    format:(kind==='explore'?['Plano de aula','Atividade','Material de apoio']:types).map(name=>[name,name])
  }[key];
  openSheet({axis:'Eixo',level:'Nível de ensino',format:'Formato'}[key],'<div class="sheet-options">'+[['','Todos'],...list].map(([value,text])=>'<button aria-pressed="'+(f[key]===value)+'" data-act="filter-choice" data-val="'+esc(key+'|'+value)+'">'+text+'</button>').join('')+'</div>');
}
function updateDraft() {
  const form=document.getElementById('publish-form');
  if(form)Object.assign(draft,Object.fromEntries(new FormData(form)));
}
window.nativeAttachment = (key,name,mime) => {
  if(page.name!=='publish')return;
  updateDraft();
  Object.assign(draft,{attachment:key,fileName:name,mime});
  render(true);
};
function startPublish() {
  draft={title:'',description:'',link:'',attachment:'',fileName:'',level:profile().level,type:'Atividade',mode:'Plugada'};
  go('publish');
}
function act(action,value) {
  switch(action) {
    case 'go': go(value); break;
    case 'close-sheet': sheet.close(); break;
    case 'start': state.started=true; save(); go('home'); break;
    case 'switch-role': state.role=teacher()?'student':'teacher'; save(); render(true); break;
    case 'axis': selectAxis(Number(value)); break;
    case 'confirm-axis': profile().axis=true; save(); go('trail'); break;
    case 'resume': if(!profile().axis) go('axes'); else if(nextModule()<0)go('trail'); else openModule(nextModule()); break;
    case 'module': openModule(Number(value)); break;
    case 'lesson-tab': go('lesson',{i:page.i,tab:value}); break;
    case 'quiz-start': startQuiz(Number(value)); break;
    case 'quiz-confirm': {
      if(page.name!=='quiz'||page.selected==null||page.feedback==='correct')break;
      const correct=MODULES[page.i].questions[page.step][3]===page.selected;
      if(correct&&page.step===2) { finishModule(page.i); break; }
      page.feedback=correct?'correct':'wrong';
      render(true);
      break;
    }
    case 'quiz-next':
      if(page.name!=='quiz'||page.feedback!=='correct'||page.step>=2)break;
      profile().attempts[page.i]=page.step+1; save();
      go('quiz',{i:page.i,step:page.step+1,selected:null,feedback:''});
      break;
    case 'video-play': toggleVideo(); break;
    case 'video-next': updateVideo(Math.min(24,Math.floor(videoTime/8+1)*8)); break;
    case 'download-module': plan(Number(value)); break;
    case 'material-plan': { const [m,l]=value.split('|').map(Number); plan(m,l); break; }
    case 'filter': filterDialog(value); break;
    case 'filter-choice': {
      const [key,chosen]=value.split('|'); filters[page.name][key]=chosen;
      sheet.close(); render(true); break;
    }
    case 'filter-mode': {
      const f=filters[page.name]; f.mode=f.mode===value?'':value; render(true); break;
    }
    case 'collection': filters.explore.collection=value; render(); break;
    case 'clear-filters': Object.keys(filters[page.name]).forEach(key=>filters[page.name][key]=''); render(); break;
    case 'material': showMaterial(Number(value)); break;
    case 'resource': showResource(value); break;
    case 'bookmark': {
      toggleItem(profile().saved,value);
      toast(profile().saved.includes(value)?'Material salvo.':'Material removido dos salvos.');
      render(true);
      break;
    }
    case 'like': toggleItem(profile().likes,value); render(true); break;
    case 'get-resource': downloadResource(resourceById(value)); break;
    case 'share-resource': {
      const r=resourceById(value);
      if(!r)break;
      const message=r.title+'\n'+r.description+(r.link?'\n'+r.link:'');
      if(native)native.shareResource(message,r.attachment||'',r.mime||'');
      else if(navigator.share) navigator.share({title:r.title,text:message}).catch(()=>{});
      break;
    }
    case 'open-link': openLink(value); break;
    case 'publish': startPublish(); break;
    case 'publish-mode': updateDraft(); draft.mode=value; render(true); break;
    case 'attach': updateDraft(); if(native)native.pickAttachment(); else toast('O seletor de arquivos está disponível no Android.'); break;

    case 'signout': openSheet('Sair do perfil?','<p>Seu progresso fica salvo neste aparelho.</p>'+button('Sair','confirm-signout')); break;
    case 'confirm-signout': state.started=false; save(); go('welcome'); break;
  }
}
document.addEventListener('click',event=>{
  const control=event.target.closest('button[data-go],button[data-act]');
  if(!control||control.disabled)return;
  if(control.dataset.go)go(control.dataset.go,{from:page.name});
  else act(control.dataset.act, control.dataset.val||'');
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.id==='search') {
    filters[page.name].q=input.value;
    document.getElementById('results').innerHTML=page.name==='explore'?exploreResults():communityResults();
  } else if(input.id==='video-progress') updateVideo(Number(input.value));
});
document.addEventListener('change',event=>{
  const input=event.target;
  if(input.name==='answer') {
    page.selected=Number(input.value);
    page.feedback='';
    const confirm=document.querySelector('[data-act="quiz-confirm"]');
    confirm.disabled=false;
    document.querySelector('.feedback.bad')?.remove();
  } else if(input.id==='trail-level'||input.name==='onboarding-level') {
    profile().level=Number(input.value); save();
  }
});
document.addEventListener('submit',event=>{
  const form=event.target;
  if(form.id==='settings-form') {
    event.preventDefault();
    const fields=new FormData(form);
    profile().name=String(fields.get('name')).trim()||defaultProfile(state.role).name;
    profile().school=String(fields.get('school')).trim();
    profile().level=Number(fields.get('level'));
    state.sound=fields.has('sound');
    state.motion=fields.has('motion');
    state.role=fields.get('role')==='student'?'student':'teacher';
    save();
    go('account');
    toast('Configurações salvas.');
  } else if(form.id==='publish-form') {
    event.preventDefault();
    updateDraft();
    if(!draft.title.trim()||!draft.description.trim()||(draft.link&&!/^https?:\/\//i.test(draft.link))) {
      const error=document.getElementById('form-error');
      error.textContent='Preencha título e descrição. Para anexar um link, use http ou https.';
      error.hidden=false;
      return;
    }
    state.posts.push({
      id:'local-'+Date.now(), title:draft.title.trim(), description:draft.description.trim(),
      link:draft.link.trim(), attachment:draft.attachment, fileName:draft.fileName, mime:draft.mime,
      author:profile().name, level:Number(draft.level), type:draft.type, mode:draft.mode
    });
    filters.community={q:'',axis:'',level:'',format:'',mode:''};
    save();
    go('community');
    toast('Recurso adicionado à comunidade deste aparelho.');
  }
});
window.androidBack=()=>{
  if(sheet.open){sheet.close();return;}
  if(page.name==='quiz'){go('lesson',{i:page.i});return;}
  if(page.name==='lesson'||page.name==='success'){go('trail');return;}
  if(page.name==='trail'){go('axes');return;}
  if(page.name==='publish'){go('community');return;}
  if(['settings','saved','history','notifications','xp'].includes(page.name)){go(page.from==='home'?'home':'account');return;}
  if(page.name==='home'||page.name==='welcome'){if(native)native.leave();return;}
  go('home');
};
render();


