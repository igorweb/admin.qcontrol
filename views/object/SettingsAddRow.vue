<script setup>
const i18n = useI18n()
const emit = defineEmits(['submit'])
const isVisible = ref(false)
const object = inject('object')
const props = defineProps({
	data: {
		type: Object,
		default: {},
	},
	parent: {
		type: Number,
	},
})
const params = {
	category: {
		endpoint: 'work-categories',
		hiddenData: {
			object_id: object.value.id,
			parent: props?.parent ?? props.data?.parent ?? 0,
		},
	},
	work: {
		endpoint: 'works',
		hiddenData: {
			work_category_id: props?.parent ?? 0,
		},
	},
}
const formData = ref(props.data)
const endpoint = ref()
const hiddenData = ref()
const binds = computed(() => {
	const style =
		formData.value.kind == 'category'
			? { style: { display: 'none' } }
			: { style: { display: 'block' } }

	return {
		duration: style,
		cost: style,
		planned_workers: style,
		planned_equipment: style,
	}
})
watch(
	() => formData.value?.kind,
	() => {
		if (!formData.value?.kind) {
			if (props.data?.work_category_id) {
				formData.value.kind = 'work'
			} else {
				formData.value.kind = 'category'
			}
		}

		endpoint.value = params[formData.value.kind].endpoint
		hiddenData.value = params[formData.value.kind].hiddenData
	},
	{ deep: true, immediate: true }
)

const fields = ref([
	{
		key: 'kind',
		type: 'select',
		label: 'object.settings_row_kind',
		required: true,
		items: [
			{
				title: i18n.t('object.settings_work_category'),
				value: 'category',
			},
			{
				title: i18n.t('object.settings_work_type'),
				value: 'work',
			},
		],
		bind: {
			disabled: props.data?.id || props.parent == 0,
		},
	},
	{
		key: 'title',
		type: 'text',
		label: 'object.settings_work_title',
		required: true,
	},
	{
		key: 'start',
		type: 'date',
		label: 'object.settings_work_start',
		required: true,
	},
	{
		key: 'duration',
		type: 'text',
		label: 'object.settings_work_duration',
		required: true,
	},
	{
		key: 'cost',
		type: 'text',
		label: 'object.settings_work_cost',
		required: true,
	},
	{
		key: 'planned_workers',
		type: 'text',
		label: 'object.settings_planned_workers',
		required: true,
	},
	{
		key: 'planned_equipment',
		type: 'text',
		label: 'object.settings_planned_equipment',
		required: true,
	},
])
const icon = props.data?.id ? 'tabler-pencil' : 'tabler-plus'
const title = props.data?.id ? 'object.settings_edit_category' : 'object.settings_add_row'
</script>

<template>
	<FormDialog
		:endpoint
		:data="data"
		v-model:formData="formData"
		:fields
		:binds
		:hiddenData
		v-model:isVisible="isVisible"
		:iconButton="true"
		:icon
		:title="$t(title)"
		@submit="(e) => emit('submit', e)" />
</template>
