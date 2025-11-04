<template>
    <div class="relative inline-block text-left" ref="dropdown">
      <div>
      <button @click="toggleDropdown" type="button" class="hover:scale-[90%] transition-transform duration-500" id="menu-button" aria-expanded="isOpen" aria-haspopup="true">
        <NuxtImg src="https://sphrix.cc/heads/api/head/axetuz" class="max-w-[45px] max-h-[45px] rounded-lg" />
      </button>
      </div>
  
      <div v-if="isOpen" class="origin-top-right absolute right-0 mt-1 px-3 w-56 rounded-md shadow-lg bg-neutral-950 ring-2 ring-neutral-900 z-99 backdrop-blur-[100px] animate-slideDown" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
        <div class="py-1" role="none">
          <NuxtLink to="#" class="hidden px-4 py-2 text-md text-white hover:scale-[102%] transition-transform" role="menuitem">
            <Icon name="icon-park-outline:people" class="w-4 h-4 my-auto mr-1"/>
            <p>Личный кабинет</p>
          </NuxtLink>
          <NuxtLink to="#" class="hidden px-4 py-2 text-md text-white items-center hover:scale-[102%] transition-transform" role="menuitem">
            <span class="text-[10px] font-semibold text-white ring-1 ring-white px-[0.3rem] rounded-md mr-1">BETA</span> <p>Перейти на сайт</p>
          </NuxtLink>
          <button class="flex cursor-not-allowed px-4 py-2 text-md text-white items-center hover:scale-[102%] transition-transform">
            <Icon name="icon-park-outline:people" class="w-4 h-4 my-auto mr-1"/>
            <p class>Авторизоваться</p> 
          </button>
          <NuxtLink to="wiki" class="flex md:hidden px-4 py-2 text-md text-white hover:scale-[102%] transition-transform" role="menuitem">
            <Icon name="material-symbols:book-4-outline" class="w-4 h-4 my-auto mr-1"/>
            <p>Вики</p>
          </NuxtLink>
          <NuxtLink to="map" class="flex md:hidden px-4 py-2 text-md text-white hover:scale-[102%] transition-transform" role="menuitem">
            <Icon name="material-symbols:map-outline" class="w-5 h-5 my-auto mr-1"/>
            <p>Онлайн карта</p>
          </NuxtLink>
          <NuxtLink to="https://shop.vanillacore.ru" class="flex md:hidden px-4 py-2 text-md text-white hover:scale-[102%] transition-transform" role="menuitem">
            <Icon name="material-symbols:shopping-bag-outline" class="w-5 h-5 my-auto mr-1"/>
            <p>Магазин</p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

  const config = useRuntimeConfig();
  
  const isOpen = ref(false)
  const dropdown = ref(null)
  
  const toggleDropdown = () => {
    isOpen.value = !isOpen.value
  }
  
  const handleClickOutside = (event) => {
    if (dropdown.value && !dropdown.value.contains(event.target)) {
      isOpen.value = false
    }
  }

  const login = () => {
    window.location.href = `${config.public.backendUrl}/auth`;
  };
  
  onMounted(() => {
    document.addEventListener('click', handleClickOutside)
  })
  
  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
  })
  </script>
  
  <style scoped>
      .transition-enter-active, .transition-leave-active {
        transition: opacity 0.2s;
      }
      .transition-enter-from, .transition-leave-to {
        opacity: 0;
      }
      .transition-enter-to, .transition-leave-from {
        opacity: 1;
      }
  </style>
  