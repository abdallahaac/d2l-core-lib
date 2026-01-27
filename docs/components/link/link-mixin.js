import '../icons/icon.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b, nothing as A } from '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { offscreenStyles } from '../offscreen/offscreen.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

const LinkMixin = superclass => class extends LocalizeCoreElement(superclass) {

	static get properties() {
		return {
			/**
			 * Prompts the user to save the linked URL instead of navigating to it.
			 * Must be to a resource on the same origin.
			 * Can be used with or without a value, when set the value becomes the filename.
			 * @type {string}
			 */
			download: { type: String },
			/**
			 * REQUIRED: URL or URL fragment of the link
			 * @type {string}
			 */
			href: { type: String },
			/**
			 * Where to display the linked URL
			 * @type {string}
			 */
			target: { type: String }
		};
	}

	static get styles() {
		return [offscreenStyles, i`
			#new-window {
				line-height: 0;
				white-space: nowrap;
			}
			d2l-icon {
				color: inherit;
				height: calc(1em - 1px);
				margin-inline-start: 0.315em;
				transform: translateY(0.1em);
				vertical-align: inherit;
				width: calc(1em - 1px);
			}

			@media print {
				d2l-icon {
					display: none;
				}
			}
		`];
	}

	getNewWindowDescription(label) {
		return label && this.target === '_blank' ? this.localize('components.link.open-in-new-window') : undefined;
	}

	_render(inner, { ariaLabel = undefined, rel = undefined, linkClasses = {}, tabindex = undefined } = {}) {
		/*
		* NOTICE:
		* All html template whitespace within this component is critical to proper rendering and wrapping.
		* Do not modify for readability!
		*/
		return b`<a
			aria-label="${o(ariaLabel)}"
			aria-description="${o(this.getNewWindowDescription(ariaLabel))}"
			class="${e(linkClasses)}"
			download="${o(this.download)}"
			href="${o(this.href)}"
			target="${o(this.target)}"
			rel="${o(rel)}"
			tabindex="${o(tabindex)}"
			>${inner}</a>`;
	}

	_renderNewWindowIcon() {
		if (this.target !== '_blank') return A;
		return b`<span id="new-window"><span style="font-size: 0;">&nbsp;</span><d2l-icon icon="tier1:new-window"></d2l-icon></span><span class="d2l-offscreen">${this.localize('components.link.open-in-new-window')}</span>`;
	}
};

export { LinkMixin };
