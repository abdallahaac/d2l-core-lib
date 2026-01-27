import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { fixSvg } from './fix-svg.js';
import { iconStyles } from './icon-styles.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

class IconCustom extends i {

	static get properties() {
		return {
			size: {
				type: String,
				reflect: true
			}
		};
	}

	static get styles() {
		return [ iconStyles, i$1`
			:host([size="tier1"]) {
				height: var(--d2l-icon-height, 18px);
				width: var(--d2l-icon-width, 18px);
			}
			:host([size="tier2"]) {
				height: var(--d2l-icon-height, 24px);
				width: var(--d2l-icon-width, 24px);
			}
			:host([size="tier3"]) {
				height: var(--d2l-icon-height, 30px);
				width: var(--d2l-icon-width, 30px);
			}
		`];
	}

	render() {
		return b`<slot @slotchange="${this._handleSlotChange}"></slot>`;
	}

	_handleSlotChange(e) {
		const firstSvg = e.target.assignedNodes().find(
			node => node.nodeType === 1 && node.nodeName === 'svg'
		);
		if (firstSvg) {
			fixSvg(firstSvg);
		}
	}

}

customElements.define('d2l-icon-custom', IconCustom);
