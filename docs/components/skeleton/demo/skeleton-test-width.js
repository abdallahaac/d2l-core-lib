import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestWidth extends SkeletonMixin(i) {

	static get styles() {
		return [
			super.styles,
			i$1`:host { display: block; }`
		];
	}

	render() {
		const sizes = [...Array(19).keys()].map(i => (i + 1) * 5);
		return sizes.map(s => b`<p class="d2l-skeletize d2l-skeletize-${s}">${s}&#37;</p>`);
	}

}

customElements.define('d2l-test-skeleton-width', SkeletonTestWidth);

export { SkeletonTestWidth };
