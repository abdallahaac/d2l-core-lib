import { LocalizeMixin, generateLink } from '../localize-mixin.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';

class Mission extends LocalizeMixin(i) {

	static get localizeConfig() {
		const langResources = {
			'en': { mission: '<b>Transforming</b> the way <linkEarth>the world</linkEarth> learns' },
			'fr': { mission: '<b>Transformer</b> la façon dont <linkEarth>le monde</linkEarth> apprend' }
		};
		return {
			importFunc: async lang => langResources[lang]
		};
	}

	render() {
		const replacements = {
			linkEarth: generateLink({ href: 'https://wikipedia.org/wiki/Earth', target: '_blank' }),
		};

		return this.localizeHTML('mission', replacements);
	}
}

customElements.define('d2l-mission', Mission);
