# 🛒 Amazon Project

An Amazon-style e-commerce web app built with **vanilla JavaScript, HTML, and CSS**. It was the final project of my JavaScript course, and I built it to practice and apply core JavaScript concepts in a real application.

## ✨ Features

- Product grid with names, images, ratings, and prices
- Add products to the cart with a chosen quantity
- Live cart counter in the header
- Cart is saved in `localStorage`, so it survives a page refresh
- Checkout page with an order summary
- Update item quantity or remove items from the cart
- Choose a delivery option, with the delivery date and shipping cost updating automatically
- Order summary with item cost, shipping, tax, and total
- Orders page and order tracking
- Product search
- Unit tests

## 🛠️ Built With

- **JavaScript (ES6+)**: modules, classes, async/await, promises, and the Fetch API
- **HTML5** and **CSS3**
- **Day.js**: date and delivery-time handling
- **Jasmine**: unit testing
- **Git and GitHub** for version control

## 📂 Project Structure

```
amazon-project/
├── data/              # Products, cart, delivery options, orders
├── scripts/           # Page logic (amazon.js, checkout, utils)
│   ├── checkout/      # Order summary and payment summary
│   └── utils/         # Helpers (money formatting, dates)
├── styles/            # CSS files
├── images/            # Product images and icons
├── tests/             # Jasmine test suites
├── amazon.html        # Home / products page
├── checkout.html      # Checkout page
├── orders.html        # Orders page
└── tracking.html      # Order tracking page
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- [VS Code](https://code.visualstudio.com/) with the **Live Server** extension (recommended). ES modules need to be served over HTTP, so opening the HTML file directly may not work.

### Installation

```bash
# Clone the repository
git clone https://github.com/elshafeytasneem-creator/amazon-project.git

# Go into the project folder
cd amazon-project
```

### Run the app

1. Open the folder in VS Code.
2. Right-click `amazon.html` and choose **Open with Live Server**.
3. The app opens in your browser, usually at `http://127.0.0.1:5500`.

### Run the tests

Open the test file (for example `tests/tests.html`) with Live Server to see the Jasmine results.

## 📚 What I Learned

- DOM manipulation: generating HTML dynamically from data and handling events
- Organizing code with **ES modules** (`import` / `export`)
- Working with arrays, objects, and array methods (`forEach`, `map`, `filter`, `find`)
- Using `localStorage` to persist data
- **Object-oriented programming**: classes, inheritance, and `this`
- Asynchronous JavaScript: callbacks, promises, `async/await`, and `fetch`
- Working with dates using Day.js
- Writing unit tests with Jasmine, including mocks and hooks
- Handling money calculations accurately (cents instead of decimals)
- Structuring a larger project with the MVC idea in mind

## 🔮 Future Improvements

- Add a real backend and database
- User accounts and authentication
- Product filters and categories
- Responsive design for mobile
- Payment integration

## 👩‍💻 Author

**Tasneem Elshafey**
GitHub: [@elshafeytasneem-creator](https://github.com/elshafeytasneem-creator)

## 🙏 Acknowledgements

Built as the final project of a JavaScript course. This project is for learning purposes only and is not affiliated with Amazon.
