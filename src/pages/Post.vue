<script setup>
import { onMounted } from 'vue';
import usePosts from '../api/usePosts';

const props = defineProps({
    slug: {
        type: String,
        required: true
    }
})
const { post, fetchPost } = usePosts(props.slug)

onMounted(fetchPost)

</script>

<template>
    <div>
        <h1 class="text-4xl text-center font-bold mb-4"> {{ post.title }} </h1>
        <p class="text-gray-900 font-semibold" v-html="post.body"></p>
    </div>
</template>
