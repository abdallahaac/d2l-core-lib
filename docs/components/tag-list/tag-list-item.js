import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { TagListItemMixin } from './tag-list-item-mixin.js';

class TagListItem extends TagListItemMixin(i) {

	static get properties() {
		return {
			/**
			 * REQUIRED: Text to display
			 * @type {string}
			 */
			text: { type: String },
			/**
			 * Optional: Text to display in tooltip.
			 * Tooltip will also include text property value if truncated.
			 * @type {string}
			 */
			description: { type: String }
		};
	}

	render() {
		return this._renderTag(this.text, {
			description: this.description,
			hasTruncationTooltip: true,
			plainText: this.text
		});
	}
}

customElements.define('d2l-tag-list-item', TagListItem);
