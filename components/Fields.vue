<script setup>
	const props = defineProps({
		type: {
			type: String,
			default: 'text',
		},
		label: {
			type: String,
		},
		placeholder: {
			type: String,
		},
		modelValue: {
			type: Object,
			required: true,
		},
	})
	const emit = defineEmits(['update:modelValue'])
	const modelValue = props.modelValue ?? ['']
	const items = ref(modelValue)
	const values = ref(modelValue)

	watch(
		() => values.value,
		() => {
			emit('update:modelValue', values)
		},
		{ deep: true }
	)

	function addItem() {
		items.value.push('')
	}

	function removeItem(index) {
		if (items.value.length == 1) {
			return
		}

		items.value.splice(index, 1)
	}
</script>

<template>
	<FormRow :label="label">
		<div>
			<IconBtn @click="addItem()">
				<VIcon icon="tabler-plus" />
			</IconBtn>
		</div>

		<div v-for="(item, index) in items" :key="index">
			<div class="d-flex">
				<VTextarea
					v-if="textarea"
					:placeholder="placeholder"
					v-model="values[index]"
					class="mb-2" />

				<VTextField
					v-else
					:placeholder="placeholder"
					v-model="values[index]"
					class="mb-2" />

				<IconBtn @click="removeItem(index)">
					<VIcon icon="tabler-minus" />
				</IconBtn>
			</div>
		</div>
	</FormRow>
</template>
