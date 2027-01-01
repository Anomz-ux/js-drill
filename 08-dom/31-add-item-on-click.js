const FRUIT_LIST_SELECTOR = '#fruit-list';
const ADD_ITEM_BUTTON_SELECTOR = '#add-item-button';

const FRUIT_ITEM_TAG = 'li';
const CLICK_EVENT = 'click';
const FRUIT_TEXT = 'Fruit';

const FIRST_ITEM_NUMBER = 1;

const FRUIT_LIST_NOT_FOUND_MESSAGE = 'Fruit list element not found.';
const ADD_ITEM_BUTTON_NOT_FOUND_MESSAGE = 'Add item button not found.';

const fruitListElement = document.querySelector(FRUIT_LIST_SELECTOR);
const addItemButton = document.querySelector(ADD_ITEM_BUTTON_SELECTOR);

let fruitNumber = FIRST_ITEM_NUMBER;

if (fruitListElement === null) {
  console.error(FRUIT_LIST_NOT_FOUND_MESSAGE);
} else if (addItemButton === null) {
  console.error(ADD_ITEM_BUTTON_NOT_FOUND_MESSAGE);
} else {
  addItemButton.addEventListener(CLICK_EVENT, () => {
    const fruitItemElement = document.createElement(FRUIT_ITEM_TAG);

    fruitItemElement.textContent = `${FRUIT_TEXT} ${fruitNumber}`;
    fruitNumber += 1;
    fruitListElement.append(fruitItemElement);
  });
}