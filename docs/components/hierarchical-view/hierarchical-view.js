import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { HierarchicalViewMixin } from './hierarchical-view-mixin.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

/**
 * @fires d2l-hierarchical-view-show-start - Dispatched when child view will be shown (before animation begins)
 * @fires d2l-hierarchical-view-show-complete - Dispatched when child view is shown (when animation ends)
 * @fires d2l-hierarchical-view-hide-start - Dispatched when child view will be hidden (before animation begins)
 * @fires d2l-hierarchical-view-hide-complete - Dispatched when child view is hidden (when animation ends)
 * @fires d2l-hierarchical-view-resize - Dispatched when child view is resized
 */
class HierarchicalView extends HierarchicalViewMixin(i) {

	static get styles() {
		return [ super.styles, i$1`
			:host {
				display: inline-block;
			}
		`];
	}

	render() {
		return b`
			<div class="d2l-hierarchical-view-content">
				<slot></slot>
			</div>
		`;
	}
}

customElements.define('d2l-hierarchical-view', HierarchicalView);
