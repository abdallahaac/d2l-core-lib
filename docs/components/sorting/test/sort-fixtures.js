import '../sort.js';
import '../sort-item.js';
import '../../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../../node_modules/lit-html/lit-html.js';
import '../../../node_modules/lit-element/lit-element.js';

const sortFixtures = {
	closed: b`
		<d2l-sort>
			<d2l-sort-item text="Most Relevant" value="relevant" selected></d2l-sort-item>
			<d2l-sort-item text="Recently Updated" value="updated"></d2l-sort-item>
			<d2l-sort-item text="Highest Rated" value="rating"></d2l-sort-item>
		</d2l-sort>
	`,
	disabled: b`
		<d2l-sort disabled>
			<d2l-sort-item text="Most Relevant" value="relevant" selected></d2l-sort-item>
			<d2l-sort-item text="Recently Updated" value="updated"></d2l-sort-item>
			<d2l-sort-item text="Highest Rated" value="rating"></d2l-sort-item>
		</d2l-sort>
	`,
	opened: b`
		<d2l-sort opened>
			<d2l-sort-item text="Most Relevant" value="relevant" selected></d2l-sort-item>
			<d2l-sort-item text="Recently Updated" value="updated"></d2l-sort-item>
			<d2l-sort-item text="Highest Rated" value="rating"></d2l-sort-item>
		</d2l-sort>
	`
};

export { sortFixtures };
