import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { menuItemStyles } from './menu-item-styles.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

const menuItemSelectableStyles = [ menuItemStyles,
	i`
		:host {
			align-items: center;
			display: flex;
			padding: 0.75rem 1rem;
		}

		.d2l-menu-item-text {
			text-decoration: none;
		}

		d2l-icon {
			flex: none;
			margin-inline-end: 0.8rem;
			visibility: hidden;
		}

		:host([aria-checked="true"]) > d2l-icon {
			visibility: visible;
		}
	`
];

export { menuItemSelectableStyles };
