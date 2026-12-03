<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import Card from "./Card.vue";

    const properties = defineProps(["movies"]);
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article class="cards-container">
        <Card
            v-for="movieData of movies"
            :key="movieData.id"
            :thumbnail="movieData.thumbnail" :title="movieData.title" :genre="movieData.genre" :year="movieData.year"
        />
    </article>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    .cards-container {
        padding: 1rem;

        display: grid;
        grid-template-columns: 1fr;
        
        gap: 10px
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