<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			title: null,
		},
	},
})
const isVisible = ref(false)
const data = cleanRef(props.data)
const fields = [
	{
		key: 'title',
		type: 'text',
		label: 'wiki.category_title',
		required: true,
	},
]
const buttonText = data.value?.id ? 'wiki.category_edit_button' : 'wiki.category_add_button'
const title = data.value?.id ? 'wiki.category_edit_title' : 'wiki.category_add_title'
const iconButton = data.value?.id ? 'tabler-pencil' : null
</script>

<template>
	<FormDialog
		endpoint="wiki-categories"
		:data="data"
		v-model:isVisible="isVisible"
		:fields="fields"
		:iconButton
		:icon="iconButton"
		:buttonText="$t(buttonText)"
		:title="$t(title)"
		@submit="(e) => emit('submit', e)" />
</template>
