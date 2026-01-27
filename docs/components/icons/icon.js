import '../colors/colors.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { noChange as E, html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { fixSvg } from './fix-svg.js';
import { guard as i$2 } from '../../node_modules/lit-html/directives/guard.js';
import { iconStyles } from './icon-styles.js';
import { loadSvg } from '../../generated/icons/presetIconLoader.js';
import { unsafeSVG as o } from '../../node_modules/lit-html/directives/unsafe-svg.js';
import { until as m } from '../../node_modules/lit-html/directives/until.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

class Icon extends i {
	static get properties() {
		return {
			icon: {
				type: String,
				reflect: true,
			},
		};
	}

	static get styles() {
		return [
			iconStyles,
			i$1`
				:host([icon*="tier1:"]) {
					height: var(--d2l-icon-height, 18px);
					width: var(--d2l-icon-width, 18px);
				}
				:host([icon*="tier2:"]) {
					height: var(--d2l-icon-height, 24px);
					width: var(--d2l-icon-width, 24px);
				}
				:host([icon*="tier3:"]) {
					height: var(--d2l-icon-height, 30px);
					width: var(--d2l-icon-width, 30px);
				}
			`,
		];
	}

	render() {
		return i$2([this.icon], () => m(this._getIcon(), E));
	}

	_fixSvg(svgStr) {
		if (svgStr === undefined) {
			return undefined;
		}

		const template = document.createElement("template");
		template.innerHTML = svgStr;

		const svg = template.content.firstChild;
		fixSvg(svg);

		return b`${o(template.innerHTML)}`;
	}

	async _getIcon() {
		if (this.icon) {
			let icon = this.icon;
			if (icon.substring(0, 4) === "d2l-") {
				icon = icon.substring(4);
			}
			const svg = await loadSvg(icon);
			return this._fixSvg(svg ? svg.val : undefined);
		}
	}
}

if (!customElements.get("d2l-icon")) {
	customElements.define("d2l-icon", Icon);
}
