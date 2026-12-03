import { version } from '../package.json';
import './actions-card';
import './actions-card-editor';

console.info(
  `%c ACTIONS-CARD %c ${version} `,
  'color: white; background: #039be5; font-weight: 700;',
  'color: #039be5; background: white; font-weight: 700;',
);

// Register the card (once, even if the bundle is loaded twice)
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === 'actions-card')) {
  window.customCards.push({
    type: 'actions-card',
    name: 'Actions Card',
    description: 'A card for executing Home Assistant services with dynamic forms',
    preview: false,
  });
}
