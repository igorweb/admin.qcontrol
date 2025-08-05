<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<ObjectReportAdd :data="data" @submit="emit('submit')" />
	<ObjectReportAccept :data="data" @submit="emit('submit')" />
</template>
