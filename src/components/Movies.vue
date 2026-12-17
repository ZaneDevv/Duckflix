<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { moviesData } from "../scripts/moviesLoader.js";
    import CardContainer from "./CardContainer.vue";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <CardContainer :movies="moviesData" />
</template>