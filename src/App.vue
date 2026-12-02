<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import Card from "./components/Card.vue";
    import SearchBar from "./components/SearchBar.vue";
    import Details from "./components/Details.vue";

    import { moviesData, loadMovieDetails } from "./scripts/moviesLoader.js";
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <header>
        <h1>Duckflix</h1>
        <SearchBar/>
    </header>
    
    <Details/>

    <main>
        <p v-if="moviesData.length === 0" id="no-data-found">No data found!</p>
        <article id="cards-container">
            <Card
                v-for="movieData of moviesData"
                :key="movieData.id"
                :thumbnail="movieData.thumbnail" :title="movieData.title" :genre="movieData.genre" :year="movieData.year"
                @click="loadMovieDetails(movieData.title)"
            />
        </article>
    </main>

    <footer>
        <p>Web made by &copy; <a title="&Aacute;lvaro's GitHub" href="https://www.github.com/ZaneDevv" target="_blank">&Aacute;lvaro Fern&aacute;ndez Barrero</a></p>
    </footer>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    header, footer {
        padding: 1rem;

        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    header > h1 {
        vertical-align: center;
        width: fit-content;
    }

    header > h1::before, #no-data-found::before {
        content: ' ';

        display: block;

        margin-left: auto;
        margin-right: auto;

        background-size: contain;
        background-repeat: no-repeat;
    }

    header > h1::before {
        width: 50px;
        height: 50px;
        
        background-image: url('/favicon.png');
    }

    #no-data-found::before {
        max-width: 500px;
        width: 50%;
        height: auto;
        aspect-ratio: 1 / 1;

        background-image: url('/no_data_found.png');
    }

    #no-data-found {
        text-align: center;
        font-size: 2rem;

        width: 100%;
    }

    #cards-container {
        padding: 1rem;

        display: grid;
        grid-template-columns: 1fr;
        
        gap: 10px
    }

    @media (min-width: 414px) {
        #cards-container {
            grid-template-columns: repeat(3, 1fr);
        }

        header > h1::before {
            display: inline-block;
            vertical-align: middle;
        }
    }

    @media (min-width: 768px) {
        #cards-container {
            grid-template-columns: repeat(5, 1fr);
        }

        header {
            flex-direction: row;
            justify-content: space-between;
        }   

        #no-data-found {
            text-align: center;
            font-size: 3rem;

            width: 100%;
        }
    }
</style>