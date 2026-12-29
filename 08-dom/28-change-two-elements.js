const SUBTITLE_SELECTOR = '#subtitle';
const PARAGRAPH_SELECTOR = '#description';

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

// Both elements are updated only when both are found, so the page never
// changes halfway and the missing element is easier to trace.
if (errorCount === 0) {
  subtitleElement.textContent = NEW_SUBTITLE_TEXT;
  paragraphElement.textContent = NEW_PARAGRAPH_TEXT;
}