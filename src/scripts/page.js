import { ref } from 'vue';

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

export const Pages = {
    Movies: 0,
    Favourites: 1
};

export const currentPage = ref(Pages.Movies);

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Changes the page on screen
 * @param {Number} page Page to show
 * @author Álvaro Fernández Barrero
 */
export const changePage = page => currentPage.value = page;