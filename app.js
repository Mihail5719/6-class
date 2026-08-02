// Класс Car с приватными полями
class Car {
  // Приватные поля
  #brand;
  #model;
  #mileage;

  /**
   * Конструктор класса Car
   * @param {string} brand - Марка автомобиля
   * @param {string} model - Модель автомобиля
   * @param {number} mileage - Пробег автомобиля в км
   */
  constructor(brand, model, mileage) {
    this.#brand = brand;
    this.#model = model;
    this.#mileage = mileage;
  }

  // Геттер для марки (только чтение)
  get brand() {
    return this.#brand;
  }

  // Геттер для модели (только чтение)
  get model() {
    return this.#model;
  }

  // Геттер для пробега
  get mileage() {
    return this.#mileage;
  }

  // Сеттер для пробега с валидацией
  set mileage(value) {
    if (typeof value !== 'number') {
      throw new Error('Пробег должен быть числом');
    }
    if (value < 0) {
      throw new Error('Пробег не может быть отрицательным');
    }
    this.#mileage = value;
  }

  /**
   * Метод info - выводит информацию о машине в консоль
   */
  info() {
    console.log(`Марка: ${this.#brand}`);
    console.log(`Модель: ${this.#model}`);
    console.log(`Пробег: ${this.#mileage} км`);
  }

  /**
   * Метод для получения информации в виде строки
   * @returns {string} Информация об автомобиле
   */
  toString() {
    return `Марка: ${this.#brand}, Модель: ${this.#model}, Пробег: ${this.#mileage} км`;
  }
}

// Глобальная переменная для хранения экземпляра автомобиля
let currentCar = null;

// Элементы DOM
const carForm = document.getElementById('carForm');
const mileageForm = document.getElementById('mileageForm');
const carInfoSection = document.getElementById('carInfo');
const consoleDiv = document.getElementById('console');

/**
 * Функция для логирования в консоль на странице
 * @param {string} message - Сообщение
 * @param {string} type - Тип сообщения (info, success, error)
 */
function logToConsole(message, type = 'info') {
  const item = document.createElement('div');
  item.className = `console-item console-${type}`;
  item.textContent = `> ${message}`;
  consoleDiv.appendChild(item);
  consoleDiv.scrollTop = consoleDiv.scrollHeight;
}

/**
 * Очистка консоли
 */
function clearConsole() {
  consoleDiv.innerHTML = '';
  logToConsole('Консоль очищена', 'info');
}

/**
 * Обработчик создания автомобиля
 */
carForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const brand = document.getElementById('brand').value.trim();
  const model = document.getElementById('model').value.trim();
  const mileage = parseInt(document.getElementById('mileage').value);

  try {
    // Создаем экземпляр класса Car
    currentCar = new Car(brand, model, mileage);

    // Показываем секцию с информацией
    carInfoSection.style.display = 'block';

    // Обновляем отображение
    updateCarDisplay();

    // Логируем
    logToConsole(`✅ Автомобиль создан: ${currentCar.toString()}`, 'success');
    logToConsole('Вызов метода info():', 'info');
    currentCar.info();

    // Прокрутка к информации
    carInfoSection.scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    logToConsole(`❌ Ошибка: ${error.message}`, 'error');
  }
});

/**
 * Обработчик изменения пробега
 */
mileageForm.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!currentCar) {
    logToConsole(' Сначала создайте автомобиль', 'error');
    return;
  }

  const newMileage = parseInt(document.getElementById('newMileage').value);

  try {
    // Используем сеттер для изменения пробега
    currentCar.mileage = newMileage;

    // Обновляем отображение
    updateCarDisplay();

    // Логируем
    logToConsole(`✅ Пробег обновлен: ${newMileage} км`, 'success');
    logToConsole(`Текущее состояние: ${currentCar.toString()}`, 'info');

    // Очищаем поле ввода
    document.getElementById('newMileage').value = '';
  } catch (error) {
    logToConsole(`❌ Ошибка: ${error.message}`, 'error');
  }
});

/**
 * Обновление отображения информации об автомобиле
 */
function updateCarDisplay() {
  if (!currentCar) return;

  document.getElementById('displayBrand').textContent = currentCar.brand;
  document.getElementById('displayModel').textContent = currentCar.model;
  document.getElementById('displayMileage').textContent =
    `${currentCar.mileage} км`;
}

// Инициализация
logToConsole(' Приложение готово к работе!', 'success');
logToConsole('Заполните форму для создания автомобиля', 'info');
