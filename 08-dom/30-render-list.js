const FRUIT_LIST_SELECTOR = '#fruit-list';

const FRUIT_ITEM_TAG = 'li';

const FRUIT_LIST_NOT_FOUND_MESSAGE = 'Fruit list element not found.';

const fruitNames = ['apple', 'orange', 'mango'];

const fruitListElement = document.querySelector(FRUIT_LIST_SELECTOR);

if (fruitListElement === null) {
  console.error(FRUIT_LIST_NOT_FOUND_MESSAGE);
} else {
  for (const fruitName of fruitNames) {
    const fruitItemElement = document.createElement(FRUIT_ITEM_TAG);
    
    fruitItemElement.textContent = fruitName;
    fruitListElement.append(fruitItemElement);
  }
}