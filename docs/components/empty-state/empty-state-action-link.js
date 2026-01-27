import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b, nothing as A } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { bodyCompactStyles } from '../typography/styles.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { linkStyles } from '../link/link.js';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';

/**
 * `d2l-empty-state-action-link` is an empty state action component that can be placed inside of the default slot of `empty-state-simple` or `empty-state-illustrated` to add a link action to the component.
 */
class EmptyStateActionLink extends FocusMixin(PropertyRequiredMixin(i)) {

	static get properties() {
		return {
			/**
			 * REQUIRED: The action text to be used in the subtle button
			 * @type {string}
			 */
			text: { type: String, required: true },
			/**
			 * REQUIRED: The action URL or URL fragment of the link
			 * @type {string}
			 */
			href: { type: String, required: true },
		};
	}

	static get styles() {
		return [bodyCompactStyles, linkStyles];
	}

	static get focusElementSelector() {
		return '.d2l-link';
	}

	render() {
		const actionLink = this.text && this.href
			? b`
				<a class="d2l-body-compact d2l-link" href=${this.href}>${this.text}</a>`
			: A;

		return b`${actionLink}`;
	}

}

customElements.define('d2l-empty-state-action-link', EmptyStateActionLink);
