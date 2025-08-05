<script setup>
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
	label: {
		type: String,
	},
	modelValue: {
		type: Object,
		required: true,
	},
	error: {
		type: String,
		default: null,
	},
})

const value = ref(props.modelValue)

watch(value, () => {
	emit('update:modelValue', value)
})
</script>

<template>
	<div class="demo-space-x">
		<VCheckbox v-model="value" :label="label" :error="error" :error-messages="error" />
	</div>
</template>
