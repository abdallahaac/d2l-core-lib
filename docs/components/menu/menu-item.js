import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { MenuItemMixin } from './menu-item-mixin.js';
import { menuItemStyles } from './menu-item-styles.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A menu item component used with JS handlers.
 * @slot - Default content placed inside of the component
 * @slot supporting - Allows supporting information to be displayed on the right-most side of the menu item
 */
class MenuItem extends MenuItemMixin(i) {

	static get styles() {
		return [ menuItemStyles,
			i$1`
				:host {
					align-items: center;
					display: flex;
					padding: 0.75rem 1rem;
				}
				d2l-icon {
					flex: none;
					margin-inline-start: 6px;
				}
			`
		];
	}

	render() {
		const icon = this.hasChildView ?
			b`<d2l-icon icon="tier1:chevron-right"></d2l-icon>` : null;

		return b`
			<div class="d2l-menu-item-text">${this.text}</div>
			<div class="d2l-menu-item-supporting"><slot name="supporting"></slot></div>
			${icon}
			<slot></slot>
		`;
	}
}

customElements.define('d2l-menu-item', MenuItem);
