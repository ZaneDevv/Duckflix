<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script></script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <nav class="sections-container">
        <ul>
            <li><RouterLink class="section-button" title="Movies" to="/movies">Movies</RouterLink></li>
            <li><RouterLink class="section-button" title="pageName" to="/favourites">Favourites</RouterLink></li>
        </ul>
    </nav>
</template>

<!------------------------------------------------------------
    STYLE
------------------------------------------------------------->

<style scoped>
    .sections-container {
        width: 100%;
        margin: 0;
    }

    .sections-container ul {
        list-style: none;

        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }

    .section-button {
        background-color: transparent;

        font-size: 1.5rem;

        width: 100%;
        height: 35px;

        color: var(--text-primary);

        text-align: center;

        cursor: pointer;
    }

    section-button:not(.selectedPage) {
        border: 0;
    }

    .selectedPage {
        border: 0;
        border-bottom: 3px solid var(--accent-active);

        transition: border 100ms ease-in-out;

        &:hover {
            border-color: var(--accent-hover);
        }
    }
</style>