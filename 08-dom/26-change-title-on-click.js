const TITLE_SELECTOR = '#page-title';
const BUTTON_SELECTOR = '#change-title-button';

const CLICK_EVENT = 'click';

const NEW_TITLE_TEXT = 'Title Changed!';

const ELEMENT_NOT_FOUND_MESSAGE = 'Title element or change title button not found.';

const titleElement = document.querySelector(TITLE_SELECTOR);
const changeTitleButton = document.querySelector(BUTTON_SELECTOR);

if (titleElement === null || changeTitleButton === null) {
  console.error(ELEMENT_NOT_FOUND_MESSAGE);
} else {
  changeTitleButton.addEventListener(CLICK_EVENT, () => {
    titleElement.textContent = NEW_TITLE_TEXT;
  });
}