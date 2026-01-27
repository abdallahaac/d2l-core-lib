import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { getUniqueId } from '../../helpers/uniqueId.js';
import { heading4Styles } from '../typography/styles.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { InputInlineHelpMixin } from './input-inline-help.js';
import { inputLabelStyles } from './input-label-styles.js';
import { offscreenStyles } from '../offscreen/offscreen.js';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';
import { SkeletonMixin } from '../skeleton/skeleton-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A component wrapper to be used when a page contains multiple inputs which are related (for example to form an address) to wrap those related inputs.
 * @slot - Related input components
 * @slot inline-help - Help text that will appear below the fieldset. Use this only when other helpful cues are not sufficient, such as a carefully-worded label.
 */
class InputFieldset extends PropertyRequiredMixin(InputInlineHelpMixin(SkeletonMixin(i))) {

	static get properties() {
		return {
			/**
			 * REQUIRED: Label for the fieldset
			 * @type {string}
			 */
			label: { type: String, required: true },
			/**
			 * Hides the label visually
			 * @type {boolean}
			 */
			labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
			/**
			 * Style of the fieldset label
			 * @type {'default'|'heading'}
			 */
			labelStyle: { type: String, attribute: 'label-style', reflect: true },
			/**
			 * Indicates that a value is required for inputs in the fieldset
			 * @type {boolean}
			 */
			required: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return [ super.styles, heading4Styles, inputLabelStyles, offscreenStyles,
			i$1`
				:host {
					display: block;
				}
				:host([hidden]) {
					display: none;
				}
				:host([label-style="heading"]:not([label-hidden])) {
					margin-block-start: 0.3rem;
				}
				legend.d2l-heading-4 {
					margin-block: 0 0.6rem;
					padding: 0;
				}
			`
		];
	}

	constructor() {
		super();
		this.labelHidden = false;
		this.labelStyle = 'default';
		this.required = false;
		this._inlineHelpId = getUniqueId();
	}

	render() {
		const legendClasses = {
			'd2l-heading-4': this.labelStyle === 'heading',
			'd2l-input-label': this.labelStyle !== 'heading',
			'd2l-offscreen': this.labelHidden,
			'd2l-skeletize': true
		};
		return b`
			<fieldset
				class="d2l-input-label-fieldset"
				aria-describedby="${o(this._hasInlineHelp ? this._inlineHelpId : undefined)}">
				<legend class="${e(legendClasses)}">${this.label}</legend>
				<slot></slot>
				${this._renderInlineHelp(this._inlineHelpId)}
			</fieldset>
		`;
	}

}
customElements.define('d2l-input-fieldset', InputFieldset);
