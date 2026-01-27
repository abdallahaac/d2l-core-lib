import './button.js';
import '../colors/colors.js';
import '../dropdown/dropdown.js';
import '../dropdown/dropdown-menu.js';
import '../icons/icon.js';
import '../menu/menu.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A split button that provides a main action button and slot for a menu.
 */
class ButtonSplit extends FocusMixin(PropertyRequiredMixin(LocalizeCoreElement(i))) {

	static get properties() {
		return {
			/**
			 * ACCESSIBILITY: A description to be added to the main action button for accessibility when text does not provide enough context
			 * @type {string}
			 */
			description: { type: String },
			/**
			 * Disables the main action and dropdown opener buttons
			 * @type {boolean}
			 */
			disabled: { type: Boolean, reflect: true },
			/**
			 * Tooltip text when disabled
			 * @type {string}
			 */
			disabledTooltip: { type: String, attribute: 'disabled-tooltip' },
			/**
			 * REQUIRED: Key of the main action
			 * @type {string}
			 */
			key: { type: String, required: true },
			/**
			 * Styles the buttons as a primary buttons
			 * @type {boolean}
			 */
			primary: { type: Boolean, reflect: true },
			/**
			 * ACCESSIBILITY: REQUIRED: Accessible text for the main action button
			 * @type {string}
			 */
			text: { type: String, reflect: true, required: true },
			_focusVisibleElem: { state: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			:host([hidden]) {
				display: none;
			}
			.container {
				display: flex;
				gap: 2px;
			}
			.main-action {
				--d2l-button-start-end-radius: 0;
				--d2l-button-end-end-radius: 0;
			}
			.d2l-dropdown-opener {
				--d2l-button-start-start-radius: 0;
				--d2l-button-end-start-radius: 0;
				--d2l-button-padding-inline-end: 0.6rem;
				--d2l-button-padding-inline-start: 0.6rem;
			}
			.d2l-dropdown-opener[primary] > d2l-icon {
				color: #ffffff;
			}
			::slotted(:not(d2l-button-split-item)) {
				display: none;
			}
			.main-action-focus-visible .d2l-dropdown-opener {
				--d2l-button-padding-inline-start: calc(0.6rem - 4px);
				margin-inline-start: 4px;
			}
			.menu-opener-focus-visible .main-action {
				--d2l-button-padding-inline-end: calc(1.5rem - 4px);
				margin-inline-end: 4px;
			}
		`;
	}

	constructor() {
		super();
		this.disabled = false;
		this.primary = false;
		this._focusVisibleElem = null;
	}

	static get focusElementSelector() {
		return '.main-action';
	}

	render() {
		const classes = {
			'container': true,
			'main-action-focus-visible': (this._focusVisibleElem === 'main-action'),
			'menu-opener-focus-visible': (this._focusVisibleElem === 'menu-opener'),
		};

		return b`
			<div class="${e(classes)}" @click="${this.#suppressClick}">
				<d2l-button
					@blur="${this.#handleMainActionBlur}"
					class="main-action"
					@click="${this.#handleMainActionClick}"
					description="${o(this.description)}"
					?disabled="${this.disabled}"
					disabled-tooltip="${o(this.disabledTooltip)}"
					@focus-visible="${this.#handleMainActionFocusVisible}"
					?primary="${this.primary}">
					${this.text}
				</d2l-button>
				<d2l-dropdown>
					<d2l-button
						aria-label="${this.localize('components.button-split.otherOptions')}"
						@blur="${this.#handleMenuOpenerBlur}"
						class="d2l-dropdown-opener"
						?disabled="${this.disabled}"
						@focus-visible="${this.#handleMenuOpenerFocusVisible}"
						?primary="${this.primary}">
						<d2l-icon icon="tier1:chevron-down"></d2l-icon>
					</d2l-button>
					<d2l-dropdown-menu>
						<d2l-menu label="${this.localize('components.button-split.otherOptions')}" @d2l-menu-item-select="${this.#handleMenuItemSelect}">
							<slot></slot>
						</d2l-menu>
					</d2l-dropdown-menu>
				</d2l-dropdown>
			</div>
		`;
	}

	#dispatchClick(key) {
		/** Dispatched when a split button is clicked. The `key` is provided on the event detail. */
		this.dispatchEvent(new CustomEvent('click', { detail: { key } }));
	}

	#handleMainActionBlur() {
		this._focusVisibleElem = null;
	}

	#handleMainActionClick() {
		this.#dispatchClick(this.key);
	}

	#handleMainActionFocusVisible() {
		this._focusVisibleElem = 'main-action';
	}

	#handleMenuItemSelect(e) {
		this.#dispatchClick(e.target.key);
	}

	#handleMenuOpenerBlur() {
		this._focusVisibleElem = null;
	}

	#handleMenuOpenerFocusVisible() {
		this._focusVisibleElem = 'menu-opener';
	}

	#suppressClick(e) {
		e.stopPropagation();
	}

}

customElements.define('d2l-button-split', ButtonSplit);
