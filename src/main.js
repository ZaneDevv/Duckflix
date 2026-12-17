import './assets/main.css';

import { createApp } from 'vue';

import { initializeInfiniteScroll } from './scripts/infiniteScroll.js';
import { loadFavourites } from './scripts/favourites.js';

import router from './routes/index.js';

import App from './App.vue';

createApp(App).use(router).mount('#app');

loadFavourites();
initializeInfiniteScroll();