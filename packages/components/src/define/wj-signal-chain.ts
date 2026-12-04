import { WjSignalChain } from '../wj-signal-chain.js';

if (!customElements.get('wj-signal-chain')) {
  customElements.define('wj-signal-chain', WjSignalChain);
}
