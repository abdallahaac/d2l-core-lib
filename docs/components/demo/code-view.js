import '../../node_modules/prismjs/prism.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import { html as b } from '../../node_modules/lit-html/lit-html.js';
import { LitElement as i } from '../../node_modules/lit-element/lit-element.js';
import { styles } from './code-view-styles.js';
import { themeStyles } from './code-dark-plus-styles.js';
import { unsafeHTML as o } from '../../node_modules/lit-html/directives/unsafe-html.js';

function __variableDynamicImportRuntime0__(path) {
  switch (path) {
    case '../../node_modules/prismjs/components/prism-abap.min.js': return import('../../node_modules/prismjs/components/prism-abap.min.js');
    case '../../node_modules/prismjs/components/prism-abnf.min.js': return import('../../node_modules/prismjs/components/prism-abnf.min.js');
    case '../../node_modules/prismjs/components/prism-actionscript.min.js': return import('../../node_modules/prismjs/components/prism-actionscript.min.js');
    case '../../node_modules/prismjs/components/prism-ada.min.js': return import('../../node_modules/prismjs/components/prism-ada.min.js');
    case '../../node_modules/prismjs/components/prism-agda.min.js': return import('../../node_modules/prismjs/components/prism-agda.min.js');
    case '../../node_modules/prismjs/components/prism-al.min.js': return import('../../node_modules/prismjs/components/prism-al.min.js');
    case '../../node_modules/prismjs/components/prism-antlr4.min.js': return import('../../node_modules/prismjs/components/prism-antlr4.min.js');
    case '../../node_modules/prismjs/components/prism-apacheconf.min.js': return import('../../node_modules/prismjs/components/prism-apacheconf.min.js');
    case '../../node_modules/prismjs/components/prism-apex.min.js': return import('../../node_modules/prismjs/components/prism-apex.min.js');
    case '../../node_modules/prismjs/components/prism-apl.min.js': return import('../../node_modules/prismjs/components/prism-apl.min.js');
    case '../../node_modules/prismjs/components/prism-applescript.min.js': return import('../../node_modules/prismjs/components/prism-applescript.min.js');
    case '../../node_modules/prismjs/components/prism-aql.min.js': return import('../../node_modules/prismjs/components/prism-aql.min.js');
    case '../../node_modules/prismjs/components/prism-arduino.min.js': return import('../../node_modules/prismjs/components/prism-arduino.min.js');
    case '../../node_modules/prismjs/components/prism-arff.min.js': return import('../../node_modules/prismjs/components/prism-arff.min.js');
    case '../../node_modules/prismjs/components/prism-armasm.min.js': return import('../../node_modules/prismjs/components/prism-armasm.min.js');
    case '../../node_modules/prismjs/components/prism-arturo.min.js': return import('../../node_modules/prismjs/components/prism-arturo.min.js');
    case '../../node_modules/prismjs/components/prism-asciidoc.min.js': return import('../../node_modules/prismjs/components/prism-asciidoc.min.js');
    case '../../node_modules/prismjs/components/prism-asm6502.min.js': return import('../../node_modules/prismjs/components/prism-asm6502.min.js');
    case '../../node_modules/prismjs/components/prism-asmatmel.min.js': return import('../../node_modules/prismjs/components/prism-asmatmel.min.js');
    case '../../node_modules/prismjs/components/prism-aspnet.min.js': return import('../../node_modules/prismjs/components/prism-aspnet.min.js');
    case '../../node_modules/prismjs/components/prism-autohotkey.min.js': return import('../../node_modules/prismjs/components/prism-autohotkey.min.js');
    case '../../node_modules/prismjs/components/prism-autoit.min.js': return import('../../node_modules/prismjs/components/prism-autoit.min.js');
    case '../../node_modules/prismjs/components/prism-avisynth.min.js': return import('../../node_modules/prismjs/components/prism-avisynth.min.js');
    case '../../node_modules/prismjs/components/prism-avro-idl.min.js': return import('../../node_modules/prismjs/components/prism-avro-idl.min.js');
    case '../../node_modules/prismjs/components/prism-awk.min.js': return import('../../node_modules/prismjs/components/prism-awk.min.js');
    case '../../node_modules/prismjs/components/prism-bash.min.js': return import('../../node_modules/prismjs/components/prism-bash.min.js');
    case '../../node_modules/prismjs/components/prism-basic.min.js': return import('../../node_modules/prismjs/components/prism-basic.min.js');
    case '../../node_modules/prismjs/components/prism-batch.min.js': return import('../../node_modules/prismjs/components/prism-batch.min.js');
    case '../../node_modules/prismjs/components/prism-bbcode.min.js': return import('../../node_modules/prismjs/components/prism-bbcode.min.js');
    case '../../node_modules/prismjs/components/prism-bbj.min.js': return import('../../node_modules/prismjs/components/prism-bbj.min.js');
    case '../../node_modules/prismjs/components/prism-bicep.min.js': return import('../../node_modules/prismjs/components/prism-bicep.min.js');
    case '../../node_modules/prismjs/components/prism-birb.min.js': return import('../../node_modules/prismjs/components/prism-birb.min.js');
    case '../../node_modules/prismjs/components/prism-bison.min.js': return import('../../node_modules/prismjs/components/prism-bison.min.js');
    case '../../node_modules/prismjs/components/prism-bnf.min.js': return import('../../node_modules/prismjs/components/prism-bnf.min.js');
    case '../../node_modules/prismjs/components/prism-bqn.min.js': return import('../../node_modules/prismjs/components/prism-bqn.min.js');
    case '../../node_modules/prismjs/components/prism-brainfuck.min.js': return import('../../node_modules/prismjs/components/prism-brainfuck.min.js');
    case '../../node_modules/prismjs/components/prism-brightscript.min.js': return import('../../node_modules/prismjs/components/prism-brightscript.min.js');
    case '../../node_modules/prismjs/components/prism-bro.min.js': return import('../../node_modules/prismjs/components/prism-bro.min.js');
    case '../../node_modules/prismjs/components/prism-bsl.min.js': return import('../../node_modules/prismjs/components/prism-bsl.min.js');
    case '../../node_modules/prismjs/components/prism-c.min.js': return import('../../node_modules/prismjs/components/prism-c.min.js');
    case '../../node_modules/prismjs/components/prism-cfscript.min.js': return import('../../node_modules/prismjs/components/prism-cfscript.min.js');
    case '../../node_modules/prismjs/components/prism-chaiscript.min.js': return import('../../node_modules/prismjs/components/prism-chaiscript.min.js');
    case '../../node_modules/prismjs/components/prism-cil.min.js': return import('../../node_modules/prismjs/components/prism-cil.min.js');
    case '../../node_modules/prismjs/components/prism-cilkc.min.js': return import('../../node_modules/prismjs/components/prism-cilkc.min.js');
    case '../../node_modules/prismjs/components/prism-cilkcpp.min.js': return import('../../node_modules/prismjs/components/prism-cilkcpp.min.js');
    case '../../node_modules/prismjs/components/prism-clike.min.js': return import('../../node_modules/prismjs/components/prism-clike.min.js');
    case '../../node_modules/prismjs/components/prism-clojure.min.js': return import('../../node_modules/prismjs/components/prism-clojure.min.js');
    case '../../node_modules/prismjs/components/prism-cmake.min.js': return import('../../node_modules/prismjs/components/prism-cmake.min.js');
    case '../../node_modules/prismjs/components/prism-cobol.min.js': return import('../../node_modules/prismjs/components/prism-cobol.min.js');
    case '../../node_modules/prismjs/components/prism-coffeescript.min.js': return import('../../node_modules/prismjs/components/prism-coffeescript.min.js');
    case '../../node_modules/prismjs/components/prism-concurnas.min.js': return import('../../node_modules/prismjs/components/prism-concurnas.min.js');
    case '../../node_modules/prismjs/components/prism-cooklang.min.js': return import('../../node_modules/prismjs/components/prism-cooklang.min.js');
    case '../../node_modules/prismjs/components/prism-coq.min.js': return import('../../node_modules/prismjs/components/prism-coq.min.js');
    case '../../node_modules/prismjs/components/prism-core.min.js': return import('../../node_modules/prismjs/components/prism-core.min.js');
    case '../../node_modules/prismjs/components/prism-cpp.min.js': return import('../../node_modules/prismjs/components/prism-cpp.min.js');
    case '../../node_modules/prismjs/components/prism-crystal.min.js': return import('../../node_modules/prismjs/components/prism-crystal.min.js');
    case '../../node_modules/prismjs/components/prism-csharp.min.js': return import('../../node_modules/prismjs/components/prism-csharp.min.js');
    case '../../node_modules/prismjs/components/prism-cshtml.min.js': return import('../../node_modules/prismjs/components/prism-cshtml.min.js');
    case '../../node_modules/prismjs/components/prism-csp.min.js': return import('../../node_modules/prismjs/components/prism-csp.min.js');
    case '../../node_modules/prismjs/components/prism-css-extras.min.js': return import('../../node_modules/prismjs/components/prism-css-extras.min.js');
    case '../../node_modules/prismjs/components/prism-css.min.js': return import('../../node_modules/prismjs/components/prism-css.min.js');
    case '../../node_modules/prismjs/components/prism-csv.min.js': return import('../../node_modules/prismjs/components/prism-csv.min.js');
    case '../../node_modules/prismjs/components/prism-cue.min.js': return import('../../node_modules/prismjs/components/prism-cue.min.js');
    case '../../node_modules/prismjs/components/prism-cypher.min.js': return import('../../node_modules/prismjs/components/prism-cypher.min.js');
    case '../../node_modules/prismjs/components/prism-d.min.js': return import('../../node_modules/prismjs/components/prism-d.min.js');
    case '../../node_modules/prismjs/components/prism-dart.min.js': return import('../../node_modules/prismjs/components/prism-dart.min.js');
    case '../../node_modules/prismjs/components/prism-dataweave.min.js': return import('../../node_modules/prismjs/components/prism-dataweave.min.js');
    case '../../node_modules/prismjs/components/prism-dax.min.js': return import('../../node_modules/prismjs/components/prism-dax.min.js');
    case '../../node_modules/prismjs/components/prism-dhall.min.js': return import('../../node_modules/prismjs/components/prism-dhall.min.js');
    case '../../node_modules/prismjs/components/prism-diff.min.js': return import('../../node_modules/prismjs/components/prism-diff.min.js');
    case '../../node_modules/prismjs/components/prism-django.min.js': return import('../../node_modules/prismjs/components/prism-django.min.js');
    case '../../node_modules/prismjs/components/prism-dns-zone-file.min.js': return import('../../node_modules/prismjs/components/prism-dns-zone-file.min.js');
    case '../../node_modules/prismjs/components/prism-docker.min.js': return import('../../node_modules/prismjs/components/prism-docker.min.js');
    case '../../node_modules/prismjs/components/prism-dot.min.js': return import('../../node_modules/prismjs/components/prism-dot.min.js');
    case '../../node_modules/prismjs/components/prism-ebnf.min.js': return import('../../node_modules/prismjs/components/prism-ebnf.min.js');
    case '../../node_modules/prismjs/components/prism-editorconfig.min.js': return import('../../node_modules/prismjs/components/prism-editorconfig.min.js');
    case '../../node_modules/prismjs/components/prism-eiffel.min.js': return import('../../node_modules/prismjs/components/prism-eiffel.min.js');
    case '../../node_modules/prismjs/components/prism-ejs.min.js': return import('../../node_modules/prismjs/components/prism-ejs.min.js');
    case '../../node_modules/prismjs/components/prism-elixir.min.js': return import('../../node_modules/prismjs/components/prism-elixir.min.js');
    case '../../node_modules/prismjs/components/prism-elm.min.js': return import('../../node_modules/prismjs/components/prism-elm.min.js');
    case '../../node_modules/prismjs/components/prism-erb.min.js': return import('../../node_modules/prismjs/components/prism-erb.min.js');
    case '../../node_modules/prismjs/components/prism-erlang.min.js': return import('../../node_modules/prismjs/components/prism-erlang.min.js');
    case '../../node_modules/prismjs/components/prism-etlua.min.js': return import('../../node_modules/prismjs/components/prism-etlua.min.js');
    case '../../node_modules/prismjs/components/prism-excel-formula.min.js': return import('../../node_modules/prismjs/components/prism-excel-formula.min.js');
    case '../../node_modules/prismjs/components/prism-factor.min.js': return import('../../node_modules/prismjs/components/prism-factor.min.js');
    case '../../node_modules/prismjs/components/prism-false.min.js': return import('../../node_modules/prismjs/components/prism-false.min.js');
    case '../../node_modules/prismjs/components/prism-firestore-security-rules.min.js': return import('../../node_modules/prismjs/components/prism-firestore-security-rules.min.js');
    case '../../node_modules/prismjs/components/prism-flow.min.js': return import('../../node_modules/prismjs/components/prism-flow.min.js');
    case '../../node_modules/prismjs/components/prism-fortran.min.js': return import('../../node_modules/prismjs/components/prism-fortran.min.js');
    case '../../node_modules/prismjs/components/prism-fsharp.min.js': return import('../../node_modules/prismjs/components/prism-fsharp.min.js');
    case '../../node_modules/prismjs/components/prism-ftl.min.js': return import('../../node_modules/prismjs/components/prism-ftl.min.js');
    case '../../node_modules/prismjs/components/prism-gap.min.js': return import('../../node_modules/prismjs/components/prism-gap.min.js');
    case '../../node_modules/prismjs/components/prism-gcode.min.js': return import('../../node_modules/prismjs/components/prism-gcode.min.js');
    case '../../node_modules/prismjs/components/prism-gdscript.min.js': return import('../../node_modules/prismjs/components/prism-gdscript.min.js');
    case '../../node_modules/prismjs/components/prism-gedcom.min.js': return import('../../node_modules/prismjs/components/prism-gedcom.min.js');
    case '../../node_modules/prismjs/components/prism-gettext.min.js': return import('../../node_modules/prismjs/components/prism-gettext.min.js');
    case '../../node_modules/prismjs/components/prism-gherkin.min.js': return import('../../node_modules/prismjs/components/prism-gherkin.min.js');
    case '../../node_modules/prismjs/components/prism-git.min.js': return import('../../node_modules/prismjs/components/prism-git.min.js');
    case '../../node_modules/prismjs/components/prism-glsl.min.js': return import('../../node_modules/prismjs/components/prism-glsl.min.js');
    case '../../node_modules/prismjs/components/prism-gml.min.js': return import('../../node_modules/prismjs/components/prism-gml.min.js');
    case '../../node_modules/prismjs/components/prism-gn.min.js': return import('../../node_modules/prismjs/components/prism-gn.min.js');
    case '../../node_modules/prismjs/components/prism-go-module.min.js': return import('../../node_modules/prismjs/components/prism-go-module.min.js');
    case '../../node_modules/prismjs/components/prism-go.min.js': return import('../../node_modules/prismjs/components/prism-go.min.js');
    case '../../node_modules/prismjs/components/prism-gradle.min.js': return import('../../node_modules/prismjs/components/prism-gradle.min.js');
    case '../../node_modules/prismjs/components/prism-graphql.min.js': return import('../../node_modules/prismjs/components/prism-graphql.min.js');
    case '../../node_modules/prismjs/components/prism-groovy.min.js': return import('../../node_modules/prismjs/components/prism-groovy.min.js');
    case '../../node_modules/prismjs/components/prism-haml.min.js': return import('../../node_modules/prismjs/components/prism-haml.min.js');
    case '../../node_modules/prismjs/components/prism-handlebars.min.js': return import('../../node_modules/prismjs/components/prism-handlebars.min.js');
    case '../../node_modules/prismjs/components/prism-haskell.min.js': return import('../../node_modules/prismjs/components/prism-haskell.min.js');
    case '../../node_modules/prismjs/components/prism-haxe.min.js': return import('../../node_modules/prismjs/components/prism-haxe.min.js');
    case '../../node_modules/prismjs/components/prism-hcl.min.js': return import('../../node_modules/prismjs/components/prism-hcl.min.js');
    case '../../node_modules/prismjs/components/prism-hlsl.min.js': return import('../../node_modules/prismjs/components/prism-hlsl.min.js');
    case '../../node_modules/prismjs/components/prism-hoon.min.js': return import('../../node_modules/prismjs/components/prism-hoon.min.js');
    case '../../node_modules/prismjs/components/prism-hpkp.min.js': return import('../../node_modules/prismjs/components/prism-hpkp.min.js');
    case '../../node_modules/prismjs/components/prism-hsts.min.js': return import('../../node_modules/prismjs/components/prism-hsts.min.js');
    case '../../node_modules/prismjs/components/prism-http.min.js': return import('../../node_modules/prismjs/components/prism-http.min.js');
    case '../../node_modules/prismjs/components/prism-ichigojam.min.js': return import('../../node_modules/prismjs/components/prism-ichigojam.min.js');
    case '../../node_modules/prismjs/components/prism-icon.min.js': return import('../../node_modules/prismjs/components/prism-icon.min.js');
    case '../../node_modules/prismjs/components/prism-icu-message-format.min.js': return import('../../node_modules/prismjs/components/prism-icu-message-format.min.js');
    case '../../node_modules/prismjs/components/prism-idris.min.js': return import('../../node_modules/prismjs/components/prism-idris.min.js');
    case '../../node_modules/prismjs/components/prism-iecst.min.js': return import('../../node_modules/prismjs/components/prism-iecst.min.js');
    case '../../node_modules/prismjs/components/prism-ignore.min.js': return import('../../node_modules/prismjs/components/prism-ignore.min.js');
    case '../../node_modules/prismjs/components/prism-inform7.min.js': return import('../../node_modules/prismjs/components/prism-inform7.min.js');
    case '../../node_modules/prismjs/components/prism-ini.min.js': return import('../../node_modules/prismjs/components/prism-ini.min.js');
    case '../../node_modules/prismjs/components/prism-io.min.js': return import('../../node_modules/prismjs/components/prism-io.min.js');
    case '../../node_modules/prismjs/components/prism-j.min.js': return import('../../node_modules/prismjs/components/prism-j.min.js');
    case '../../node_modules/prismjs/components/prism-java.min.js': return import('../../node_modules/prismjs/components/prism-java.min.js');
    case '../../node_modules/prismjs/components/prism-javadoc.min.js': return import('../../node_modules/prismjs/components/prism-javadoc.min.js');
    case '../../node_modules/prismjs/components/prism-javadoclike.min.js': return import('../../node_modules/prismjs/components/prism-javadoclike.min.js');
    case '../../node_modules/prismjs/components/prism-javascript.min.js': return import('../../node_modules/prismjs/components/prism-javascript.min.js');
    case '../../node_modules/prismjs/components/prism-javastacktrace.min.js': return import('../../node_modules/prismjs/components/prism-javastacktrace.min.js');
    case '../../node_modules/prismjs/components/prism-jexl.min.js': return import('../../node_modules/prismjs/components/prism-jexl.min.js');
    case '../../node_modules/prismjs/components/prism-jolie.min.js': return import('../../node_modules/prismjs/components/prism-jolie.min.js');
    case '../../node_modules/prismjs/components/prism-jq.min.js': return import('../../node_modules/prismjs/components/prism-jq.min.js');
    case '../../node_modules/prismjs/components/prism-js-extras.min.js': return import('../../node_modules/prismjs/components/prism-js-extras.min.js');
    case '../../node_modules/prismjs/components/prism-js-templates.min.js': return import('../../node_modules/prismjs/components/prism-js-templates.min.js');
    case '../../node_modules/prismjs/components/prism-jsdoc.min.js': return import('../../node_modules/prismjs/components/prism-jsdoc.min.js');
    case '../../node_modules/prismjs/components/prism-json.min.js': return import('../../node_modules/prismjs/components/prism-json.min.js');
    case '../../node_modules/prismjs/components/prism-json5.min.js': return import('../../node_modules/prismjs/components/prism-json5.min.js');
    case '../../node_modules/prismjs/components/prism-jsonp.min.js': return import('../../node_modules/prismjs/components/prism-jsonp.min.js');
    case '../../node_modules/prismjs/components/prism-jsstacktrace.min.js': return import('../../node_modules/prismjs/components/prism-jsstacktrace.min.js');
    case '../../node_modules/prismjs/components/prism-jsx.min.js': return import('../../node_modules/prismjs/components/prism-jsx.min.js');
    case '../../node_modules/prismjs/components/prism-julia.min.js': return import('../../node_modules/prismjs/components/prism-julia.min.js');
    case '../../node_modules/prismjs/components/prism-keepalived.min.js': return import('../../node_modules/prismjs/components/prism-keepalived.min.js');
    case '../../node_modules/prismjs/components/prism-keyman.min.js': return import('../../node_modules/prismjs/components/prism-keyman.min.js');
    case '../../node_modules/prismjs/components/prism-kotlin.min.js': return import('../../node_modules/prismjs/components/prism-kotlin.min.js');
    case '../../node_modules/prismjs/components/prism-kumir.min.js': return import('../../node_modules/prismjs/components/prism-kumir.min.js');
    case '../../node_modules/prismjs/components/prism-kusto.min.js': return import('../../node_modules/prismjs/components/prism-kusto.min.js');
    case '../../node_modules/prismjs/components/prism-latex.min.js': return import('../../node_modules/prismjs/components/prism-latex.min.js');
    case '../../node_modules/prismjs/components/prism-latte.min.js': return import('../../node_modules/prismjs/components/prism-latte.min.js');
    case '../../node_modules/prismjs/components/prism-less.min.js': return import('../../node_modules/prismjs/components/prism-less.min.js');
    case '../../node_modules/prismjs/components/prism-lilypond.min.js': return import('../../node_modules/prismjs/components/prism-lilypond.min.js');
    case '../../node_modules/prismjs/components/prism-linker-script.min.js': return import('../../node_modules/prismjs/components/prism-linker-script.min.js');
    case '../../node_modules/prismjs/components/prism-liquid.min.js': return import('../../node_modules/prismjs/components/prism-liquid.min.js');
    case '../../node_modules/prismjs/components/prism-lisp.min.js': return import('../../node_modules/prismjs/components/prism-lisp.min.js');
    case '../../node_modules/prismjs/components/prism-livescript.min.js': return import('../../node_modules/prismjs/components/prism-livescript.min.js');
    case '../../node_modules/prismjs/components/prism-llvm.min.js': return import('../../node_modules/prismjs/components/prism-llvm.min.js');
    case '../../node_modules/prismjs/components/prism-log.min.js': return import('../../node_modules/prismjs/components/prism-log.min.js');
    case '../../node_modules/prismjs/components/prism-lolcode.min.js': return import('../../node_modules/prismjs/components/prism-lolcode.min.js');
    case '../../node_modules/prismjs/components/prism-lua.min.js': return import('../../node_modules/prismjs/components/prism-lua.min.js');
    case '../../node_modules/prismjs/components/prism-magma.min.js': return import('../../node_modules/prismjs/components/prism-magma.min.js');
    case '../../node_modules/prismjs/components/prism-makefile.min.js': return import('../../node_modules/prismjs/components/prism-makefile.min.js');
    case '../../node_modules/prismjs/components/prism-markdown.min.js': return import('../../node_modules/prismjs/components/prism-markdown.min.js');
    case '../../node_modules/prismjs/components/prism-markup-templating.min.js': return import('../../node_modules/prismjs/components/prism-markup-templating.min.js');
    case '../../node_modules/prismjs/components/prism-markup.min.js': return import('../../node_modules/prismjs/components/prism-markup.min.js');
    case '../../node_modules/prismjs/components/prism-mata.min.js': return import('../../node_modules/prismjs/components/prism-mata.min.js');
    case '../../node_modules/prismjs/components/prism-matlab.min.js': return import('../../node_modules/prismjs/components/prism-matlab.min.js');
    case '../../node_modules/prismjs/components/prism-maxscript.min.js': return import('../../node_modules/prismjs/components/prism-maxscript.min.js');
    case '../../node_modules/prismjs/components/prism-mel.min.js': return import('../../node_modules/prismjs/components/prism-mel.min.js');
    case '../../node_modules/prismjs/components/prism-mermaid.min.js': return import('../../node_modules/prismjs/components/prism-mermaid.min.js');
    case '../../node_modules/prismjs/components/prism-metafont.min.js': return import('../../node_modules/prismjs/components/prism-metafont.min.js');
    case '../../node_modules/prismjs/components/prism-mizar.min.js': return import('../../node_modules/prismjs/components/prism-mizar.min.js');
    case '../../node_modules/prismjs/components/prism-mongodb.min.js': return import('../../node_modules/prismjs/components/prism-mongodb.min.js');
    case '../../node_modules/prismjs/components/prism-monkey.min.js': return import('../../node_modules/prismjs/components/prism-monkey.min.js');
    case '../../node_modules/prismjs/components/prism-moonscript.min.js': return import('../../node_modules/prismjs/components/prism-moonscript.min.js');
    case '../../node_modules/prismjs/components/prism-n1ql.min.js': return import('../../node_modules/prismjs/components/prism-n1ql.min.js');
    case '../../node_modules/prismjs/components/prism-n4js.min.js': return import('../../node_modules/prismjs/components/prism-n4js.min.js');
    case '../../node_modules/prismjs/components/prism-nand2tetris-hdl.min.js': return import('../../node_modules/prismjs/components/prism-nand2tetris-hdl.min.js');
    case '../../node_modules/prismjs/components/prism-naniscript.min.js': return import('../../node_modules/prismjs/components/prism-naniscript.min.js');
    case '../../node_modules/prismjs/components/prism-nasm.min.js': return import('../../node_modules/prismjs/components/prism-nasm.min.js');
    case '../../node_modules/prismjs/components/prism-neon.min.js': return import('../../node_modules/prismjs/components/prism-neon.min.js');
    case '../../node_modules/prismjs/components/prism-nevod.min.js': return import('../../node_modules/prismjs/components/prism-nevod.min.js');
    case '../../node_modules/prismjs/components/prism-nginx.min.js': return import('../../node_modules/prismjs/components/prism-nginx.min.js');
    case '../../node_modules/prismjs/components/prism-nim.min.js': return import('../../node_modules/prismjs/components/prism-nim.min.js');
    case '../../node_modules/prismjs/components/prism-nix.min.js': return import('../../node_modules/prismjs/components/prism-nix.min.js');
    case '../../node_modules/prismjs/components/prism-nsis.min.js': return import('../../node_modules/prismjs/components/prism-nsis.min.js');
    case '../../node_modules/prismjs/components/prism-objectivec.min.js': return import('../../node_modules/prismjs/components/prism-objectivec.min.js');
    case '../../node_modules/prismjs/components/prism-ocaml.min.js': return import('../../node_modules/prismjs/components/prism-ocaml.min.js');
    case '../../node_modules/prismjs/components/prism-odin.min.js': return import('../../node_modules/prismjs/components/prism-odin.min.js');
    case '../../node_modules/prismjs/components/prism-opencl.min.js': return import('../../node_modules/prismjs/components/prism-opencl.min.js');
    case '../../node_modules/prismjs/components/prism-openqasm.min.js': return import('../../node_modules/prismjs/components/prism-openqasm.min.js');
    case '../../node_modules/prismjs/components/prism-oz.min.js': return import('../../node_modules/prismjs/components/prism-oz.min.js');
    case '../../node_modules/prismjs/components/prism-parigp.min.js': return import('../../node_modules/prismjs/components/prism-parigp.min.js');
    case '../../node_modules/prismjs/components/prism-parser.min.js': return import('../../node_modules/prismjs/components/prism-parser.min.js');
    case '../../node_modules/prismjs/components/prism-pascal.min.js': return import('../../node_modules/prismjs/components/prism-pascal.min.js');
    case '../../node_modules/prismjs/components/prism-pascaligo.min.js': return import('../../node_modules/prismjs/components/prism-pascaligo.min.js');
    case '../../node_modules/prismjs/components/prism-pcaxis.min.js': return import('../../node_modules/prismjs/components/prism-pcaxis.min.js');
    case '../../node_modules/prismjs/components/prism-peoplecode.min.js': return import('../../node_modules/prismjs/components/prism-peoplecode.min.js');
    case '../../node_modules/prismjs/components/prism-perl.min.js': return import('../../node_modules/prismjs/components/prism-perl.min.js');
    case '../../node_modules/prismjs/components/prism-php-extras.min.js': return import('../../node_modules/prismjs/components/prism-php-extras.min.js');
    case '../../node_modules/prismjs/components/prism-php.min.js': return import('../../node_modules/prismjs/components/prism-php.min.js');
    case '../../node_modules/prismjs/components/prism-phpdoc.min.js': return import('../../node_modules/prismjs/components/prism-phpdoc.min.js');
    case '../../node_modules/prismjs/components/prism-plant-uml.min.js': return import('../../node_modules/prismjs/components/prism-plant-uml.min.js');
    case '../../node_modules/prismjs/components/prism-plsql.min.js': return import('../../node_modules/prismjs/components/prism-plsql.min.js');
    case '../../node_modules/prismjs/components/prism-powerquery.min.js': return import('../../node_modules/prismjs/components/prism-powerquery.min.js');
    case '../../node_modules/prismjs/components/prism-powershell.min.js': return import('../../node_modules/prismjs/components/prism-powershell.min.js');
    case '../../node_modules/prismjs/components/prism-processing.min.js': return import('../../node_modules/prismjs/components/prism-processing.min.js');
    case '../../node_modules/prismjs/components/prism-prolog.min.js': return import('../../node_modules/prismjs/components/prism-prolog.min.js');
    case '../../node_modules/prismjs/components/prism-promql.min.js': return import('../../node_modules/prismjs/components/prism-promql.min.js');
    case '../../node_modules/prismjs/components/prism-properties.min.js': return import('../../node_modules/prismjs/components/prism-properties.min.js');
    case '../../node_modules/prismjs/components/prism-protobuf.min.js': return import('../../node_modules/prismjs/components/prism-protobuf.min.js');
    case '../../node_modules/prismjs/components/prism-psl.min.js': return import('../../node_modules/prismjs/components/prism-psl.min.js');
    case '../../node_modules/prismjs/components/prism-pug.min.js': return import('../../node_modules/prismjs/components/prism-pug.min.js');
    case '../../node_modules/prismjs/components/prism-puppet.min.js': return import('../../node_modules/prismjs/components/prism-puppet.min.js');
    case '../../node_modules/prismjs/components/prism-pure.min.js': return import('../../node_modules/prismjs/components/prism-pure.min.js');
    case '../../node_modules/prismjs/components/prism-purebasic.min.js': return import('../../node_modules/prismjs/components/prism-purebasic.min.js');
    case '../../node_modules/prismjs/components/prism-purescript.min.js': return import('../../node_modules/prismjs/components/prism-purescript.min.js');
    case '../../node_modules/prismjs/components/prism-python.min.js': return import('../../node_modules/prismjs/components/prism-python.min.js');
    case '../../node_modules/prismjs/components/prism-q.min.js': return import('../../node_modules/prismjs/components/prism-q.min.js');
    case '../../node_modules/prismjs/components/prism-qml.min.js': return import('../../node_modules/prismjs/components/prism-qml.min.js');
    case '../../node_modules/prismjs/components/prism-qore.min.js': return import('../../node_modules/prismjs/components/prism-qore.min.js');
    case '../../node_modules/prismjs/components/prism-qsharp.min.js': return import('../../node_modules/prismjs/components/prism-qsharp.min.js');
    case '../../node_modules/prismjs/components/prism-r.min.js': return import('../../node_modules/prismjs/components/prism-r.min.js');
    case '../../node_modules/prismjs/components/prism-racket.min.js': return import('../../node_modules/prismjs/components/prism-racket.min.js');
    case '../../node_modules/prismjs/components/prism-reason.min.js': return import('../../node_modules/prismjs/components/prism-reason.min.js');
    case '../../node_modules/prismjs/components/prism-regex.min.js': return import('../../node_modules/prismjs/components/prism-regex.min.js');
    case '../../node_modules/prismjs/components/prism-rego.min.js': return import('../../node_modules/prismjs/components/prism-rego.min.js');
    case '../../node_modules/prismjs/components/prism-renpy.min.js': return import('../../node_modules/prismjs/components/prism-renpy.min.js');
    case '../../node_modules/prismjs/components/prism-rescript.min.js': return import('../../node_modules/prismjs/components/prism-rescript.min.js');
    case '../../node_modules/prismjs/components/prism-rest.min.js': return import('../../node_modules/prismjs/components/prism-rest.min.js');
    case '../../node_modules/prismjs/components/prism-rip.min.js': return import('../../node_modules/prismjs/components/prism-rip.min.js');
    case '../../node_modules/prismjs/components/prism-roboconf.min.js': return import('../../node_modules/prismjs/components/prism-roboconf.min.js');
    case '../../node_modules/prismjs/components/prism-robotframework.min.js': return import('../../node_modules/prismjs/components/prism-robotframework.min.js');
    case '../../node_modules/prismjs/components/prism-ruby.min.js': return import('../../node_modules/prismjs/components/prism-ruby.min.js');
    case '../../node_modules/prismjs/components/prism-rust.min.js': return import('../../node_modules/prismjs/components/prism-rust.min.js');
    case '../../node_modules/prismjs/components/prism-sas.min.js': return import('../../node_modules/prismjs/components/prism-sas.min.js');
    case '../../node_modules/prismjs/components/prism-sass.min.js': return import('../../node_modules/prismjs/components/prism-sass.min.js');
    case '../../node_modules/prismjs/components/prism-scala.min.js': return import('../../node_modules/prismjs/components/prism-scala.min.js');
    case '../../node_modules/prismjs/components/prism-scheme.min.js': return import('../../node_modules/prismjs/components/prism-scheme.min.js');
    case '../../node_modules/prismjs/components/prism-scss.min.js': return import('../../node_modules/prismjs/components/prism-scss.min.js');
    case '../../node_modules/prismjs/components/prism-shell-session.min.js': return import('../../node_modules/prismjs/components/prism-shell-session.min.js');
    case '../../node_modules/prismjs/components/prism-smali.min.js': return import('../../node_modules/prismjs/components/prism-smali.min.js');
    case '../../node_modules/prismjs/components/prism-smalltalk.min.js': return import('../../node_modules/prismjs/components/prism-smalltalk.min.js');
    case '../../node_modules/prismjs/components/prism-smarty.min.js': return import('../../node_modules/prismjs/components/prism-smarty.min.js');
    case '../../node_modules/prismjs/components/prism-sml.min.js': return import('../../node_modules/prismjs/components/prism-sml.min.js');
    case '../../node_modules/prismjs/components/prism-solidity.min.js': return import('../../node_modules/prismjs/components/prism-solidity.min.js');
    case '../../node_modules/prismjs/components/prism-solution-file.min.js': return import('../../node_modules/prismjs/components/prism-solution-file.min.js');
    case '../../node_modules/prismjs/components/prism-soy.min.js': return import('../../node_modules/prismjs/components/prism-soy.min.js');
    case '../../node_modules/prismjs/components/prism-sparql.min.js': return import('../../node_modules/prismjs/components/prism-sparql.min.js');
    case '../../node_modules/prismjs/components/prism-splunk-spl.min.js': return import('../../node_modules/prismjs/components/prism-splunk-spl.min.js');
    case '../../node_modules/prismjs/components/prism-sqf.min.js': return import('../../node_modules/prismjs/components/prism-sqf.min.js');
    case '../../node_modules/prismjs/components/prism-sql.min.js': return import('../../node_modules/prismjs/components/prism-sql.min.js');
    case '../../node_modules/prismjs/components/prism-squirrel.min.js': return import('../../node_modules/prismjs/components/prism-squirrel.min.js');
    case '../../node_modules/prismjs/components/prism-stan.min.js': return import('../../node_modules/prismjs/components/prism-stan.min.js');
    case '../../node_modules/prismjs/components/prism-stata.min.js': return import('../../node_modules/prismjs/components/prism-stata.min.js');
    case '../../node_modules/prismjs/components/prism-stylus.min.js': return import('../../node_modules/prismjs/components/prism-stylus.min.js');
    case '../../node_modules/prismjs/components/prism-supercollider.min.js': return import('../../node_modules/prismjs/components/prism-supercollider.min.js');
    case '../../node_modules/prismjs/components/prism-swift.min.js': return import('../../node_modules/prismjs/components/prism-swift.min.js');
    case '../../node_modules/prismjs/components/prism-systemd.min.js': return import('../../node_modules/prismjs/components/prism-systemd.min.js');
    case '../../node_modules/prismjs/components/prism-t4-cs.min.js': return import('../../node_modules/prismjs/components/prism-t4-cs.min.js');
    case '../../node_modules/prismjs/components/prism-t4-templating.min.js': return import('../../node_modules/prismjs/components/prism-t4-templating.min.js');
    case '../../node_modules/prismjs/components/prism-t4-vb.min.js': return import('../../node_modules/prismjs/components/prism-t4-vb.min.js');
    case '../../node_modules/prismjs/components/prism-tap.min.js': return import('../../node_modules/prismjs/components/prism-tap.min.js');
    case '../../node_modules/prismjs/components/prism-tcl.min.js': return import('../../node_modules/prismjs/components/prism-tcl.min.js');
    case '../../node_modules/prismjs/components/prism-textile.min.js': return import('../../node_modules/prismjs/components/prism-textile.min.js');
    case '../../node_modules/prismjs/components/prism-toml.min.js': return import('../../node_modules/prismjs/components/prism-toml.min.js');
    case '../../node_modules/prismjs/components/prism-tremor.min.js': return import('../../node_modules/prismjs/components/prism-tremor.min.js');
    case '../../node_modules/prismjs/components/prism-tsx.min.js': return import('../../node_modules/prismjs/components/prism-tsx.min.js');
    case '../../node_modules/prismjs/components/prism-tt2.min.js': return import('../../node_modules/prismjs/components/prism-tt2.min.js');
    case '../../node_modules/prismjs/components/prism-turtle.min.js': return import('../../node_modules/prismjs/components/prism-turtle.min.js');
    case '../../node_modules/prismjs/components/prism-twig.min.js': return import('../../node_modules/prismjs/components/prism-twig.min.js');
    case '../../node_modules/prismjs/components/prism-typescript.min.js': return import('../../node_modules/prismjs/components/prism-typescript.min.js');
    case '../../node_modules/prismjs/components/prism-typoscript.min.js': return import('../../node_modules/prismjs/components/prism-typoscript.min.js');
    case '../../node_modules/prismjs/components/prism-unrealscript.min.js': return import('../../node_modules/prismjs/components/prism-unrealscript.min.js');
    case '../../node_modules/prismjs/components/prism-uorazor.min.js': return import('../../node_modules/prismjs/components/prism-uorazor.min.js');
    case '../../node_modules/prismjs/components/prism-uri.min.js': return import('../../node_modules/prismjs/components/prism-uri.min.js');
    case '../../node_modules/prismjs/components/prism-v.min.js': return import('../../node_modules/prismjs/components/prism-v.min.js');
    case '../../node_modules/prismjs/components/prism-vala.min.js': return import('../../node_modules/prismjs/components/prism-vala.min.js');
    case '../../node_modules/prismjs/components/prism-vbnet.min.js': return import('../../node_modules/prismjs/components/prism-vbnet.min.js');
    case '../../node_modules/prismjs/components/prism-velocity.min.js': return import('../../node_modules/prismjs/components/prism-velocity.min.js');
    case '../../node_modules/prismjs/components/prism-verilog.min.js': return import('../../node_modules/prismjs/components/prism-verilog.min.js');
    case '../../node_modules/prismjs/components/prism-vhdl.min.js': return import('../../node_modules/prismjs/components/prism-vhdl.min.js');
    case '../../node_modules/prismjs/components/prism-vim.min.js': return import('../../node_modules/prismjs/components/prism-vim.min.js');
    case '../../node_modules/prismjs/components/prism-visual-basic.min.js': return import('../../node_modules/prismjs/components/prism-visual-basic.min.js');
    case '../../node_modules/prismjs/components/prism-warpscript.min.js': return import('../../node_modules/prismjs/components/prism-warpscript.min.js');
    case '../../node_modules/prismjs/components/prism-wasm.min.js': return import('../../node_modules/prismjs/components/prism-wasm.min.js');
    case '../../node_modules/prismjs/components/prism-web-idl.min.js': return import('../../node_modules/prismjs/components/prism-web-idl.min.js');
    case '../../node_modules/prismjs/components/prism-wgsl.min.js': return import('../../node_modules/prismjs/components/prism-wgsl.min.js');
    case '../../node_modules/prismjs/components/prism-wiki.min.js': return import('../../node_modules/prismjs/components/prism-wiki.min.js');
    case '../../node_modules/prismjs/components/prism-wolfram.min.js': return import('../../node_modules/prismjs/components/prism-wolfram.min.js');
    case '../../node_modules/prismjs/components/prism-wren.min.js': return import('../../node_modules/prismjs/components/prism-wren.min.js');
    case '../../node_modules/prismjs/components/prism-xeora.min.js': return import('../../node_modules/prismjs/components/prism-xeora.min.js');
    case '../../node_modules/prismjs/components/prism-xml-doc.min.js': return import('../../node_modules/prismjs/components/prism-xml-doc.min.js');
    case '../../node_modules/prismjs/components/prism-xojo.min.js': return import('../../node_modules/prismjs/components/prism-xojo.min.js');
    case '../../node_modules/prismjs/components/prism-xquery.min.js': return import('../../node_modules/prismjs/components/prism-xquery.min.js');
    case '../../node_modules/prismjs/components/prism-yaml.min.js': return import('../../node_modules/prismjs/components/prism-yaml.min.js');
    case '../../node_modules/prismjs/components/prism-yang.min.js': return import('../../node_modules/prismjs/components/prism-yang.min.js');
    case '../../node_modules/prismjs/components/prism-zig.min.js': return import('../../node_modules/prismjs/components/prism-zig.min.js');
    default: return new Promise(function(resolve, reject) {
      (typeof queueMicrotask === 'function' ? queueMicrotask : setTimeout)(
        reject.bind(null, new Error("Unknown variable dynamic import: " + path))
      );
    })
   }
 }

