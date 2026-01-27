import './breadcrumb.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { overflowEllipsisDeclarations } from '../../helpers/overflow.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * Help users understand where they are within the application, and provide useful clues about how the space is organized. They also provide a convenient navigation mechanism.
 * @slot - Breadcrumb items
 */
class Breadcrumbs extends LocalizeCoreElement(i) {

	static get properties() {
		return {
			/**
			 * Renders in compact mode, displaying only the last item
			 * @type {boolean}
			 */
			compact: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				clip-path: rect(-1em 100% calc(100% + 1em) -1em);
				display: block;
				font-size: 0.7rem;
				line-height: 1.05rem;
				position: relative;
				${overflowEllipsisDeclarations}
			}
			:host([hidden]) {
				display: none;
			}
			:host::after {
				background: linear-gradient(to var(--d2l-inline-end, right), rgba(255, 255, 255, 0), rgb(251, 252, 252));
				content: "";
				inset-block: 0;
				inset-inline-end: 0;
				pointer-events: none;
				position: absolute;
				width: 10px;
			}
			:host([compact]) ::slotted(d2l-breadcrumb:not(:last-of-type)),
			:host([compact]) ::slotted(d2l-breadcrumb-current-page) {
				display: none;
			}
		`;
	}

	constructor() {
		super();
		this.compact = false;
	}

	render() {
		return b`
			<nav aria-label="${this.localize('components.breadcrumbs.breadcrumb')}">
				<div role="list">
					<slot></slot>
				</div>
			</nav>
		`;
	}

}
customElements.define('d2l-breadcrumbs', Breadcrumbs);
