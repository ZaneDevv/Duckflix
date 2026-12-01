<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import Card from "./components/Card.vue";
    import SearchBar from "./components/SearchBar.vue";

    import { moviesData } from "./scripts/moviesLoader.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <header>
        <h1>Duckflix</h1>
        <SearchBar/>
    </header>

    <main>
        <div id="cards-container">
            <Card
                v-if="moviesData.length > 0"
                v-for="movieData of moviesData"
                :key="movieData.id" :thumbnail="movieData.thumbnail" :title="movieData.title" :genre="movieData.genre" :year="movieData.year"
            />
            <h3 v-else>No data found</h3>
        </div>
    </main>

    <footer>
        <p>Web made by &copy; <a title="&Aacute;lvaro's GitHub" href="https://www.github.com/ZaneDevv" target="_blank">&Aacute;lvaro Fern&aacute;ndez Barrero</a></p>
    </footer>
</template>