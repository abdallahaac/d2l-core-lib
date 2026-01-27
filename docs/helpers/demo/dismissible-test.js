import '../../components/colors/colors.js';
import { clearDismissible, setDismissible } from '../dismissible.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

class DismissibleTest extends i {

	static get properties() {
		return {
			opened: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				background-color: #ffffff;
				border: 1px solid var(--d2l-color-chromite);
				display: none;
				padding: 1rem;
				position: absolute;
			}
			:host([opened]) {
				display: block;
			}
		`;
	}

	constructor() {
		super();
		this.opened = false;
	}

	disconnectedCallback() {
		clearDismissible(this.__dismissibleId);
		super.disconnectedCallback();
	}

	render() {
		return b`<slot></slot>
			<button @click=${this.__handleClose} type="button">Close</button>
			<button @click=${this.__handleRemove} type="button">Remove</button>`;
	}

	updated(changedProperties) {
		changedProperties.forEach((oldValue, propName) => {
			if (propName === 'opened') {
				if (this.opened) {
					this.__dismissibleId = setDismissible(() => this.opened = false);
				} else {
					clearDismissible(this.__dismissibleId);
				}
			}
		});
	}

	__handleClose() {
		this.opened = false;
	}

	__handleRemove() {
		this.parentNode.removeChild(this);
	}

}

customElements.define('d2l-test-dismissible', DismissibleTest);
