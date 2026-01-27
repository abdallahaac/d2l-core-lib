import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { getSeparator } from '../../node_modules/@brightspace-ui/intl/lib/list.js';
import { offscreenStyles } from './offscreen.js';

class ScreenReaderPause extends i {
	static get styles() {
		return offscreenStyles;
	}

	render() {
		return b`<span class="d2l-offscreen">${getSeparator({ nonBreaking: true })}</span>`;
	}
}

customElements.define('d2l-screen-reader-pause', ScreenReaderPause);

export { ScreenReaderPause };
