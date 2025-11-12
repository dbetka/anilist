import {createMemoryHistory, createRouter} from "vue-router";
import {routesList} from "./routes.ts";

export const router = createRouter({
  history: createMemoryHistory(),
  routes: routesList,
})
