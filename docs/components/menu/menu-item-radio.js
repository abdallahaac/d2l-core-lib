import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { MenuItemRadioMixin } from './menu-item-radio-mixin.js';
import { menuItemSelectableStyles } from './menu-item-selectable-styles.js';

/**
 * A menu item component used for radio selection. Only one radio item in a given d2l-menu may be selected at once (i.e., selecting one option will deselect the other selected "d2l-menu-item-radio" item).
 * @slot supporting - Allows supporting information to be displayed on the right-most side of the menu item
 */
class MenuItemRadio extends MenuItemRadioMixin(i) {

	static get styles() {
		return menuItemSelectableStyles;
	}

	render() {
		return b`
			<d2l-icon icon="tier1:check"></d2l-icon>
			<div class="d2l-menu-item-text">${this.text}</div>
			<div class="d2l-menu-item-supporting"><slot name="supporting"></slot></div>
		`;
	}
}

customElements.define('d2l-menu-item-radio', MenuItemRadio);

export { MenuItemRadio };
