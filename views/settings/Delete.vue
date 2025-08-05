<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
	},
})

const route = useRoute('settings-id')

async function submit() {
	const result = await apiDestroy('setting-values', route.params.id, props.data)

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
