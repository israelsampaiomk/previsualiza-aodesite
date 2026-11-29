import { business } from '../config/business';
import { esc, ext, whatsappLink } from '../lib/utils';
import { icon, whatsappIcon } from './icons';

/**
 * Botão flutuante + janela "Qual unidade deseja chamar?".
 * A mesma janela é usada pelos botões dos produtos (com o nome do produto na mensagem).
 */
export const WhatsAppPicker = (): string => `
<button class="wa-float" type="button" data-open-picker data-anchor="float" aria-haspopup="dialog" aria-controls="seletor-unidade">
  ${whatsappIcon('icon wa-float-icon')}
  <span class="wa-float-label">Pedir pelo WhatsApp</span>
</button>

<dialog class="picker" id="seletor-unidade" aria-labelledby="seletor-titulo">
  <div class="picker-head">
    <div>
      <p class="picker-kicker" data-picker-product hidden></p>
      <h2 id="seletor-titulo">Qual unidade deseja chamar?</h2>
    </div>
    <button class="picker-close" type="button" data-close-picker>
      <span class="sr-only">Fechar</span>${icon('close')}
    </button>
  </div>
  <ul class="picker-list">
    ${business.units
      .map(
        (u, i) => `
    <li>
      <a class="picker-option" href="${esc(whatsappLink(u))}" ${ext}
         data-wa="${u.whatsapp}" data-msg="${esc(u.whatsappMessage)}">
        <span class="picker-num">${i + 1}</span>
        <span class="picker-text">
          <strong>${esc(u.shortName)} — ${esc(u.city)}</strong>
          <small>${esc(u.street)}</small>
        </span>
        <span class="picker-go">${whatsappIcon()}</span>
      </a>
    </li>`,
      )
      .join('')}
  </ul>
  <p class="picker-foot">A conversa abre no WhatsApp da unidade escolhida.</p>
</dialog>`;
