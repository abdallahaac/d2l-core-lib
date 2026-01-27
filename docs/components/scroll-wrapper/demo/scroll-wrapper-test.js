import '../scroll-wrapper.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { LocalizeCoreElement } from '../../../helpers/localize-core-element.js';
import { styleMap as o } from '../../../node_modules/lit-html/directives/style-map.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class TestScrollWrapper extends LocalizeCoreElement(i) {

	static get properties() {
		return {
			hideActions: { attribute: 'hide-actions', type: Boolean },
			scroll: { attribute: 'scroll', type: Number },
			splitScrollers: { attribute: 'split-scrollers', type: Boolean },
			width: { type: Number },
			_customScrollers: { state: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: block;
			}
			.d2l-scroll-wrapper-gradient {
				background: linear-gradient(to right, #e66465, #9198e5);
				height: 100px;
			}
			.d2l-scroll-wrapper-gradient-secondary {
				background: linear-gradient(to left, #e66465, #9198e5);
				height: 40px;
				position: relative;
			}
			.d2l-scroll-wrapper-gradient-secondary button {
				inset-inline-end: 0;
				position: absolute;
				top: 0;
			}
		`;
	}

	constructor() {
		super();
		this.hideActions = false;
		this.scroll = 0;
		this.splitScrollers = false;
		this.width = 300;
		this._customScrollers = {};
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);
		this.scrollDistance();
		if (this.splitScrollers) {
			this._customScrollers = { primary: this.shadowRoot.querySelector('.primary'), secondary: this.shadowRoot.querySelectorAll('.secondary') };
		}
	}

	render() {
		const style = {
			width: `${this.width}px`
		};

		const secondaryScroller = b`
			<div class="secondary">
				<div class="d2l-scroll-wrapper-gradient-secondary" style="${o(style)}">
					Secondary scroller (No mouse scroll)
					<button>Focus</button>
				</div>
			</div>
		`;

		const contents = this.splitScrollers ? b`
			${secondaryScroller}
			<div class="primary">
				<div class="d2l-scroll-wrapper-gradient" style="${o(style)}"></div>
			</div>
			${secondaryScroller}
		` : b`<div class="d2l-scroll-wrapper-gradient" style="${o(style)}"></div>`;

		return b`
			<d2l-scroll-wrapper class="vdiff-target" ?hide-actions="${this.hideActions}" .customScrollers="${this._customScrollers}">
				${contents}
			</d2l-scroll-wrapper>
		`;
	}

	updated(changedProperties) {
		super.updated(changedProperties);
		if (changedProperties.has('localize')) this.scrollDistance();
	}

	focus() {
		if (this.shadowRoot) this.shadowRoot.querySelector('d2l-scroll-wrapper')._container.focus();
	}

	async scrollDistance() {
		const scrollDir = document.documentElement.getAttribute('dir');
		if (this._dir === scrollDir) return;
		this._dir = scrollDir;

		if (this.scroll !== 0) {
			const wrapper = this.shadowRoot.querySelector('d2l-scroll-wrapper');
			await wrapper.updateComplete;
			requestAnimationFrame(() => wrapper.scrollDistance(this.scroll, false));
		}
	}

}
customElements.define('d2l-test-scroll-wrapper', TestScrollWrapper);
