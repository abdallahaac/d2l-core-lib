import '../input-radio.js';
import '../input-radio-group.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import '../../../node_modules/lit-element/lit-element.js';

const radioFixtures = {
	description: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" description="healthy option"></d2l-input-radio>
			<d2l-input-radio label="Baguette" description="French specialty" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" description="don't forget it"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledAllSecondChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" disabled></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" disabled checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye" disabled></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" checked disabled></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledFirstNoneChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" disabled></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledFirstTooltip: b`
		<d2l-input-radio-group label="Bread" style="padding: 20px;">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" disabled disabled-tooltip="Tooltip text"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledFirstTooltipChecked: b`
		<d2l-input-radio-group label="Bread" style="padding: 20px;">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" checked disabled disabled-tooltip="Tooltip text"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	disabledFirstTooltipThirdChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat" disabled disabled-tooltip="This option is currently unavailable."></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye" checked></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	horizontalLayout: b`
		<d2l-input-radio-group horizontal label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye" checked></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	inlineHelp: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat">
				<div slot="inline-help">A healthy option, rich in fiber and nutrients.</div>
			</d2l-input-radio>
			<d2l-input-radio label="Baguette" checked>
				<div slot="inline-help">A symbol of French culture and cuisine, with millions baked and consumed daily.</div>
			</d2l-input-radio>
			<d2l-input-radio label="Marble Rye">
				<div slot="inline-help">Characterized by its distinctive appearance, achieved by weaving together light and dark rye dough.</div>
			</d2l-input-radio>
		</d2l-input-radio-group>
	`,
	labelHidden: b`
		<d2l-input-radio-group label="Bread" label-hidden>
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	noneChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	requiredSecondChecked: b`
		<d2l-input-radio-group label="Bread" required>
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	requiredNoneChecked: b`
		<d2l-input-radio-group label="Bread" required>
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	secondChecked: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	secondCheckedNoValues: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	secondCheckedThirdDisabled: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye" disabled></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	secondCheckedThirdDisabledTooltip: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" value="whole-wheat"></d2l-input-radio>
			<d2l-input-radio label="Baguette" value="baguette" checked></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" value="marble-rye" disabled disabled-tooltip="This option is not available"></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	skeleton: b`
		<d2l-input-radio-group label="Bread" skeleton>
			<d2l-input-radio label="Whole wheat" skeleton></d2l-input-radio>
			<d2l-input-radio label="Baguette" checked skeleton></d2l-input-radio>
			<d2l-input-radio label="Marble Rye" skeleton></d2l-input-radio>
		</d2l-input-radio-group>
	`,
	supporting: b`
		<d2l-input-radio-group label="Bread">
			<d2l-input-radio label="Whole wheat" checked></d2l-input-radio>
			<d2l-input-radio label="Baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye"></d2l-input-radio>
			<d2l-input-radio label="Other" supporting-hidden-when-unchecked>
				<div slot="supporting" style="border: 1px solid black; padding: 6px;">Sourdough</div>
			</d2l-input-radio>
		</d2l-input-radio-group>
	`,
	supportingHorizontal: b`
		<d2l-input-radio-group label="Bread" horizontal>
			<d2l-input-radio label="Whole wheat" checked></d2l-input-radio>
			<d2l-input-radio label="Baguette"></d2l-input-radio>
			<d2l-input-radio label="Marble Rye"></d2l-input-radio>
			<d2l-input-radio label="Other" supporting-hidden-when-unchecked>
				<div slot="supporting" style="border: 1px solid black; padding: 6px;">Sourdough</div>
			</d2l-input-radio>
		</d2l-input-radio-group>
	`
};

export { radioFixtures };
