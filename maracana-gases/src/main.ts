/**
 * Interações do site (o HTML já vem pronto do build):
 * menu do celular, cabeçalho ao rolar, janela de escolha da unidade
 * e animações de entrada.
 */
document.documentElement.classList.add('js');

const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/* ---------- Cabeçalho ---------- */
const header = $<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu do celular ---------- */
const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
const nav = $<HTMLElement>('[data-nav]');
const setMenu = (open: boolean) => {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only')!.textContent = open ? 'Fechar menu' : 'Abrir menu';
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
window.matchMedia('(min-width: 960px)').addEventListener('change', () => setMenu(false));

/* ---------- Janela "Qual unidade deseja chamar?" ---------- */
const picker = $<HTMLDialogElement>('#seletor-unidade');
const productLabel = $<HTMLElement>('[data-picker-product]');
const options = $$<HTMLAnchorElement>('.picker-option');
const floatBtn = $<HTMLButtonElement>('.wa-float');

const buildLink = (phone: string, message: string, product?: string) => {
  const text = product ? `${message} Tenho interesse em: ${product}.` : message;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

const openPicker = (opts: { product?: string; productName?: string; anchored?: boolean }) => {
  if (!picker) return;
  options.forEach((a) => {
    a.href = buildLink(a.dataset.wa!, a.dataset.msg!, opts.product);
  });
  if (productLabel) {
    productLabel.hidden = !opts.productName;
    productLabel.textContent = opts.productName ? `Pedido: ${opts.productName}` : '';
  }
  picker.classList.toggle('picker--anchored', !!opts.anchored);
  floatBtn?.setAttribute('aria-expanded', 'true');
  if (typeof picker.showModal === 'function') {
    picker.showModal();
  } else {
    // Navegadores antigos sem <dialog>: leva até os cards das unidades
    location.hash = '#unidades';
  }
};

const closePicker = () => {
  if (picker?.open) picker.close();
};

picker?.addEventListener('close', () => floatBtn?.setAttribute('aria-expanded', 'false'));

document.addEventListener('click', (e) => {
  const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-open-picker]');
  if (!trigger) return;
  e.preventDefault();
  setMenu(false);
  if (trigger === floatBtn && picker?.open) return closePicker();
  openPicker({
    product: trigger.dataset.product,
    productName: trigger.dataset.productName,
    anchored: trigger.dataset.anchor === 'float',
  });
});

$('[data-close-picker]')?.addEventListener('click', closePicker);

// Fecha ao clicar fora da janela
picker?.addEventListener('click', (e) => {
  if (e.target !== picker) return;
  const r = picker.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!inside) closePicker();
});

// Ao escolher a unidade o WhatsApp abre em nova aba e a janela se fecha
options.forEach((a) => a.addEventListener('click', () => window.setTimeout(closePicker, 150)));

/* ---------- Animações de entrada ---------- */
const reveals = $$<HTMLElement>('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}
