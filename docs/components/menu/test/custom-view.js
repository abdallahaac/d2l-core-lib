import '../../colors/colors.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { HierarchicalViewMixin } from '../../hierarchical-view/hierarchical-view-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class CustomView extends HierarchicalViewMixin(i) {

	static get styles() {
		return [ super.styles,
			i$1`
				:host {
					background-color: orange;
					border: 1px solid black;
					border-radius: 0.3rem;
					box-sizing: border-box;
					color: white;
					font-size: 1.5rem;
				}
				:host .d2l-hierarchical-view-content {
					min-height: 100px;
					padding: 1rem;
				}
				:host .d2l-custom-view-back-container {
					margin-top: 1rem;
				}
				:host a {
					color: var(--d2l-color-ferrite);
					font-size: 0.7rem;
					outline: none;
				}
			`
		];
	}

	firstUpdated() {
		super.firstUpdated();

		this.addEventListener('d2l-hierarchical-view-show-complete', this._onShowComplete);
	}

	render() {
		return b`
			<div class="d2l-hierarchical-view-content">
				<slot></slot>
				<div class="d2l-custom-view-back-container">
					<a href="javascript:void(0);" @click="${this._handleHide}" tabindex="-1">Go Back</a>
				</div>
			</div>
		`;
	}

	focus() {
		if (this.shadowRoot) this.shadowRoot.querySelector('.d2l-custom-view-back-container > a').focus();
	}

	_handleHide(e) {
		e.stopPropagation();
		this.hide();
	}

	_onShowComplete() {
		this.focus();
	}
}

customElements.define('d2l-custom-view', CustomView);
