import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { selectStyles } from '../input-select-styles.js';
import { SkeletonMixin } from '../../skeleton/skeleton-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class TestInputSelect extends SkeletonMixin(i) {

	static get properties() {
		return {
			/**
			 * Disables the input
			 */
			disabled: { type: Boolean },
			/**
			 * Marks the input as invalid, which is shown in style and also is reflected in `aria-invalid`
			 */
			invalid: { type: Boolean },
			/**
			 * Sets a max-width on the select element in order to show overflow styles
			 */
			overflow: { type: Boolean }
		};
	}

	static get styles() {
		return [super.styles, selectStyles,
			i$1`
				:host {
					display: inline-block;
				}
				:host([overflow]) select {
					max-width: 130px;
				}
			`
		];
	}

	render() {
		const invalid = this.invalid ? 'true' : 'false';
		return b`
			<div class="d2l-skeletize">
				<select
					aria-label="Choose a dinosaur:"
					aria-invalid="${invalid}"
					class="d2l-input-select"
					?disabled="${this.disabled}">
					<option>Tyrannosaurus</option>
					<option>Velociraptor</option>
					<option>Deinonychus</option>
				</select>
			</div>
		`;
	}

	focus() {
		const elem = this.shadowRoot && this.shadowRoot.querySelector('select');
		if (elem) elem.focus();
	}

}
customElements.define('d2l-test-input-select', TestInputSelect);
