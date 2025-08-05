<script setup>
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			title: null,
			work_id: null,
			resolve_before: null,
			extended_until: null,
			resolved: null,
			coords: null,
			description: null,
			extend_reason: null,
			status: null,
		},
	},
})
const emit = defineEmits(['submit'])
const object = inject('object')
const isVisible = ref(false)
const data = cleanRef(props.data)

let currentWorks = []
if (props.data.work) {
	currentWorks = [
		{
			value: props.data.work.id,
			title: props.data.work.title,
		},
	]
	data.value.work_id = props.data.work_id
}

let fields = []

if (user().role == 'supervision' && props.data.id !== null) {
	fields = [
		{
			key: 'status',
			type: 'select',
			label: 'prescription.status',
			required: true,
			items: settings().prescription.statuses,
		},
		{
			key: 'resolved',
			type: 'date',
			label: 'prescription.resolved',
		},
	]
} else {
	fields = [
		{
			key: 'title',
			type: 'text',
			label: 'prescription.title',
			required: true,
		},
		{
			key: 'status',
			type: 'select',
			label: 'prescription.status',
			required: true,
			items: settings().prescription.statuses,
		},
		{
			key: 'work_id',
			type: 'autocomplete',
			label: 'report.work_type',
			required: true,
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
			key: 'resolve_before',
			type: 'date',
			label: 'prescription.resolve_before',
			required: true,
		},
		{
			key: 'coords',
			type: 'text',
			label: 'prescription.coords',
			required: true,
		},
		{
			key: 'extended_until',
			type: 'date',
			label: 'prescription.extended_until',
		},
		{
			key: 'resolved',
			type: 'date',
			label: 'prescription.resolved',
		},
		{
			key: 'description',
			type: 'textarea',
			label: 'prescription.description',
		},
		{
			key: 'extend_reason',
			type: 'textarea',
			label: 'prescription.extend_reason',
		},
	]
}

let hiddenData = {}
if (props.data.id === null) {
	hiddenData = {
		object_id: object.value.id,
		employee_id: user().id,
	}
} else {
	hiddenData = {
		object_id: object.value.id,
	}
}

let buttonText = 'prescription.add_button'
let title = 'prescription.add_title'
let iconButton = false
let icon = null

if (data.value?.id) {
	buttonText = 'prescription.edit_button'
	title = 'prescription.edit_title'
	iconButton = true
	icon = 'tabler-pencil'
}
</script>

<template>
	<FormDialog
		endpoint="prescriptions"
		:hiddenData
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
