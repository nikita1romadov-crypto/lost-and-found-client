<template>
  <div class="app">
    <h1>Lost and Found Client</h1>

    <div>
      <label>Адрес сервера:</label>
      <input v-model="serverInput" placeholder="http://localhost:8000" />
      <button @click="saveServer">Сохранить</button>
    </div>

    <p v-if="savedAddress">Сохранённый адрес: {{ savedAddress }}</p>

    <div>
      <input v-model="newTitle" placeholder="Название" />
      <button @click="addItem">Добавить</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <ul>
      <li v-for="item in items" :key="item.id">{{ item.title }}</li>
    </ul>

    <button @click="loadItems">Обновить</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getServerAddress, setServerAddress, fetchItems, createItem } from './api.js';

const serverInput = ref('');
const savedAddress = ref('');
const newTitle = ref('');
const items = ref([]);
const error = ref('');

function saveServer() {
  try {
    setServerAddress(serverInput.value);
    savedAddress.value = getServerAddress();
    error.value = '';
  } catch (e) {
    error.value = e.message;
  }
}

async function loadItems() {
  try {
    items.value = await fetchItems();
    error.value = '';
  } catch (e) {
    error.value = e.message;
  }
}

async function addItem() {
  try {
    await createItem(newTitle.value);
    newTitle.value = '';
    await loadItems();
  } catch (e) {
    error.value = e.message;
  }
}

onMounted(() => {
  savedAddress.value = getServerAddress();
  serverInput.value = savedAddress.value;
  if (savedAddress.value) loadItems();
});
</script>

<style>
.app { max-width: 600px; margin: 2rem auto; font-family: sans-serif; }
input { padding: 0.4rem; margin-right: 0.5rem; }
button { padding: 0.4rem 0.8rem; }
.error { color: red; }
</style>
