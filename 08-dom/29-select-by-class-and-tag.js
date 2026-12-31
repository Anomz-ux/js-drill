const SUBTITLE_SELECTOR = '.section-title';
// "querySelector" returns only the first element that matches.
// If the page has several paragraphs, the others are left unchanged.
// A tag selector is riskier than an id because many elements share the
// same tag, so it can pick the wrong one. An id or class is safer.
const PARAGRAPH_SELECTOR = 'p';

const NEW_SUBTITLE_TEXT = 'Subtitle Updated!';
const NEW_PARAGRAPH_TEXT = 'Paragraph Updated!';

const SUBTITLE_NOT_FOUND_MESSAGE = 'Subtitle element not found.';
const PARAGRAPH_NOT_FOUND_MESSAGE = 'Paragraph element not found.';

const subtitleElement = document.querySelector(SUBTITLE_SELECTOR);
const paragraphElement = document.querySelector(PARAGRAPH_SELECTOR);

let errorCount = 0;

if (subtitleElement === null) {
  console.error(SUBTITLE_NOT_FOUND_MESSAGE);
  errorCount += 1;
}

if (paragraphElement === null) {
  console.error(PARAGRAPH_NOT_FOUND_MESSAGE);
  errorCount += 1;
}

if (errorCount === 0) {
  subtitleElement.textContent = NEW_SUBTITLE_TEXT;
  paragraphElement.textContent = NEW_PARAGRAPH_TEXT;
}