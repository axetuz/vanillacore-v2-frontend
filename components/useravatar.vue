<template>
    <div>
      <p v-if="loading" class="text-white"></p>
      <p v-else-if="error" class="text-white">{{ error }}</p>
      <img
        v-else
        :src="userAvatarUrl"
        :alt="`${username}`"
        class="rounded-md max-w-12"
      />
    </div>
  </template>
  
  <script>
  import { ref, onMounted, computed } from 'vue';
  
  export default {
    setup() {
      const username = ref(null);
      const loading = ref(true);
      const error = ref(null);
  
      const userAvatarUrl = computed(() =>
        username.value
          ? `https://sphrix.cc/heads/api/head/axetuz`
          : ''
      );
  
      onMounted(async () => {
        console.log('Запрос выполняется на клиенте');
        try {
          const response = await fetch('http://localhost:3001/api/session', {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
          });
  
          if (!response.ok) {
            throw new Error(`Ошибка: ${response.statusText}`);
          }
  
          const data = await response.json();

          const guild = data.user.guilds.find(guild => guild.id === '977873582782828647');
          
          if (guild) {
            username.value = guild.name;
          } else {
            throw new Error('Сервер с таким ID не найден');
          }
        } catch (err) {
          error.value = err.message || 'Не удалось загрузить данные';
        } finally {
          loading.value = false;
        }
      });
  
      return {
        username,
        loading,
        error,
        userAvatarUrl,
      };
    },
  };
  </script>  