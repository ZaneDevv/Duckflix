import { ref } from 'vue';

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

export let moviesData = ref([]);
export let movieDetails = ref(undefined);

export let searchingInput = ref("");
export let searchingType = ref("movie");

export let hasEverythingLoaded = ref(true);

let page = 1;
let lastName = "";
let lastType = "";

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Removes the fetched movies and goes back to page 1
 * @author Álvaro Fernández Barrero
 */
function removeFetchedMovies()
{
    page = 1;
    moviesData.value = [];
}

/**
 * Loads several movie cards with the given name in the searcher input and at next page
 * @author Álvaro Fernández Barrero
 */
export function loadMovies()
{
    const name = searchingInput.value.trim();

    if (name.length <= 0)
    {
        removeFetchedMovies();
        hasEverythingLoaded.value = true;

        return;
    }

    const type = searchingType.value;

    if (lastName !== name || lastType !== type)
        removeFetchedMovies();

    lastName = name;
    lastType = type;

    hasEverythingLoaded.value = false;

    fetch(`${import.meta.env.VITE_API_KEY}&s=${name}&page=${page++}&type=${type}`)
        .then(data => data.json())
        .then(data => {
            for (const cardData of data.Search)
                moviesData.value.push({
                    id: cardData.imdbID,
                    title: cardData.Title,
                    thumbnail: cardData.Poster,
                    type: cardData.Type,
                    year: cardData.Year
                });
            
            hasEverythingLoaded.value = true;
        })
        .catch(console.warn);
}

/**
 * Loads the details of given movie
 * @param {String} id Movie's id to search for 
 * @author Álvaro Fernández Barrero
 */
export const loadMovieDetails = async id => movieDetails.value = await getMovieDetails(id);

/**
 * Gets the details of given movie
 * @param {String} id Movie's id to search for 
 * @author Álvaro Fernández Barrero
 */
export const getMovieDetails = id => fetch(`${import.meta.env.VITE_API_KEY}&i=${id}`)
    .then(data => data.json())
    .then(data => {
        return {
            id: data.imdbID,

            title: data.Title,
            thumbnail: data.Poster,

            duration: data.Runtime,
            year: data.Year,
            
            genre: data.Genre,
            type: data.Type,

            language: data.Language,
            director: data.director,

            rating: data.imdbRating,
            votes: data.imdbVotes,
            rated: data.Rated,
            
            description: data.Plot,

            website: data.Website,
        };
    });

/**
 * Cleans all the details
 * @author Álvaro Fernández Barrero 
 */
export const clearDetails = () => movieDetails.value = undefined;