class CodeView extends i {

	static get properties() {
		return {
			hideLanguage: { type: Boolean, reflect: true, attribute: 'hide-language' },
			language: { type: String, reflect: true },
			_code: { type: String }
		};
	}

	static get styles() {
		return [ themeStyles, styles ];
	}

	constructor() {
		super();
		this.language = 'html';
		this._dependenciesPromise = Promise.resolve();
	}

	attributeChangedCallback(name, oldval, newval) {
		if (name !== 'language' || oldval === newval) return;
		const language = this._getLanguage(newval);
		if (Prism.languages[language]) {
			this._dependenciesPromise = Promise.resolve();
		} else {
			this._dependenciesPromise = __variableDynamicImportRuntime0__(`../../node_modules/prismjs/components/prism-${language}.min.js`);
		}
		if (this.shadowRoot) this._updateCode(this.shadowRoot.querySelector('slot'));
		super.attributeChangedCallback(name, oldval, newval);
	}

	render() {
		return b`
			<div class="d2l-code-view-src"><slot @slotchange="${this._handleSlotChange}"></slot></div>
			<div data-language="${this.language}" class="d2l-code-view-code">${this._codeTemplate}</div>
		`;
	}

	forceUpdate() {
		if (this.shadowRoot) this._updateCode(this.shadowRoot.querySelector('slot'));
	}

