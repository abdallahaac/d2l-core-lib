import '../button/button-icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { VisibleOnAncestorMixin, visibleOnAncestorStyles } from '../../mixins/visible-on-ancestor/visible-on-ancestor-mixin.js';
import { DropdownOpenerMixin } from './dropdown-opener-mixin.js';
import { dropdownOpenerStyles } from './dropdown-opener-styles.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A simple/minimal opener for dropdown content.
 * @slot - Dropdown content (e.g., "d2l-dropdown-content", "d2l-dropdown-menu" or "d2l-dropdown-tabs")
 */
class DropdownContextMenu extends DropdownOpenerMixin(VisibleOnAncestorMixin(i)) {

	static get properties() {
		return {
			/**
			 * REQUIRED: Label for the context-menu button
			 * @type {string}
			 */
			text: {
				type: String
			},

			/**
			 * Attribute for busy/rich backgrounds
			 * @type {boolean}
			 */
			translucent: {
				type: Boolean
			},
		};
	}

	static get styles() {
		return [dropdownOpenerStyles, visibleOnAncestorStyles, i$1`
			:host {
				--d2l-dropdown-context-menu-min-height: calc(2rem + 2px);
				--d2l-dropdown-context-menu-min-width: calc(2rem + 2px);
				display: inline-block;
			}
			d2l-button-icon {
				--d2l-button-icon-min-height: var(--d2l-dropdown-context-menu-min-height);
				--d2l-button-icon-min-width: var(--d2l-dropdown-context-menu-min-height);
			}
		`];
	}
	constructor() {
		super();
		this.translucent = false;
	}

	render() {
		return b`
			<d2l-button-icon ?disabled=${this.disabled} icon="tier1:chevron-down" text=${this.text} ?translucent=${this.translucent}>
			</d2l-button-icon>
			<slot></slot>
		`;
	}

	/**
	 * Gets the "d2l-button-icon" opener element (required by dropdown-opener-mixin).
	 * @return {HTMLElement}
	 */
	getOpenerElement() {
		return this.shadowRoot && this.shadowRoot.querySelector('d2l-button-icon');
	}

}
customElements.define('d2l-dropdown-context-menu', DropdownContextMenu);
