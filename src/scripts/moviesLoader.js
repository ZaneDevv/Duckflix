import { API_URL } from '../settings/api.js';
import { ref } from 'vue';

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

export let moviesData = ref([]);
export let movieDetails = ref(undefined);

export let hasEverythingLoaded = true;

let page = 1;
let lastName = "";
let lastType = "";

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Loads several movie cards with the given name in the searcher input and at next page
 * @author Álvaro Fernández Barrero
 */
export function loadMovies()
{
    const searchingInput = document.getElementById("seaching-input").value;
    const name = searchingInput.trim();

    const searchingType = document.getElementById("type-to-search").value;

    if (lastName !== name || lastType !== searchingType)
    {
        page = 1;
        moviesData.value = [];
    }

    lastName = name;
    lastType = searchingType;

    hasEverythingLoaded = false;

    fetch(`${API_URL}&s=${name}&page=${page++}&type=${searchingType}`)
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
            
            hasEverythingLoaded = true;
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
export const getMovieDetails = id => fetch(`${API_URL}&i=${id}`)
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