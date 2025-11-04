<template>
    <div class="flex flex-col py-3 mt-[10rem] justify-center items-center">
        <h1 class="text-white">Хранилище данных</h1>
        <div class="flex flex-col md:flex-row gap-5 px-3 py-2">
            <div class="flex flex-col py-5 px-1 bg-neutral-900/25 items-center ring-2 ring-neutral-700/20 rounded-lg text-white hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
                <p class="font-Ermilov text-2xl text-left">VanillaCorePack v1.0</p>
                <div class="mt-1">
                    <p class="max-w-[50ch] text-center text-lg">Основной модпак сервера, содержит как моды на оптимизацию, так и моды нацеленные на удобство и улучшение геймплея</p>
                </div>
                <div class="flex flex-row mt-3 gap-4">
                    <div>
                        <NuxtLink to="https://github.com/axetuz/vanillacore-modpack/releases/download/Release/vanillacore_full_V-1.0.1.0.mrpack" class="text-md text-white bg-green-700/40 px-2 py-1 rounded-lg ring-2 ring-green-300/30 flex items-center hover:scale-[99%] duration-500 transition-transform">
                            <div class="flex flex-col">
                                <div class="flex items-center">
                                    <p>Скачать <span class="hover:bg-black/30 duration-300 rounded-md px-2">.mrpack</span> версию</p> 
                                </div>
                                <div class="flex flex-col max-w-[20ch]">
                                    <p class="text-sm text-white/40">Отлично подходит для Modrinth Launcher<br>1.21.1 Java Edition</p>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                    <div>
                        <NuxtLink to="#proxodka" class="text-md text-white bg-green-700/40 px-2 py-1 rounded-lg ring-2 ring-green-300/30 flex items-center hover:scale-[99%] duration-500 transition-transform">
                            <div class="flex flex-col">
                                <div class="flex items-center">
                                    <p>Скачать <span class="hover:bg-black/30 duration-300 rounded-md px-2">ZIP</span> архив с модами</p> 
                                </div>
                                <div class="flex flex-col max-w-[20ch]">
                                    <p class="text-sm text-white/40">Отлично подходит ко всем лаунчерам<br>1.21.1 Java Edition</p>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                </div>
            </div>
            <div class="flex flex-col py-5 px-1 bg-neutral-900/25 items-center ring-2 ring-neutral-700/20 rounded-lg text-white hover:scale-[98%] smooth-transition duration-500 hover:bg-neutral-900/60">
                <p class="font-Ermilov text-2xl text-left">Vanillacore Saves</p>
                <div class="mt-1">
                    <p class="max-w-[50ch] text-center text-lg">Сохранения миров почти всех сезонов<br>Облако скачивания: Яндекс<br><span class="text-white/40 text-sm flex items-center"><Icon name="material-symbols:warning-outline-rounded" class="w-5 h-5 mr-1 text-red-600/60" />Может быть недоступен в некоторых регионах</span></p>
                </div>
                <div class="grid grid-cols-2 mt-5 gap-4">
                    <div>
                        <NuxtLink to="" class="text-md text-white bg-neutral-900/40 px-10 py-1 rounded-lg ring-2 ring-neutral-700/30 flex items-center hover:scale-[99%] duration-500 transition-transform cursor-not-allowed">
                            <p>1 сезон</p> 
                        </NuxtLink>
                    </div>
                    <div>
                        <NuxtLink to="#proxodka" class="text-md text-white bg-green-700/40 px-10 py-1 rounded-lg ring-2 ring-green-300/30 flex items-center hover:scale-[99%] duration-500 transition-transform">
                            <p>2 сезон</p> 
                        </NuxtLink>
                    </div>
                    <div>
                        <NuxtLink to="#proxodka" class="text-md text-white bg-green-700/40 px-10 py-1 rounded-lg ring-2 ring-green-300/30 flex items-center hover:scale-[99%] duration-500 transition-transform">
                            <p>3 сезон</p> 
                        </NuxtLink>
                    </div>
                    <div>
                        <NuxtLink to="#proxodka" class="text-md text-white bg-green-700/40 px-10 py-1 rounded-lg ring-2 ring-green-300/30 flex items-center hover:scale-[99%] duration-500 transition-transform">
                            <p>4 сезон</p> 
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>