import '../input-checkbox.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import '../../../node_modules/lit-element/lit-element.js';

const checkboxFixtures = {
	/* label variants */
	labelAria: b`<d2l-input-checkbox aria-label="label aria"></d2l-input-checkbox>`,
	labelNormal: b`<d2l-input-checkbox label="label normal"></d2l-input-checkbox>`,
	labelHidden: b`<d2l-input-checkbox label="label hidden" label-hidden></d2l-input-checkbox>`,
	labelSlotted: b`<d2l-input-checkbox>label slotted</d2l-input-checkbox>`,
	labelMultiline: b`<d2l-input-checkbox style="overflow: hidden; width: 200px;" label="Label for checkbox that wraps nicely onto multiple lines and stays aligned"></d2l-input-checkbox>`,
	labelMultilineUnbreakable: b`<d2l-input-checkbox style="overflow: hidden; width: 200px;" label="https://en.wikipedia.org/wiki/Dark_matter"></d2l-input-checkbox>`,
	/* checkbox variants */
	checked: b`<d2l-input-checkbox label="label" checked></d2l-input-checkbox>`,
	unchecked: b`<d2l-input-checkbox label="label"></d2l-input-checkbox>`,
	indeterminateChecked: b`<d2l-input-checkbox label="label" indeterminate checked></d2l-input-checkbox>`,
	indeterminateUnchecked: b`<d2l-input-checkbox label="label" indeterminate></d2l-input-checkbox>`,
	/* disabled variants */
	disabled: b`<d2l-input-checkbox label="label" disabled></d2l-input-checkbox>`,
	disabledTooltip: b`<d2l-input-checkbox label="label" disabled disabled-tooltip="Tooltip text" style="margin-top: 100px;"></d2l-input-checkbox>`,
	/* supporting slot */
	supporting: b`
		<d2l-input-checkbox label="Label for checkbox">
			<div slot="supporting" style="color: #999999;">
				Additional content can go here and will<br>
				also line up nicely with the checkbox.
			</div>
		</d2l-input-checkbox>
	`,

};

export { checkboxFixtures };
