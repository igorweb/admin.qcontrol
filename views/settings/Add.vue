<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
const fields = [
	{
		key: 'title',
		type: 'text',
		label: 'settings.title',
		required: true,
	},
	{
		key: 'value',
		type: 'text',
		label: 'settings.value',
		required: true,
	},
	{
		key: 'color',
		type: 'select',
		label: 'settings.color',
		required: true,
		items: [
			{
				title: 'success',
				value: 'success',
			},
			{
				title: 'primary',
				value: 'primary',
			},
			{
				title: 'secondary',
				value: 'secondary',
			},
			{
				title: 'info',
				value: 'info',
			},
			{
				title: 'warning',
				value: 'warning',
			},
			{
				title: 'error',
				value: 'error',
			},
		],
	},
]

let buttonText = 'settings.add_button'
let title = 'settings.add_title'
let iconButton = false
let icon = null

const route = useRoute('settings-id')

if (props.data?.value) {
	buttonText = 'settings.edit_button'
	title = 'settings.edit_title'
	iconButton = true
	icon = 'tabler-pencil'
}

const data = props.data ?? {}

let endpoint = 'setting-values/' + route.params.id

if (data?.title) {
	if (typeof data.title === 'object' && data.title !== null) {
		data.title = JSON.stringify(data.title)
	}
}

if (data?.value) {
	data['id'] = route.params.id
	endpoint = 'setting-values'
}
</script>

<template>
	<FormDialog
		:endpoint="endpoint"
		:data="data"
		v-model:isVisible="isVisible"
		:fields="fields"
		:buttonText="$t(buttonText)"
		:iconButton="iconButton"
		:icon="icon"
		:title="$t(title)"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
