<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    import CardContainer from "./components/CardContainer.vue";
    import SearchBar from "./components/SearchBar.vue";
    import Details from "./components/Details.vue";

    import { moviesData } from "./scripts/moviesLoader.js";
    import { changePage, currentPage, Pages } from "./scripts/page.js";

    /**
     * Gets the class name for the given page's button according to if it is activated
     * @param {Number} targetPage Page to check whether is activated 
     * @returns The corresponding class name
     * @author Álvaro Fernández Barrero
     */
    const getClassNameForPageSelectors = targetPage => currentPage.value === targetPage ? 'selectedPage' : 'unselectedPage';
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <header>
        <article>
            <h1>Duckflix</h1>
            <SearchBar/>
        </article>

        <nav>
            <ul>
                <li v-for="(pageValue, pageName) in Pages">
                    <button :title="pageName" :class="getClassNameForPageSelectors(pageValue)" @click="changePage(pageValue)">{{ pageName }}</button>
                </li>
            </ul>
        </nav>
    </header>
    
    <Details/>

    <main>
        <p v-if="moviesData.length === 0" id="no-data-found">No data found!</p>

        <CardContainer v-if="currentPage === Pages.Movies" :movies="moviesData" />
    </main>

    <footer>
        <p>Web made by &copy; <a title="&Aacute;lvaro's GitHub" href="https://www.github.com/ZaneDevv" target="_blank">&Aacute;lvaro Fern&aacute;ndez Barrero</a></p>
    </footer>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    header > article, footer {
        padding: 1rem;

        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    header h1 {
        vertical-align: center;
        width: fit-content;
    }

    header h1::before, #no-data-found::before {
        content: ' ';

        display: block;

        margin-left: auto;
        margin-right: auto;

        background-size: contain;
        background-repeat: no-repeat;
    }

    header h1::before {
        width: 50px;
        height: 50px;
        
        background-image: url('/favicon.png');
    }

    header > nav {
        width: 100%;
        margin: 0;
    }

    header > nav ul {
        list-style: none;

        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }

    header > nav button {
        background-color: transparent;
        border: 0;

        font-size: 1.5rem;

        width: 100%;
        height: 35px;

        color: var(--text-primary);

        text-align: center;

        cursor: pointer
    }

    .selectedPage {
        border-bottom: 3px solid var(--accent-primary);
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

    @media (min-width: 414px) {
        header h1::before {
            display: inline-block;
            vertical-align: middle;
        }
    }

    @media (min-width: 768px) {
        header article {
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