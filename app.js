// Каталог товаров с категориями
const catalog = [
  { id: 1, name: "Ручки на розетке", category: "Ручки", image: "./img/image 7.svg", description: "Классические дверные ручки, устанавливаемые на круглую или квадратную розетку." },
  { id: 2, name: "Ручка на планке", category: "Ручки", image: "./img/image 7 (1).svg", description: "Ручка с основанием в виде планки, подходит для межкомнатных и входных дверей." },
  { id: 3, name: "Ручки-кнобы", category: "Ручки", image: "./img/image 7 (2).svg", description: "Круглые ручки-шарики, поворотом которых открываются двери." },
  { id: 4, name: "Ручки скобы", category: "Ручки", image: "./img/image 7 (3).svg", description: "Простые и удобные ручки-скобы, часто применяются для межкомнатных и офисных дверей." },
  { id: 5, name: "Замки врезные", category: "Замки", image: "./img/image 7 (4).svg", description: "Надёжные врезные замки для защиты входных и межкомнатных дверей." },
  { id: 6, name: "Замки накладные", category: "Замки", image: "./img/image 7 (5).svg", description: "Накладные замки, устанавливаемые поверх дверного полотна." },
  { id: 7, name: "Замки кодовые", category: "Замки", image: "./img/image 7 (6).svg", description: "Замки, открывающиеся с помощью кода, без использования ключей." },
  { id: 8, name: "Замки навесные", category: "Замки", image: "./img/image 7 (7).svg", description: "Классические навесные замки для хозяйственных нужд и временной защиты." },
  { id: 9, name: "Глазки дверные", category: "Фурнитура", image: "./img/image 7 (8).svg", description: "Позволяют видеть, кто находится за дверью." },
  { id: 10, name: "Цилиндровые механизмы", category: "Фурнитура", image: "./img/image 7 (9).svg", description: "Сердцевины для замков, используемые с различными видами дверей." },
  { id: 11, name: "Задвижки дверные", category: "Дополнительно", image: "./img/image 7 (10).svg", description: "Простое устройство для фиксации двери изнутри." },
  { id: 12, name: "Раздвижные системы", category: "Фурнитура", image: "./img/image 7 (11).svg", description: "Фурнитура для дверей-купе и раздвижных перегородок." },
  { id: 13, name: "Накладки дверные", category: "Фурнитура", image: "./img/image 7 (12).svg", description: "Декоративные накладки для замков и дверных ручек." },
  { id: 14, name: "Петли врезные", category: "Фурнитура", image: "./img/image 7 (13).svg", description: "Петли для надёжного крепления дверного полотна." },
  { id: 15, name: "Доводчики дверные", category: "Дополнительно", image: "./img/image 7 (14).svg", description: "Устройства для плавного закрывания дверей." },
  { id: 16, name: "Упоры дверные", category: "Дополнительно", image: "./img/image 7 (15).svg", description: "Простые упоры для защиты стен и мебели от ударов дверью." },
  { id: 17, name: "Защелки межкомнатные", category: "Дополнительно", image: "./img/image 7 (16).svg", description: "Используются в межкомнатных дверях для фиксации полотна." },
  { id: 18, name: "Механизмы для ручек", category: "Фурнитура", image: "./img/image 7 (17).svg", description: "Скрытые механизмы для корректной работы дверных ручек." },
  { id: 19, name: "Фурнитура для финских дверей", category: "Фурнитура", image: "./img/image 7 (18).svg", description: "Специальные комплектующие для финских дверей." },
  { id: 20, name: "Шпингалеты дверные", category: "Дополнительно", image: "./img/image 7 (19).svg", description: "Простые устройства для фиксации створок дверей и окон." }
];

// Элементы DOM
const catalogContainer = document.getElementById('catalog');
const categorySelect = document.getElementById('category');

// Функция генерации карточек
function renderCatalog(items) {
  catalogContainer.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
    `;
    catalogContainer.appendChild(card);
  });
}

// Показать все товары изначально
renderCatalog(catalog);

// Фильтр по категории
categorySelect.
addEventListener('change', () => {
  const selected = categorySelect.value;
  if (selected === 'all') {
    renderCatalog(catalog);
  } else {
    const filtered = catalog.filter(item => item.category === selected);
    renderCatalog(filtered);
  }
});
