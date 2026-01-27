import '../colors/colors.js';
import { bodySmallStyles, bodyCompactStyles } from '../typography/styles.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { formatPercent } from '../../node_modules/@brightspace-ui/intl/lib/number.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { css as i$1, unsafeCSS as r } from '../../node_modules/@lit/reactive-element/css-tag.js';

class Progress extends LocalizeCoreElement(i) {

	static get properties() {
		return {
			/**
			 * The maximum value of the progress bar
			 * @type {number}
			 */
			max: { type: Number, attribute: 'max' },
			/**
			 * The current value of the progress bar
			 * @type {number}
			 */
			value: { type: Number },
			/**
			 * REQUIRED: Label for the progress bar
			 * @type {string}
			 */
			label: { type: String },
			/**
			 * Hide the bar's label
			 * @type {boolean}
			 */
			labelHidden: { type: Boolean, attribute: 'label-hidden' },
			/**
			 * Announce the label when it changes
			 * @type {boolean}
			 */
			announceLabel: { type: Boolean, attribute: 'announce-label' },
			/**
			 * Hide the bar's value
			 * @type {boolean}
			 */
			valueHidden: { type: Boolean, attribute: 'value-hidden' },
			/**
			 * The size of the progress bar
			 * @type {'small'|'medium'|'large'}
			 */
			size: { type: String, reflect: true }
		};
	}

	static get styles() {
		return [bodySmallStyles, bodyCompactStyles, i$1`
				:host {
					align-items: center;
					display: flex;
					flex-wrap: wrap;
					min-width: 6rem;
				}
				:host([hidden]) {
					display: none;
				}
				:host([value-hidden]) {
					row-gap: 0.3rem;
				}

				#label {
					flex: 1 0 100%;
				}

				progress {
					--d2l-progress-color: var(--d2l-color-celestine);
					-moz-appearance: none;
					-webkit-appearance: none;
					appearance: none;
					background-color: var(--d2l-color-gypsum);
					border: none;
					border-radius: 0.9rem;
					box-shadow: inset 0 2px var(--d2l-color-mica);
					display: block;
					flex: 1;
					height: 0.6rem;
					margin-inline-end: 0.4rem;
				}
				.value {
					text-align: end;
					width: 2.42rem;
				}

				:host([size="small"]) {
					progress {
						height: 0.3rem;
						margin-inline-end: 0.3rem;
					}

					.value {
						width: 2.15rem;
					}
				}

				:host([size="large"]) {
					line-height: 1.5rem;
					progress {
						height: 0.9rem;
						margin-inline-end: 0.5rem;
					}

					.value {
						width: 2.82rem;
					}
				}

				progress.complete {
					--d2l-progress-color: var(--d2l-color-olivine);
				}
				/* this is necessary to avoid white bleed over rounded corners in chrome and safari */
				progress::-webkit-progress-bar {
					background-color: transparent;
				}
			`,
		/* comma separating the selectors for these pseudo-elements causes them to break */
		/* note: unable to get firefox to animate the width... seems animation is not implemented for progress in FF */
		...['-webkit-progress-value', '-moz-progress-bar'].map(selector => i$1`
				progress::${r(selector)} {
					background-color: var(--d2l-progress-color);
					border: 1px solid transparent;
					border-radius: 0.9rem;
					transition: width 0.4s ease-out;
				}
				/* these are necessary to avoid showing border when value is 0 */
				progress[value="0"]::${r(selector)} {
					border: none;
				}
				@media (prefers-reduced-motion: reduce) {
					progress::${r(selector)} {
						transition: none;
					}
				}
			`)
		];
	}

	constructor() {
		super();
		this.announceLabel = false;
		this.labelHidden = false;
		this.max = 100;
		this.size = 'medium';
		this.value = 0;
		this.valueHidden = false;
	}

	get isComplete() {
		return this.value >= this.max;
	}

	render() {
		const classes = {
			'complete': this.isComplete
		};
		const textClasses = {
			'd2l-body-small': this.size === 'small',
			'd2l-body-compact': this.size === 'medium'
		};
		const valueClasses = { ...textClasses, value: true };

		const percentageText = formatPercent(this.isComplete ? 1 : Math.floor(100 * this.value / this.max) / 100);
		return b`
			<div aria-live=${this.announceLabel ? 'polite' : 'off'} ?hidden=${this.labelHidden} id="label" class=${e(textClasses)}>${this.label}</div>
			<progress
				aria-labelledby="${o(this.labelHidden ? undefined : 'label')}"
				aria-label="${o(this.labelHidden ? this.label : undefined)}"
				aria-valuetext="${percentageText}"
				class="${e(classes)}"
				value="${this.value}"
				max="${this.max}">
			</progress>
			<div ?hidden=${this.valueHidden} class=${e(valueClasses)}>${percentageText}</div>
		`;
	}

}

customElements.define('d2l-progress', Progress);
