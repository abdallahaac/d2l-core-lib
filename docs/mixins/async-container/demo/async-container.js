import { AsyncContainerMixin, asyncStates } from '../async-container-mixin.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';

class AsyncContainer extends AsyncContainerMixin(i) {

	render() {
		if (this.asyncState === asyncStates.complete) {
			return b`<slot></slot>`;
		} else if (this.asyncState === asyncStates.pending) {
			return b`<slot name="pending"></slot>`;
		} else {
			return b`<slot name="initial"></slot>`;
		}
	}

	updated(changedProperties) {
		if (!changedProperties.has('asyncState')) return;
		this.dispatchEvent(new CustomEvent('d2l-async-demo-container-changed', {
			composed: true,
			bubbles: true,
			detail: { state: this.asyncState }
		}));
	}

}

customElements.define('d2l-async-demo-container', AsyncContainer);
