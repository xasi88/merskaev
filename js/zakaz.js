import { TELEFON, TOVARY } from './ceny.js?v=931372e3';

export const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ₽';
export const summa = k => TOVARY.reduce((s, t) => s + t.cena * (k[t.id] || 0), 0);

export function tekst(k, gorod) {
  const stroki = TOVARY.filter(t => k[t.id] > 0).map(t => `${t.nazvanie} x ${k[t.id]} = ${rub(t.cena * k[t.id])}`);
  const g = (gorod || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  return ['Здравствуйте! Хочу заказать сушёную говядину MERSKAEV.', '', ...stroki, `Итого: ${rub(summa(k))}`,
    g ? `Город: ${g}` : '', 'Подскажите, пожалуйста, по доставке.'].filter((s, i) => s || i === 1).join('\n').replace(/ /g, ' ');
}
export const ssylka = t => `https://wa.me/${TELEFON}?text=${encodeURIComponent(t)}`;
