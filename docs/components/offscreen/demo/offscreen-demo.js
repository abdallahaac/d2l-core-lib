import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { offscreenStyles } from '../offscreen.js';

class OffscreenDemo extends i {

	static get styles() {
		return offscreenStyles;
	}

	render() {
		return b`<span class="d2l-offscreen">This message will only be visible to assistive technology, such as a screen reader.</span>`;
	}

}

customElements.define('d2l-offscreen-demo', OffscreenDemo);
