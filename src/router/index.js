import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import About from "../views/About.vue";
import Contact from "../views/Contact.vue";
import Team from "../views/Team.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/about", component: About },
  { path: "/team", component: Team },
  { path: "/contact", component: Contact },
];

const router = createRouter({
  history: createWebHistory(),  
  routes,
});

export default router;