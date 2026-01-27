import '../colors/colors.js';
import '../icons/icon.js';
import '../tooltip/tooltip.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b, nothing as A } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { getOverflowDeclarations, overflowEllipsisDeclarations } from '../../helpers/overflow.js';
import { _generateLinkStyles } from './link-styles.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { getUniqueId } from '../../helpers/uniqueId.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { offscreenStyles } from '../offscreen/offscreen.js';
import { styleMap as o$1 } from '../../node_modules/lit-html/directives/style-map.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

const linkStyles = _generateLinkStyles('.d2l-link', true);

/**
 * This component can be used just like the native anchor tag.
 * @slot - The content (e.g., text) that when selected causes navigation
 */
class Link extends LocalizeCoreElement(FocusMixin(i)) {

	static get properties() {
		return {
			/**
			 * ACCESSIBILITY: Label to provide more context for screen reader users when the link text is not enough
			 * @type {string}
			 */
			ariaLabel: { type: String, attribute: 'aria-label' },
			/**
			 * Disables the link
			 * @type {boolean}
			 */
			disabled: { type: Boolean, reflect: true },
			/**
			 * Tooltip text when disabled
			 * @type {string}
			 */
			disabledTooltip: { type: String, attribute: 'disabled-tooltip', reflect: true },
			/**
			 * Download a URL instead of navigating to it
			 * @type {boolean}
			 */
			download: { type: Boolean },
			/**
			 * REQUIRED: URL or URL fragment of the link
			 * @type {string}
			 */
			href: { type: String },
			/**
			 * Whether to apply the "main" link style
			 * @type {boolean}
			 */
			main: { type: Boolean, reflect: true },
			/**
			 * The number of lines to display before truncating text with an ellipsis. The text will not be truncated unless a value is specified.
			 * @type {number}
			 */
			lines: { type: Number },
			/**
			 * Whether to apply the "small" link style
			 * @type {boolean}
			 */
			small: { type: Boolean, reflect: true },
			/**
			 * Where to display the linked URL
			 * @type {string}
			 */
			target: { type: String }
		};
	}

	static get styles() {
		return [ linkStyles, offscreenStyles,
			i$1`
				:host {
					display: inline;
				}
				:host([hidden]) {
					display: none;
				}
				:host([small]) {
					/* needed to keep host element same height as link */
					font-size: 0.7rem;
					line-height: 1.05rem;
				}
				:host([lines]) {
					min-width: 0;
				}
				a {
					display: inherit;
				}
				:host([lines]) a {
					align-items: baseline;
					display: flex;
				}
				a span.truncate {
					${getOverflowDeclarations({ lines: 1 })}
				}
				a span.truncate-one {
					${overflowEllipsisDeclarations}
				}
				#new-window {
					line-height: 0;
					white-space: nowrap;
				}
				d2l-icon {
					color: var(--d2l-color-celestine);
					height: calc(1em - 1px);
					margin-inline-start: 0.315em;
					transform: translateY(0.1em);
					vertical-align: inherit;
					width: calc(1em - 1px);
				}

				a:hover d2l-icon {
					--d2l-icon-fill-color: var(--d2l-color-celestine-minus-1);
				}

				:host([disabled]:not([disabled-tooltip])) a:hover {
					color: var(--d2l-color-celestine);
					text-decoration: none;
				}
				:host([disabled]:not([disabled-tooltip])) a:hover d2l-icon {
					--d2l-icon-fill-color: var(--d2l-color-celestine);
				}
				a[aria-disabled="true"],
				a[aria-disabled="true"]:active {
					cursor: default;
				}
				a[aria-disabled="true"] .d2l-link-content {
					opacity: 0.74;
				}
				a[aria-disabled="true"] d2l-icon {
					opacity: 0.64;
				}

				@media print {
					d2l-icon {
						display: none;
					}
				}
			`
		];
	}

	constructor() {
		super();
		this.disabled = false;
		this.download = false;
		this.main = false;
		this.small = false;
		this.lines = 0;
	}

	static get focusElementSelector() {
		return '.d2l-link';
	}

	render() {
		const linkClasses = {
			'd2l-link': true,
			'd2l-link-main': this.main,
			'd2l-link-small': this.small
		};
		const spanClasses = {
			'd2l-link-content': true,
			'truncate': this.lines > 1,
			'truncate-one': this.lines === 1
		};
		const styles = { webkitLineClamp: this.lines || null };
		const newWindowElements = (this.target === '_blank')
			? b`<span id="new-window"><span style="font-size: 0;">&nbsp;</span><d2l-icon icon="tier1:new-window"></d2l-icon></span><span class="d2l-offscreen">${this.localize('components.link.open-in-new-window')}</span>`
			: A;
		const disabledTooltip = this.disabled && this.disabledTooltip
			? b`<d2l-tooltip class="vdiff-target" for="${this.#linkId}">${this.disabledTooltip}</d2l-tooltip>`
			: A;

		/*
		* NOTICE:
		* All html template whitespace within this component is critical to proper rendering and wrapping.
		* Do not modify for readability!
		*/
		return b`<a
				aria-disabled="${o(this.disabled ? 'true' : undefined)}"
				aria-label="${o(this.ariaLabel)}"
				class="${e(linkClasses)}"
				@click="${this.#handleClick}"
				?download="${this.download}"
				href="${o(!this.disabled ? this.href : undefined)}"
				id="${this.#linkId}"
				tabindex="${o(this.disabled && this.disabledTooltip ? 0 : undefined)}"
				target="${o(this.target)}"
				><span
					class="${e(spanClasses)}"
					style="${o$1(styles)}"><slot></slot></span>${newWindowElements}</a>${disabledTooltip}`;
	}

	#linkId = getUniqueId();

	#handleClick(e) {
		if (this.disabled) {
			e.stopPropagation();
			e.preventDefault();
		}
	}

}
customElements.define('d2l-link', Link);

export { linkStyles };
