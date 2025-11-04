<template>
<div class="hidden sm:flex flex-col py-1 px-1 text-white">
  <p class="text-sm font-bold items-center flex py-1"><Icon name="material-symbols:format-list-bulleted" class="w-5 h-5 mr-1" />На этой странице</p>
  <div class="ml-3">
    <div class="">
      <ul>
        <li v-for="(item, index) in toc" :key="index" class="hover:bg-white/20 rounded-md hover:scale-[97%] duration-300 transition-all py-1 px-1 list-none text-md">
            <a :href="`#${item.id}`">{{ item.text }}</a>
        </li>
      </ul>
    </div>
  </div>
</div>
</template>
  
  <script>
  export default {
    data() {
      return {
        toc: [],
      };
    },
    mounted() {
      const headers = Array.from(
        document.querySelectorAll("h2, h3, h4, h5, h6")
      );

      this.toc = headers.map((header) => ({
        id: header.id || this.generateId(header.textContent),
        text: header.textContent,
      }));

      headers.forEach((header) => {
        if (!header.id) {
          header.id = this.generateId(header.textContent);
        }
      });
    },
    methods: {
      generateId(text) {
        return text
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^\w\-]/g, "");
      },
    },
  };
  </script>
  