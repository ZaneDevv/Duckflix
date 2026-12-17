<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { RouterView } from "vue-router";

    import SearchBar from "./components/SearchBar.vue";
    import Details from "./components/Details.vue";

    import { hasEverythingLoaded } from "./scripts/moviesLoader.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <header>
        <article>
            <h1>Duckflix</h1>
            <SearchBar/>
        </article>

        <nav class="sections-container">
            <ul>
                <li><RouterLink class="section-button" title="Movies" to="/movies">Movies</RouterLink></li>
                <li><RouterLink class="section-button" title="pageName" to="/favourites">Favourites</RouterLink></li>
            </ul>
        </nav>
    </header>
    
    <Details/>

    <main>
        <RouterView/>
        <img v-show="!hasEverythingLoaded" id="loading-bar" alt="Loading animation" src="/public/loader.svg">
    </main>

    <footer>
        <p>Web made by &copy; <a title="&Aacute;lvaro's GitHub" href="https://www.github.com/ZaneDevv" target="_blank">&Aacute;lvaro Fern&aacute;ndez Barrero</a></p>
    </footer>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    header > article, footer {
        padding: 1rem;

        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    header h1 {
        vertical-align: middle;
        width: fit-content;
    }

    header h1::before {
        content: ' ';
    
        display: inline-block;
    
        margin-left: auto;
        margin-right: auto;
    
        width: 50px;
        height: 50px;
        
        background-image: url('/favicon.png');
        background-size: contain;
        background-repeat: no-repeat;

        vertical-align: middle;
    }

    #loading-bar {
        margin-left: 50%;
        transform-origin: 50%;
        transform: translateX(-50%);

        margin-top: 1rem;
        margin-bottom: 2rem;
    }

    .sections-container {
        width: 100%;
        margin: 0;
    }

    .sections-container ul {
        list-style: none;

        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }

    .sections-container ul li {
        display: flex;
        flex-direction: row;
        justify-content: center;
    }

    .section-button {
        background-color: transparent;

        font-size: 1.5rem;

        width: 100%;
        height: 35px;

        color: var(--text-primary);

        text-align: center;
        text-decoration: none;

        cursor: pointer;
    }

    .section-button:not(.selectedPage) {
        border: 0;
    }

    .selectedPage {
        border: 0;
        border-bottom: 3px solid var(--accent-active);

        transition: border 100ms ease-in-out;

        &:hover {
            border-color: var(--accent-hover);
        }
    }

    @media (min-width: 414px) {
        header h1::before {
            display: inline-block;
        }
    }

    @media (min-width: 768px) {
        header article {
            flex-direction: row;
            justify-content: space-between;
        }
    }
</style>