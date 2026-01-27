import '../../colors/colors.js';
import '../loading-spinner.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class LoadingSpinnerOverride extends i {

	static get properties() {
		return {
			overrideColor: { type: Boolean, attribute: 'override-color' },
			overrideSize: { type: Boolean, attribute: 'override-size' }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			:host([override-color]) {
				--d2l-loading-spinner-color: var(--d2l-color-cinnabar);
			}
			:host([override-size]) {
				--d2l-loading-spinner-size: 100px;
			}
		`;
	}

	render() {
		return b`<d2l-loading-spinner></d2l-loading-spinner>`;
	}

}

customElements.define('d2l-loading-spinner-demo-override', LoadingSpinnerOverride);
