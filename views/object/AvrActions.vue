<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<ObjectAvrDelete :data="data" @submit="emit('submit')" />
</template>
