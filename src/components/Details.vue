<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { movieDetails } from "../scripts/moviesLoader.js";
    import { formatDurationString } from "../scripts/durationFormatter.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article v-if="movieDetails" id="details-menu" class="hidded-menu">
        <img :src="movieDetails.thumbnail">

        <section>
            <h2>{{ movieDetails.title }}</h2>
            <p>{{ movieDetails.year }}, {{ formatDurationString(movieDetails.duration) }}</p>

            <hr/>
            
            <p>{{ movieDetails.description }}</p>
        </section>
    </article>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    #details-menu {
        overflow-x: hidden;
        overflow-y: scroll;

        position: fixed;

        background-color: white;

        top: 0;

        width: 100%;
        height: 100%;
        
        z-index: 100;

        padding: 1rem;

        display: flex;
        flex-direction: column;
        align-items: center;
    }
    
    #details-menu > img {
        width: 100%;
        max-width: 200px;

        border-radius: 5px;
    }
</style>