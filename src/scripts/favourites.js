import { ref } from 'vue';
import { getMovieDetails } from "./moviesLoader.js";

// ---------------------------------------------------------------------------------------
// PARAMETERS
// ---------------------------------------------------------------------------------------

const SEPARATOR = ";";

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

let wasFavouritesLoaded = false;

export let favouriteMovies = ref([]);

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Loads all the favourites movies, showing them in the view. It is only fired once
 * @author Álvaro Fernández Barrero
 */
export function loadFavourites()
{
    if (wasFavouritesLoaded)
        return;

    wasFavouritesLoaded = true;
    const saved = localStorage.getItem("favourites");

    if (typeof saved === "string")
    {
        const movieIds = saved.split(SEPARATOR);

        for (const id of movieIds)
        {
            if (id.length > 0)
                addFavouriteView(id);
        }
    }
}

/**
 * Adds the view of a movie to the favourites section given its ID
 * @param {String} id Movie's ID to add
 * @author Álvaro Fernández Barrero
 */
export const addFavouriteView = async id => favouriteMovies.value.push(await getMovieDetails(id));

/**
 * Adds a movie by its ID to the favourites section
 * @param {String} id Movie's ID to add
 * @author Álvaro Fernández Barrero
 */
export async function addFavourite(id)
{
    localStorage.setItem("favourites", `${id}${SEPARATOR}${localStorage.getItem("favourites")}`);
    addFavouriteView(id);
}