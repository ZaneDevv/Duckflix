import { createRouter, createWebHistory } from 'vue-router';

import Movies from '@/components/Movies.vue';
import Favourites from '@/components/Favourites.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: '',
            redirect: to => '/favourites'
        },
        {
            path: '/movies',
            name: 'Movies',
            component: Movies
        },
        {
            path: '/favourites',
            name: 'Favourites',
            component: Favourites
        },
        {
            path: '/:catchAll(.*)',
            name: 'Empty',
            redirect: to => '/'
        }
    ]
});

export default router;