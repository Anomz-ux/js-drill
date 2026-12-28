const TITLE_NOT_FOUND_MESSAGE = 'Title element not found.';

const TITLE_SELECTOR = '#page-title';

const NEW_TITLE_TEXT = 'Hello, DOM!';

const titleElement = document.querySelector(TITLE_SELECTOR);

if (titleElement === null) {
  console.error(TITLE_NOT_FOUND_MESSAGE);
} else {
  titleElement.textContent = NEW_TITLE_TEXT;
}