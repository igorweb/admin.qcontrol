<script setup>
const { t } = useI18n()
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			type: null,
			work: null,
			work_id: null,
			work_category_id: null,
			work_category: null,
			cost: null,
			employee: null,
			files: null,
		},
	},
})
const object = inject('object')
const isVisible = ref(false)
const data = cleanRef(props.data)
const formData = ref({})

let workKey = 'work_id'
let currentWork = []
if (props.data.work) {
	currentWork = [
		{
			value: props.data.work.id,
			title: props.data.work.title,
		},
	]
	data.value.work = props.data.work
	data.value.type = 'work'
} else if (props.data.work_category) {
	currentWork = [
		{
			value: props.data.work_category.id,
			title: props.data.work_category.title,
		},
	]
	data.value.work = props.data.work_category
	data.value.type = 'category'
	workKey = 'work_category_id'
}

const fields = [
	{
		key: 'type',
		type: 'select',
		label: 'avr.select_type',
		required: true,
		items: [
			{
				title: t('avr.work_category'),
				value: 'category',
			},
			{
				title: t('avr.work_type'),
				value: 'work',
			},
		],
	},
	{
		key: workKey,
		type: 'autocomplete',
		label: 'avr.work_or_category',
		search: async (title) => {
			if (title.length <= 2) return []

			const endpoint = formData.value.type === 'category' ? 'work-categories' : 'works'

			const defaultFilters = { title }

			if (endpoint === 'work-categories') {
				defaultFilters['object_id'] = object.value.id
			} else {
				defaultFilters['object.id'] = object.value.id
			}

			const { data: works } = await apiIndex(endpoint, { defaultFilters })

			const result = works.value.map((work) => {
				const title = work?.category?.title
					? work.category.title + '-' + work.title
					: work.title
				return {
					value: work.id,
					title,
				}
			})

			return result
		},
		items: currentWork,
		multiple: false,
		required: true,
	},
	{
		key: 'cost',
		type: 'text',
		label: 'avr.cost',
		required: true,
	},
	{
		key: 'files',
		type: 'files',
		label: 'avr.files',
	},
]

let buttonText = 'avr.add_button'
let title = 'avr.add_title'
let iconButton = false
let icon = null

if (data.value?.id) {
	buttonText = 'avr.edit_button'
	title = 'avr.edit_title'
	iconButton = true
	icon = 'tabler-pencil'
}
</script>

<template>
	<FormDialog
		endpoint="avrs"
		:hiddenData="{
			object_id: object.id,
			employee_id: data?.employee_id ?? user().id,
		}"
		v-model:formData="formData"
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
