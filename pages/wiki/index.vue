<template>
      <div class="animate-slideDownOpen z-1 max-w-screen-xl mx-auto mt-[6rem] sm:mt-[6rem] px-5 sm:px-0">
        <div class="flex-col sm:grid grid-cols-[11rem_20rem_8rem] lg:grid-cols-[11rem_45rem_10rem] md:grid-cols-[11rem_30rem_8srem] gap-3 justify-between transition-all duration-500 ease-in-out">
            <div class="hidden sm:flex flex-col text-white py-1 px-1">
              <!--НАЗВАНИЕ КАТЕГОРИИ-->
                <div class="ml-3 flex-col">
                  <!--ОТДЕЛЫ-->
                  <div class="hover:bg-white/20 rounded-md hover:scale-[97%] duration-300 transition-all py-1 px-1">
                    <NuxtLink to="/wiki">Основное</NuxtLink>
                  </div>
                  <div class="hover:bg-white/20 rounded-md hover:scale-[97%] duration-300 transition-all py-1 px-1">
                    <NuxtLink to="/wiki/qna">Часто задаваемые вопросы</NuxtLink>
                  </div>
                </div>
                <p class="text-2xl font-Ermilov py-2">Основное</p>
                <div class="ml-3 flex-col">
                  <!--ОТДЕЛЫ-->
                  <div class="hover:bg-white/20 rounded-md hover:scale-[97%] duration-300 transition-all py-1 px-1">
                    <NuxtLink to="/wiki/soon">Основное</NuxtLink>
                  </div>
                </div>
            </div>
            <!--ПОД МОБИЛКИ-->
            <div class="flex sm:hidden mb-3 text-white bg-zinc-700/40 px-4 py-3 rounded-lg ring-2 ring-zinc-300/30 items-center hover:scale-[99%] hover:bg-zinc-600/40 duration-500 transition-all">
              <button>Навигация</button>
            </div>
            <div class="flex sm:hidden mb-3 text-white bg-zinc-700/40 px-4 py-3 rounded-lg ring-2 ring-zinc-300/30 items-center hover:scale-[99%] hover:bg-zinc-600/40 duration-500 transition-all">
              <button>Содержание</button>
            </div>
            <!--ОСНОВНОЙ КОНТЕНТ-->
            <div class="flex py-1 px-1 text-white">
                <ContentDoc />
            </div>
            <!--НА ЭТОЙ СТРАНИЦЕ-->
            <wikionpage />
        </div>
    </div>
</template>