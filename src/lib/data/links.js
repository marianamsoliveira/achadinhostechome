/**
 * Links e dados sociais compartilhados entre versões web e mobile.
 *
 * @module $lib/data/links
 */

/** @type {Array<{title: string, description: string, icon: string, href: string, hot?: boolean, primary?: boolean}>} */
export const affiliateLinks = [
  {
    title: 'Oferta do Dia',
    description: 'As melhores promoções relâmpago',
    icon: 'star',
    href: '/p/01',
    hot: true
  },
  {
    title: 'Amazon Tech Deals',
    description: 'Ofertas exclusivas na Amazon',
    icon: 'shopping_bag',
    href: '#',
    hot: false
  },
  {
    title: 'Smart Home Essentials',
    description: 'Produtos para sua casa inteligente',
    icon: 'home_iot_device',
    href: '#',
    hot: false
  },
  {
    title: 'Grupo de Cupons',
    description: 'Economize ainda mais com nossos grupos',
    icon: 'forum',
    href: '#',
    hot: false
  }
];

/** @type {Array<{name: string, icon: string, href: string}>} */
export const socialLinks = [
  { name: 'Instagram', icon: 'photo_camera', href: '#' },
  { name: 'WhatsApp', icon: 'chat', href: '#' },
  { name: 'Telegram', icon: 'send', href: '#' }
];
