<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script>
    import { loadMovieDetails } from "../scripts/moviesLoader.js";

    // -------------------------------------------------------------------
    // SET UP
    // -------------------------------------------------------------------

    export default
    {
        props: ["thumbnail", "title", "genre", "year"],

        setup()
        {
            // -------------------------------------------------------------------
            // PARAMETERS
            // -------------------------------------------------------------------
        
            const MAXIMUM_TITLE_CHARACTERS_TO_RENDER = 30;
        
            const ERROR_IMAGE = `${import.meta.env.BASE_URL}failed_image.png`;
        
            // -------------------------------------------------------------------
            // METHODS
            // -------------------------------------------------------------------
        
            /**
             * Capitalizes the first character of the given string
             * @param {String} string String to alter
             * @returns The string with only the first letter capitalized
             * @author Álvaro Fernández Barrero
             */
            const capitalizeFirst = (string) => string[0].toUpperCase() + string.substring(1).toLowerCase();
        
            /**
             * Limits the length of the string
             * @param {String} title String to limit
             * @returns The string sliced to satisfy the limits
             * @author Álvaro Fernández Barrero
             */
            const limitTitle = (title) => title.length > MAXIMUM_TITLE_CHARACTERS_TO_RENDER
                        ? (title.substring(0, MAXIMUM_TITLE_CHARACTERS_TO_RENDER) + "...")
                        : title;
        
            /**
             * Sets a default image when the movie's thumbnail could not be loaded properly. It is fired autimatically
             * @param event Event's data
             * @author Álvaro Fernández Barrero
             */
            function setUnknownThumbnailImage(event)
            {
                const image = event.target;
        
                if (!image.src.endsWith(ERROR_IMAGE))
                    image.src = ERROR_IMAGE;
            }
        
            /**
             * Checks if the given HTML element is a favourite button
             * @param htmlElement HTML element to check if it is a favourite button
             * @returns True if the given HTML element is a favourite button, false otherwise
             * @author Álvaro Fernández Barrero
             */
            const isFavouriteButton = (htmlElement) => htmlElement.classList.contains("favourite-star") || htmlElement.parentElement.classList.contains("favourite-star");
        
            /**
             * Shows the details of the given movie by its title
             * @param event Click event's data object
             * @param title Movie's title to show
             * @author Álvaro Fernández Barrero
             */
            function showDetails(event, title)
            {
                if (!isFavouriteButton(event.target))
                    loadMovieDetails(title);
            }

            // -------------------------------------------------------------------
            // RETURN
            // -------------------------------------------------------------------

            return {
                loadMovieDetails,
                limitTitle, capitalizeFirst,
                showDetails, setUnknownThumbnailImage
            }
        }
    }
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article :title="title" class="card" @click="event => showDetails(event, title)">
        <img :src="thumbnail" :alt="title + '\'s postal'" @error="setUnknownThumbnailImage">

        <section>
            <h3>{{ limitTitle(title)}}</h3>
            <p>{{ capitalizeFirst(genre) }} &bull; {{ year }}</p>

            <button title="Add to favourites" class="favourite-star">
                <img src="/star.svg" alt="Favourite">
            </button>
        </section>
    </article>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    .card {
        cursor: pointer;

        background-color: var(--background-tertiary);

        display: flex;
        flex-direction: column;
        justify-content: center;

        border-radius: 15px;
        border: 3px solid var(--border-primary);

        overflow: hidden;

        transition: transform 100ms ease-in-out,
                    border-color 100ms ease-in-out,
                    box-shadown 100ms ease-in-out;

        box-shadow: var(--shadow-card);

        position: relative;
    }

    .card:hover {
        box-shadow: var(--shadow-hover);
        border-color: var(--border-hover);
        transform: scale(1.02);
    }

    .card > img {
        width: 100%;
    }

    .card section {
        padding: 1rem;
    }

    .card h3 {
        color: var(--text-primary);
    }

    .card p {
        color: var(--text-secondary);
    }

    .favourite-star {
        width: 30px;
        height: 30px;
        aspect-ratio: 1 / 1;

        position: absolute;

        bottom: 0;
        right: 0;
        margin: 0.5rem;

        z-index: 5;

        transition: transform 100ms ease-in-out;

        background-color: transparent;
        border: 0;

        cursor: pointer;
    }

    .favourite-star img {
        width: 100%;
        height: 100%;
    }

    .favourite-star:hover {
        transform: scale(1.2);
    }
</style>