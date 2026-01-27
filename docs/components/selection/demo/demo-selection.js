import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { PageableMixin } from '../../paging/pageable-mixin.js';
import { SelectionMixin } from '../selection-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class DemoBase extends i {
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

class DemoSelection extends SelectionMixin(DemoBase) {}

class DemoPageable extends PageableMixin(DemoBase) {
	_getItemByIndex() {
		return null;
	}
	_getItemShowingCount() {
		return 3;
	}
}

class DemoSelectionPageable extends SelectionMixin(DemoPageable) {}

customElements.define('d2l-demo-selection', DemoSelection);
customElements.define('d2l-demo-pageable', DemoPageable);
customElements.define('d2l-demo-selection-pageable', DemoSelectionPageable);
