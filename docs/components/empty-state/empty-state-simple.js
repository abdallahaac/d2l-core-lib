import '../button/button-subtle.js';
import { emptyStateStyles, emptyStateSimpleStyles } from './empty-state-styles.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { bodyCompactStyles } from '../typography/styles.js';
import { EmptyStateMixin } from './empty-state-mixin.js';

/**
 * The `d2l-empty-state-simple` component is an empty state component that displays a description. An empty state action component can be placed inside of the default slot to add an optional action.
 * @slot - Slot for empty state actions
 */
class EmptyStateSimple extends EmptyStateMixin(i) {

	static get properties() {
		return {
			/**
			 * REQUIRED: A description giving details about the empty state
			 * @type {string}
			 */
			description: { type: String, required: true },
		};
	}

	static get styles() {
		return [bodyCompactStyles, emptyStateStyles, emptyStateSimpleStyles];
	}

	render() {
		return b`
			<div class="empty-state-container">
				<p class="d2l-body-compact d2l-empty-state-description" tabindex="-1">${this.description}</p>
				<slot class="action-slot"></slot>
			</div>
		`;
	}

}

customElements.define('d2l-empty-state-simple', EmptyStateSimple);
