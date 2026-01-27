import '../../colors/colors.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestStack extends SkeletonMixin(i) {

	static get styles() {
		return [
			super.styles,
			i$1`
				:host {
					display: block;
				}
				.d2l-demo-stack {
					height: 100px;
					width: 300px;
				}
				#stack-2 {
					bottom: 0;
					line-height: 1em;
					margin: -0.5em;
					position: absolute;
					width: 100%;
					z-index: 500;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-demo-stack d2l-skeletize">Stack 2: 999</div>
			<div id="stack-2">Stack 2: 500</div>
		`;
	}
}

customElements.define('d2l-test-skeleton-stack', SkeletonTestStack);

export { SkeletonTestStack };
