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

async function submit() {
	const result = await apiDestroy('checklist-templates', props.data.id)

	if (result) {
		emit('submit', result)
	}
}
</script>

<template>
	<ConfirmDialog
		button-icon="tabler-trash"
		:data="data"
		:text="$t('table.confirm_delete')"
		@confirm="submit" />
</template>
