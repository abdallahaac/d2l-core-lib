import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { nothing as A, html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { bodyCompactStyles } from '../typography/styles.js';
import { formatNumber } from '../../node_modules/@brightspace-ui/intl/lib/number.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { SelectionInfo } from './selection-mixin.js';
import { SelectionObserverMixin } from './selection-observer-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A summary showing the current selected count.
 * @fires d2l-selection-observer-subscribe - Internal event
 */
class Summary extends LocalizeCoreElement(SelectionObserverMixin(i)) {

	static get properties() {
		return {
			/**
			 * Text to display if no items are selected
			 * @type {string}
			 */
			noSelectionText: { type: String, attribute: 'no-selection-text' }
		};
	}

	static get styles() {
		return [bodyCompactStyles, i$1`
			:host {
				display: inline-block;
			}
			:host([hidden]) {
				display: none;
			}
			p {
				margin: 0;
			}
		`];
	}

	render() {
		if (!this._summary) {
			return A;
		}
		return b`
			<p class="d2l-body-compact">${this._summary}</p>
		`;
	}

	willUpdate(changedProperties) {
		if (changedProperties.has('_provider') || changedProperties.has('selectionInfo') || changedProperties.has('noSelectionText')) {
			this._updateSelectSummary();
		}
	}

	_updateSelectSummary() {
		if (this._provider?.selectionSingle) {
			this._summary = null;
			return;
		}

		/* If lazy loading items is supported (ex. d2l-list) then check the keys to determine if the plus sign should be included.
		 * If lazy loading is not supported (ex. d2l-table-wrapper), then skip this.
		 */
		let includePlus = false;
		if (this._provider && this._provider._getLazyLoadItems) {
			const lazyLoadListItems = this._provider._getLazyLoadItems();
			if (lazyLoadListItems.size > 0) {
				for (const selectedItemKey of this.selectionInfo.keys) {
					if (lazyLoadListItems.has(selectedItemKey)) {
						includePlus = true;
						break;
					}
				}
			}
		}

		const count = (this._provider && this.selectionInfo.state === SelectionInfo.states.allPages) ?
			this._provider.itemCount : this.selectionInfo.keys.length;

		if (this.selectionInfo.state === SelectionInfo.states.none && this.noSelectionText) {
			this._summary = this.noSelectionText;
		} else if (includePlus) {
			this._summary = this.localize('components.selection.selected-plus', 'count', formatNumber(count));
		} else {
			this._summary = this.localize('components.selection.selected', 'count', formatNumber(count));
		}
	}

}

customElements.define('d2l-selection-summary', Summary);
