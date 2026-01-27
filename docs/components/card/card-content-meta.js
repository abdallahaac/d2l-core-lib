import '../colors/colors.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A helper for providing layout/style for meta data within the `content` slot.
 * @slot - Slot for meta data text
 */
class CardContentMeta extends i {

	static get styles() {
		return i$1`
			:host {
				box-sizing: border-box;
				color: var(--d2l-color-tungsten);
				display: inline-block;
				font-size: 0.7rem;
				font-weight: 400;
				line-height: 1rem;
			}
			:host span {
				display: inline-block; /* extra inline-block helps reset display context to opt-out of underline */
			}
		`;
	}

	render() {
		return b`<span><slot></slot></span>`;
	}

}

customElements.define('d2l-card-content-meta', CardContentMeta);
