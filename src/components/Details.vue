<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { movieDetaults } from "../scripts/moviesLoader.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <div v-if="movieDetaults" id="details-menu" class="hidded-menu">
        <img :src="movieDetaults.thumbnail">
        <h2>{{ movieDetaults.title }}</h2>
        <p>{{ movieDetaults.year }}</p>
    </div>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    #details-menu {
        position: absolute;

        background-color: white;

        border: 1px solid black;
        border-radius: 15px;

        width: 80%;

        margin-left: auto;
        margin-right: auto;
    }
</style>