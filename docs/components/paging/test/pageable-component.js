import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { PageableMixin } from '../pageable-mixin.js';

class TestPageable extends PageableMixin(i) {
	disconnectedCallback() {
		super.disconnectedCallback();
		if (this._mutationObserver) this._mutationObserver.disconnect();
	}
	render() {
		return b`
			<slot @slotchange="${this._handleSlotChange}"></slot>
			${this._renderPagerContainer()}
		`;
	}
	_getItemByIndex(index) {
		return this._getItems()[index];
	}
	_getItems() {
		return this.shadowRoot.querySelector('slot').assignedElements().find(node => node.tagName === 'UL').querySelectorAll('li');
	}
	_getItemShowingCount() {
		return this._getItems().length;
	}
	_handleSlotChange(e) {
		const list = e.target.assignedElements().find(node => node.tagName === 'UL');
		if (!this._mutationObserver) {
			this._mutationObserver = new MutationObserver(() => this._updateItemShowingCount());
		} else {
			this._mutationObserver.disconnect();
		}
		this._mutationObserver.observe(list, { childList: true });
	}
}
customElements.define('d2l-test-pageable', TestPageable);

class TestPageableSimple extends PageableMixin(i) {
	render() {
		return b`${this._renderPagerContainer()}`;
	}
	_getItemByIndex() { return null; }
	_getItemShowingCount() { return 10; }
}
customElements.define('d2l-test-pageable-simple', TestPageableSimple);
