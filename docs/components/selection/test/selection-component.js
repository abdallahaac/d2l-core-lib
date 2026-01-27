import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { PageableMixin } from '../../paging/pageable-mixin.js';
import { SelectionMixin } from '../selection-mixin.js';
import { SelectionObserverMixin } from '../selection-observer-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class TestBase extends i {
	static get styles() {
		return i$1`
			:host {
				display: block;
			}
		`;
	}
	render() {
		return b`
			<slot></slot>
		`;
	}
}

class TestSelection extends SelectionMixin(TestBase) {}

class TestSelectionObserver extends SelectionObserverMixin(i) {}

class TestSelectionObserverShadow extends SelectionObserverMixin(i) {
	render() {
		return b`<d2l-test-selection-observer></d2l-test-selection-observer>`;
	}
}

class TestPageable extends PageableMixin(TestBase) {
	_getItemByIndex() {
		return null;
	}
	_getItemShowingCount() {
		return 1;
	}
}

class TestSelectionPageable extends SelectionMixin(TestPageable) {}

customElements.define('d2l-test-selection', TestSelection);
customElements.define('d2l-test-selection-observer', TestSelectionObserver);
customElements.define('d2l-test-selection-observer-shadow', TestSelectionObserverShadow);
customElements.define('d2l-test-pageable', TestPageable);
customElements.define('d2l-test-selection-pageable', TestSelectionPageable);
