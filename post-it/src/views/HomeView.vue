<script setup>
import CreateNoteView from '../components/CreateNoteView.vue'
import { ref, onMounted } from 'vue'
import { computed } from 'vue'
import deleteAll from '@/components/deleteAll.vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import dayjs from 'dayjs'

const todos = ref([])
const todoColors = ref({})
const activePage = ref(1)
let pagesNum = ref(1)
const pages = ref([])
const postPerPages = 6
const router = useRouter()

const randomColor = () => {
  const letters = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

const paginatedTodos = computed(() => {
  const start = (activePage.value - 1) * postPerPages
  const end = start + postPerPages
  return todos.value.slice(start, end)
})

const page = () => {
  pages.value = [] // reset
  pagesNum.value = Math.ceil(todos.value.length / postPerPages)
  for (let i = 1; i <= pagesNum.value; i++) {
    pages.value.push(i)
  }
}
const fetchTask = async () => {
  const response = await axios.get('https://post-it.epi-bluelock.bj/notes')
  todos.value = response.data.notes
  console.log(todos.value.length)
  console.log(todos.value)
  response.data.notes.forEach((todo) => {
    todoColors.value[todo._id] = randomColor()
  })
  if (todos.value.length < 1) {
    router.push('/noPost')
  }
}

const deleteTodo = async (todoId) => {
  const rep = await axios.delete(`https://post-it.epi-bluelock.bj/notes/${todoId}`)
  todos.value = todos.value.filter((todo) => todo._id !== todoId)
  page()
  if (activePage.value > pagesNum.value) {
    activePage.value = pagesNum.value
  }
  console.log(rep)
}

onMounted(async () => {
  await fetchTask()
  page()
})
const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A'
  return dayjs(dateString).format('DD/MM/YYYY HH:mm')
}
</script>

<template>
  <div class="buttons">
    <CreateNoteView />
    <deleteAll />
  </div>
  <div class="container">
    <div
      v-for="todo in paginatedTodos"
      :key="todo._id"
      class="card"
      :style="{ backgroundColor: todoColors[todo._id] || '#ffffff' }"
    >
      <router-link :to="`/edit/${todo._id}`"><span class="edit-icon">&#x270D;</span></router-link>
      <span class="delete-icon" @click.prevent="deleteTodo(todo._id)">&#128465;</span>
      <div class="card-head">
        <div class="card-time">
          <p>Created at: {{ formatDateTime(todo.createdAt) }}</p>
        </div>
        <div class="title">
          <h2>{{ todo.title }}</h2>
        </div>
      </div>
      <div class="card-body">
        <ul>
          <li v-for="(detail, index) in todo.content" :key="index">
            {{ detail }}
          </li>
        </ul>
      </div>
      <hr />
      <div class="card-footer">
        <router-link :to="`/detail/${todo._id}`"
          ><button type="button">see more</button></router-link
        >
      </div>
    </div>
  </div>
  <div class="pagination">
      <button
        v-for="p in pages"
        :key="p"
        @click="activePage = p"
        :class="{ active: activePage === p }"
      >
        {{ p }}
      </button>
    </div>
</template>

<style scoped>
* {
  color: black;
}

