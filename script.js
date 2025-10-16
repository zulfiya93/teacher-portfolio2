
const state = {
  lang: 'ru',
  tab: 'Все',
  query: ''
};

const i18n = {
  ru: {
    nav_about: 'О педагоге',
    nav_achievements: 'Достижения',
    nav_media: 'Медиа & Проекты',
    nav_docs: 'Документы',
    nav_contacts: 'Контакты',
    btn_docs: 'Документы',
    about_title: 'О педагоге',
    about_desc: 'Краткое резюме и специализация',
    achievements_title: 'Достижения',
    achievements_desc: 'Таймлайн ключевых результатов и наград',
    media_title: 'Медиа и проекты',
    media_desc: 'Категории, поиск и карточки работ',
    docs_title: 'Документы',
    docs_desc: 'Методички, силлабусы, сертификаты',
    contacts_title: 'Контакты',
    contacts_desc: 'Как связаться и соцсети',
    search_placeholder: 'Поиск по проектам и медиа...',
    categories: ['Все','Медиа','Проекты']
  },
  kz: {
    nav_about: 'Педагог туралы',
    nav_achievements: 'Жетістіктер',
    nav_media: 'Медиа & Жобалар',
    nav_docs: 'Құжаттар',
    nav_contacts: 'Байланыс',
    btn_docs: 'Құжаттар',
    about_title: 'Педагог туралы',
    about_desc: 'Қысқаша түйіндеме және мамандану',
    achievements_title: 'Жетістіктер',
    achievements_desc: 'Негізгі нәтижелер мен марапаттар таймлайны',
    media_title: 'Медиа және жобалар',
    media_desc: 'Санаттар, іздеу және карточкалар',
    docs_title: 'Құжаттар',
    docs_desc: 'Әдістемелік материалдар, силлабустар, сертификаттар',
    contacts_title: 'Байланыс',
    contacts_desc: 'Қалай байланысуға болады және әлеуметтік желілер',
    search_placeholder: 'Медиа мен жобалар бойынша іздеу...',
    categories: ['Барлығы','Медиа','Жобалар']
  }
};

const profile = {
  name: 'Исагалиева Зульфия Асхатқызы',
  title_ru: 'Преподаватель ИТ / Методист',
  title_kz: 'IT пәнінің оқытушысы / Әдіскер',
  location_ru: 'Казахстан, Маңғыстау',
  location_kz: 'Қазақстан, Маңғыстау',
  email: 'zulfiya@example.com',
  phone: '+7 700 000 00 00',
  photo: 'assets/teacher.svg',
  about_ru: 'Педагог с 10+ летним опытом. Готовлю студентов к WorldSkills/TurkicSkills, разрабатываю учебные программы по C#, SQL, ИИ и цифровой грамотности. Интересы: EdTech, генеративный ИИ, цифровая трансформация колледжа.',
  about_kz: '10+ жыл тәжірибесі бар педагог. WorldSkills/TurkicSkills чемпионаттарына студенттер дайындаймын, C#, SQL, ЖИ және цифрлық сауат бойынша оқу бағдарламаларын әзірлеймін. Қызығушылықтар: EdTech, генеративті ЖИ, колледждің цифрлық трансформациясы.',
  tags: ['ИТ-педагог','Методист','WorldSkills','EdTech','AI'],
  logo: 'assets/logo.svg'
};

const achievements = [
  { year: 2025, title_ru: 'Главный эксперт регионального чемпионата ITSSB', title_kz: 'ITSSB өңірлік чемпионатының бас сарапшысы', desc_ru: 'Организация площадки, разработка и валидация ведомостей оценки, обучение экспертов.', desc_kz: 'Платформаны ұйымдастыру, бағалау парақтарын әзірлеу және валидациялау, сарапшыларды оқыту.', link: '#' },
  { year: 2024, title_ru: 'Победа студента в компетенции IT Solutions for Business', title_kz: 'Студенттің IT Solutions for Business құзыретінде жеңісі', desc_ru: '1 место в области, проект — CRM для колледжа (C# + SQL).', desc_kz: 'Аймақ бойынша 1 орын, жоба — колледжге арналған CRM (C# + SQL).', link: '#' },
  { year: 2023, title_ru: 'Сертификат педагога-исследователя', title_kz: 'Зерттеуші-педагог сертификаты', desc_ru: 'Методика смешанного обучения (SAMR + LLM инструменты).', desc_kz: 'Аралас оқыту әдістемесі (SAMR + LLM құралдары).', link: '#' }
];

const assets = [
  { id:1, cat_ru:'Медиа', cat_kz:'Медиа', title_ru:'Видеоурок: Основы SQL', title_kz:'Бейнесабақ: SQL негіздері', desc_ru:'15 минут, SELECT/JOIN/GROUP BY.', desc_kz:'15 минут, SELECT/JOIN/GROUP BY.', thumb:'assets/thumb.svg', url:'#', meta:['Видео','Учебные материалы'] },
  { id:2, cat_ru:'Проекты', cat_kz:'Жобалар', title_ru:'Мобильное приложение для библиотеки', title_kz:'Кітапханаға арналған мобильді қосымша', desc_ru:'React Native + Firebase. Учёт книг и выдача.', desc_kz:'React Native + Firebase. Кітап есебі және беру.', thumb:'assets/thumb.svg', url:'#', meta:['Кейс','Студенческий проект'] },
  { id:3, cat_ru:'Медиа', cat_kz:'Медиа', title_ru:'Фоторепортаж: Хакатон колледжа', title_kz:'Фоторепортаж: Колледж хакатоны', desc_ru:'Организация и менторство 12 команд.', desc_kz:'12 команданы ұйымдастыру және менторинг.', thumb:'assets/thumb.svg', url:'#', meta:['Фото','Событие'] }
];

