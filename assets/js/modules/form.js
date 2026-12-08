// Formularz wyceny: walidacja po polsku, podsumowanie błędów, stan wysłany (makieta).
const RULES = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Wpisz imię i nazwisko albo nazwę firmy.'),
  phone: (v) => {
    if (!v.trim()) return 'Wpisz numer telefonu.';
    return v.replace(/\D/g, '').length >= 9 ? '' : 'Numer telefonu powinien mieć co najmniej 9 cyfr.';
  },
  email: (v) => {
    if (!v.trim()) return '';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Adres e-mail wygląda na niepełny, np. jan@firma.pl.';
  },
  city: (v) => (v.trim().length >= 2 ? '' : 'Wpisz miejscowość inwestycji.'),
  type: (v) => (v ? '' : 'Wybierz rodzaj inwestycji.'),
  rodo: (_v, el) => (el.checked ? '' : 'Zaznacz zgodę, żebyśmy mogli przygotować wycenę.'),
};

const plural = (n) => {
  if (n === 1) return 'Popraw 1 pole zaznaczone na czerwono.';
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20);
  return `Popraw ${n} ${few ? 'pola zaznaczone' : 'pól zaznaczonych'} na czerwono.`;
};

export function initForm() {
  const form = document.querySelector('[data-form]');
  if (!form) return;
  const summary = form.querySelector('[data-summary]');
  const success = document.querySelector('[data-success]');
  const startedAt = Date.now();
  const fields = [...form.elements].filter((el) => RULES[el.name]);

  const validate = (el) => {
    const message = RULES[el.name](el.value, el);
    const error = form.querySelector(`#e-${el.id.replace('f-', '')}`);
    el.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
    return !message;
  };

  fields.forEach((el) => {
    const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
    el.addEventListener(evt, (event) => {
      if (event.relatedTarget?.type === 'submit') return;
      if (el.value || el.getAttribute('aria-invalid')) validate(el);
    });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(el); });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((el) => !validate(el));
    if (invalid.length) {
      summary.textContent = plural(invalid.length);
      summary.hidden = false;
      invalid[0].focus();
      return;
    }
    // Antyspam (honeypot + próg czasu) sprawdza też serwer w motywie; tu tylko podgląd.
    if (form.elements.website.value || Date.now() - startedAt < 3000) return;
    summary.hidden = true;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
}
