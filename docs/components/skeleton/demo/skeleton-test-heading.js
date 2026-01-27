import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { heading1Styles, heading2Styles, heading3Styles, heading4Styles } from '../../typography/styles.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestHeading extends SkeletonMixin(i) {

	static get properties() {
		return {
			level: { type: Number },
			width: { type: Number }
		};
	}

	static get styles() {
		return [
			super.styles,
			heading1Styles,
			heading2Styles,
			heading3Styles,
			heading4Styles,
			i$1`
				:host {
					display: block;
				}
			`
		];
	}

	render() {
		const width = this.width !== undefined ? ` d2l-skeletize-${this.width}` : '';
		if (this.level === 1) {
			return b`<h1 class="d2l-heading-1 d2l-skeletize${width}"><slot></slot></h1>`;
		} else if (this.level === 2) {
			return b`<h2 class="d2l-heading-2 d2l-skeletize${width}"><slot></slot></h2>`;
		} else if (this.level === 3) {
			return b`<h3 class="d2l-heading-3 d2l-skeletize${width}"><slot></slot></h3>`;
		} else if (this.level === 4) {
			return b`<h4 class="d2l-heading-4 d2l-skeletize${width}"><slot></slot></h4>`;
		}
	}

}

customElements.define('d2l-test-skeleton-heading', SkeletonTestHeading);

export { SkeletonTestHeading };
