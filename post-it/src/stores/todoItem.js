import { defineStore } from "pinia";
import dayjs from "dayjs";
import axios from "axios";
import { useRoute } from "vue-router";

export const useTodoStore = defineStore('todo', {
  state: ()=> ({
    todos: [],
    todoColors: [],
    url: '',
    title: '',
    content: [""],
    selectedTodo: null,
  }),
  actions: {
    async fetchTask () {
      const response = await axios.get('https://post-it.epi-bluelock.bj/notes')
      this.todos.value = response.data.notes
      response.data.forEach((todo) => {
        this.todoColors[todo._id] = this.randomColor()
      })
    },
    formatDateTime (dateString) {
      if (!dateString) return 'N/A'
      return dayjs(dateString).format('DD/MM/YYYY HH:mm')
    },
    async addTodo (newTodo) {
      await axios.post("https://post-it.epi-bluelock.bj/notes", newTodo)
    },
    async deleteTodo (id) {
      const route = useRoute();
      id = route.params.id;
      await axios.delete(`https://post-it.epi-bluelock.bj/notes/${id}`);
      this.todos = this.todos.filter(todo => todo._id !== id);
    },
    async fetchTaskById (id) {
      const route = useRoute();
      id = route.params.id;
      const res = await axios.get(`https://post-it.epi-bluelock.bj/notes/${id}`)
      this.selectedTodo = res.data
    },
    async updateTodo (id, updatedTodo) {
      const route = useRoute();
      id = route.params.id;
      await axios.put(`https://post-it.epi-bluelock.bj/notes/${id}`, updatedTodo)
      this.fetchTask()
    },
    randomColor () {
      const letters = '0123456789ABCDEF'
      let color = '#'
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
      }
      return color
    }
  }
})
