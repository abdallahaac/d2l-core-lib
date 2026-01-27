import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { SkeletonGroupMixin } from '../skeleton-group-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonGroupTestWrapper extends SkeletonGroupMixin(i) {
	static get styles() {
		return i$1`
			:host {
				display: flex;
				flex-direction: column;
				gap: 0.3rem;
			}
		`;
	}
	render() {
		return b`<slot></slot>`;
	}
}
customElements.define('d2l-skeleton-group-test-wrapper', SkeletonGroupTestWrapper);
