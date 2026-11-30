# Recipe Book (CRUD in JavaScript)

![Badge JS](https://img.shields.io/badge/Language-JavaScript-yellow)
![Badge Bootstrap](https://img.shields.io/badge/Style-Bootstrap-purple)
![Badge Status](https://img.shields.io/badge/Status-Finished-green)

> Final project for the **Front-End Development II** course, now integrated with the
> [CookBook API](https://github.com/AlanAmaral4/API-REST-CookBook) from the Web Development 2 course.

An interactive web application for managing culinary recipes. Anyone can browse and search the recipes;
logged-in users can create, edit and delete their own recipes, keep a list of favorites and rate
other people's recipes.

## 🚀 Features

- **Complete CRUD**: Create, Read, Update, and Delete recipes.
- **Login**: JWT authentication against the CookBook API; the screen adapts to the session.
- **Permissions**: only the recipe's author (or an `ADMIN`) can edit or delete it.
- **Real-time Search**: Filter recipes by title or type as you type.
- **Favorites**: Each user marks their own favorite recipes and can list only them.
- **Ratings**: Users rate other people's recipes from 1 to 5 stars; each card shows the average.

## 🛠️ Built With

- **HTML5** & **CSS3**: Semantic structure and responsive styling.
- **Bootstrap 5** and **Bootstrap Icons**: Responsive layout and UI components.
- **JavaScript (ES6+)**: Application logic using ES modules and `async/await`.
- **Axios**: HTTP requests, with an interceptor that sends the JWT token.
- **CookBook API**: Spring Boot + Kotlin REST API that stores the data in MySQL.
- **Git**: Version control.

## 📂 Project Structure

The code was organized following the separation of concerns principle:

- `js/config.js`: API base URL.
- `js/api.js`: Service layer (backend communication and error messages).
- `js/ui.js`: View layer (DOM and HTML manipulation).
- `js/main.js`: Controller (event management and initialization).

## 📦 Getting Started

### Prerequisites

The [CookBook API](https://github.com/AlanAmaral4/API-REST-CookBook) running on
`http://localhost:8080`. Follow the instructions in its README.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AlanAmaral4/CookBook.git
   cd CookBook
   ```

2. **Start the API** (see its README).

3. **Start the Frontend**
   Open the project with the VS Code "Live Server" extension. The page must be served from
   `http://127.0.0.1:5500`, the only origin the API accepts (CORS). Opening `index.html` directly as a
   file does not work, because the scripts are ES modules.

### Test users

| E-mail | Password | Role |
|---|---|---|
| `dev@example.com` | `123456` | `ADMIN` |
| `user@example.com` | `123456` | `USUARIO` |

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
## 👨‍💻 Author

**Alan Carlos do Amaral Costa** | Internet Systems Technology

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alan-carlos-amaral-costa-b189873a0/)
