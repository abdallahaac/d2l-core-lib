import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

const dropdownOpenerStyles = i`
	:host {
		display: inline-block;
		outline: none;
		overflow: visible;
		position: static;
	}
	:host([hidden]) {
		display: none;
	}
`;

export { dropdownOpenerStyles };
