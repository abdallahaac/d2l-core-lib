import '../tab.js';
import '../tabs.js';
import '../tab-panel.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';

class TabsArray extends i {

	static get properties() {
		return {
			_tabs: { type: Array }
		};
	}

	constructor() {
		super();
		this._tabs = [{ text: 'Tab 1', selected: true }, { text: 'Tab 2' }, { text: 'Tab 3' }];
	}

	render() {
		return b`
			<d2l-tabs @d2l-tab-selected="${this._handleTabSelected}">
				${this._tabs.map((tab, index) => b`
					<d2l-tab text="${tab.text}" ?selected="${tab.selected}" slot="tabs" id="tab-${index}"></d2l-tab>
					<d2l-tab-panel labelled-by="tab-${index}" slot="panels">
						${tab.text} content goes here.
					</d2l-tab-panel>`
				)}
			</d2l-tabs>
		`;
	}

	_handleTabSelected(e) {
		const selectedTab = e.target;
		this._tabs = this._tabs.map(tab => {
			return {
				...tab,
				selected: tab.text === selectedTab.text
			};
		});
	}
}

customElements.define('d2l-tabs-array', TabsArray);
