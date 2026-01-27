import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { MenuItemMixin } from '../menu-item-mixin.js';
import { menuItemStyles } from '../menu-item-styles.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class CustomMenuItem extends MenuItemMixin(i) {

	static get properties() {
		return {
			text: { type: String }
		};
	}

	static get styles() {
		return [ menuItemStyles,
			i$1`
				:host {
					padding: 0.75rem 1.5rem;
				}
				:host(:hover) .d2l-menu-item-text,
				:host(:focus) .d2l-menu-item-text {
					-webkit-transform: rotateY(360deg);
					transform: rotateY(360deg);
					transition: transform 2s;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-menu-item-text">${this.text}</div>
			<slot></slot>
		`;
	}
}

customElements.define('d2l-custom-menu-item', CustomMenuItem);
