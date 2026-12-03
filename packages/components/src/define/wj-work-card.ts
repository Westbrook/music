import { WjWorkCard } from '../wj-work-card.js';

if (!customElements.get('wj-work-card')) {
  customElements.define('wj-work-card', WjWorkCard);
}
