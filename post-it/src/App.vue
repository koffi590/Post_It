<script setup>
</script>

<template>
  <header>
    <div class="logo">
      <img alt="Vue logo" src="@/assets/todo.jpeg" width="130" height="110" />
      <h1><span>TO DO</span> LIST</h1>
    </div>
    <br />
    <div class="container">
      <router-view />
    </div>

  </header>

</template>

<style scoped>
.logo {
  display: flex;
  justify-content: start;
  gap: 20px;
  h1 {
    margin-top: auto;
    margin-bottom: auto;
    color: rgb(41, 40, 40);
    span {
      color: #52ccee;
    }
  }
  > img {
    border-radius: 10px;
    width: 90px;
    height: 90px;
    box-shadow: 1px;
  }
}
@media (max-width: 700px) {
  .logo {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    h1 {
      margin-top: auto;
      margin-bottom: auto;
      span {
        color: #52ccee;
      }
    }
    > img {
      border-radius: 10px;
      width: 80px;
      height: 80px;
    }
  }
  .container {
    padding: 10px;
    margin: 10px;
  }
}

@media (min-width: 900px) and (max-width: 950px) {
  .logo {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    h1 {
      margin-top: auto;
      margin-bottom: auto;
      span {
        color: #52ccee;
      }
    }
    > img {
      border-radius: 10px;
      width: 80px;
      height: 80px;
    }
  }
}
</style>
