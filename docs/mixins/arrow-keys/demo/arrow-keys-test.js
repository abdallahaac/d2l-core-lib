import '../../../components/colors/colors.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { ArrowKeysMixin } from '../arrow-keys-mixin.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class ArrowKeysTest extends ArrowKeysMixin(i) {

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			.d2l-arrowkeys-focusable {
				border: 2px solid var(--d2l-color-ferrite);
				border-radius: 4px;
				display: inline-block;
				padding: 1rem;
			}
			.d2l-arrowkeys-focusable:focus {
				border: 2px solid var(--d2l-color-celestine);
			}
		`;
	}

	render() {
		const inner = b`
			<div class="d2l-arrowkeys-focusable" tabindex="0"></div>
			<div class="d2l-arrowkeys-focusable" tabindex="-1"></div>
			<div class="d2l-arrowkeys-focusable" tabindex="-1"></div>
			<div class="d2l-arrowkeys-focusable" tabindex="-1"></div>
			<div class="d2l-arrowkeys-focusable" tabindex="-1"></div>`;

		return b`<div id="d2l-arrowkeys-mixin-test">
			${this.arrowKeysContainer(inner)}
		</div>`;
	}
}

customElements.define('d2l-test-arrow-keys', ArrowKeysTest);

export { ArrowKeysTest };
