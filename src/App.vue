<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import CardContainer from "./components/CardContainer.vue";
    import SearchBar from "./components/SearchBar.vue";
    import Details from "./components/Details.vue";
    import Sections from "./components/Sections.vue";

    import { changePage, currentPage, Pages } from "./scripts/page.js";

    import { moviesData, hasEverythingLoaded } from "./scripts/moviesLoader.js";
    import { favouriteMovies } from "./scripts/favourites.js";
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

        <Sections :pages="Pages" :currentPage="currentPage" :callback="pageValue => changePage(pageValue)" />
    </header>
    
    <Details/>

    <main>
        <CardContainer v-if="currentPage === Pages.Movies" :movies="moviesData" />
        <CardContainer v-else :movies="favouriteMovies" />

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