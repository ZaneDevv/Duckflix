<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { favouriteMovies } from '../scripts/favourites.js';
    import CardContainer from "./CardContainer.vue";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <CardContainer :movies="favouriteMovies" />
</template>