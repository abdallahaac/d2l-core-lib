import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { getNextFocusable, getPreviousFocusable } from '../../helpers/focus.js';
import { FocusMixin } from '../../mixins/focus/focus-mixin.js';
import { ifDefined as o } from '../../node_modules/lit-html/directives/if-defined.js';
import { isComposedAncestor } from '../../helpers/dom.js';
import { css as i$1 } from '../../node_modules/@lit/reactive-element/css-tag.js';

const traps = [];

/**
 * A generic container component to trap user focus.
 * @fires d2l-focus-trap-enter - Dispatched when focus enters the trap. May be used to override initial focus placement when focus enters the trap.
 */
class FocusTrap extends FocusMixin(i) {

	static get properties() {
		return {
			/**
			 * Whether the component should trap user focus.
			 * @type {boolean}
			 */
			trap: { type: Boolean },
			_legacyPromptIds: { state: true }
		};
	}

	static get styles() {
		return i$1`
			:host {
				display: inline-block;
			}
			:host([hidden]) {
				display: none;
			}
		`;
	}

	constructor() {
		super();
		this.trap = false;
		this._handleBodyFocus = this._handleBodyFocus.bind(this);
		this._handleLegacyPromptOpen = this._handleLegacyPromptOpen.bind(this);
		this._handleLegacyPromptClose = this._handleLegacyPromptClose.bind(this);
		this._legacyPromptIds = new Set();
	}

	static get focusElementSelector() {
		return '.d2l-focus-trap-start';
	}

	connectedCallback() {
		super.connectedCallback();
		document.body.addEventListener('focus', this._handleBodyFocus, true);
		document.body.addEventListener('d2l-legacy-prompt-open', this._handleLegacyPromptOpen);
		document.body.addEventListener('d2l-legacy-prompt-close', this._handleLegacyPromptClose);
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		document.body.removeEventListener('focus', this._handleBodyFocus, true);
		document.body.removeEventListener('d2l-legacy-prompt-open', this._handleLegacyPromptOpen);
		document.body.removeEventListener('d2l-legacy-prompt-close', this._handleLegacyPromptClose);
	}

	render() {
		const tabindex = (this.trap && this._legacyPromptIds.size === 0) ? '0' : undefined;
		return b`
			<span class="d2l-focus-trap-start" @focusin="${this._handleStartFocusIn}" tabindex="${o(tabindex)}"></span>
			<slot></slot>
			<span class="d2l-focus-trap-end" @focusin="${this._handleEndFocusIn}" tabindex="${o(tabindex)}"></span>
		`;
	}

	willUpdate(changedProperties) {
		if (!changedProperties.has('trap')) return;
		if (this.trap) {
			traps.push(this);
		} else {
			const trapIndex = traps.findIndex(trap => trap === this);
			if (trapIndex === -1) return;
			traps.splice(trapIndex, 1);
		}
	}

	static #exemptSelectors = [
		'.d2l-focus-trap-exempt',
		'.equatio-toolbar-wrapper',
		'.equatio-toolbar-shadow-root-container'
	].join(', ');

	_focusFirst() {
		const focusable = this.shadowRoot &&
			getNextFocusable(this.shadowRoot.querySelector('.d2l-focus-trap-start'));
		if (focusable) focusable.focus();
		this.dispatchEvent(new CustomEvent('d2l-focus-trap-enter', { bubbles: true, composed: true }));
	}

	_getContainer() {
		return this.shadowRoot && this.shadowRoot.querySelector('.d2l-focus-trap-start').parentNode;
	}

	_handleBodyFocus(e) {
		const lastTrap = traps[traps.length - 1];
		if (!this.trap || this._legacyPromptIds.size > 0 || lastTrap !== this) return;
		const container = this._getContainer();
		const target = e.composedPath()[0];
		if (isComposedAncestor(container, target) || FocusTrap.#isExempt(target)) return;
		this._focusFirst();
	}

	_handleEndFocusIn(e) {
		const container = this._getContainer();
		if (this.shadowRoot && (isComposedAncestor(container, e.relatedTarget) || FocusTrap.#isExempt(e.relatedTarget))) {
			// user is exiting trap via forward tabbing...
			const firstFocusable = getNextFocusable(this.shadowRoot.querySelector('.d2l-focus-trap-start'));
			if (firstFocusable) {
				firstFocusable.focus();
				return;
			}
		}
		this._focusFirst();
	}

	_handleLegacyPromptClose(e) {
		this._legacyPromptIds.delete(e.detail.id);
		this.requestUpdate();
	}

	_handleLegacyPromptOpen(e) {
		this._legacyPromptIds.add(e.detail.id);
		this.requestUpdate();
	}

	_handleStartFocusIn(e) {
		const container = this._getContainer();
		if (this.shadowRoot && (isComposedAncestor(container, e.relatedTarget) || FocusTrap.#isExempt(e.relatedTarget))) {
			// user is exiting trap via back tabbing...
			const lastFocusable = getPreviousFocusable(this.shadowRoot.querySelector('.d2l-focus-trap-end'));
			if (lastFocusable) {
				lastFocusable.focus();
				return;
			}
		}
		this._focusFirst();
	}

	static #isExempt(target) {
		return !!target?.closest(this.#exemptSelectors);
	}

}

customElements.define('d2l-focus-trap', FocusTrap);
