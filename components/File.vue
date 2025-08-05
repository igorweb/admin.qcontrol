<script setup>
const props = defineProps({
	modelValue: {
		type: Object,
		required: true,
	},
	label: {
		type: String,
	},
	error: {
		type: String,
		default: null,
	},
	data: {
		type: Object,
		required: true,
	},
})
const emit = defineEmits(['update:modelValue'])
const fileModel = ref()

const file = computed(() => {
	if (!props.data) {
		return null
	} else if (props.data[0]) {
		return props.data[0]
	} else {
		return props.data
	}
})

watch(
	() => fileModel.value,
	() => {
		emit('update:modelValue', fileModel.value)
	}
)
</script>

<template>
	<FormRow :label="label">
		<VFileInput v-model="fileModel" :error="error" :error-messages="error" />

		<a
			v-if="file?.url && file?.name"
			:href="file.url"
			target="_blank"
			class="mr-2 mt-5 d-block">
			<img
				:src="file.url"
				style="max-width: 100%; max-height: 70px"
				v-if="getFileType(file?.name)?.type === 'image'" />

			<span v-else>
				{{ file.name }}
			</span>
		</a>
	</FormRow>
</template>
