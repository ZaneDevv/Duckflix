<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { movieDetails, clearDetails } from "../scripts/moviesLoader.js";
    import { formatDurationString } from "../scripts/durationFormatter.js";

    // ---------------------------------------------------------------------------------------
    // METHODS
    // ---------------------------------------------------------------------------------------

    /**
     * Takes a string with words/sentences separated by commans and stores them in an array
     * @param stringList String with a list of words/sentences to split
     * @returns An array with all the words/sentences separated by commas in the given string
     * @author Álvaro Fernández Barrero
     */
    const splitStringList = stringList => stringList.split(", ");

    /**
     * Checks if the given string has content. In other words, checks if the text is not N/A
     * @param string String to check if has content
     * @returns True if the string has content, false otherwise
     * @author Álvaro Fernández Barrero
     */
    const doesDataExist = string => typeof string === "string" && string.trim().toUpperCase() !== "N/A";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article v-if="movieDetails" id="details-menu">
        <button id="close-details-button" @click="clearDetails()">X</button>
        <img :src="movieDetails.thumbnail" :alt="movieDetails.title + '\'s poster'">

        <section>
            <h2>{{ movieDetails.title }}</h2>

            <ul v-if="doesDataExist(movieDetails.genre)" id="genre-list">
                <li v-for="genre of splitStringList(movieDetails.genre)">{{ genre }}</li>
            </ul>
            
            <p v-if="doesDataExist(movieDetails.year)">Year: {{ movieDetails.year }}</p>
            <p v-if="doesDataExist(movieDetails.duration)">Durration: {{ formatDurationString(movieDetails.duration) }}</p>
            <p v-if="doesDataExist(movieDetails.language)">Languages: {{ movieDetails.language }}</p>
            <p v-if="doesDataExist(movieDetails.rating)">Rating: {{ movieDetails.rating }} <span v-if="doesDataExist(movieDetails.votes)">({{ movieDetails.votes }})</span></p>
            <p v-if="doesDataExist(movieDetails.rated)">Rated: {{ movieDetails.rated }}</p>

            <hr/>
            
            <p v-if="doesDataExist(movieDetails.description)">{{ movieDetails.description }}</p>
            <p v-else>No description available</p>

            <hr v-if="doesDataExist(movieDetails.website)"/>

            <p v-if="doesDataExist(movieDetails.website)"><a title="Go to web page" :href="movieDetails.website" target="_blank">Visit here the official web site</a></p>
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

        background-color: var(--background-primary);

        top: 0;

        width: 100%;
        height: 100%;
        
        z-index: 100;

        padding: 1rem;

        display: flex;
        flex-direction: column;
        align-items: center;
    }

    #close-details-button {
        position: absolute;

        right: 0;
        top: 0;

        padding: 1rem;

        font-size: 2rem;

        background-color: transparent;
        border: 0;

        color: var(--accent-primary);

        cursor: pointer
    }
    
    #details-menu > img {
        width: 100%;
        max-width: 200px;

        border-radius: 5px;
    }

    #genre-list {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;

        list-style: none;

        margin: 0.5rem;
        margin-top: 1rem;
        margin-bottom: 1rem;
    }

    #genre-list li:not(#genre-list li:first-child)::before {
        content: "\2022";
        margin-left: 0.5rem;
        margin-right: 0.5rem;
    }

    #details-menu > section hr {
        margin-top: 1rem;
        margin-bottom: 1rem;

        border-color: var(--accent-primary);
    }

    #details-menu > section p span {
        color: var(--text-muted);
    }

    @media (min-width: 768px)
    {
        #details-menu {
            max-width: 1000px;
            max-height: 600px;
            width: calc(100% - 5rem);
            height: calc(100% - 5rem);
            aspect-ratio: 1 / 2;

            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);

            border-radius: 15px;
            border: 3px solid var(--border-primary);

            display: flex;
            flex-direction: row;
            gap: 1rem;
        }

        #details-menu > section {
            width: 100%;
        }
    }
</style>