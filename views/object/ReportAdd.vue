<script setup>
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			work_id: null,
			work: null,
			status: null,
			completed: null,
			workers: null,
			equipment: null,
			files: null,
		},
	},
})
const emit = defineEmits(['submit'])
const object = inject('object')
const isVisible = ref(false)

let currentWorks = []
if (props.data.work) {
	currentWorks = [
		{
			value: props.data.work.id,
			title: props.data.work.title,
		},
	]

	props.data.work_id = props.data.work_id
}

const fields = [
	{
		key: 'work_id',
		type: 'autocomplete',
		label: 'report.work_type',
		search: async (string) => {
			if (string.length <= 2) return []

			const { data: works } = await apiIndex('works', {
				defaultFilters: {
					'object.id': object.value.id,
					title: string,
				},
			})

			const result = works.value
				.filter((work) => work.category?.title && work?.title)
				.map((work) => {
					return {
						value: work.id,
						title: work.category.title + '-' + work.title,
					}
				})

			return result
		},
		items: currentWorks,
		multiple: false,
	},
	{
		key: 'status',
		type: 'select',
		label: 'report.status',
		required: true,
		items: settings().report.statuses,
		bind: {
			style: {
				display: checkRole(['admin', 'pm', 'teamlead']) ? 'block' : 'none',
			},
		},
	},
	{
		key: 'completed',
		type: 'text',
		label: 'report.completed',
		required: true,
	},
	{
		key: 'equipment',
		type: 'text',
		label: 'report.equipment',
		required: true,
	},
	{
		key: 'workers',
		type: 'text',
		label: 'report.workers',
		required: true,
	},
	{
		key: 'files_data',
		type: 'fileList',
		label: 'report.files',
	},
]

let buttonText = 'report.add_button'
let title = 'report.add_title'
let iconButton = false
let icon = null

if (props.data?.id) {
	buttonText = 'report.edit_button'
	title = 'report.edit_title'
	iconButton = true
	icon = 'tabler-pencil'
}
</script>

<template>
	<FormDialog
		endpoint="reports"
		:hiddenData="{ object_id: object.id }"
		:data="data"
		:fields="fields"
		v-model:isVisible="isVisible"
		:buttonText="$t(buttonText)"
		:iconButton="iconButton"
		:icon="icon"
		:title="$t(title)"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
