import { hasEverythingLoaded, loadMovies } from './moviesLoader.js';

// ---------------------------------------------------------------------------------------
// PARAMETERS
// ---------------------------------------------------------------------------------------

const PIXELS_MARGIN_TO_LOAD_MORE = 100;

// ---------------------------------------------------------------------------------------
// VARIABLES
// ---------------------------------------------------------------------------------------

let wasAlreadyInitialized = false;

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Initializes the events for the "infinite" scroll
 * @author Álvaro Fernández Barrero
 */
export function initializeInfiniteScroll()
{
    if (wasAlreadyInitialized)
        return;
        
    document.addEventListener("scroll", () => {
        if (!hasEverythingLoaded)
            return;

        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - PIXELS_MARGIN_TO_LOAD_MORE)
            loadMovies();
    });
}