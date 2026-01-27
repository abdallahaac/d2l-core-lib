import '../../colors/colors.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class IconColorOverride extends i {

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			::slotted(d2l-icon), ::slotted(d2l-icon-custom) {
				color: var(--d2l-color-celestine-minus-1);
			}
		`;
	}

	render() {
		return b`<slot></slot>`;
	}

}

customElements.define('d2l-icon-demo-color-override', IconColorOverride);
