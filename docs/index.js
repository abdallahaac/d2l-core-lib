import './node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from './node_modules/lit-html/lit-html.js';
import { LitElement as i } from './node_modules/lit-element/lit-element.js';

class BuildInfo extends i {
	static get properties() {
		return {
			_buildDate: { state: true },
			_buildVersion: { state: true },
		};
	}

	constructor() {
		super();

		// These window vars will be automatically replaced when building.
		Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto' }).format(new Date());
		this._buildDate = "2026-01-27";
		this._buildVersion = "3.206.0";
	}

	render() {
		return b`
			<ul>
				<li><b>Build version:</b> ${this._buildVersion}</li>
				<li><b>Build date:</b> ${this._buildDate}</li>
			</ul>
		`;
	}
}

customElements.define('d2l-build-info', BuildInfo);

export { BuildInfo };
