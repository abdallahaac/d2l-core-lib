import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { TabPanelMixin } from './tab-panel-mixin.js';

/**
 * A component for tab panel content.
 * @slot - Default content in tab panel
 */
class TabPanel extends TabPanelMixin(i) {

	render() {
		return b`<slot></slot>`;
	}

}

customElements.define('d2l-tab-panel', TabPanel);
