import { esc } from '../lib/utils';

type Props = { id: string; eyebrow: string; title: string; lead?: string; light?: boolean; align?: 'center' | 'left' };

/** Cabeçalho padrão das seções (sobretítulo + título + texto de apoio) */
export const SectionHead = ({ id, eyebrow, title, lead, light = false, align = 'center' }: Props): string => `
<header class="section-head section-head--${align} reveal">
  <p class="eyebrow${light ? ' eyebrow--light' : ''}">${esc(eyebrow)}</p>
  <h2 id="${id}">${esc(title)}</h2>
  ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
</header>`;
