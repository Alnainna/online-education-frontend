import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import UserList from '../components/UserList.vue'
import UserDetail from '../components/UserDetail.vue'
import UserForm from '../components/UserForm.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/users', name: 'UserList', component: UserList },
  { path: '/user/:id', name: 'UserDetail', component: UserDetail },
  { path: '/add-user', name: 'AddUser', component: UserForm },
  { path: '/edit-user/:id', name: 'EditUser', component: UserForm }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
