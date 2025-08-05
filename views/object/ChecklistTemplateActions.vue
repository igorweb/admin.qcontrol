<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
		},
	},
})
</script>

<template>
	<ObjectChecklistTemplateAdd :data="data" @submit="emit('submit')" :formDisabled="true" />
	<ObjectChecklistTemplateDelete :data="data" @submit="emit('submit')" />
</template>
