<template>
  <div class="flex size-full mt-[10rem] text-white">
    <div class="flex justify-between gap-10 mx-auto">
      <div class="flex">
        <div class="bg-gray-800 flex">
          <div class="text-center z-99">
            <h1>Доброе утро, <span v-if="user">{{ user.username }}!</span></h1>
            <div class="text-left py-1">
              <p>Добро пожаловать в ваш личный кабинет</p>
              <p>Управляйте здесь своими покупками, привязками и прочими штуками</p>
            </div>
            <NuxtImg src="https://i.pinimg.com/736x/94/df/fa/94dffad27ee91c3854a8d852c498d681.jpg" class="flex z-1"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
  
<script setup>
</script>