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
		label: 'wiki.article_title',
		required: true,
	},
]
const buttonText = data.value?.id ? 'wiki.article_edit_button' : 'wiki.article_add_button'
const title = data.value?.id ? 'wiki.article_edit_title' : 'wiki.article_add_title'
const iconButton = data.value?.id ? 'tabler-pencil' : null
const category = inject('category')
</script>

<template>
	<FormDialog
		endpoint="wiki-articles"
		:data="data"
		:fields="fields"
		:hiddenData="{ wiki_category_id: category.id }"
		v-model:isVisible="isVisible"
		:button-text="$t(buttonText)"
		:iconButton
		:icon="iconButton"
		:title="$t(title)"
		@submit="(e) => emit('submit', e)" />
</template>
