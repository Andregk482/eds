(function(){var t;try{t=localStorage.getItem('edspy-t')}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
document.documentElement.setAttribute('data-theme',t)})();

const $ = s => document.querySelector(s), ic = n => `<svg class="i"><use href="#${n}"/></svg>`;
const nav = [['home', 'Início'], ['book', 'Meus Cursos'], ['trophy', 'Desafios'], ['chart', 'Ranking'], ['shield', 'Conquistas'], ['box', 'Projetos'], ['brain', 'IA Tutor', 1], ['users', 'Comunidade'], ['user', 'Perfil', 1], ['gear', 'Configurações'], ['out', 'Sair']];
$('#nv').innerHTML = nav.map((n, i) => `<button class="${i ? '' : 'on'} ${n[2] ? 'dk' : ''}" title="${n[1]}">${ic(n[0])}<span class="lb">${n[1]}</span></button>`).join('');
$('#bn').innerHTML = [['home', 'Início'], ['book', 'Cursos'], ['chart', 'Ranking'], ['trophy', 'Conquistas'], ['user', 'Perfil']].map((n, i) => `<button class="${i ? '' : 'on'}">${ic(n[0])}${n[1]}</button>`).join('');
const tr = [['code', 'Programação do Zero', 'Iniciante', '#14c9a0', 60], ['lap', 'Desenvolvimento Full Stack', 'Intermediário', '#1b7bff', 40], ['srv', 'Redes e Servidores', 'Avançado', '#8a4dff', 25], ['brain', 'Inteligência Artificial', 'Especialista', '#ff9a1f', 50]];
$('#tr').innerHTML = tr.map(t => `<div class="tr" style="--c:${t[3]}"><span class="ok">${ic('chk')}</span>${ic(t[0])}<h4>${t[1]}</h4><div class="ft"><span class="tg">${t[2]}</span><span class="go">${ic('arr')}</span></div><i class="pb" style="--w:${t[4]}%"></i></div>`).join('');
$('#bars').innerHTML = Array.from({length: 14}, (_, k) => `<i class="${k > 11 ? 'o' : ''}" style="--k:${k};height:${28 + k * 5}%"></i>`).join('');
document.addEventListener('click', e => {const b = e.target.closest('#nv button,#bn button'); if (!b) return; b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on')});
$('#th').onclick = () => {const r = document.documentElement, t = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = t; try {localStorage.setItem('edspy-t', t)} catch (e) { } };
(function () {const el = $('#xpn'), t0 = performance.now(); (function f(t) {const p = Math.min((t - t0) / 1600, 1), v = Math.round(2450 * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('pt-BR'); if (p < 1) requestAnimationFrame(f)})(t0)})();