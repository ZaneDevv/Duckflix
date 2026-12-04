import { ref } from 'vue';
import { getMovieDetails } from "./moviesLoader.js";

// ---------------------------------------------------------------------------------------
// PARAMETERS
// ---------------------------------------------------------------------------------------

const SEPARATOR = ";";

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

export let favouriteMovies = ref([]);

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * @author Álvaro Fernández Barrero
 */
export function loadFavourites()
{
    const saved = localStorage.getItem("favourites");

    if (typeof saved === "string")
    {
        const movieIds = data.split(SEPARATOR);

        for (const id of moviesId)
            addFavourite(id);
    }
}

/**
 * 
 * @param {String} id 
 * @author Álvaro Fernández Barrero
 */
export const addFavourite = async id => favouriteMovies.value.push(await getMovieDetails(id));