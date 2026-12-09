<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script>
    import { loadMovieDetails } from "../scripts/moviesLoader.js";
    import { toggleFavourite, isMovieInFavouritesView } from "../scripts/favourites.js";

    // -------------------------------------------------------------------
    // SET UP
    // -------------------------------------------------------------------

    export default
    {
        props: ["id", "thumbnail", "title", "type", "year"],

        setup()
        {
            // -------------------------------------------------------------------
            // PARAMETERS
            // -------------------------------------------------------------------
        
            const MAXIMUM_TITLE_CHARACTERS_TO_RENDER = 30;
        
            const PUBLIC_DIRECTORY = import.meta.env.BASE_URL;
            const ERROR_IMAGE = `${PUBLIC_DIRECTORY}failed_image.png`;
        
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

            // -------------------------------------------------------------------
            // RETURN
            // -------------------------------------------------------------------

            return {
                PUBLIC_DIRECTORY,
                loadMovieDetails,
                toggleFavourite, isMovieInFavouritesView,
                limitTitle, capitalizeFirst,
                setUnknownThumbnailImage
            }
        }
    }
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article :title="title" class="card" @click="loadMovieDetails(id)">
        <img :src="thumbnail" :alt="title + '\'s postal'" @error="setUnknownThumbnailImage">

        <section>
            <h3>{{ limitTitle(title)}}</h3>
            <p>{{ capitalizeFirst(type) }} &bull; {{ year }}</p>

            <button title="Add to favourites" class="favourite-star" @click.prevent.stop="toggleFavourite(id)">
                <img :src="`${PUBLIC_DIRECTORY}${isMovieInFavouritesView(id) ? 'filled_star.svg' : 'star.svg'}`" alt="Favourite button">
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

        &:hover {
            transform: scale(1.2);
        }
    }

    .favourite-star img {
        width: 100%;
        height: 100%;   
    }
</style>