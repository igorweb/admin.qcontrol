<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		required: true,
		default: {
			id: null,
			title: null,
			date_start: null,
			priority: null,
			status: null,
			project_company: null,
			organization: null,
			address: null,
			implementer: null,
			project: null,
			employee: null,
			files: null,
			warranty_end_date: null,
		},
	},
})
const project = inject('project')
const isVisible = ref(false)
const data = ref(props.data)
const formData = ref({})
const fields = ref([
	{
		key: 'title',
		type: 'text',
		label: 'object.title',
		required: true,
	},
	{
		key: 'date_start',
		type: 'date',
		label: 'object.date_start',
		required: true,
	},
	{
		key: 'warranty_end_date',
		type: 'date',
		label: 'object.warranty_end_date',
	},
	{
		key: 'status',
		type: 'select',
		label: 'object.status',
		required: true,
		items: settings().object.statuses,
	},
	{
		key: 'priority',
		type: 'select',
		label: 'object.priority',
		required: true,
		items: settings().object.priorities,
	},
	{
		key: 'implementer_id',
		type: 'autocomplete',
		label: 'object.implementer',
		required: true,
		search: async (searchValue) => {
			if (searchValue.length <= 2) return []

			const defaultFilters = {
				name: searchValue,
			}

			if (!props.data?.id) {
				defaultFilters['role'] = 'supervision'
			} else if (props.data?.id) {
				defaultFilters['objects.id'] = props.data.id
			} else if (toValue(project)?.id) {
				defaultFilters['projects.id'] = toValue(project).id
			}

			const { data } = await apiIndex('employees', {
				defaultFilters,
			})

			const result = data.value.map((employee) => {
				return {
					value: employee.id,
					title: employee.name,
				}
			})

			return result
		},
		items: props.data?.implementer
			? [{ value: props.data.implementer.id, title: props.data.implementer.name }]
			: [],
		multiple: false,
	},
	{
		key: 'project_company',
		type: 'text',
		label: 'object.project_company',
		required: true,
	},
	{
		key: 'organization',
		type: 'text',
		label: 'object.organization',
		required: true,
	},
	{
		key: 'address',
		type: 'text',
		label: 'object.address',
		required: true,
	},
])
const buttonText = data.value.id ? 'object.edit_button' : 'object.add_button'
const title = data.value.id ? 'object.edit_dialog_title' : 'object.add_dialog_title'
const hiddenData = toValue(project)?.id ? { project_id: project.value.id } : {}
const binds = computed(() => {
	return {
		warranty_end_date: {
			style: {
				display: formData.value.status == 'done' ? 'block' : 'none',
			},
		},
	}
})
</script>

<template>
	<FormDialog
		endpoint="objects"
		:data="data"
		v-model:isVisible="isVisible"
		v-model:formData="formData"
		:binds="binds"
		:buttonText="$t(buttonText)"
		:title="$t(title)"
		:fields="fields"
		:hiddenData="hiddenData"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
