// Завдання 1
const categoriesList = document.querySelector("#categories");

const categoriesItems = categoriesList.querySelectorAll(".item");

console.log(`У списку ${categoriesItems.length} категорії.`);

categoriesItems.forEach((item) => {
  const type = item.querySelector("h2").textContent;

  const numberOfElements = item.querySelectorAll("ul li").length;

  console.log(`Категорія: ${type}`);
  console.log(`Кількість елементів: ${numberOfElements}`);
});

// Завдання 2
const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];
const ingredientsItem = ingredients.map((item) => {
    return `<li>${item}</li>`
})
console.log(ingredientsItem);

// Завдання 3
const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];

const galleryEl = document.querySelector('#gallery');

const galleryMarkup = images
  .map(
    ({ url, alt }) =>
      `<li class="gallery-item">
         <img src="${url}" alt="${alt}" class="gallery-img">
       </li>`
  )
  .join('');

galleryEl.insertAdjacentHTML("beforeend", galleryMarkup);

// Завдання 4
let counterValue = 0;

const valueEl = document.querySelector('#value');
const incrementBtn = document.querySelector('[data-action="increment"]');
const decrementBtn = document.querySelector('[data-action="decrement"]');

function increment() {
  counterValue += 1;
  valueEl.textContent = counterValue;
}

function decrement() {
  counterValue -= 1;
  valueEl.textContent = counterValue;
}

incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
