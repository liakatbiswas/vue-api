<script setup>
</script>

<template>
  <div class="max-w-4xl mx-auto mt-10">
    <nav class="space-x-4">
      <RouterLink to="/"
        class="py-2 px-4 bg-gray-600 text-white  rounded-md hover:bg-gray-400 hover:text-black font-semibold">Home
      </RouterLink>
      <RouterLink to="/about"
        class="py-2 px-4 bg-gray-600 text-white  rounded-md hover:bg-gray-400 hover:text-black font-semibold">
        About</RouterLink>
    </nav>

    <div class="mt-8">
      <RouterView />
    </div>
  </div>
</template>
