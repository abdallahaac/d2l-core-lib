import '../../list/list.js';
import '../../list/list-item.js';
import '../../list/list-item-content.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../../node_modules/lit-element/lit-element.js';
import { runAsync, InitialStateError } from '../../../directives/run-async/run-async.js';
import { LoadingCompleteMixin } from '../../../mixins/loading-complete/loading-complete-mixin.js';

class DialogAsyncContent extends LoadingCompleteMixin(i) {

	static get properties() {
		return {
			href: { type: String }
		};
	}

	constructor() {
		super();
		this.href = null;
	}

	render() {
		return b`${runAsync(this.href, (href) => this._getContent(href), {
			success: (content) => content
		})}`;
	}

	_getContent(href) {
		return new Promise((resolve) => {
			if (!href) {
				throw new InitialStateError();
			}
			setTimeout(() => {
				resolve(b`
					<d2l-list>
						<d2l-list-item>
							<img slot="illustration" src="https://s.brightspace.com/course-images/images/38e839b1-37fa-470c-8830-b189ce4ae134/tile-high-density-max-size.jpg" @load="${this.#handleImageLoad}">
							<d2l-list-item-content>
								<div>Introductory Earth Sciences</div>
								<div slot="supporting-info">This course explores the geological process of the Earth's interior and surface. These include volcanism, earthquakes, mountains...</div>
							</d2l-list-item-content>
						</d2l-list-item>
						<d2l-list-item>
							<img slot="illustration" src="https://s.brightspace.com/course-images/images/e5fd575a-bc14-4a80-89e1-46f349a76178/tile-high-density-max-size.jpg" @load="${this.#handleImageLoad}">
							<d2l-list-item-content>
								<div>Engineering Materials for Energy Systems</div>
								<div slot="supporting-info">This course explores the geological processes of the Earth's interior and surface. These include volcanism, earthquakes, mountain...</div>
							</d2l-list-item-content>
						</d2l-list-item>
						<d2l-list-item>
							<img slot="illustration" src="https://s.brightspace.com/course-images/images/63b162ab-b582-4bf9-8c1d-1dad04714121/tile-high-density-max-size.jpg" @load="${this.#handleImageLoad}">
							<d2l-list-item-content>
								<div>Geomorphology and GIS </div>
								<div slot="supporting-info">This course explores the geological processes of the Earth's interior and surface. These include volcanism, earthquakes, mountain...</div>
							</d2l-list-item-content>
						</d2l-list-item>
					</d2l-list>
					`);
			}, 5000);
		});
	}

	#handleImageLoad() {
		const images = this.shadowRoot.querySelectorAll('img');
		for (const image of images) {
			if (!image.complete) return;
		}
		this.resolveLoadingComplete();
	}

}

customElements.define('d2l-dialog-demo-async-content', DialogAsyncContent);
