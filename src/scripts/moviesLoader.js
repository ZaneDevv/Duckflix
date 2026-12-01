import { API_URL } from '../settings/api.js';
import { ref } from 'vue';

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

export let moviesData = ref([]);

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

    fetch(`${API_URL}&s=${name}&page=${page++}&type=${searchingType}`)
        .then(data => data.json())
        .then(data => {
            for (const cardData of data.Search)
                moviesData.value.push({
                    title: cardData.Title,
                    thumbnail: cardData.Poster,
                    genre: cardData.Type,
                    year: cardData.Year
                });
        })
        .catch(console.warn);
}