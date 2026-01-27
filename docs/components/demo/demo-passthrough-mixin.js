import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';

/**
 * Creates a Lit component that mirrors properties of another, and passes its properties through to
 * a specific rendered element.
 *
 * @param superclass The Lit class to mirror (will copy all its properties).
 * @param { String } target The element name or other selector string of the element to pass properties to.
 */
const DemoPassthroughMixin = (superclass, target) => class extends i {
	static get properties() {
		return Object.fromEntries(superclass.elementProperties);
	}

	firstUpdated() {
		this.target = this.shadowRoot.querySelector(target);
	}

	updated(changedProperties) {
		const propertyDefinitions = superclass.elementProperties;
		changedProperties.forEach((_value, key) => {
			if (propertyDefinitions.get(key)?.attribute !== false) this.target[key] = this[key];
		});
	}
};

export { DemoPassthroughMixin };
