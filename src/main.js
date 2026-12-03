import './assets/main.css';

import { initializeInfiniteScroll } from './scripts/infiniteScroll.js';
import { loadFavourites } from './scripts/favourites.js';

import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');

loadFavourites();
initializeInfiniteScroll();