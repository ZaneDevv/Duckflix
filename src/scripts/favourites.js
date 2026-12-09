import { ref } from 'vue';
import { getMovieDetails } from "./moviesLoader.js";

// ---------------------------------------------------------------------------------------
// PARAMETERS
// ---------------------------------------------------------------------------------------

const SEPARATOR = ";";
const STORAGE_KEY = "favourites";

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

let wasFavouritesLoaded = false;

export let favouriteMovies = ref([]);

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Checks whether the given ID is valid
 * @param {String} id ID to check
 * @returns True if the given ID is valid, false otherwise
 * @author Álvaro Fernández Barrero
 */
const isValidId = id => id.length > 2 && id.toLowerCase().startsWith("tt");

/**
 * Checks whether the given saved data has movies
 * @param {String} saved Saved movies
 * @returns True if the given saved value has movies
 * @author Álvaro Fernández Barrero
 */
const areThereMoviesInFavourites = saved => typeof saved === "string";

/**
 * Loads all the favourites movies, showing them in the view. It is only fired once
 * @author Álvaro Fernández Barrero
 */
export function loadFavourites()
{
    if (wasFavouritesLoaded)
        return;

    wasFavouritesLoaded = true;
    const saved = localStorage.getItem(STORAGE_KEY);

    if (areThereMoviesInFavourites(saved))
    {
        const movieIds = saved.split(SEPARATOR);

        for (const id of movieIds)
        {
            if (isValidId(id))
                addFavouriteView(id);
        }
    }
}

/**
 * Adds the view of a movie to the favourites section given its ID
 * @param {String} id Movie's ID to add
 * @author Álvaro Fernández Barrero
 */
const addFavouriteView = async id => favouriteMovies.value.push(await getMovieDetails(id));

/**
 * Removes the view in the favourite section of the given movie by its ID
 * @param {String} id Movie's ID to remove visually from the favourite list
 * @author Álvaro Fernández Barrero
 */
function removeFavouriteView(id)
{
    let removed = false;

    for (let i = 0; !removed && i < favouriteMovies.value.length; i++)
    {
        const data = favouriteMovies.value[i];

        if (data.id !== id)
            continue;

        removed = true;
        
        for (let j = i + 1; j < favouriteMovies.value.length; j++)
            favouriteMovies.value[j - 1] = favouriteMovies.value[j];
        favouriteMovies.value.pop();
    }
}

/**
 * Adds a movie by its ID to the favourites section
 * @param {String} id Movie's ID to add
 * @author Álvaro Fernández Barrero
 */
async function addFavourite(id)
{
    if (!isValidId(id))
        return;

    localStorage.setItem(STORAGE_KEY, `${id}${SEPARATOR}${localStorage.getItem(STORAGE_KEY)}`);
    addFavouriteView(id);
}

/**
 * Removes the given movie from the favourites section
 * @param {String} id Movie's ID to remove
 * @author Álvaro Fernández Barrero
 */
function removeFavourite(id)
{
    if (!isValidId(id))
        return;

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!areThereMoviesInFavourites(saved))
        return;

    removeFavouriteView(id);
    localStorage.setItem(STORAGE_KEY, saved.replace(id + SEPARATOR, ""));
}

/**
 * Adds or removes the given movie to or from the favourites section
 * @param {String} id Movie's ID
 * @author Álvaro Fernández Barrero
 */
export const toggleFavourite = id => (isMovieInFavourites(id) ? removeFavourite : addFavourite)(id);

/**
 * Checks whether the given movie is in the favourites section
 * @param {String} id Movie's ID to check if it is in the favourites
 * @returns True if the given movie is in favourites, false otherwise
 * @author Álvaro Fernández Barrero
 */
function isMovieInFavourites(id)
{
    const favourites = localStorage.getItem(STORAGE_KEY);
    return areThereMoviesInFavourites(favourites) && favourites.includes(id);
}

/**
 * Checks whether the given movie's view is in the favourites section
 * @param {String} id Movie's ID to check if its view is in the favourites
 * @returns True if the given movie's view is in favourites, false otherwise
 * @author Álvaro Fernández Barrero
 */
export function isMovieInFavouritesView(id)
{
   let found = false;
   
   for (let i = 0; !found && i < favouriteMovies.value.length; i++)
   {
        console.log(favouriteMovies.value[i]);
        found = favouriteMovies.value[i].id === id;
   }

   return found;
}