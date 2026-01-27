import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i$1 } from '../../node_modules/lit-element/lit-element.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A private helper declarations that should not be used by general consumers
 */
const _offscreenStyleDeclarations = i`
		direction: var(--d2l-document-direction, ${document.dir === 'rtl' ? i`rtl` : i`ltr`}); /* stylelint-disable-line @stylistic/string-quotes */
		height: 1px;
		inset-inline-start: -10000px;
		overflow: hidden;
		position: absolute !important;
		white-space: nowrap;
		width: 1px;
		${document.dir === 'rtl' ? i`right` : i`left`}: -10000px;
`;

const offscreenStyles = i`
	.d2l-offscreen {
		${_offscreenStyleDeclarations}
	}
`;

/**
 * A component for positioning content offscreen to only be visible to screen readers.
 * @slot - Default content placed inside of the component
 */
class Offscreen extends i$1 {
	static get styles() {
		return i`
			:host {
				${_offscreenStyleDeclarations}
			}
		`;
	}
	render() {
		return b`<slot></slot>`;
	}
}
customElements.define('d2l-offscreen', Offscreen);

export { _offscreenStyleDeclarations, offscreenStyles };
