<script setup>
import { useRoute } from 'vue-router'
import axios from 'axios'
import { ref, onMounted } from 'vue'
import dayjs from 'dayjs'

const route = useRoute()
const id = route.params.id
const dataArr = ref({})

const url = `https://post-it.epi-bluelock.bj/notes/${id}`
const detailTodo = async () => {
  const todo = await axios.get(url)
  dataArr.value = todo.data
  console.log(dataArr.value)
}

const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A'
  return dayjs(dateString).format('DD/MM/YYYY HH:mm')
}
onMounted(detailTodo)
</script>

<template>
  <div id="detail">
    <h1>Todo's details</h1>
    <div id="card">
      <div class="head">
        <h2>Tilte: {{ dataArr.title }}</h2>
      </div>
      <div class="body">
        <div>
          <p v-for="(content, ind) in dataArr.content" :key="ind" id="content">{{ content }}</p>
        </div>
      </div>
      <div class="footer">
        <div id="time">
          <div>Created at: {{ formatDateTime(dataArr.createdAt) }}</div>
          <div id="time2">Updated at:{{ formatDateTime(dataArr.updatedAt) }}</div>
        </div><br>
        <router-link to="/"><button type="button">Back</button></router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
#detail {
  display: flex;
  flex-direction: column;
  align-items: center;
}
#card {
  display: flex;
    flex-direction: column;
    width: 600px;
    height: auto;
    gap: 20px;
  padding: 15px;
  box-shadow: -2px 2px 2px rgba(0, 0, 0, 0.2); /* ombre */
  background-color: whitesmoke;
}
h2, p {
  text-wrap: wrap;
}
#content {
  text-wrap: wrap;
  word-break: break-all;
}
button {
  width: 100px;
  font-size: 18px;
}
#time {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
.head{
  text-wrap: wrap;
  word-break: break-all;
}
#time2 {
  display: flex;
  flex-direction: row-reverse;
}

@media (max-width: 599px) {
  #card {
    display: flex;
    flex-direction: column;
    width: 420px;
    height: auto;
    gap: 20px;
  }
}
</style>
