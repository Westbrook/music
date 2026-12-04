import { WjAudioClip } from '../wj-audio-clip.js';

if (!customElements.get('wj-audio-clip')) {
  customElements.define('wj-audio-clip', WjAudioClip);
}
