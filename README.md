![Duckflix Banner](./img/banner.webp)

<div align="center">

    ![Project](https://img.shields.io/badge/project-My%20Duckflix-FFD966?style=flat-square)
    ![Platform](https://img.shields.io/badge/platform-web-7198E6?style=flat-square)
    ![Open Source](https://img.shields.io/badge/open%20source-yes-9AD8B1?style=flat-square)
    ![Purpose](https://img.shields.io/badge/purpose-academic-F2A5A0?style=flat-square)
    ![Version](https://img.shields.io/badge/version-6.1.1-blue?style=flat-square)
    ![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

    **[Try the live application](https://zanedevv.github.io/Duckflix/)**

</div>

# Duckflix

**Duckflix** is a movie-discovery web application built with **Vue.js**. It allows users to search for movies and browse results through a clean, simple, and visually appealing interface.

Movie information is retrieved from an external API, providing movie titles and posters.

## 🛠️ Technologies Used

| Technology | Description |
|------------|-------------|
| Vue.js | JavaScript framework for building the user interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and layout |
| Movie API | External source of movie information |

## 🚀 Getting Started

Follow these steps to run Duckflix locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/ZaneDevv/duckflix.git
```

**2. Navigate to the project directory**

```bash
cd duckflix
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the API**

If your movie API requires an API key, configure the necessary environment variables according to your application's implementation.

For Vite applications, client-side environment variables commonly use the `VITE_` prefix.

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Visit the URL displayed in your terminal, usually:

```text
http://localhost:5173
```

*These commands assume the standard Vite project scripts.*

## 📖 How to Use

1. Open Duckflix in your browser.
2. Locate the search bar at the top of the page.
3. Enter a movie title or keyword.
4. Browse the matching movies displayed in the results grid.
5. Search again to discover other movies.

## 📦 Production Build

To generate an optimized production build, run:

```bash
npm run build
```

The generated files are normally stored in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```