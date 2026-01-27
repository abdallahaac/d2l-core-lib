import '../menu.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';

class CustomSlots extends i {

	render() {
		return b`
			<d2l-menu>
				<slot></slot>
			</d2l-menu>
		`;
	}

}

customElements.define('d2l-custom-slots', CustomSlots);
