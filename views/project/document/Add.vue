<script setup>
const props = defineProps({
	data: {
		type: Object,
	},
})
const emit = defineEmits(['submit'])
const isVisible = ref(false)
const projectId = props.data?.project_id ?? null
const data = ref({
	id: props.data?.id ?? null,
	title: props.data?.title ?? null,
	date_start: props.data?.date_start ?? null,
	date_end: props.data?.date_end ?? null,
})

let fields = [
	{
		key: 'title',
		type: 'text',
		label: 'document.title',
		required: true,
	},
]

if (!data.value.id) {
	fields = fields.concat([
		{
			key: 'date_start',
			type: 'date',
			label: 'document.date_start',
			required: true,
		},
		{
			key: 'date_end',
			type: 'date',
			label: 'document.date_end',
			required: true,
		},
	])
}

const buttonText = data.value.id ? 'document.edit_button' : 'document.add_button'
const title = data.value.id ? 'document.edit_title' : 'document.add_title'
const reset = !data.value.id
const hiddenData = projectId ? { project_id: projectId } : null
</script>

<template>
	<FormDialog
		endpoint="project-documents"
		v-model:data="data"
		v-model:isVisible="isVisible"
		:hiddenData="hiddenData"
		:fields="fields"
		:buttonText="$t(buttonText)"
		:title="$t(title)"
		:reset="reset"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
