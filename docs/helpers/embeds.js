import '../node_modules/@lit/reactive-element/reactive-element.js';
import { render as D, html as b, nothing as A } from '../node_modules/lit-html/lit-html.js';
import '../node_modules/lit-element/lit-element.js';
import { ifDefined as o$1 } from '../node_modules/lit-html/directives/if-defined.js';
import { map as o } from '../node_modules/lit-html/directives/map.js';
import { tryGetPluginByKey } from './plugins.js';

const embedTypeAttributeName = 'data-d2l-embed-type';

function tryGetEmbedRendererPlugin(embedType) {
	const embedRendererPlugin = tryGetPluginByKey('d2l-html-embed-renderer', embedType);
	if (!embedRendererPlugin) {
		console.warn(`d2l-html-embed-renderer: Can't find plugin for ${embedType} embed type.`);
	}

	return embedRendererPlugin;
}

async function createEmbedViewPlaceholder(embedType, props) {
	const embedRendererPlugin = tryGetEmbedRendererPlugin(embedType);
	if (!embedRendererPlugin) return;

	const placeholderData = await embedRendererPlugin.getViewPlaceholderData(props);
	const contents = placeholderData.contents
		? o(Object.entries(placeholderData.contents), ([id, content]) => b`<template data-d2l-embed-template-id=${id}>${content}</template>`)
		: A;

	const properties = placeholderData.properties ? JSON.stringify(placeholderData.properties) : undefined;

	return placeholderData.inline
		? b`
			<span data-d2l-embed-type="${embedType}" data-d2l-embed-props="${o$1(properties)}" style="${placeholderData.style}">
				${contents}
			</span>
		` : b`
			<div data-d2l-embed-type="${embedType}" data-d2l-embed-props="${o$1(properties)}" style="${placeholderData.style}">
				${contents}
			</div>
		`;
}

async function createEmbedEditorPlaceholder(embedType, props) {
	const embedRendererPlugin = tryGetEmbedRendererPlugin(embedType);
	if (!embedRendererPlugin) return;

	const placeholderData = await embedRendererPlugin.getEditorPlaceholderData(props);
	const text = placeholderData.text || A;

	const properties = placeholderData.properties ? JSON.stringify(placeholderData.properties) : undefined;

	return placeholderData.inline
		? b`
			<span
				contentEditable="${o$1(placeholderData.contentEditable)}"
				data-d2l-embed-type="${embedType}"
				data-d2l-embed-props="${o$1(properties)}"
				style="${placeholderData.style}">
				${text}
			</span>
		` : b`
			<div
				contentEditable="${o$1(placeholderData.contentEditable)}"
				data-d2l-embed-type="${embedType}"
				data-d2l-embed-props="${o$1(properties)}"
				style="${placeholderData.style}">
				${text}
			</div>
		`;
}

async function renderEmbeds(node) {
	const placeholders = [...node.querySelectorAll(`div[${embedTypeAttributeName}], span[${embedTypeAttributeName}]`)];
	if (placeholders.length === 0) return;

	const processPlaceholder = async placeholder => {
		const embedRendererPlugin = tryGetEmbedRendererPlugin(placeholder.dataset.d2lEmbedType);
		if (!embedRendererPlugin) return;

		const templates = [...placeholder.querySelectorAll('template[data-d2l-embed-template-id]')];
		const processedTemplates = await Promise.all(templates.map(async template => {
			const templateNode = template.content.cloneNode(true);
			await renderEmbeds(templateNode);
			return b`${templateNode}`;
		}));

		const processedTemplateContents = templates.reduce((acc, template, index) => {
			acc[template.dataset.d2lEmbedTemplateId] = processedTemplates[index];
			return acc;
		}, {});

		const props = JSON.parse(placeholder.dataset.d2lEmbedProps);
		return embedRendererPlugin.renderView(processedTemplateContents, props);
	};

	const embeds = await Promise.all(placeholders.map(processPlaceholder));
	placeholders.forEach((placeholder, index) => {
		if (!embeds[index]) {
			console.warn(`d2l-html-embed-renderer: Can't find valid embed for placeholder with ${placeholder.dataset.d2lEmbedType} embed type`);
		}

		D(embeds[index], placeholder.parentNode, { renderBefore: placeholder });
		placeholder.remove();
	});
}

export { createEmbedEditorPlaceholder, createEmbedViewPlaceholder, renderEmbeds };
