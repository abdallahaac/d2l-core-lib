import { LocalizeMixin } from '../mixins/localize/localize-mixin.js';

function __variableDynamicImportRuntime0__(path) {
  switch (path) {
    case '../lang/ar.js': return import('../lang/ar.js');
    case '../lang/cy.js': return import('../lang/cy.js');
    case '../lang/da.js': return import('../lang/da.js');
    case '../lang/de.js': return import('../lang/de.js');
    case '../lang/en-gb.js': return import('../lang/en-gb.js');
    case '../lang/en.js': return import('../lang/en.js');
    case '../lang/es-es.js': return import('../lang/es-es.js');
    case '../lang/es.js': return import('../lang/es.js');
    case '../lang/fr-fr.js': return import('../lang/fr-fr.js');
    case '../lang/fr.js': return import('../lang/fr.js');
    case '../lang/haw.js': return import('../lang/haw.js');
    case '../lang/hi.js': return import('../lang/hi.js');
    case '../lang/ja.js': return import('../lang/ja.js');
    case '../lang/ko.js': return import('../lang/ko.js');
    case '../lang/mi.js': return import('../lang/mi.js');
    case '../lang/nl.js': return import('../lang/nl.js');
    case '../lang/pt.js': return import('../lang/pt.js');
    case '../lang/sv.js': return import('../lang/sv.js');
    case '../lang/th.js': return import('../lang/th.js');
    case '../lang/tr.js': return import('../lang/tr.js');
    case '../lang/vi.js': return import('../lang/vi.js');
    case '../lang/zh-cn.js': return import('../lang/zh-cn.js');
    case '../lang/zh-tw.js': return import('../lang/zh-tw.js');
    default: return new Promise(function(resolve, reject) {
      (typeof queueMicrotask === 'function' ? queueMicrotask : setTimeout)(
        reject.bind(null, new Error("Unknown variable dynamic import: " + path))
      );
    })
   }
 }

const LocalizeCoreElement = superclass => class extends LocalizeMixin(superclass) {

	static get localizeConfig() {
		return {
			importFunc: async lang => (await __variableDynamicImportRuntime0__(`../lang/${lang}.js`)).default,
			loadCommon: true
		};
	}

};

export { LocalizeCoreElement };
