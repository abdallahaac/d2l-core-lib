import '../offscreen/screen-reader-pause.js';
import '../colors/colors.js';
import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b, nothing as A } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { SkeletonMixin } from '../skeleton/skeleton-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A single object property, to be used within an object-property-list,
 * with an optional icon.
 */
class ObjectPropertyListItem extends SkeletonMixin(i) {
	static get properties() {
		return {
			/**
			 * @ignore
			 */
			// eslint-disable-next-line lit/no-native-attributes
			hidden: { type: Boolean },
			/**
			 * Name of an optional icon to display
			 * @type {string}
			 */
			icon: { type: String },
			/**
			 * REQUIRED: Text to display on the item
			 * @type {string}
			 */
			text: { type: String },
			_showSeparator: { state: true },
		};
	}

	static get styles() {
		return [super.styles, i$1`
			:host {
				unicode-bidi: isolate;
				vertical-align: middle;
			}
			:host([hidden]) {
				display: none;
			}
			d2l-icon {
				height: 1.2857em; /* 18px desired height at main font size (14px), but using em to scale properly at smaller breakpoint. */
				width: 1.2857em;
			}
			.separator {
				margin: 0 -0.05rem; /* 10px desired margin, subtract 5px arbitrary whitespace and 6px whitespace inside bullet icon. */
			}
			.separator d2l-icon {
				color: var(--d2l-color-galena);
			}
			.item-icon {
				margin-inline-end: 0.05rem; /* 6px desired margin, subtract 5px arbitrary whitespace. */
				margin-top: -0.1rem;
			}
			:host([skeleton]) d2l-icon {
				color: var(--d2l-color-sylvite);
			}
			:host([skeleton]) .d2l-skeletize {
				display: inline-block;
				max-width: 80%;
				overflow: hidden;
				vertical-align: middle;
				white-space: nowrap;
			}
		`];
	}

	constructor() {
		super();
		this._showSeparator = true;
	}

	render() {
		return b`
			${this._renderIcon()}
			${this._renderText()}
			${this._renderSeparator()}
		`;
	}

	updated(changedProperties) {
		super.updated(changedProperties);
		if (changedProperties.has('hidden')) this._onHidden();
	}

	_onHidden() {
		/** Dispatched when the visibility of the item changes */
		this.dispatchEvent(new CustomEvent('d2l-object-property-list-item-visibility-change', { bubbles: true, composed: true }));
	}

	_renderIcon() {
		return this.icon && !this.skeleton ? b`<d2l-icon icon="${this.icon}" class="item-icon"></d2l-icon>` : A;
	}

	_renderSeparator() {
		return this._showSeparator ? b`
			<span class="separator">
				<d2l-screen-reader-pause></d2l-screen-reader-pause>
				<d2l-icon icon="tier1:bullet"></d2l-icon>
			</span>
		` : A;
	}

	_renderText() {
		return b`<span class="d2l-skeletize" aria-hidden="${this.skeleton ? 'true' : 'false'}">${this.text}</span>`;
	}
}

customElements.define('d2l-object-property-list-item', ObjectPropertyListItem);

export { ObjectPropertyListItem };
