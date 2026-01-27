import '../colors/colors.js';
import '../tooltip/tooltip.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { ButtonMixin } from './button-mixin.js';
import { buttonStyles } from './button-styles.js';
import { getUniqueId } from '../../helpers/uniqueId.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { labelStyles } from '../typography/styles.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A button component that can be used just like the native button element.
 * @slot - Default content placed inside of the button
 */
class Button extends ButtonMixin(i) {

	static get properties() {
		return {
			/**
			 * ACCESSIBILITY: A description to be added to the button for accessibility when text on button does not provide enough context
			 * @type {string}
			 */
			description: { type: String },

			/**
			 * Styles the button as a primary button
			 * @type {boolean}
			 */
			primary: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return [ labelStyles, buttonStyles,
			i$1`
				:host {
					display: inline-block;
				}
				:host([hidden]) {
					display: none;
				}

				button {
					font-family: inherit;
					padding-block-end: 0;
					padding-block-start: 0;
					padding-inline-end: var(--d2l-button-padding-inline-end, 1.5rem);
					padding-inline-start: var(--d2l-button-padding-inline-start, 1.5rem);
					width: 100%;
				}

				/* Firefox includes a hidden border which messes up button dimensions */
				button::-moz-focus-inner {
					border: 0;
				}

				button,
				button[disabled]:hover,
				button[disabled]:focus,
				:host([active]) button[disabled] {
					background-color: var(--d2l-color-gypsum);
					color: var(--d2l-color-ferrite);
				}

				button:hover,
				button:focus,
				:host([active]) button {
					background-color: var(--d2l-color-mica);
				}

				:host([disabled]) button {
					cursor: default;
					position: relative;
				}
				:host([disabled]) button::before {
					background-color: white;
					border-radius: inherit;
					content: "";
					inset: 0;
					opacity: 0.5;
					position: absolute;
				}

				:host([primary]) button,
				:host([primary]) button[disabled]:hover,
				:host([primary]) button[disabled]:focus,
				:host([primary][active]) button[disabled] {
					background-color: var(--d2l-color-celestine);
					color: #ffffff;
				}
				:host([primary]) button:hover,
				:host([primary]) button:focus,
				:host([primary][active]) button {
					background-color: var(--d2l-color-celestine-minus-1);
				}
			`
		];
	}

	constructor() {
		super();
		this.primary = false;

		/** @internal */
		this._buttonId = getUniqueId();
		/** @internal */
		this._describedById = getUniqueId();
	}

	render() {
		return b`
			<button
				aria-describedby="${o(this.description ? this._describedById : undefined)}"
				aria-disabled="${o(this.disabled && this.disabledTooltip ? 'true' : undefined)}"
				aria-expanded="${o(this.expanded)}"
				aria-haspopup="${o(this.ariaHaspopup)}"
				aria-label="${o(this.ariaLabel)}"
				?autofocus="${this.autofocus}"
				class="d2l-label-text"
				?disabled="${this.disabled && !this.disabledTooltip}"
				form="${o(this.form)}"
				formaction="${o(this.formaction)}"
				formenctype="${o(this.formenctype)}"
				formmethod="${o(this.formmethod)}"
				?formnovalidate="${this.formnovalidate}"
				formtarget="${o(this.formtarget)}"
				id="${this._buttonId}"
				name="${o(this.name)}"
				type="${this._getType()}">
				<slot></slot>
			</button>
			${this.description ? b`<span id="${this._describedById}" hidden>${this.description}</span>` : null}
			${this.disabled && this.disabledTooltip ? b`<d2l-tooltip class="vdiff-target" for="${this._buttonId}">${this.disabledTooltip}</d2l-tooltip>` : ''}
		`;
	}
}
customElements.define('d2l-button', Button);
