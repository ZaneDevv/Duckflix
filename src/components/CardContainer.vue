<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import Card from "./Card.vue";
    import NoDataFound from "./NoDataFound.vue";

    import { loadMovieDetails } from "../scripts/moviesLoader.js";
    import { toggleFavourite } from "../scripts/favourites.js";

    const properties = defineProps(["movies"]);
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article v-if="movies.length > 0" class="cards-container">
        <Card
            v-for="movieData of movies"
            :key="movieData.id"
            :id="movieData.id" :thumbnail="movieData.thumbnail" :title="movieData.title" :type="movieData.type" :year="movieData.year"
            @on-favourites="toggleFavourite(movieData.id)"
            @on-showing-details="loadMovieDetails(movieData.id)"
        />
    </article>
    <NoDataFound v-else message="No data found!" />
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    .cards-container {
        padding: 1rem;

        display: grid;
        grid-template-columns: 1fr;
        
        gap: 10px;

        max-width: 1200px;

        margin-left: auto;
        margin-right: auto;
    }

    @media (min-width: 414px) {
        .cards-container {
            grid-template-columns: repeat(3, 1fr);
        }
    }

    @media (min-width: 768px) {
        .cards-container {
            grid-template-columns: repeat(5, 1fr);
        }
    }
</style>