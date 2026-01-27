import { getDocumentLocaleSettings } from '../../node_modules/@brightspace-ui/intl/lib/common.js';
import { dedupeMixin } from '../../node_modules/@open-wc/dedupe-mixin/src/dedupeMixin.js';

const RtlMixin = dedupeMixin(superclass => class extends superclass {

	static get properties() {
		return {
			/**
			 * @ignore
			 */
			// eslint-disable-next-line lit/no-native-attributes
			dir: { type: String, reflect: true }
		};
	}

	constructor() {
		super();
		this._localeSettings = getDocumentLocaleSettings();
		this._handleLanguageChange = this._handleLanguageChange.bind(this);
		this._handleLanguageChange();
	}

	connectedCallback() {
		super.connectedCallback();
		this._localeSettings.addChangeListener(this._handleLanguageChange);
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this._localeSettings.removeChangeListener(this._handleLanguageChange);
	}

	_handleLanguageChange() {
		const dir = document.documentElement.getAttribute('dir');
		// avoid reflecting "ltr" for better performance
		if (dir && (dir !== 'ltr' || this.dir === 'rtl')) {
			this.dir = dir;
		}
	}

});

export { RtlMixin };
