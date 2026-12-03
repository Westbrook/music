import { WjNowPlaying } from '../wj-now-playing.js';

if (!customElements.get('wj-now-playing')) {
  customElements.define('wj-now-playing', WjNowPlaying);
}
