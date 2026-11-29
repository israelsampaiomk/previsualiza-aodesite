import { business } from '../config/business';
import { esc } from '../lib/utils';
import { icon, whatsappIcon } from './icons';

export const Header = (): string => `
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="#inicio" aria-label="${esc(business.name)} — início">
      <img src="${business.logo.src}" alt="" width="52" height="52" />
      <span class="brand-text">
        <strong>${esc(business.name)}</strong>
        <small>${esc(business.tagline)}</small>
      </span>
    </a>

    <nav class="nav" id="menu-principal" aria-label="Menu principal" data-nav>
      <ul>
        ${business.nav.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`).join('')}
      </ul>
      <a class="btn btn-wa nav-cta" href="#unidades" data-open-picker>
        ${whatsappIcon()} Fazer pedido
      </a>
    </nav>

    <a class="btn btn-wa header-cta" href="#unidades" data-open-picker>
      ${whatsappIcon()} <span>Fazer pedido</span>
    </a>

    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" data-menu-toggle>
      <span class="sr-only">Abrir menu</span>
      ${icon('menu', 'icon icon-open')}${icon('close', 'icon icon-close')}
    </button>
  </div>
</header>`;
