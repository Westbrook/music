import '@en-reve/elements/define/accordion.js';
import '@en-reve/elements/define/accordion-item.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/card.js';
import '@en-reve/elements/define/drawer.js';
import '@en-reve/elements/define/link.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/segmented-item.js';
import '@en-reve/elements/define/slider.js';
import '@en-reve/elements/define/text-field.js';
import '@en-reve/elements/define/textarea.js';
import './wj-audio-clip.js';
import './wj-liner-sheet.js';
import './wj-now-playing.js';
import './wj-signal-chain.js';
import './wj-work-card.js';
import { WjPortfolioApp } from '../wj-portfolio-app.js';

if (!customElements.get('wj-portfolio-app')) {
  customElements.define('wj-portfolio-app', WjPortfolioApp);
}
