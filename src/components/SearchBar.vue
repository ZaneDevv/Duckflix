<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import { loadMovies, searchingInput, searchingType } from "../scripts/moviesLoader.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article id="searcher">
        <input v-model="searchingInput" id="seaching-input" type="text" placeholder="Search..." @input="loadMovies()">
        <button id="search" title="Search" @click="loadMovies()">
            <img alt="Search" src="/search.svg">
        </button>
    </article>
    
    <select v-model="searchingType" id="type-to-search" @change="loadMovies()">
        <option selected value="movie">Movies</option>
        <option value="series">Series</option>
    </select>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    #searcher {
        height: 25px;
        max-width: 500px;
        width: 100%;

        background-color: var(--background-secondary);

        border-radius: 2rem;
        border: 3px solid var(--border-primary);

        overflow: hidden;

        padding: 0;

        position: relative;
    }

    #searcher input[type="text"] {
        color: var(--text-primary);

        padding-left: 0.5rem;

        position: absolute;

        background-color: transparent;
        border: 0;

        width: calc(100% - 25px);
        height: 100%;

        display: inline-block;
    }

    #searcher input[type="text"]:focus {
        outline: 0;
    }

    #searcher button {
        position: absolute;
        background-color: transparent;

        right: 0;
        width: 25px;

        cursor: pointer;

        border: 0
    }

    #searcher button img {
        width: 100%;
        height: 100%;
    }
    #type-to-search {
        appearance: none;
        -webkit-appearance: none;

        background-color: var(--background-primary);
        color: var(--text-primary);

        font-weight: 600;

        padding: 0.65rem 2.5rem 0.65rem 1.25rem;

        border-radius: 2rem;
        border: 1px solid var(--accent-primary);

        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F5F5F5' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 0.75rem center;
        background-size: 1.2rem;

        cursor: pointer;

        transition: background-color 200ms ease,
                    border-color 200ms ease,
                    color 200ms ease,
                    box-shadow 200ms ease;
    }

    #type-to-search:hover {
        background-color: var(--accent-transparent);
        border-color: var(--accent-hover);
        color: var(--accent-primary);
    }

    #type-to-search:focus {
        outline: none;
    }

    #type-to-search:focus-visible {
        box-shadow: 0 0 0 3px var(--accent-transparent);
    }

    #type-to-search option {
        background-color: var(--background-secondary);
        color: var(--text-primary);
    }
</style>