<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<SettingsDelete :data="data" @submit="emit('submit')" />
	<SettingsAdd :data="data" @submit="emit('submit')" />
</template>
