import '../button/button.js';
import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { DropdownOpenerMixin } from './dropdown-opener-mixin.js';
import { dropdownOpenerStyles } from './dropdown-opener-styles.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A "d2l-button" opener for dropdown content.
 * @slot - Dropdown content (e.g., "d2l-dropdown-content", "d2l-dropdown-menu" or "d2l-dropdown-tabs")
 */
class DropdownButton extends DropdownOpenerMixin(i) {

	static get properties() {
		return {
			/**
			 * Optionally render button as primary button
			 * @type {boolean}
			 */
			primary: {
				type: Boolean,
				reflect: true
			},

			/**
			 * REQUIRED: Text for the button
			 * @type {string}
			 */
			text: {
				type: String
			}
		};
	}

	static get styles() {
		return [dropdownOpenerStyles, i$1`
			d2l-icon {
				height: 0.8rem;
				margin-inline-start: 0.6rem;
				pointer-events: none;
				width: 0.8rem;
			}
			:host([primary]) d2l-icon {
				color: white;
			}
			d2l-button {
				width: 100%;
			}
		`];
	}

	constructor() {
		super();
		this.primary = false;
	}

	render() {
		return b`
			<d2l-button ?primary=${this.primary} ?disabled=${this.disabled}>
				${this.text}<d2l-icon icon="tier1:chevron-down"></d2l-icon>
			</d2l-button>
			<slot></slot>
		`;
	}

	/**
	 * Gets the opener element with class "d2l-dropdown-opener" (required by dropdown-opener-mixin).
	 * @return {HTMLElement}
	 */
	getOpenerElement() {
		return this.shadowRoot && this.shadowRoot.querySelector('d2l-button');
	}

}
customElements.define('d2l-dropdown-button', DropdownButton);
