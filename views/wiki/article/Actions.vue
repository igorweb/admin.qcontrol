<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<WikiArticleAdd :data="data" @submit="(e) => emit('submit', e)" />
	<WikiArticleDelete :data="data" @submit="(e) => emit('submit', e)" />
</template>
