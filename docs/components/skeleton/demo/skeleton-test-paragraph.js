import { bodyStandardStyles, bodyCompactStyles, bodySmallStyles, labelStyles } from '../../typography/styles.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../../node_modules/lit-html/directives/class-map.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestParagraph extends SkeletonMixin(i) {

	static get properties() {
		return {
			lines: { type: Number },
			type: { type: String }
		};
	}

	static get styles() {
		return [
			super.styles,
			bodyStandardStyles,
			bodyCompactStyles,
			bodySmallStyles,
			labelStyles,
			i$1`
				:host {
					display: block;
				}
			`
		];
	}

	constructor() {
		super();
		this.type = 'standard';
	}

	render() {
		const classes = {
			'd2l-body-standard': this.type === 'standard',
			'd2l-body-compact': this.type === 'compact',
			'd2l-body-small': this.type === 'small',
			'd2l-label-text': this.type === 'label',
			'd2l-skeletize': this.lines !== 2 && this.lines !== 3 && this.lines !== 5,
			'd2l-skeletize-paragraph-2': this.lines === 2,
			'd2l-skeletize-paragraph-3': this.lines === 3,
			'd2l-skeletize-paragraph-5': this.lines === 5
		};
		if (this.lines) {
			return b`<p class="${e(classes)}">${this.type} ${this.lines}-line</p>`;
		} else {
			return b`<span class="${e(classes)}">${this.type}</span>`;
		}
	}
}

customElements.define('d2l-test-skeleton-paragraph', SkeletonTestParagraph);

export { SkeletonTestParagraph };
