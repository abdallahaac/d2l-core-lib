import '../colors/colors.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { CountBadgeMixin } from './count-badge-mixin.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { getFocusRingStyles } from '../../helpers/focus.js';
import { getUniqueId } from '../../helpers/uniqueId.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

class CountBadge extends FocusMixin(CountBadgeMixin(i)) {

	static get styles() {
		return [super.styles, i$1`
		${getFocusRingStyles(pseudoClass => `:host([focus-ring]) .d2l-count-badge-wrapper, .d2l-count-badge-wrapper:${pseudoClass}`)}
		.d2l-count-badge-wrapper {
			--d2l-focus-ring-offset: 0;
			border: 2px solid transparent;
		}

		:host([size="small"]) .d2l-count-badge-wrapper {
			border-radius: 0.65rem;
		}

		:host([size="large"]) .d2l-count-badge-wrapper {
			border-radius: 0.8rem;
		}
		`];
	}

	constructor() {
		super();
		this._badgeId = getUniqueId();
	}

	static get focusElementSelector() {
		return '.d2l-count-badge-wrapper';
	}

	render() {
		const tabbable = (this.tabStop || this.hasTooltip) && !(this.hideZero && this.number === 0) && !this.skeleton;
		const innerHtml = b`
			<div
			class="d2l-count-badge-wrapper d2l-skeletize"
			id="${this._badgeId}"
			tabindex="${o(tabbable ? '0' : undefined)}"
			aria-labelledby="${o(this.getAriaLabelId())}"
			role="img">
				${this.renderCount()}
			</div>
		`;
		return this.renderTooltips(innerHtml, this._badgeId);
	}
}

customElements.define('d2l-count-badge', CountBadge);
