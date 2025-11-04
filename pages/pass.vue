<template>
    <div class="flex items-center justify-center max-w-screen-xl h-screen text-center mx-auto">
        <div id="ifnotindiscord" class="hidden flex-col items-center"> <!--карточка если человек не находиться в дискорде-->
            <div class="flex text-left w-[25rem]">
                <div class="flex items-center">
                    <p class="text-4xl">🎫</p>
                    <p class="text-white font-semibold text-2xl">Покупка проходки</p>
                </div>
            </div>
            <div class="flex flex-col p-5 w-full items-center justify-center rounded-xl bg-neutral-900">
                <p class="text-white font-semibold text-xl -mb-2">Вас нету в нашем дискорде</p>
                <div class="flex justify-center mt-[1rem]">
                    <NuxtLink to="#proxodka" class="text-white bg-purple-700/40 px-4 py-1 rounded-lg ring-2 ring-purple-500/30 flex items-center hover:scale-[97%] duration-500 transition-transform"><Icon name="ic:baseline-discord" class="w-5 h-5 mr-1"/> <p>Зайти в дискорд</p> </NuxtLink>
                </div>
            </div>
        </div>
        <div id="regform" class="flex flex-col items-center"> <!--карточка с заполнением ника-->
            <div class="flex text-left w-[25rem]">
                <div class="flex items-center">
                    <p class="text-4xl">🎫</p>
                    <p class="text-white font-semibold text-2xl">Покупка проходки</p>
                </div>
            </div>
            <div class="flex flex-col p-5 w-full items-center justify-center rounded-xl bg-neutral-900">
                <p class="hidden text-white font-semibold text-xl -mb-2">Введите ваш никнейм:</p>
                <div class="flex justify-center mt-[1rem]">
                    <div class="flex flex-col text-left text-white">
                        <p>Введите ваш ник<span class="text-red-600 font-bold">*</span></p>
                        <input type="text" class="outline-none bg-neutral-800 ring-2 w-[20rem] h-8 px-2 ring-neutral-500/30 rounded-md" />
                        <p class="mt-2 text-white">статус никнейма: <span class="font-bold">ХУЙНЯ</span></p>
                    </div>
                </div>
                <div class="flex flex-col mt-4">
                    <p class="text-left text-white mb-1">Способ оплаты:</p>
                    <div class="flex flex-col gap-3">
                        <button role="checkbox" class="flex flex-row bg-neutral-900 ring-2 ring-neutral-400/10 rounded-lg px-5 py-2 hover:scale-[97%] hover:bg-neutral-800/50 duration-500 active:bg-neutral-800/50">
                            <div class="flex flex-row">
                                <NuxtImg src="https://easydonate.ru/themes/easydonate/assets/images/logo.svg" class="w-16 h-16 p-1 mr-2" />
                                <div class="flex flex-col text-left justify-center">
                                    <p class="text-white font-semibold">EasyDonate</p>
                                    <p class="text-white/40 -mt-1">Поддержка русских карт, СБП</p>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
                <div class="flex w-full justify-end">
                    <button class="text-white bg-green-900 px-4 py-1 rounded-lg ring-2 ring-green-300/20 flex items-center hover:scale-[97%] duration-500 transition-transform mt-4">Оплатить</button>
                </div>
            </div>
        </div>
        <div id="ifhavepass" class="hidden flex-col items-center"> <!--карточка если проходка есть-->
            <div class="flex text-left w-[25rem]">
                <div class="flex items-center">
                    <p class="text-4xl">🎫</p>
                    <p class="text-white font-semibold text-2xl">Ваши проходки:</p>
                </div>
            </div>
            <div class="flex flex-col p-5 w-full items-center justify-center rounded-xl bg-neutral-900">
                <div class="flex flex-col gap-4 justify-center">
                    <div class="flex flex-row ring-2 ring-neutral-700/40 rounded-md p-2">
                        <NuxtImg src="99.png" class="max-h-16 max-w-16 -p-1"/>
                        <div class="flex flex-col px-2 justify-center">
                            <p class="text-xl font-semibold text-white">CoduVanilla</p>
                            <button id="copyip1button" class="flex bg-neutral-800 rounded-lg p-1 items-center mt-1 hover:scale-[97%] duration-500">
                                <Icon name="material-symbols:content-copy-outline" class="text-white/70 w-5 h-5" />
                                <p class="text-white/80 mx-1 mr-1">play.vanillacore.ru</p>
                            </button>
                        </div>
                    </div>
                    <div class="flex flex-row ring-2 ring-neutral-700/40 rounded-md p-2">
                        <NuxtImg src="99.png" class="max-h-16 max-w-16 -p-1"/>
                        <div class="flex flex-col px-2 justify-center">
                            <p class="text-xl font-semibold text-white">CoduRev</p>
                            <button id="copyip1button" class="flex bg-neutral-800 rounded-lg p-1 items-center mt-1 hover:scale-[97%] duration-500">
                                <Icon name="material-symbols:content-copy-outline" class="text-white/70 w-5 h-5" />
                                <p class="text-white/80 mx-1 mr-1">mc.vanillacore.ru</p>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>