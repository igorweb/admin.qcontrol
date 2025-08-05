<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			work_type: null,
			cost: null,
			employee: null,
			files: null,
		},
	},
})

async function submit() {
	const result = await apiDestroy('avrs', props.data.id)

	if (result) {
		emit('submit', result)
	}
}
</script>

<template>
	<ConfirmDialog
		button-icon="tabler-trash"
		:data="data"
		:text="$t('avr.confirm_delete')"
		@confirm="submit" />
</template>
