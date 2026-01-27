import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { _generateBodySmallStyles } from '../typography/styles.js';
import { SkeletonMixin } from '../skeleton/skeleton-mixin.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

const inlineHelpStyles = [
	_generateBodySmallStyles('.d2l-input-inline-help', true),
	i`
		.d2l-input-inline-help {
			margin-top: 0.3rem !important;
			overflow-wrap: anywhere;
		}
	`
];

const InputInlineHelpMixin = superclass => class extends SkeletonMixin(superclass) {

	static get properties() {
		return {
			_hasInlineHelp: { type: Boolean, reflect: true, attribute: '_has-inline-help' }
		};
	}

	static get styles() {
		const styles = [ inlineHelpStyles, i`
			:host([_has-inline-help]) .d2l-input-inline-help {
				display: block;
			}
			.d2l-input-inline-help {
				display: none;
			}
		`];

		super.styles && styles.unshift(super.styles);
		return styles;
	}

	constructor() {
		super();
		this._hasInlineHelp = false;
	}

	_handleInlineHelpSlotChange(e) {
		const content = e.target.assignedNodes({ flatten: true });
		this._hasInlineHelp = content?.length > 0;
	}

	_renderInlineHelp(id) {
		return b`
			<div id="${id}" class="d2l-input-inline-help d2l-skeletize">
				<slot name="inline-help" @slotchange="${this._handleInlineHelpSlotChange}"></slot>
			</div>
		`;
	}
};

export { InputInlineHelpMixin, inlineHelpStyles };
