import '../../colors/colors.js';
import '../../inputs/input-checkbox.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { bodyCompactStyles } from '../../typography/styles.js';
import { SkeletonGroupMixin } from '../skeleton-group-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestContainer extends SkeletonGroupMixin(i) {

	static get styles() {
		return [
			super.styles,
			bodyCompactStyles,
			i$1`
				:host {
					display: block;
				}
				.d2l-demo-box {
					background-color: var(--d2l-color-fluorite-plus-2);
					border: 3px solid var(--d2l-color-fluorite);
					border-radius: 4px;
					color: var(--d2l-color-fluorite);
					height: 100px;
					padding: 10px;
					width: 300px;
				}
				span {
					display: block;
					margin: 10px 0;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-demo-box d2l-skeletize-container">
				<div class="d2l-skeletize">Container with Skeletons Inside</div>
				<span class="d2l-body-compact">No skeleton</span>
				<d2l-input-checkbox checked label="Skeleton"></d2l-input-checkbox>
			</div>
		`;
	}
}

customElements.define('d2l-test-skeleton-container', SkeletonTestContainer);

export { SkeletonTestContainer };
