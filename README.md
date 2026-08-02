# 🚗 Домашнее задание: Класс Car (ES6 Classes)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/CSS)

## 📋 Описание проекта

Учебный проект, демонстрирующий работу с **классами ES6** в JavaScript. Реализован класс `Car`, который инкапсулирует данные об автомобиле с использованием **приватных полей**, **геттеров** и **сеттеров**.

## ✨ Функциональность

- ✅ Класс `Car` с приватными полями (`#brand`, `#model`, `#mileage`)
- ✅ Геттеры для чтения всех свойств
- ✅ Сеттер для изменения пробега с валидацией
- ✅ Метод `info()` для вывода информации
- ✅ Веб-интерфейс для демонстрации работы класса
- ✅ Встроенная консоль для отслеживания операций
- ✅ Обработка ошибок и валидация ввода

## 🛠 Технологии

| Технология | Назначение |
|------------|------------|
| **HTML5** | Структура веб-страницы |
| **CSS3** | Стилизация интерфейса |
| **JavaScript (ES6+)** | Логика приложения, классы |
| **Git** | Система контроля версий |

## 📁 Структура проекта
6-class/
├── index.html # Главная страница с интерфейсом
├── style.css # Стили приложения
├── app.js # Класс Car и логика работы
├── README.md # Описание проекта (этот файл)
├── .gitignore # Исключения для Git
└── backup/ # Учебные версии с комментариями (не в Git)
├── index.html.old
├── style.css.old
└── app.js.old

## 🚀 Установка и запуск

```bash
git clone <url-репозитория>
cd 6-class

Откройте index.html в браузере или используйте Live Server в VS Code.

📖 Использование

Создание автомобиля

javascript

const car = new Car('Toyota', 'Camry', 50000);
car.info();
// Марка: Toyota
// Модель: Camry
// Пробег: 50000 км

Чтение свойств

javascript

console.log(car.brand);   // Toyota
console.log(car.model);   // Camry
console.log(car.mileage); // 50000

Изменение пробега

javascript

car.mileage =

🎯 Ключевые концепции

1. Инкапсуляция
Приватные поля скрывают внутреннее состояние объекта, а геттеры и сеттеры обеспечивают контролируемый доступ к данным.

2. Валидация данных
Сеттер проверяет, что пробег:
Является числом (typeof value === 'number')
Не отрицательный (value >= 0)

3. Принцип единой ответственности
Каждый метод класса выполняет одну чёткую задачу.
🔗 Полезные ссылки
Классы в JavaScript
Приватные свойства
Геттеры и сеттеры
📅 Информация
Тема: Классы ES6
Ветка: 6-class
Дата: Август 2026
