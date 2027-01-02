const INPUT_NAME_SELECTOR = '#name-input';
const SHOW_TEXT_BUTTON_SELECTOR = '#show-text-button';
const RESULT_TEXT_SELECTOR = '#result-text';

const CLICK_EVENT = 'click';

const INPUT_NAME_NOT_FOUND_MESSAGE = 'Input name element not found.';
const SHOW_TEXT_BUTTON_NOT_FOUND_MESSAGE = 'Show text button not found.';
const RESULT_TEXT_NOT_FOUND_MESSAGE = 'Result text element not found.';

const inputNameElement = document.querySelector(INPUT_NAME_SELECTOR);
const showTextButton = document.querySelector(SHOW_TEXT_BUTTON_SELECTOR);
const resultTextElement = document.querySelector(RESULT_TEXT_SELECTOR);

if (inputNameElement === null) {
  console.error(INPUT_NAME_NOT_FOUND_MESSAGE);
} else if (showTextButton === null) {
  console.error(SHOW_TEXT_BUTTON_NOT_FOUND_MESSAGE);
} else if (resultTextElement === null) {
  console.error(RESULT_TEXT_NOT_FOUND_MESSAGE);
} else {
  showTextButton.addEventListener(CLICK_EVENT, () => {
    const enteredName = inputNameElement.value;

    resultTextElement.textContent = enteredName;
  });
}