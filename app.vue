
<template>
  <div class='fixed top-0 w-full bg-[#09090986] px-2 py-2 border-b border-white/5 backdrop-blur-md z-10'>
    <div class="flex flex-row justify-between items-center">
      <div class="flex items-center">
        <NuxtLink to="/" class="flex items-center hover:bg-neutral-100/5 duration-300 rounded-2xl">
          <div>
            <NuxtImg src="99.png" quality="10" class="max-w-[4rem]" />
          </div>
          <div>
            <p class="text-white text-2xl font-[Ermilov] uppercase mr-2">vanillacore</p>
          </div>
        </NuxtLink>
          <div class="hidden md:flex ml-5">
          <NuxtLink to="wiki" class="flex text-lg text-white hover:scale-[95%] duration-500 transition-transform">
            <Icon name="material-symbols:book-4-outline" class="w-5 h-5 my-auto mr-1"/>
            <p>Вики</p>
          </NuxtLink>
          <NuxtLink to="map" class="flex text-lg text-white hover:scale-[95%] duration-500 transition-transform ml-6">
            <Icon name="material-symbols:map-outline" class="w-5 h-5 my-auto mr-1"/>
            <p>Онлайн карта</p>
          </NuxtLink>
          <NuxtLink to="https://shop.vanillacore.ru" class="flex text-lg text-white hover:scale-[95%] duration-500 transition-transform ml-6">
            <Icon name="material-symbols:shopping-bag-outline" class="w-5 h-5 my-auto mr-1"/>
            <p>Магазин</p>
          </NuxtLink>
          </div>
      </div>
      <div>
        <dropdown />
      </div>
    </div>
  </div>
<NuxtPage />
</template>

<script setup>
useHead({
  bodyAttrs: {
    class: 'bg-[#090909]'
  }
})
</script>