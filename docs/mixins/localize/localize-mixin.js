import { getLocalizeClass, validateMarkup, disallowedTagsRegex } from '../../node_modules/@brightspace-ui/intl/lib/localize.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { dedupeMixin } from '../../node_modules/@open-wc/dedupe-mixin/src/dedupeMixin.js';

const _LocalizeMixinBase = dedupeMixin(superclass => class LocalizeMixinBaseClass extends getLocalizeClass(superclass) {

	constructor() {
		super();
		super.constructor.setLocalizeMarkup(localizeMarkup);
		if (super.constructor.documentLocaleSettings.pseudoLocalization?.textFormat) {
			this.localize = (...args) => super.constructor.pseudoLocalize((...args) => super.localize(...args), ...args);
		}
	}

	connectedCallback() {
		super.connectedCallback();
		this.connect();
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this.disconnect();
		this.#updatedProperties.clear();
	}

	async getUpdateComplete() {
		await super.getUpdateComplete();
		const hasResources = this._hasResources();
		const resourcesLoaded = this.localize.resources !== undefined && !this.pristine;
		if (!hasResources || resourcesLoaded) {
			return;
		}
		await this.__resourcesLoadedPromise;
	}

	shouldUpdate(changedProperties) {

		const hasResources = this._hasResources();
		if (!hasResources) {
			return super.shouldUpdate(changedProperties);
		}

		const ready = this.localize.resources !== undefined && !this.pristine;

		if (!ready) {
			changedProperties.forEach((oldValue, propName) => {
				this.#updatedProperties.set(propName, oldValue);
			});
			return false;
		}

		this.#updatedProperties.forEach((oldValue, propName) => {
			if (!changedProperties.has(propName)) {
				changedProperties.set(propName, oldValue);
			}
		});
		this.#updatedProperties.clear();

		return super.shouldUpdate(changedProperties);
	}

	onLocalizeResourcesChange() {
		this.requestUpdate('localize');
	}

	#updatedProperties = new Map();

});

const LocalizeMixin = superclass => class extends _LocalizeMixinBase(superclass) {

	static getLocalizeResources() {
		return super._getLocalizeResources(...arguments);
	}

	static get localizeConfig() {
		return {};
	}

};

function localizeMarkup(strings, ...expressions) {
	strings.forEach(str => validateMarkup(str, disallowedTagsRegex));
	expressions.forEach(exp => validateMarkup(exp, disallowedTagsRegex));
	return Object.freeze({ ...b(strings, ...expressions), _localizeMarkup: true });
}

function generateLink({ href, target }) {
	import('../../components/link/link.js');
	return chunks => localizeMarkup`<d2l-link href="${o(href)}" target="${o(target)}">${chunks}</d2l-link>`;
}

function generateTooltipHelp({ contents }) {
	import('../../components/tooltip/tooltip-help.js');
	return chunks => localizeMarkup`<d2l-tooltip-help inherit-font-style text="${o(chunks)}">${contents}</d2l-tooltip-help>`;
}

export { LocalizeMixin, _LocalizeMixinBase, generateLink, generateTooltipHelp, localizeMarkup };
