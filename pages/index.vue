<template>
  <!--Кто скопирует/скачает сайт тот сдохнет-->
  <!--💀💀💀💀Кто прочитает тот сдохнет💀💀💀💀-->
    <div class="animate-slideDownOpen z-1 max-w-screen-xl mx-auto mt-[10rem] sm:mt-[10rem]">
      <div class="flex justify-between items-center sm:mx-5 mx-3">
        <div class="flex flex-col">
            <div class="flex flex-col leading-[1.10] text-left">
                <span v-html="currentElement"></span><p class="text-white/50 font-[Ermilov] sm:text-6xl text-4xl transition-transform duration-500 ease-in-out">майнкрафт сервер</p>
            </div>
            <div class="flex mt-2">
                <p class="text-white/50 text-2xl max-w-[60ch]">Vanillacore - тот самый ванильный майнкрафт сервер который ты искал</p>
            </div>
            <div class="flex flex-row mt-2">
              <Icon name="ri:java-line" class="text-white/50 mt-[1px] w-6 h-6 mr-1" /> <p class="text-white/50 text-lg">Java Edition 1.21.X</p>
            </div>
            <div class="flex flex-col sm:flex-row gap-6 mt-3">
              <div class="flex">
                  <NuxtLink to="#proxodka" class="text-white bg-cyan-700/40 px-4 py-1 rounded-lg ring-2 ring-cyan-300/30 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="material-symbols:play-arrow-rounded" class="w-5 h-5 mr-1"/> <p>Присоединиться к нам</p> </NuxtLink>
              </div>
              <div>
                  <Copybutton />
              </div>
            </div>
        </div>
        <div class="hidden items-center justify-center lg:flex">
          <NuxtImg src="intro.png" class="h-[27rem] min-w-[373px]" />
        </div>
      </div>
        <div class="flex items-center justify-center mt-[7rem] mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-2">
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">Vanilla+ сервер</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">Мы - не совсем ванильный сервер. Сервера в жанре простого ванильного выживания уже давно устарели</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">С интересными фишками</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">На нашем сервере есть множество интересных фишек, подробнее о них вы можете узнать на нашем вики</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">Большое и сплоченное комьюнити</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">Мы собрали большое комьюнити, в которое вы точно сможете влиться</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">Уже 2.5 года с вами</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">Проект существует уже более 2.5 лет, за это время мы успели совершенствоваться и измениться. Произошло как много хорошего, так и плохого. Мы учли наши прошлые ошибки поэтому сейчас на сервере стало гораздо приятнее играть.
                  Без вашей помощи мы бы не смогли это осуществить спасибо!</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">Кастомные решения</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">Мы стараемся сделать так, чтобы игроку не пришлось скачивать множество модификаций и ресурспаков. Уже сейчас мы сделали множество фишек которые делают геймлей разнообразным, и добавляют собственную изюминку серверу</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
            <!--КАРТА-->
            <div class="flex flex-col bg-gray-200 px-2 py-2 mx-4 my-2 cursor-default	rounded-lg bg-neutral-900/25 ring-2 ring-neutral-700/20 hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
              <div>
                <div class="flex">
                  <div class="flex max-h-[26px] items-center bg-neutral-800/70 mr-2 mb-1 rounded-lg ring-2 ring-neutral-700/60">
                    <Icon name="material-symbols:nest-eco-leaf-outline-rounded" class="text-white h-6 w-6 mt-[2px] mx-1"></Icon>
                  </div>
                  <p class="flex my-0 mx-0 font-Ermilov text-xl text-white/80">Лор и ивенты</p>
                </div>
                <p class="flex mt-1 my-0 mx-0 text-lg text-white/50">Иногда игра на ванильном сервере совмсем наскучивает, на спасение этому несчастью приходят лор и ивенты от игроков сервера. Вы можете создать свой интересный ивент показав себя и свои возможности, мы всегда открыты для контакта, если это понадобиться</p>
              </div>
              <div class="flex">
                  <NuxtLink to="/wiki" class="flex bg-transparent mt-3 text-white/50 hover:text-white/70 transition-colors duration-300"><Icon name="material-symbols-light:play-arrow-rounded" class="w-6 h-6" />Подробнее</NuxtLink>
              </div>
            </div>
            <!--КОНЕЦ КАРТЫ-->
          </div>
        </div>
        <div class="flex items-center justify-center gap-10 my-24 mx-5">
          <div id="proxodka" class="proxodkacard flex w-[22rem] h-[27rem] rounded-2xl overflow-hidden items-center justify-center bg-neutral-900/20 backdrop-blur-lg ring-1 ring-neutral-900/80">
            <div class="flex flex-col items-center text-white">  
              <h1 class="text-[40px] sm:text-[45px]">Vanillacore</h1>
              <p class="text-[30px] font-semibold -mt-3">0₽</p>
              <div class="flex flex-col items-center gap-3 mt-3">
              <div>
                  <NuxtLink to="https://dsc.gg/vanillacore"class="text-white bg-cyan-700/40 px-4 py-1 rounded-lg ring-2 ring-cyan-300/30 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="material-symbols:play-arrow-rounded" class="w-5 h-5 mr-1"/> <p>Присоединиться к нам</p> </NuxtLink>
              </div>
              <div>
                  <Copybutton />
              </div>
            </div>
            </div>
            <div>
              <div class="circleproxodka -top-10 -left-10"></div>
              <div class="circleproxodka -bottom-10 -right-10"></div>
            </div>
          </div>
        </div>
    </div>
    <div class="flex sm:flex-row items-center flex-col gap-2 mt-10 bg-transparent ring-2 ring-neutral-900/40 py-10">
      <div class="flex sm:flex-row flex-col mx-5 justify-between w-full">
          <div class="flex text-center py-1 px-1 text-white">
            <div>
              <NuxtLink to="/" class="flex flex-row items-center">
                <NuxtImg src="99.png" quality="4" class="max-w-[5rem] rounded-xl hover:bg-white/5 duration-300" />
              </NuxtLink>
              <p class="text-lg text-white/50 text-left">&copy; Vanillacore 2025</p>
              <p class="text-lg text-white/50 text-left">Сайт создан <NuxtLink to="https://t.me/axetuz" class="text-[#839cff] rounded-lg px-1 py-1 hover:bg-white/5 duration-300">@axetuz</NuxtLink></p>
              <p class="text-lg text-white/50 text-left">We are in no way affiliated with or endorsed by Mojang, AB</p>
            </div>
          </div>
          <div class="flex flex-col gap-3 py-1 px-1 justify-center">
            <NuxtLink to="/wiki/privacy" class="text-white bg-zinc-700/40 px-4 py-1 rounded-lg ring-2 ring-zinc-300/20 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="material-symbols:policy-outline" class="w-5 h-5 mr-1"/> <p class>Политика конфиденциальности</p></NuxtLink>
            <NuxtLink to="https://dsc.gg/vanillacore" class="text-white bg-zinc-700/40 px-4 py-1 rounded-lg ring-2 ring-zinc-300/20 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="material-symbols:help-outline-rounded" class="w-5 h-5 mr-1"/> <p class>Поддержка</p></NuxtLink>
              <div class="flex flex-row gap-3 justify-center py-1 px-1">
                <NuxtLink to="https://dsc.gg/vanillacore" class="text-white bg-purple-700/40 px-4 py-1 rounded-lg ring-2 ring-purple-300/20 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="ic:baseline-discord" class="w-5 h-5 mr-1"/></NuxtLink>
                <NuxtLink to="https://t.me/vanillacoretg" class="text-white bg-blue-700/40 px-4 py-1 rounded-lg ring-2 ring-blue-300/20 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="ic:baseline-telegram" class="w-5 h-5 mr-1"/></NuxtLink>
              </div>
          </div>
      </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const elements = [
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Ванильный</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Простой</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Красивый</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Ламповый</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Дружный</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Хайповый</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Современный</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Технологичный</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Vanilla+</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">СДВГ</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Тот самый</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">РП</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Приватный</span>',
  '<span class="sm:text-6xl text-4xl font-[Ermilov] text-white opacity-0 animate-textanimation">Креативный</span>',
];

const currentElement = ref(elements[0]);
onMounted(() => {
  setInterval(() => {
    const nextIndex = (elements.indexOf(currentElement.value) + 1) % elements.length;
    currentElement.value = elements[nextIndex];
  }, 4000);
});
useHead({
  bodyAttrs: {
    class: 'bg-[#090909]'
  }
})

const aDate = new Date('2022-05-22');
const age = ref(0);
function calculateAge(aDate) {
  const currentDate = new Date();
  const diffInMs = currentDate.getTime() - aDate.getTime();
  const msInYear = 1000 * 60 * 60 * 24 * 365.25;
  return diffInMs / msInYear;
}
onMounted(() => {
  age.value = calculateAge(aDate);
  const interval = setInterval(() => {
    age.value = calculateAge(aDate);
  }, 10000);
  onUnmounted(() => clearInterval(interval));
});
</script>