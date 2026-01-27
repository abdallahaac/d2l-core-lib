import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i$1 } from '../../../node_modules/lit-element/lit-element.js';
import { getFocusRingStyles } from '../../../helpers/focus.js';
import { TabMixin } from '../tab-mixin.js';
import { css as i } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class TabCustom extends TabMixin(i$1) {

	static get styles() {
		const styles = [ i`
			.d2l-tab-custom-content {
				--d2l-focus-ring-offset: 0;
				margin: 0.5rem;
				overflow: clip;
				overflow-clip-margin: 1em;
				padding: 0.1rem;
				white-space: nowrap;
			}
			:host(:first-child) .d2l-tab-custom-content {
				margin-inline-start: 0;
			}
			${getFocusRingStyles(
				pseudoClass => `:host(:${pseudoClass}) .d2l-tab-custom-content`,
				{ extraStyles: i`border-radius: 0.3rem; color: var(--d2l-color-celestine);` }
			)}
		`];

		super.styles && styles.unshift(super.styles);
		return styles;
	}

	renderContent() {
		return b`
			<div class="d2l-tab-custom-content">
				<slot></slot>
			</div>
		`;
	}
}

customElements.define('d2l-tab-custom', TabCustom);
