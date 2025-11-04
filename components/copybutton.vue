<template>
    <button @click="copyToClipboard" class="text-white bg-zinc-700/40 px-4 py-1 rounded-lg ring-2 ring-zinc-300/20 flex items-center hover:scale-[97%] duration-500 transition-all"><Icon name="material-symbols:content-copy-outline" class="w-5 h-5 mr-1"/> <p>{{ buttonText }}</p> </button>
</template>

<script setup>
import { ref } from 'vue'
const textToCopy = 'play.vanillacore.ru'
const buttonText = ref('Скопировать IP')
const copyToClipboard = async () => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      buttonText.value = 'Скопировано!';
    } catch (error) {
      console.error('Ошибка копирования:', error);
      buttonText.value = 'Ошибка';
    }
  } else {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      buttonText.value = 'Скопировано!';
    } catch (error) {
      console.error('Ошибка копирования:', error);
      buttonText.value = 'Ошибка';
    }
  }

  setTimeout(() => {
    buttonText.value = 'Скопировать IP';
  }, 2000);
};
</script>