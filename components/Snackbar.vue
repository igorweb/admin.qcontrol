<script setup>
const emit = defineEmits(['update:modelValue'])

const props = defineProps({
	modelValue: {
		type: Object,
	},
})

const colors = {
	error: 'error',
	success: 'success',
}

const snackbarDefault = snackbarSet({ isVisible: false })
const isVisible = ref(snackbarDefault.isVisible)
const type = ref(snackbarDefault.type)
const text = ref(snackbarDefault.text)
const color = ref(colors[type.value])

watch(
	() => props.modelValue,
	() => {
		isVisible.value = props.modelValue.isVisible
		type.value = props.modelValue.type
		color.value = colors[props.modelValue.type]
		text.value = props.modelValue.text
	},
	{ deep: true }
)
</script>

<template>
	<VSnackbar v-model="isVisible" :color="color" location="top">
		<slot>
			{{ $t(text) }}
		</slot>

		<template v-slot:actions>
			<VBtn color="pink" variant="text" @click="isVisible = false" icon="tabler-x" />
		</template>
	</VSnackbar>
</template>
