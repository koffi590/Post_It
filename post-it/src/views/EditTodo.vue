<template>
  <div id="editForm">
    <h3>Update To Do</h3>

    <form @submit.prevent ='updateTodo'>
      <label for="title">Title </label><input v-model="title" type="text" placeholder="Type your note title" /><br />
      <label for="content">Content </label><br>
      <textarea v-model="content" name="comments" rows="5" cols="40" placeholder="Take note">
      </textarea><br />
      <input v-show="hidden" v-model="updateTime" type="text" name="time" id="">
      <button type="submit">Update</button>
      <router-link to="/"><button type="button">Back</button></router-link>
    </form>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  text-align: center;
}
form {
  margin-top: 40px;
  padding: 10px;
  border: 1px solid transparent;
  border-radius: 15px;
  background-color: white;
  background: linear-gradient(to right, white, rgb(162, 255, 232));
  box-shadow: 0 0 15px 5px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  width: 500px;
  height: 220px;
  transition: transform 0.3s ease;
  button {
    width: 80px;
    border-radius: 3px;
    border: solid 1px #555;
    background-color: #98fdf5;

  }
  button:hover {
    background-color: rgb(162, 255, 167);
  }
}
form:hover {
  transform: scale(1.1);
}
input, textarea {
  width: 300px;
  border-radius: 5px;
  border: 1px solid #555;
  outline: none;
}
#editForm{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
@media (max-width: 600px) {
  form {
    width: 300px;
     margin-top: 20px;
    height: 250px;
    input, textarea {
      width: 200px;
      border-radius: 5px;
      border: 1px solid #555;
      outline: none;
    }
  }
}
</style>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { ref, onMounted } from 'vue';
import axios from 'axios';
import dayjs from 'dayjs';
const title = ref('')
const content = ref('')
const updateTime = ref('')

const route = useRoute()
const router = useRouter()
const id = route.params.id

// const fetchTodos = async () => {
//   const response = await axios.get('https://post-it.epi-bluelock.bj/notes')
//   title.value = response.data.notes.title.value
// }
const url = `https://post-it.epi-bluelock.bj/notes/${id}`

const EditTodo = async () => {
  try {
    const res = await axios.get(url)
    title.value = res.data.title
    content.value = res.data.content
    updateTime.value = new Date()
    console.log(res.status)
    return res.status
  } catch (error) {
    console.log(error)
    return error
  }
}
const updateTodo = async ()=> {
  await axios.put(url, {
    title: title.value,
    content: content.value.split('\n'),
    updateTime: formatDateTime(new Date().toString())
  })
  router.push('/')
}
const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A'
  return dayjs(dateString).format('DD/MM/YYYY HH:mm')
}
onMounted(EditTodo)
</script>
