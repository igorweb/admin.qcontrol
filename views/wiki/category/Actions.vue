<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<WikiCategoryAdd :data="data" @submit="(e) => emit('submit', e)" />
	<WikiCategoryDelete :data="data" @submit="(e) => emit('submit', e)" />
</template>
