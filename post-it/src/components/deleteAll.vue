<script setup>
import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const todos = ref([])
const router = useRouter()
const deleteAllTodo = async (id) => {
  const resp = await axios.delete(`https://post-it.epi-bluelock.bj/notes/${id}`)
  console.log(resp.data.notes)
}

const fetchTask = async () => {
  const response = await axios.get('https://post-it.epi-bluelock.bj/notes')
  todos.value = response.data.notes
  response.data.notes.forEach((todo) => {
    deleteAllTodo(todo._id)
  })
  router.push('/noPost')
}
</script>

<template>
  <div>
    <button @click="fetchTask" type="button">Delete All</button>
  </div>
</template>

<style scoped>
button {
  background-color: #f8111163;
  color: rgb(105, 104, 104);
  font-size: medium;
  border-radius: 5px;
  width: auto;
}
button:hover {
  background-color: rgba(252, 54, 54, 0.726);
  color: rgb(2, 2, 2);
}
</style>
