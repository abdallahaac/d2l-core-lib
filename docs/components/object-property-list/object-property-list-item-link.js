import '../link/link.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { ObjectPropertyListItem } from './object-property-list-item.js';

/**
 * A single object property, to be used within an object-property-list,
 * rendered as a link and with an optional icon.
 */
class ObjectPropertyListItemLink extends FocusMixin(ObjectPropertyListItem) {
	static get properties() {
		return {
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
			 * Where to display the linked URL
			 * @type {string}
			 */
			target: { type: String },
		};
	}

	static get focusElementSelector() {
		return 'd2l-link';
	}

	render() {
		return b`
			${this._renderIcon()}
			${!this.skeleton ? b`
				<d2l-link
					?download="${this.download}"
					href="${o(this.href)}"
					target="${o(this.target)}">
					${this._renderText()}
				</d2l-link>
			` : this._renderText()}
			${this._renderSeparator()}
		`;
	}
}

customElements.define('d2l-object-property-list-item-link', ObjectPropertyListItemLink);
