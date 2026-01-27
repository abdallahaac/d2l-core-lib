import '../../colors/colors.js';
import '../../button/button-subtle.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { HierarchicalViewMixin } from '../../hierarchical-view/hierarchical-view-mixin.js';
import { LocalizeCoreElement } from '../../../helpers/localize-core-element.js';
import { css as i$1 } from '../../../node_modules/@lit/reactive-element/css-tag.js';

class DemoView extends LocalizeCoreElement(HierarchicalViewMixin(i)) {

	static get styles() {
		return [ super.styles,
			i$1`
				:host {
					box-sizing: border-box;
					color: var(--d2l-color-ferrite);
					cursor: default;
				}
				.d2l-hierarchical-view-content {
					padding: 12px;
				}
			`
		];
	}

	render() {
		return b`
			<div class="d2l-hierarchical-view-content">
				<div>Trysail Sail ho Corsair red ensign hulk smartly boom jib rum gangway. Case shot Shiver me timbers gangplank crack Jennys tea cup ballast Blimey lee snow crow's nest rutters.</div>
				<div>
					<d2l-button-subtle text="${this.localize('components.pager-load-more.action')}"></d2l-button-subtle>
				</div>
			</div>
		`;
	}

}

customElements.define('d2l-dropdown-menu-demo-view', DemoView);
