# FloraDesk

FloraDesk is a responsive plant inventory management web application. It helps manage a plant collection, monitor stock, calculate inventory values, and check current weather conditions for a city.

## Features

### Dashboard
- View the total number of plant references.
- Track the global quantity of plants in stock.
- Calculate the total inventory value.
- Add new plants with their information.

### Plant Management
- Display plants as responsive cards.
- Search plants by name.
- Filter plants by category.
- Sort plants by name, price, and quantity.
- Edit plant information.
- Delete plants.
- Highlight critical stock (quantity ≤ 5).
- Save changes using LocalStorage.

### Weather
- Search for a city.
- Display current temperature.
- Display wind speed and precipitation.
- Show weather conditions using weather codes.

## Technologies

- HTML5
- JavaScript (ES6 Modules)
- Tailwind CSS
- JSON
- Fetch API
- LocalStorage
- Open-Meteo API

## Project Structure

```text
FloraDesk/
├── index.html
├── plants.html
├── meteo.html
├── plants.js
├── script.js
├── meteo.js
├── data.js
├── api.js
├── localstorage.js
├── TableauDeBord.js
├── plants.json
├── weather.json
└── img/
```

## Data Storage

The initial plant inventory is loaded from `plants.json`.

Plant modifications are saved in the browser using LocalStorage.

## 🌦️ Weather API

Weather information is provided by [Open-Meteo](https://open-meteo.com/)

## Author

Created by [fayzabenjaa](https://github.com/fayzabenjaa).

---

for easier plant inventory management
