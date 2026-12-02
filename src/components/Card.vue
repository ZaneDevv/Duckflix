<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    // -------------------------------------------------------------------
    // PROPERTIES
    // -------------------------------------------------------------------

    defineProps(["thumbnail", "title", "genre", "year"]);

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
        {
            console.log("A", image.src);
            image.src = ERROR_IMAGE;
            console.log("B", image.src);
        }
    }
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <article :title="title" class="card">
        <img :src="thumbnail" :alt="title + '\'s postal'" @error="setUnknownThumbnailImage">

        <section>
            <h3>{{ limitTitle(title)}}</h3>
            <p>{{ capitalizeFirst(genre) }} &bull; {{ year }}</p>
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
    }

    .card:hover {
        box-shadow: var(--shadow-hover);
        border-color: var(--border-hover);
        transform: scale(1.02);
    }

    .card img {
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
</style>