.container {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(3, 0.1fr);
  gap: 30px;
  row-gap: 70px;
  justify-content: center;
  align-content: center;
}
h2 {
  line-height: 25px;
  padding: 30px 20px 5px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card {
  margin-bottom: 5px;
  padding: 0%;
  display: grid;
  gap: 10px;
  grid-template-rows: repeat(3, 1fr);
  border: 1px solid #ccc;
  border-radius: 14px;
  height: 280px;
  width: 320px;
  align-items: end;
  position: relative;
  transition: transform 0.3s ease;
}
ul {
  margin: 0%;
  padding: 0%;
  max-width: 180px;
  max-height: 100px;
  text-wrap: nowrap;
  overflow: hidden;
}
li {
  text-overflow: ellipsis;
  list-style-type: none;
  overflow: hidden;
}
.card:hover {
  box-shadow: 5px 5px 10px rgba(5, 5, 5, 0.3);
  transform: scale(1.1);
}
.card-body,
.card-head {
  width: 280px;
  height: 78px;
  margin: 10px;
  text-align: start;
}
.card-footer {
  margin-right: 10px;
  height: 50px;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  border-width: 0 20px 20px 0;
  border-style: solid;
  border-color: #e0e060 #e0e060 transparent transparent;
  box-shadow: -2px 2px 2px rgba(0, 0, 0, 0.2);
}
.edit-icon {
  position: absolute;
  top: -35px;
  right: 30px;
  font-size: 30px;
  color: #030303;
  cursor: pointer;
  transition: color 0.3s ease;
  z-index: 1;
}
.buttons {
  display: flex;
  flex-direction: row;
  gap: 10px;
  justify-content: space-between;
  margin-bottom: 80px;

}
.edit-icon:hover {
  color: #0099ff;
}

.delete-icon {
  position: absolute;
  top: -33px;
  right: 2px;
  font-size: 24px;
  color: #030303;
  cursor: pointer;
  transition: color 0.3s ease;
  z-index: 1;
}
.delete-icon:hover {
  color: red;
}
.card-footer {
  display: flex;
  flex-direction: row-reverse;
}

button {
  background-color: #e4e4e4;
  border: 1px solid #000000;
  border-radius: 5px;
  width: 70px;
  height: 30px;
}
button:hover {
  background-color: #737374;
}

.pagination {
  display: flex;
  flex-direction: row;
  justify-content: center;
  margin-top: 50px;
  gap: 10px;
  position: relative;
}

.pagination button {
  padding: 8px 12px;
  border: 1px solid #000;
  background-color: #eee;
  cursor: pointer;
  border-radius: 5px;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.pagination button:hover {
  background-color: #ccc;
}

.pagination .active {
  background-color: #666;
  color: #fff;
}

@media (max-width: 700px) {
  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .card {
    display: grid;
    grid-template-rows: repeat(3, 0.5fr);
    border: 1px solid #ccc;
    border-radius: 14px;
    height: 300px;
    width: 300px;
    align-items: end;
    position: relative;
    box-shadow: 1px;
    transition: transform 0.3s ease;
  }
  .card:hover {
    box-shadow: 5px 5px 10px rgba(5, 5, 5, 0.3);
    transform: scale(1.1);
  }
  ul {
    margin: 0%;
    padding: 0%;
  }
  li {
    text-overflow: ellipsis;
    list-style-type: none;
    overflow: hidden;
  }
}

@media (min-width: 700px) and (max-width: 1150px) {
  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .card {
    display: grid;
    grid-template-rows: repeat(2, 0.5fr);
    border: 1px solid #ccc;
    border-radius: 14px;
    height: 300px;
    width: 500px;
    align-items: end;
    position: relative;
    transition: transform 0.3s ease;
  }
  .card:hover {
    box-shadow: 5px 5px 10px rgba(5, 5, 5, 0.3);
    box-shadow: 1px;
    transform: scale(1.1);
  }

  ul {
    margin: 0%;
    padding: 0%;
    text-wrap: nowrap;
  }
  li {
    text-overflow: ellipsis;
    list-style-type: none;
    overflow: hidden;
  }
}

@media (min-width: 900px) and (max-width: 950px) {
  .container {
    margin-top: 30px;
    display: grid;
    grid-template-columns: repeat(2, 0.1fr);
    gap: 30px;
    row-gap: 70px;
    justify-content: center;
    align-content: center;
  }
  .card {
    display: grid;
    grid-template-rows: repeat(2, 1.5fr);
    border: 1px solid #ccc;
    border-radius: 14px;
    height: 290px;
    width: 300px;
    align-items: end;
    position: relative;
    box-shadow: 1px;
  }
  .card:hover {
    box-shadow: 5px 5px 10px rgba(5, 5, 5, 0.3);
    transform: scale(1.1);
  }

  ul {
    margin: 0%;
    padding: 0%;
    text-wrap: nowrap;
  }
  li {
    text-overflow: ellipsis;
    list-style-type: none;
    overflow: hidden;
  }
}
</style>
