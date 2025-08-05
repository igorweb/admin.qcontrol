<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
	},
})

const { destroyItem } = useForm()

async function destroy() {
	const result = await destroyItem('wiki-categories', props.data.id)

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
		@confirm="destroy()" />
</template>
