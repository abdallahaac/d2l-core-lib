import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A helper for providing layout/style for a title within the `content` slot.
 * @slot - Slot for title text
 */
class CardContentTitle extends i {

	static get styles() {
		return i$1`
			:host {
				box-sizing: border-box;
				display: block;
				font-size: 0.95rem;
				font-weight: 400;
				line-height: 1.4rem;
			}
		`;
	}

	render() {
		return b`<slot></slot>`;
	}

}

customElements.define('d2l-card-content-title', CardContentTitle);
