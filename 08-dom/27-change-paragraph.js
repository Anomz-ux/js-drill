const PARAGRAPH_SELECTOR = '#description';

const NEW_PARAGRAPH_TEXT = 'Paragraph Updated!';

const PARAGRAPH_NOT_FOUND_MESSAGE = 'Paragraph element not found.';

const paragraphElement = document.querySelector(PARAGRAPH_SELECTOR);

if (paragraphElement === null) {
  console.error(PARAGRAPH_NOT_FOUND_MESSAGE);
} else {
  paragraphElement.textContent = NEW_PARAGRAPH_TEXT;
}