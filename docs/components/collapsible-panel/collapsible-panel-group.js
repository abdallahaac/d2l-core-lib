import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { classMap as e } from '../../node_modules/lit-html/directives/class-map.js';
import { SkeletonGroupMixin } from '../skeleton/skeleton-group-mixin.js';
import { SubscriberRegistryController } from '../../controllers/subscriber/subscriberControllers.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * A component that renders a container and layout for collapsible panels
 * @slot - Slot for panels. Only accepts `d2l-collapsible-panel`
 */
class CollapsiblePanelGroup extends SkeletonGroupMixin(i) {

	static get properties() {
		return {
			_spaced: { state: true }
		};
	}

	static get styles() {
		return i$1`
			:host ::slotted(*) {
				display: none;
			}
			:host ::slotted(d2l-collapsible-panel) {
				display: unset;
			}
			.spaced {
				display: flex;
				flex-direction: column;
				row-gap: 0.5rem;
			}
		`;
	}

	constructor() {
		super();
		this._panels = new SubscriberRegistryController(this, 'collapsible-panel-group');
		this._spaced = true;
	}

	render() {
		const classes = {
			spaced: this._spaced,
		};

		return b`<slot class="${e(classes)}"></slot>`;
	}

	_updatePanelAttributes() {
		const panels = this.shadowRoot
			?.querySelector('slot')
			?.assignedNodes({ flatten: true })
			.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.tagName === 'D2L-COLLAPSIBLE-PANEL');
		if (!panels?.length) return;

		const isInline = panels[0].type === 'inline';
		this._spaced = !isInline;
		panels.forEach((p, idx) => p._isLastPanelInGroup = idx === panels.length - 1);
	}
}

customElements.define('d2l-collapsible-panel-group', CollapsiblePanelGroup);
