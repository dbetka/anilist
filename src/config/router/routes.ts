import AboutView from "../../pages/AboutView.vue";

export const routesList = [
  { path: '/', component: () => import('../../modules/anime-list/AnimeList.page.vue') },
  { path: '/about', component: AboutView },
]
