import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i$1 } from '../../node_modules/lit-element/lit-element.js';
import { MenuItemMixin } from '../menu/menu-item-mixin.js';
import { menuItemStyles } from '../menu/menu-item-styles.js';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * An split button item component used with JS handlers.
 */
class ButtonSplitItem extends PropertyRequiredMixin(MenuItemMixin(i$1)) {

	static get properties() {
		return {
			/**
			 * REQUIRED: Key of the action
			 * @type {string}
			 */
			key: { type: String, required: true }
		};
	}

	static get styles() {
		return [ menuItemStyles,
			i`
				:host {
					align-items: center;
					display: flex;
					padding: 0.75rem 1rem;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-menu-item-text">${this.text}</div>
		`;
	}
}

customElements.define('d2l-button-split-item', ButtonSplitItem);
