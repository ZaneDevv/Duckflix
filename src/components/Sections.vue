<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script>
    export default
    {
        props: ['pages', 'currentPage', 'callback'],

        setup()
        {
            //------------------------------------------------------------
            // METHODS
            //------------------------------------------------------------

            /**
             * Gets the class name for the given page's button according to if it is activated
             * @param {Number} targetPage Page to check whether is activated 
             * @returns The corresponding class name
             * @author Álvaro Fernández Barrero
             */
            const getClassNameForPageSelectors = (currentPage, targetPage) => currentPage === targetPage ? 'selectedPage' : 'unselectedPage';

            //------------------------------------------------------------
            // RETURN
            //------------------------------------------------------------

            return { getClassNameForPageSelectors };
        }
    }
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <nav class="sections-container">
        <ul>
            <li v-for="(pageValue, pageName) in pages">
                <button
                    :title="pageName" :class="getClassNameForPageSelectors(currentPage, pageValue)"
                    @click="callback(pageValue)"
                >
                    {{ pageName }}
                </button>
            </li>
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

    .sections-container button {
        background-color: transparent;

        font-size: 1.5rem;

        width: 100%;
        height: 35px;

        color: var(--text-primary);

        text-align: center;

        cursor: pointer;
    }

    .sections-container button:not(.selectedPage) {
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