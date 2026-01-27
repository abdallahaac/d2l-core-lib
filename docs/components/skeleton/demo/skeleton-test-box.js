import '../../colors/colors.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestBox extends SkeletonMixin(i) {

	static get styles() {
		return [
			super.styles,
			i$1`
				:host {
					display: block;
				}
				.d2l-demo-box {
					background-color: var(--d2l-color-fluorite-plus-2);
					border: 1px solid var(--d2l-color-fluorite);
					border-radius: 4px;
					color: var(--d2l-color-fluorite);
					height: 100px;
					padding: 10px;
					width: 300px;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-demo-box d2l-skeletize">Bordered Box</div>
		`;
	}
}

customElements.define('d2l-test-skeleton-box', SkeletonTestBox);

export { SkeletonTestBox };