const documents = [
  { id:101, title_ru:'Рабочая программа: «Жасанды интеллект негіздері» (36 сағ)', title_kz:'Жұмыс бағдарламасы: «Жасанды интеллект негіздері» (36 сағ)', type_ru:'Методический материал', type_kz:'Әдістемелік материал', url:'#' },
  { id:102, title_ru:'Силлабус C#/.NET (2025)', title_kz:'Силлабус C#/.NET (2025)', type_ru:'Силлабус', type_kz:'Силлабус', url:'#' },
  { id:103, title_ru:'Сертификат: Педагог-исследователь', title_kz:'Сертификат: Зерттеуші-педагог', type_ru:'Сертификат', type_kz:'Сертификат', url:'#' }
];

function qs(sel){return document.querySelector(sel)}
function qsa(sel){return Array.from(document.querySelectorAll(sel))}

function setLang(lang){
  state.lang = lang;
  qsa('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    el.textContent = i18n[lang][key];
  });
  // profile
  qs('#profile-title').textContent = (lang==='ru'?profile.title_ru:profile.title_kz);
  qs('#profile-location').textContent = (lang==='ru'?profile.location_ru:profile.location_kz);
  qs('#about-text').textContent = (lang==='ru'?profile.about_ru:profile.about_kz);
  // nav active
  qsa('.lang-toggle button').forEach(btn=>btn.classList.toggle('active', btn.dataset.lang===lang));
  // categories
  renderCategories();
  renderAssets();
  renderAchievements();
  renderDocuments();
}

function renderProfile(){
  qs('#teacher-name').textContent = profile.name;
  qs('#profile-photo').src = profile.photo;
  qs('#college-logo').src = profile.logo;
  qs('#email').textContent = profile.email;
  qs('#email').href = 'mailto:'+profile.email;
  qs('#phone').textContent = profile.phone;
  qs('#phone').href = 'tel:'+profile.phone;
  setLang(state.lang);
}

function renderAchievements(){
  const box = qs('#achievements-list');
  box.innerHTML = '';
  achievements.forEach(a=>{
    const li = document.createElement('div');
    li.className = 'timeline-item';
    li.setAttribute('data-year', a.year);
    const h = (state.lang==='ru'?a.title_ru:a.title_kz);
    const d = (state.lang==='ru'?a.desc_ru:a.desc_kz);
    li.innerHTML = `<div class="card"><div style="display:flex;align-items:center;gap:8px"><strong>${h}</strong><span class="badge">${a.year}</span></div><p class="small" style="margin:6px 0 0 0">${d}</p>${a.link?`<div style="margin-top:8px"><a href="${a.link}" target="_blank">Ссылка</a></div>`:''}</div>`;
    box.appendChild(li);
  });
}

function renderCategories(){
  const wrap = qs('#categories');
  wrap.innerHTML='';
  const list = i18n[state.lang].categories;
  list.forEach(c=>{
    const btn = document.createElement('button');
    btn.className = 'btn chip';
    btn.textContent = c;
    btn.addEventListener('click', ()=>{ state.tab=c; renderAssets(); });
    if(state.tab === c){ btn.style.background = '#2563eb'; btn.style.color='#fff'; }
    wrap.appendChild(btn);
  });
}

function normalizeCat(asset){
  return state.lang==='ru' ? asset.cat_ru : asset.cat_kz;
}

function renderAssets(){
  const grid = qs('#assets');
  const q = qs('#search').value.trim().toLowerCase();
  const all = assets.filter(a=>{
    const byCat = state.tab === (state.lang==='ru'?'Все':'Барлығы') || normalizeCat(a)===state.tab;
    const title = (state.lang==='ru'?a.title_ru:a.title_kz).toLowerCase();
    const desc  = (state.lang==='ru'?a.desc_ru:a.desc_kz).toLowerCase();
    const meta  = a.meta.join(' ').toLowerCase();
    const byQuery = !q || title.includes(q) || desc.includes(q) || meta.includes(q);
    return byCat && byQuery;
  });
  grid.innerHTML = '';
  all.forEach(a=>{
    const card = document.createElement('a');
    card.href = a.url; card.target = '_blank'; card.className='asset';
    const title = (state.lang==='ru'?a.title_ru:a.title_kz);
    const desc  = (state.lang==='ru'?a.desc_ru:a.desc_kz);
    const cat   = normalizeCat(a);
    card.innerHTML = `<img src="${a.thumb}" alt="${title}"><div class="content"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><strong>${title}</strong><span class="badge">${cat}</span></div><p class="small">${desc}</p><div class="kv">${a.meta.map(m=>`<span class="badge">${m}</span>`).join('')}</div></div>`;
    grid.appendChild(card);
  });
  if(all.length===0){
    grid.innerHTML = `<p class="small">Ничего не найдено. Попробуйте другую категорию или запрос.</p>`;
  }
}

function renderDocuments(){
  const grid = qs('#docs-list');
  grid.innerHTML = '';
  documents.forEach(d=>{
    const title = (state.lang==='ru'?d.title_ru:d.title_kz);
    const typ = (state.lang==='ru'?d.type_ru:d.type_kz);
    const a = document.createElement('a');
    a.href = d.url; a.target = '_blank'; a.className='doc';
    a.innerHTML = `<div class="badge">PDF</div><div><div><strong>${title}</strong></div><div class="small">${typ}</div></div>`;
    grid.appendChild(a);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  // events
  document.querySelectorAll('.lang-toggle button').forEach(btn=>{
    btn.addEventListener('click', ()=> setLang(btn.dataset.lang));
  });
  document.querySelector('#search').addEventListener('input', ()=> renderAssets());
  renderProfile();
  renderAssets();
});
