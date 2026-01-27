import resolve from '@rollup/plugin-node-resolve';

const stripD2lIconDefine = () => ({
	name: 'strip-d2l-icon-define',
	renderChunk(code) {
		const updated = code.replace(
			/if\\s*\\(!customElements\\.get\\(\"d2l-icon\"\\)\\)\\s*\\{\\s*customElements\\.define\\(\"d2l-icon\",\\s*Icon\\);\\s*\\}\\s*/g,
			''
		);
		if (updated === code) return null;
		return { code: updated, map: null };
	},
});

export default {
	input: 'brightspace-bundle/entry.js',
	output: {
		file: 'dist/brightspace-core-bundle.js',
		format: 'es',
		inlineDynamicImports: true,
	},
	plugins: [
		resolve({ browser: true }),
		stripD2lIconDefine(),
	],
	treeshake: true,
};
