import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import AddTodo from '@/views/AddTodo.vue'
import EditTodo from '@/views/EditTodo.vue'
import TodoDetail from '@/views/TodoDetail.vue'
import NoPost from '@/views/NoPost.vue'

const routes = [
  {path: '/', component: Home},
  {path: '/add', component: AddTodo},
  {path: '/edit/:id', component: EditTodo},
  {path: '/detail/:id', component: TodoDetail},
  {path: '/noPost', component: NoPost},
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
