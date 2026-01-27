import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class IconSizeOverride extends i {

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			.d2l-icon-size-override-container > ::slotted(d2l-icon),
			.d2l-icon-size-override-container > ::slotted(d2l-icon-custom) {
				height: 100px;
				width: 100px;
			}
		`;
	}

	render() {
		return b`<div class="d2l-icon-size-override-container"><slot></slot></div>`;
	}

}

customElements.define('d2l-icon-demo-size-override', IconSizeOverride);
