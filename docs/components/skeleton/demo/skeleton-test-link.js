import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../../node_modules/lit-html/directives/class-map.js';
import { linkStyles } from '../../link/link.js';
import { SkeletonMixin } from '../skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class SkeletonTestLink extends SkeletonMixin(i) {

	static get properties() {
		return {
			type: { type: String },
			width: { type: Number }
		};
	}

	static get styles() {
		return [
			super.styles,
			linkStyles,
			i$1`
				:host {
					display: block;
				}
			`
		];
	}

	constructor() {
		super();
		this.type = 'normal';
	}

	render() {
		const classes = {
			'd2l-link': true,
			'd2l-link-main': this.type === 'main',
			'd2l-link-small': this.type === 'small',
			'd2l-skeletize': true
		};
		const widthSkeletonSize = `d2l-skeletize-${this.width}`;
		if (this.width !== undefined) {
			classes[widthSkeletonSize] = true;
		}
		return b`<a href="https://d2l.com" class="${e(classes)}">Link (${this.type})</a>`;
	}
}

customElements.define('d2l-test-skeleton-link', SkeletonTestLink);

export { SkeletonTestLink };
