import '../inputs/input-checkbox.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i$1 } from '../../node_modules/lit-element/lit-element.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { SelectionInfo } from './selection-mixin.js';
import { SelectionObserverMixin } from './selection-observer-mixin.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A checkbox that provides select-all behavior for selection components such as tables and lists.
 * @fires d2l-selection-observer-subscribe - Internal event
 */
class SelectAll extends FocusMixin(LocalizeCoreElement(SelectionObserverMixin(i$1))) {

	static get properties() {
		return {
			/**
			 * Disables the select all checkbox
			 * @type {boolean}
			 */
			disabled: { type: Boolean }
		};
	}

	static get styles() {
		return i`
			:host {
				display: inline-block;
				line-height: normal;
			}
			:host([hidden]) {
				display: none;
			}
		`;
	}

	constructor() {
		super();
		this.disabled = false;
	}

	static get focusElementSelector() {
		return 'd2l-input-checkbox';
	}

	render() {
		if (!this._provider || this._provider.selectionSingle) return;

		const summary = (this.selectionInfo.state === SelectionInfo.states.none ? this.localize('components.selection.select-all')
			: this.localize('components.selection.selected', 'count', this.selectionInfo.keys.length));

		return b`
			<d2l-input-checkbox
				label="${this.localize('components.selection.select-all')}"
				label-hidden
				@change="${this.#handleCheckboxChange}"
				?checked="${this.#getIsChecked()}"
				?disabled="${this.disabled}"
				description="${o(this.selectionInfo.state !== SelectionInfo.states.none ? summary : undefined)}"
				?indeterminate="${this.#getIsIndeterminate()}">
			</d2l-input-checkbox>
		`;
	}

	#getIsChecked() {
		return this.selectionInfo.state === SelectionInfo.states.all || this.selectionInfo.state === SelectionInfo.states.allPages;
	}

	#getIsIndeterminate() {
		return this.selectionInfo.state === SelectionInfo.states.some;
	}

	async #handleCheckboxChange(e) {
		const checkbox = e.target;
		if (this._provider) this._provider.setSelectionForAll(checkbox.checked, false);

		// keep inner checkbox checked and indeterminate in sync with this.state
		await this.updateComplete;
		checkbox.checked = this.#getIsChecked();
		checkbox.indeterminate = this.#getIsIndeterminate();
	}

}

customElements.define('d2l-selection-select-all', SelectAll);
