import { TOVARY } from './ceny.js?v=436e6864';
import { rub, summa, tekst, ssylka } from './zakaz.js?v=436e6864';

const $ = (s, o = document) => o.querySelector(s);
const korzina = { 35: 0, 70: 1, 1000: 0 };
const gorod = $('#gorod'), knopka = $('#otpravit'), lenta = $('.lenta');

function pokazat() {
  for (const t of TOVARY) {
    const el = $(`[data-tovar="${t.id}"]`);
    $('output', el).textContent = korzina[t.id];
    $('[data-d="-1"]', el).disabled = korzina[t.id] === 0;
    $('[data-d="1"]', el).disabled = korzina[t.id] >= 99;
  }
  const s = summa(korzina), pusto = s === 0;
  document.querySelectorAll('[data-summa]').forEach(e => { e.textContent = rub(s); });
  knopka.setAttribute('aria-disabled', pusto);
  knopka.textContent = pusto ? 'Выберите пачку на полке' : 'Отправить заказ в WhatsApp';
  if (pusto) knopka.removeAttribute('href'); else knopka.href = ssylka(tekst(korzina, gorod.value));
  polosa();
}
document.querySelectorAll('[data-tovar]').forEach(el => el.addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const id = el.dataset.tovar;
  korzina[id] = Math.min(99, Math.max(0, korzina[id] + Number(b.dataset.d)));
  pokazat();
}));
gorod.addEventListener('input', pokazat);
knopka.addEventListener('click', pokazat);           // подстановка с клавиатуры iPhone не всегда даёт input
gorod.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pokazat(); if (knopka.href) knopka.click(); } });

// Полоска заказа на телефоне: видна, когда первый экран и полка ушли
const vidno = new Set();
function polosa() { lenta.classList.toggle('vidna', vidno.size === 0 && summa(korzina) > 0); }
const gl = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vidno.add(e.target) : vidno.delete(e.target)); polosa(); });
[$('.geroj'), $('#ceny'), $('.proba')].forEach(e => { vidno.add(e); gl.observe(e); });

// Клипы играют только на экране
const tiho = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!tiho) {
  const kl = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });
  document.querySelectorAll('video').forEach(v => kl.observe(v));
}
pokazat();
