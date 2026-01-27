import '../overflow-group/overflow-group.js';
import './selection-select-all.js';
import './selection-select-all-pages.js';
import './selection-summary.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { nothing as A, html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { formatNumber } from '../../node_modules/@brightspace-ui/intl/lib/number.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';
import { PageableSubscriberMixin } from '../paging/pageable-subscriber-mixin.js';
import { SelectionObserverMixin } from './selection-observer-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * Controls for selection components (e.g. list, table-wrapper) containing select-all, etc.
 * @slot - Responsive container using `d2l-overflow-group` for `d2l-selection-action` elements
 * @fires d2l-selection-observer-subscribe - Internal event
 */
class SelectionControls extends PageableSubscriberMixin(SelectionObserverMixin(LocalizeCoreElement(i))) {

	static get properties() {
		return {
			/**
			 * Whether to render select-all and selection summary
			 * @type {boolean}
			 */
			noSelection: { type: Boolean, attribute: 'no-selection' },
			/**
			 * ADVANCED: Text to display if no items are selected (overrides pageable counts)
			 * @type {string}
			 */
			noSelectionText: { type: String, attribute: 'no-selection-text' },
			/**
			 * Disables sticky positioning for the controls
			 * @type {boolean}
			 */
			noSticky: { type: Boolean, attribute: 'no-sticky', reflect: true },
			/**
			 * Whether all pages can be selected
			 * @type {boolean}
			 */
			selectAllPagesAllowed: { type: Boolean, attribute: 'select-all-pages-allowed' },
			_hasActions: { state: true },
			_noSelectionText: { state: true },
			_scrolled: { type: Boolean, reflect: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: block;
				position: sticky;
				top: 0;
			}
			:host([no-sticky]) {
				position: static;
			}
			@media (prefers-reduced-motion: no-preference) {
				.d2l-selection-controls-shadow {
					transition: box-shadow 200ms ease-out;
				}
			}
			:host([_scrolled]) .d2l-selection-controls-shadow {
				background-color: var(--d2l-selection-controls-background-color, white);
				bottom: -4px;
				box-shadow: 0 8px 12px -9px rgba(0, 0, 0, 0.3);
				clip: rect(30px, auto, 200px, auto);
				display: var(--d2l-selection-controls-shadow-display, block);
				height: 40px;
				margin: 0 calc(-1*var(--d2l-selection-controls-padding, 0px));
				padding: 0 var(--d2l-selection-controls-padding, 0);
				position: absolute;
				width: 100%;
				z-index: -1;
			}
			:host([hidden]) {
				display: none;
			}
			.d2l-selection-controls-container {
				align-items: center;
				background-color: var(--d2l-selection-controls-background-color, white);
				display: flex;
				margin: 6px calc(-1*var(--d2l-selection-controls-padding, 0px));
				min-height: 54px;
				padding: 0 var(--d2l-selection-controls-padding, 0);
			}
			:host([no-sticky]) .d2l-selection-controls-container {
				background-color: transparent;
			}
			.d2l-selection-controls-container-slim {
				min-height: 36px;
			}
			d2l-selection-select-all, d2l-selection-summary {
				flex: none;
			}
			d2l-selection-select-all + d2l-selection-summary {
				margin-inline-start: 0.9rem;
			}
			d2l-selection-select-all-pages {
				flex: none;
				margin-inline-start: 0.45rem;
			}
			.d2l-selection-controls-actions {
				--d2l-overflow-group-justify-content: flex-end;
				flex: auto;
				margin-inline-end: var(--d2l-selection-controls-offset, 0);
				text-align: end;
			}
			.d2l-sticky-edge {
				left: 0;
				position: absolute;
				right: 0;
				top: -1px;
			}
		`;
	}

	constructor() {
		super();
		this.noSelection = false;
		this.noSticky = false;
		this.selectAllPagesAllowed = false;
		this._scrolled = false;
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this._stickyObserverDisconnect();
	}

	render() {
		const classes = this._getSelectionControlsContainerClasses();
		const label = (this._hasActions || !this.noSelection) ? this._getSelectionControlsLabel() : null;
		return b`
			<div class="d2l-sticky-edge"></div>
			<section class="${e(classes)}" aria-label="${o(label)}">
				${this.noSelection ? A : this._renderSelection()}
				<div class="d2l-selection-controls-actions">
					<d2l-overflow-group opener-type="icon"><slot @slotchange="${this._handleSlotChange}"></slot></d2l-overflow-group>
				</div>
			</section>
			${!this.noSticky ? b`<div class="d2l-selection-controls-shadow"></div>` : A}
		`;
	}

	updated(changedProperties) {
		super.updated(changedProperties);

		if (changedProperties.has('noSticky')) {
			this._stickyObserverUpdate();
		}
	}

	willUpdate(changedProperties) {
		if (changedProperties.has('noSelectionText') || changedProperties.has('_pageableInfo')) {
			this._noSelectionText = this.noSelectionText || this._getNoSelectionText();
		}
	}

	_getNoSelectionText() {
		if (!this._pageableInfo) return null;
		const { itemShowingCount: count, itemCount: totalCount } = this._pageableInfo;

		return (totalCount === null || count === totalCount)
			? this.localize('components.pageable.info', { count, countFormatted: formatNumber(count) })
			: this.localize('components.pageable.info-with-total', { totalCount, countFormatted: formatNumber(count), totalCountFormatted: formatNumber(totalCount) });
	}

	_getSelectionControlsContainerClasses() {
		return {
			'd2l-selection-controls-container': true,
			'd2l-selection-controls-container-slim': (!this._hasActions && !this.selectAllPagesAllowed)
		};
	}

	_getSelectionControlsLabel() {
		return this.localize('components.selection-controls.label');
	}

	_handleSlotChange(e) {
		this._hasActions = (e.target.assignedNodes({ flatten: true }).filter(node => node.nodeType === Node.ELEMENT_NODE).length > 0);
	}

	_renderSelection() {
		return b`
			${this._provider && !this._noSelectAll ? b`<d2l-selection-select-all></d2l-selection-select-all>` : A}
			<d2l-selection-summary no-selection-text="${o(this._noSelectionText)}"></d2l-selection-summary>
			${this.selectAllPagesAllowed ? b`<d2l-selection-select-all-pages></d2l-selection-select-all-pages>` : A}
		`;
	}

	_stickyObserverDisconnect() {
		if (this._stickyIntersectionObserver) {
			this._stickyIntersectionObserver.disconnect();
			this._stickyIntersectionObserver = undefined;
			this._scrolled = false;
		}
	}

	_stickyObserverUpdate() {
		this._stickyObserverDisconnect();

		if (!this.noSticky && typeof(IntersectionObserver) === 'function') {
			this._stickyIntersectionObserver = new IntersectionObserver(([e]) => {
				this._scrolled = !e.isIntersecting;
			});

			const target = this.shadowRoot.querySelector('.d2l-sticky-edge');
			this._stickyIntersectionObserver.observe(target);
		}
	}

}

customElements.define('d2l-selection-controls', SelectionControls);

export { SelectionControls };