	get _codeTemplate() {
		const code = this._code !== undefined ? o(this._code) : '';
		return b`<pre class="language-${this.language}"><code class="language-${this.language}">${code}</code></pre>`;
	}

	_formatCode(text) {

		if (!text) return text;

		let lines = text.replace(/\t/g, '  ').split('\n');

		// Shift indent left if possible, modified from:
		// https://github.com/PolymerElements/marked-element/blob/master/marked-element.js#L340-359
		const indent = lines.reduce((prev, line) => {

			// completely ignore blank lines
			if (/^\s*$/.test(line)) return prev;

			const lineIndent = line.match(/^(\s*)/)[0].length;
			if (prev === null) return lineIndent;
			return lineIndent < prev ? lineIndent : prev;

		}, null);

		// remove leading or trailing blank lines
		lines = lines.filter((line, index) => {
			if (index === 0 || index === lines.length - 1) return !/^\s*$/.test(line);
			return true;
		});

		return lines.map((l) => {
			return l.substr(indent);
		}).join('\n');
	}

	_getLanguage(language) {
		const aliases = { shell: 'bash' };
		return aliases[language] ? aliases[language] : language;
	}

	_getPrismGrammar(language) {
		language = this._getLanguage(language);
		if (Prism.languages[language]) return Prism.languages[language];
		else return Prism.languages.html;
	}

	_handleSlotChange(e) {
		this._updateCode(e.target);
	}

	async _updateCode(slot) {

		if (!slot) return;

		const nodes = slot.assignedNodes();
		if (nodes.length === 0) {
			this._code = '';
			return;
		}

		// Legacy-Edge there may be more than one node so concat textContent
		let code = this._formatCode(nodes.reduce((code, node) => code + node.textContent, ''));

		try {
			await this._dependenciesPromise;
			code = Prism.highlight(code, this._getPrismGrammar(this.language), this.language);
		} catch (ex) {
			// eslint-disable-next-line no-console
			console.log(ex);
		} finally {
			this._code = code;
		}

	}

}

customElements.define('d2l-code-view', CodeView);
