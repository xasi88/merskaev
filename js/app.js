import { TOVARY } from './ceny.js?v=931372e3';
import { rub, summa, tekst, ssylka } from './zakaz.js?v=931372e3';

const $ = (s, o = document) => o.querySelector(s);
const korzina = Object.fromEntries(TOVARY.map(t => [t.id, 0]));
const gorod = $('#gorod'), knopka = $('#otpravit'), lenta = $('.lenta'), spisok = $('[data-spisok]');
const pusto = spisok.innerHTML;

function pokazat() {
  for (const t of TOVARY) {
    const el = $(`[data-tovar="${t.id}"]`), n = korzina[t.id];
    $('output', el).textContent = n;
    $('.dobavit', el).hidden = n > 0;
    $('.schet', el).hidden = n === 0;
    $('.schet [data-d="1"]', el).disabled = n >= 99;
  }
  const s = summa(korzina);
  spisok.innerHTML = TOVARY.filter(t => korzina[t.id]).map(t =>
    `<li><span>${t.nazvanie} × ${korzina[t.id]}</span><b class="num">${rub(t.cena * korzina[t.id])}</b></li>`).join('') || pusto;
  document.querySelectorAll('[data-summa]').forEach(e => { e.textContent = rub(s); });
  knopka.setAttribute('aria-disabled', s === 0);
  if (s) knopka.href = ssylka(tekst(korzina, gorod.value)); else knopka.removeAttribute('href');
  polosa();
}
document.querySelectorAll('[data-tovar]').forEach(el => el.addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const id = el.dataset.tovar, bylo = korzina[id];
  korzina[id] = Math.min(99, Math.max(0, bylo + Number(b.dataset.d)));
  pokazat();
  // нажатая кнопка спряталась: фокус переходит на ту, что встала на её место
  if (!bylo) $('.schet [data-d="1"]', el).focus({ preventScroll: true });
  else if (!korzina[id]) $('.dobavit', el).focus({ preventScroll: true });
}));
gorod.addEventListener('input', pokazat);
knopka.addEventListener('click', pokazat);           // подстановка с клавиатуры iPhone не всегда даёт input
gorod.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); gorod.blur(); } });

// Полоска с суммой на телефоне: видна, пока кнопка заказа за экраном
let knopkaVidna = true;
function polosa() {
  const da = !knopkaVidna && summa(korzina) > 0;
  lenta.classList.toggle('vidna', da); lenta.inert = !da;
}
new IntersectionObserver(([e]) => { knopkaVidna = e.isIntersecting; polosa(); }).observe(knopka);
pokazat();
