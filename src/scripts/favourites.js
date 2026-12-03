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
        const movieTitles = data.split(SEPARATOR);

        for (const title of movieTitles)
            addFavourite(title);
    }
}

/**
 * 
 * @param {String} title 
 * @author Álvaro Fernández Barrero
 */
export const addFavourite = async title => favouriteMovies.value.push(await getMovieDetails(title));