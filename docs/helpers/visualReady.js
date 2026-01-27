[...document.fonts].forEach(font => font.load());

const visualReady = Promise.all([document.fonts.ready]);

export { visualReady };
