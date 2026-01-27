let uniqueIndex = 0;

function getUniqueId() {
	uniqueIndex++;
	return `d2l-uid-${uniqueIndex}`;
}

export { getUniqueId };
