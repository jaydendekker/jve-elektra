// Eén zelfgetekende lijniconenset. 1.5px stroke, ronde einden/hoeken,
// zelfde 'gebogen buis'-gevoel als het leidingmotief. Geen emoji, geen icon-font.

export type IconName =
  | 'bolt'
  | 'search'
  | 'house'
  | 'panel'
  | 'bulb'
  | 'shield'
  | 'phone'
  | 'whatsapp'
  | 'mail'
  | 'arrow'
  | 'check'
  | 'clock'
  | 'menu'
  | 'close'
  | 'plus'
  | 'pin';

export const iconPaths: Record<IconName, string> = {
  bolt: '<path d="M13 2.5 5.5 13.2H11l-1 8.3L18.5 10.4H12.4L13 2.5Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
  house: '<path d="M4 11 12 4.5 20 11"/><path d="M6.2 9.5V19a1 1 0 0 0 1 1h9.6a1 1 0 0 0 1-1V9.5"/><path d="M10.5 20v-4.5a1.5 1.5 0 0 1 3 0V20"/>',
  panel: '<rect x="5" y="2.75" width="14" height="18.5" rx="2"/><path d="M8.5 7.5h7M8.5 12h7M8.5 16.5h4"/>',
  bulb: '<path d="M9.2 17.5h5.6"/><path d="M10 20.5h4"/><path d="M12 3.2a6.3 6.3 0 0 0-3.8 11.3c.6.5 1 1.2 1 2h5.6c0-.8.4-1.5 1-2A6.3 6.3 0 0 0 12 3.2Z"/>',
  shield: '<path d="M12 3 5.5 5.6v5.2c0 4.4 2.9 7.4 6.5 8.9 3.6-1.5 6.5-4.5 6.5-8.9V5.6L12 3Z"/><path d="m9.2 11.7 2.1 2.1 3.9-4"/>',
  phone: '<path d="M6.6 3.8h2.9l1.4 3.7-2 1.4a10.8 10.8 0 0 0 4.8 4.8l1.4-2 3.7 1.4v2.9a2.1 2.1 0 0 1-2.3 2.1A16.2 16.2 0 0 1 4.5 6.1 2.1 2.1 0 0 1 6.6 3.8Z"/>',
  whatsapp: '<path d="M12 3.4a8.6 8.6 0 0 0-7.4 12.9L3.3 20.7l4.5-1.2A8.6 8.6 0 1 0 12 3.4Z"/><path d="M8.7 8.4c-.3 1.9 1 3.9 2.7 5.2 1.2.9 2.6 1.4 3.6 1 .5-.2.7-.9.5-1.4l-.8-1.2-1.6.5c-1-.5-1.7-1.3-2.2-2.3l.7-1.5-1.1-1c-.4-.3-1.1-.2-1.4.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="m4.2 7.2 6.9 5a1.5 1.5 0 0 0 1.8 0l6.9-5"/>',
  arrow: '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  check: '<path d="M4.5 12.5 9.5 17.5 20 6.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.3V12l3.2 2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6 18 18M18 6 6 18"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  pin: '<path d="M12 21s6.5-5.4 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.4"/>',
};
