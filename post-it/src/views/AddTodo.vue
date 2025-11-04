<template>
  <div id="addForm">
    <h2>Add TO DO</h2>
    <form @submit.prevent="addTodo">
      <label for="title">Title: </label
      ><input v-model="title" type="text" placeholder="Type your note title" /><br />
      <label for="content">Content: </label><br />
      <textarea v-model="content" name="comments" rows="5" cols="40" placeholder="Take notes">
    </textarea
      ><br />
      <button type="submit">Add</button>
      <router-link to="/"><button type="button">Back</button></router-link>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
// import dayjs, { Dayjs } from 'dayjs';

const url = 'https://post-it.epi-bluelock.bj/notes'
const title = ref('')
const content = ref('')
// const createdAt = Date.now()

const router = useRouter()

const addTodo = async () => {
  await axios.post(url, {
    title: title.value,
    content: content.value.split('\n'),
    headers: {
      'Content-Type': 'application/json',
    },
  })
  router.push('/')
}
</script>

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
input, textarea {
  width: 300px;
  border-radius: 5px;
  border: 1px solid #555;
  outline: none;
}
#addForm{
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
