<script setup>
import { onMounted } from 'vue';
import usePosts from '../api/usePosts';

const { posts, fetchPosts } = usePosts()

onMounted(fetchPosts)

</script>

<template>
    <div class="space-y-4">
        <div v-for="post in posts" :key="post.uuid" class="bg-gray-100 hover:bg-amber-100 p-4 rounded-md">
            <RouterLink :to="{ name: 'Post', params: { slug: post.slug } }">
                <h1 class="text-4xl font-semibold md:text-3xl">
                    {{ post.title }}
                </h1>
                <p class="text-gray-900 text-xl mt-4" v-html="post.body"></p>

            </RouterLink>
        </div>
    </div>
</template>
