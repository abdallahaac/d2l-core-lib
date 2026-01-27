import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * Used to align related content below radio buttons
 * @slot - Additional related content
 */
class InputRadioSpacer extends i {

	static get styles() {
		return i$1`
				:host {
					box-sizing: border-box;
					display: block;
					margin-bottom: 0.9rem;
					padding-inline-start: 1.7rem;
				}
				:host(.d2l-input-inline-help) {
					margin-bottom: 0.9rem !important;
				}
			`;
	}

	render() {
		return b`<slot></slot>`;
	}

}
customElements.define('d2l-input-radio-spacer', InputRadioSpacer);
