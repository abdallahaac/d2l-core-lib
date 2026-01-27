import '../node_modules/@lit/reactive-element/reactive-element.js';
import '../node_modules/lit-html/lit-html.js';
import '../node_modules/lit-element/lit-element.js';
import { unsafeCSS as r } from '../node_modules/@lit/reactive-element/css-tag.js';

function svgToCSS(svg) {
	return r(`url("data:image/svg+xml;base64,${btoa(svg)}")`);
}

export { svgToCSS };
