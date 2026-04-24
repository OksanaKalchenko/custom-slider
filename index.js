const cardList = document.querySelector(".card-list");
const cards = document.querySelectorAll(".card-item");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".nav-btn.prev");
const nextBtn = document.querySelector(".nav-btn.next");
const container = document.querySelector(".card-list-container");

let currentIndex = 0;
const gap = 32;
const activeWidth = 192;
const normalWidth = 144;

// расчет смещения для центрирования активной карточки
function getOffset() {
  const containerWidth = container.offsetWidth; // 544px
  let accumulatedWidth = 0;

  for (let i = 0; i < currentIndex; i++) {
    accumulatedWidth += normalWidth + gap; // накопленная ширина до активной карточки
  }

  return -(accumulatedWidth - containerWidth / 2 + activeWidth / 2);
}

// обновление активных классов
function toggleActive(index) {
  cards.forEach((card, i) => card.classList.toggle("active", i === index));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  currentIndex = index;
}

// переход к слайду
function slideTo(newIndex) {
  toggleActive(newIndex);
  cardList.style.transform = `translateX(${getOffset()}px)`;
}

function next() {
  if (currentIndex + 1 < cards.length) {
    slideTo(currentIndex + 1);
  }
}

function prev() {
  if (currentIndex - 1 >= 0) {
    slideTo(currentIndex - 1);
  }
}

slideTo(currentIndex);

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);
