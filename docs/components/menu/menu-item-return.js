import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { MenuItemMixin } from './menu-item-mixin.js';
import { menuItemStyles } from './menu-item-styles.js';
import { overflowEllipsisDeclarations } from '../../helpers/overflow.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

class MenuItemReturn extends LocalizeCoreElement(MenuItemMixin(i)) {

	static get styles() {
		return [ menuItemStyles,
			i$1`
				:host {
					display: flex;
					padding: 0.75rem 1rem;
				}

				span {
					flex: auto;
					line-height: 1rem;
					${overflowEllipsisDeclarations}
				}

				d2l-icon {
					flex: none;
					margin-inline-end: 1rem;
					margin-top: 0.1rem;
				}
			`
		];
	}

	constructor() {
		super();
		this.text = null;
	}

	render() {
		return b`
			<d2l-icon icon="tier1:chevron-left"></d2l-icon>
			<span aria-hidden="true">${this.text}</span>
		`;
	}

	willUpdate(changedProperties) {
		super.willUpdate(changedProperties);
		if (changedProperties.has('text')) {
			if (this.text) {
				this.setAttribute('aria-label', this.localize('components.menu-item-return.returnCurrentlyShowing', 'menuTitle', this.text));
			} else {
				this.setAttribute('aria-label', this.localize('components.menu-item-return.return'));
			}
		}
	}

}

customElements.define('d2l-menu-item-return', MenuItemReturn);
