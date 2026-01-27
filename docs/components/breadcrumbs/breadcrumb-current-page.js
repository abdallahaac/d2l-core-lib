import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * An entry within a <d2l-breadcrumbs> parent representing the current page.
 */
class BreadcrumbCurrentPage extends i {

	static get properties() {
		return {
			/**
			 * @ignore
			 */
			_role: { type: 'string', attribute: 'role', reflect: true },
			/**
			 * REQUIRED: The title of the current page
			 * @type {string}
			 */
			text: { type: String, reflect: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			:host([hidden]) {
				display: none;
			}
		`;
	}

	constructor() {
		super();
		/** @ignore */
		this._role = 'listitem';
	}

	render() {
		return b`<span aria-current="page">${this.text}</span>`;
	}

}
customElements.define('d2l-breadcrumb-current-page', BreadcrumbCurrentPage);
