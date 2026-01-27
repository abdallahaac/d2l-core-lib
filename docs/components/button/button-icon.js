import '../colors/colors.js';
import '../icons/icon.js';
import '../tooltip/tooltip.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i$1 } from '../../node_modules/lit-element/lit-element.js';
import { visibleOnAncestorStyles, VisibleOnAncestorMixin } from '../../mixins/visible-on-ancestor/visible-on-ancestor-mixin.js';
import { ButtonMixin } from './button-mixin.js';
import { buttonStyles } from './button-styles.js';
import { getUniqueId } from '../../helpers/uniqueId.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';
import { SlottedIconMixin } from '../icons/slotted-icon-mixin.js';
import { ThemeMixin } from '../../mixins/theme/theme-mixin.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A button component that can be used just like the native button for instances where only an icon is displayed.
 * @slot icon - Optional slot for a custom icon
 */
class ButtonIcon extends SlottedIconMixin(PropertyRequiredMixin(ThemeMixin(ButtonMixin(VisibleOnAncestorMixin(i$1))))) {

	static get properties() {
		return {
			/**
			 * ACCESSIBILITY: A description to be added to the button for accessibility when text on button does not provide enough context
			 * @type {string}
			 */
			description: { type: String },

			/**
			 * Aligns the leading edge of text if value is set to "text" for left-aligned layouts, the trailing edge of text if value is set to "text-end" for right-aligned layouts
			 * @type {'text'|'text-end'|''}
			 */
			hAlign: { type: String, reflect: true, attribute: 'h-align' },

			/**
			 * ACCESSIBILITY: REQUIRED: Accessible text for the button
			 * @type {string}
			 */
			text: { type: String, reflect: true, required: true },

			/**
			 * Indicates to display translucent (e.g., on rich backgrounds)
			 * @type {boolean}
			 */
			translucent: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return [super.styles, buttonStyles, visibleOnAncestorStyles,
			i`
				:host {
					--d2l-button-icon-background-color-default: transparent;
					--d2l-button-icon-background-color-hover-default: var(--d2l-color-gypsum);
					--d2l-button-icon-border-radius-default: 0.3rem;
					--d2l-button-icon-min-height-default: calc(2rem + 2px);
					--d2l-button-icon-min-width-default: calc(2rem + 2px);
					--d2l-button-icon-h-align: calc(((2rem + 2px - 0.9rem) / 2) * -1);
					display: inline-block;
					line-height: 0;
				}
				:host([hidden]) {
					display: none;
				}
				:host([translucent]) {
					--d2l-button-icon-background-color-default: rgba(0, 0, 0, 0.5);
					--d2l-button-icon-background-color-hover-default: var(--d2l-color-celestine);
					--d2l-focus-ring-color: white;
					--d2l-focus-ring-offset: -4px;
					--d2l-button-icon-fill-color: white;
					--d2l-button-icon-fill-color-hover: white;
				}
				:host([theme="dark"]) {
					--d2l-button-icon-background-color-default: transparent;
					--d2l-button-icon-background-color-hover-default: rgba(51, 53, 54, 0.9); /* tungsten @70% @90% */
					--d2l-button-icon-fill-color: var(--d2l-color-sylvite);
					--d2l-button-icon-fill-color-hover: var(--d2l-color-sylvite);
					--d2l-focus-ring-color: var(--d2l-color-celestine-plus-1);
				}

				button {
					background-color: var(--d2l-button-icon-background-color, var(--d2l-button-icon-background-color-default));
					border-color: transparent;
					border-radius: var(--d2l-button-icon-border-radius, var(--d2l-button-icon-border-radius-default));
					font-family: inherit;
					min-height: var(--d2l-button-icon-min-height, var(--d2l-button-icon-min-height-default));
					min-width: var(--d2l-button-icon-min-width, var(--d2l-button-icon-min-width-default));
					padding: 0;
					position: relative;
				}

				:host([h-align="text"]) button {
					inset-inline-start: var(--d2l-button-icon-h-align);
				}
				:host([h-align="text-end"]) button {
					inset-inline-end: var(--d2l-button-icon-h-align);
				}

				/* Firefox includes a hidden border which messes up button dimensions */
				button::-moz-focus-inner {
					border: 0;
				}

				button:hover:not([disabled]),
				button:focus:not([disabled]),
				:host([active]) button:not([disabled]) {
					--d2l-button-icon-fill-color: var(--d2l-button-icon-fill-color-hover, var(--d2l-color-tungsten));
					background-color: var(--d2l-button-icon-background-color-hover, var(--d2l-button-icon-background-color-hover-default));
				}

				d2l-icon,
				slot[name="icon"]::slotted(d2l-icon-custom) {
					color: var(--d2l-button-icon-fill-color, var(--d2l-color-tungsten));
				}

				:host([translucent]) button {
					transition-duration: 0.2s, 0.2s;
					transition-property: background-color, box-shadow;
				}
				:host([translucent][visible-on-ancestor]) button {
					transition-duration: 0.4s, 0.4s;
				}

				:host([disabled]) button {
					cursor: default;
					opacity: 0.5;
				}

				@media (prefers-reduced-motion: reduce) {
					:host([translucent]) button {
						transition: none;
					}
				}
			`
		];
	}

	constructor() {
		super();
		this.translucent = false;

		/** @internal */
		this._buttonId = getUniqueId();
		/** @internal */
		this._describedById = getUniqueId();
		this._iconRequired = true;
	}

	render() {
		return b`
			<button
				aria-describedby="${o(this.description ? this._describedById : undefined)}"
				aria-disabled="${o(this.disabled && this.disabledTooltip ? 'true' : undefined)}"
				aria-expanded="${o(this.expanded)}"
				aria-haspopup="${o(this.ariaHaspopup)}"
				aria-label="${this.ariaLabel ? this.ariaLabel : o(this.text)}"
				?autofocus="${this.autofocus}"
				?disabled="${this.disabled && !this.disabledTooltip}"
				form="${o(this.form)}"
				formaction="${o(this.formaction)}"
				formenctype="${o(this.formenctype)}"
				formmethod="${o(this.formmethod)}"
				?formnovalidate="${this.formnovalidate}"
				formtarget="${o(this.formtarget)}"
				id="${this._buttonId}"
				name="${o(this.name)}"
				title="${o(this.text)}"
				type="${this._getType()}">
				${this._renderIcon()}
		</button>
		${this.description ? b`<span id="${this._describedById}" hidden>${this.description}</span>` : null}
		${this.disabled && this.disabledTooltip ? b`<d2l-tooltip class="vdiff-target" for="${this._buttonId}">${this.disabledTooltip}</d2l-tooltip>` : ''}
		`;
	}

}

customElements.define('d2l-button-icon', ButtonIcon);
