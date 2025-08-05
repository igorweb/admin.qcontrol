<script setup>
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			date: null,
			title: null,
		},
	},
})
const emit = defineEmits(['submit'])
const object = inject('object')
const isVisible = ref(false)

const hiddenData = object ? { object_id: object.value.id } : null

let fields = [
	{
		key: 'title',
		type: 'text',
		label: 'document.title',
		required: true,
	},
]

if (!props.data.id) {
	fields = fields.concat([
		{
			key: 'date',
			type: 'date',
			label: 'document.date',
			required: true,
		},
	])
}

const buttonText = props.data?.id ? 'document.edit_button' : 'document.add_button'
const title = props.data?.id ? 'document.edit_title' : 'document.add_title'
</script>

<template>
	<FormDialog
		endpoint="object-documents"
		:data="data"
		v-model:isVisible="isVisible"
		:hiddenData="hiddenData"
		:fields="fields"
		:buttonText="$t(buttonText)"
		:title="$t(title)"
		@submit="(e) => emit('submit', e)" />
</template>
