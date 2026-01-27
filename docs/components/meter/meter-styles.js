import '../colors/colors.js';
import '../../node_modules/@lit/reactive-element/reactive-element.js';
import '../../node_modules/lit-html/lit-html.js';
import '../../node_modules/lit-element/lit-element.js';
import { css as i } from '../../node_modules/@lit/reactive-element/css-tag.js';

const meterStyles = i`
	.d2l-meter-container {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.d2l-meter-full-bar,
	.d2l-meter-progress-bar {
		fill: none;
		stroke-linecap: round;
	}
	.d2l-meter-full-bar {
		stroke: var(--d2l-color-gypsum);
	}
	:host([foreground-light]) .d2l-meter-full-bar {
		stroke: rgba(255, 255, 255, 0.5);
	}
	.d2l-meter-progress-bar {
		stroke: var(--d2l-color-celestine);
	}
	:host([foreground-light]) .d2l-meter-progress-bar {
		stroke: white;
	}
	.d2l-meter-text {
		color: var(--d2l-color-ferrite);
		fill: var(--d2l-color-ferrite);
		line-height: 0.8rem;
		text-align: center;
	}
	:host([foreground-light]) .d2l-meter-text {
		color: white;
		fill: white;
	}
	.d2l-meter-text-ltr {
		direction: ltr;
	}
`;

export { meterStyles };
