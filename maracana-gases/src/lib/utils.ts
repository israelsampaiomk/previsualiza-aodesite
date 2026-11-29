import type { Unit } from '../config/business';

/** Escapa texto para uso seguro dentro do HTML */
export const esc = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Link do WhatsApp da unidade, com a mensagem automática (e o produto, se houver) */
export const whatsappLink = (unit: Pick<Unit, 'whatsapp' | 'whatsappMessage'>, product?: string): string => {
  const text = product ? `${unit.whatsappMessage} Tenho interesse em: ${product}.` : unit.whatsappMessage;
  return `https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(text)}`;
};

/** Endereço completo em uma linha */
export const fullAddress = (unit: Unit): string =>
  `${unit.street}, ${unit.neighborhood}, ${unit.city} — ${unit.state}`;

/** Link de busca do endereço no Google Maps */
export const mapsLink = (unit: Unit): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${unit.street.replace('nº ', '')}, ${unit.neighborhood}, ${unit.city} - ${unit.state}`,
  )}`;

/** Atributos padrão para links externos */
export const ext = 'target="_blank" rel="noopener noreferrer"';
