import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A component for displaying a more distinct separator between menu items.
 */
class MenuItemSeparator extends i {

	static get styles() {
		return i$1`
			:host {
				border-top: 1px solid var(--d2l-menu-separator-color);
				display: block;
				margin-top: -1px;
				position: relative;
				z-index: 1;
			}
		`;
	}

	firstUpdated() {
		super.firstUpdated();

		this.setAttribute('role', 'separator');
	}
}

customElements.define('d2l-menu-item-separator', MenuItemSeparator);
