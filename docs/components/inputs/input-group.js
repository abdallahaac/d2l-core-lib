import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * Wraps a collection of input components, providing vertical spacing between them.
 * @slot - Input components
 */
class InputGroup extends i {

	static get styles() {
		return i$1`
			:host {
				display: flex;
				flex-direction: column;
				gap: 0.9rem;
			}
			:host([hidden]) {
				display: none;
			}
		`;
	}

	render() {
		return b`<slot></slot>`;
	}

}
customElements.define('d2l-input-group', InputGroup);
