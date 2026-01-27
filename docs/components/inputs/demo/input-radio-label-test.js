import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { radioStyles } from '../input-radio-styles.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class TestInputRadioLabel extends i {

	static get styles() {
		return [ radioStyles,
			i$1`
				:host {
					display: block;
					overflow: hidden;
					width: 200px;
				}
			`
		];
	}

	render() {
		return b`
			<label class="d2l-input-radio-label">
				<input type="radio" name="myGroup" value="normal" checked>
				Option 1
			</label>
			<label class="d2l-input-radio-label">
				<input type="radio" name="myGroup" value="invalid" aria-invalid="true">
				Option 2 (invalid)
			</label>
			<label class="d2l-input-radio-label d2l-input-radio-label-disabled">
				<input type="radio" name="myGroup" value="disabled" disabled>
				Option 3 (disabled)
			</label>
			<label class="d2l-input-radio-label">
				<input type="radio" name="myGroup" value="long">
				Label for radio that wraps nicely onto
				multiple lines and stays aligned
			</label>
			<label class="d2l-input-radio-label">
				<input type="radio" name="myGroup" value="long">
				https://en.wikipedia.org/wiki/Dark_matter
			</label>
		`;
	}

}
customElements.define('d2l-test-input-radio-label', TestInputRadioLabel);
