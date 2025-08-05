<script setup>
const i18n = useI18n()
const props = defineProps({
	isVisible: {
		type: Boolean,
		default: false,
	},
	work: {
		type: Number,
	},
})
const colors = ['#00bad1', '#ff9f43', '#7367f0', '#28c76f']
let title = null
let statistics = ref(null)
let workers = []
let equipments = []
let planned_workers = []
let planned_equipments = []
let categories = []
let series = []

const emit = defineEmits(['update:isVisible'])

function setVisible(val) {
	emit('update:isVisible', val)
}

watch(
	() => props.isVisible,
	async () => {
		title = null
		workers = []
		equipments = []
		planned_workers = []
		planned_equipments = []
		series = []

		if (!props.isVisible) {
			return
		}

		const endpoint = props.work?.work_category_id ? 'work-stats' : 'work-category-stats'
		const defaultFilters = props.work?.work_category_id
			? { work_id: props.work.id }
			: { work_category_id: props.work.id }

		const { data } = await apiIndex(endpoint, { defaultFilters, defaultSort: 'date' })

		statistics.value = data.value

		statistics.value.forEach((statistic) => {
			workers.push(statistic.workers)
			equipments.push(statistic.equipment)
			planned_workers.push(statistic.planned_workers)
			planned_equipments.push(statistic.planned_equipment)

			const d = Date.parse(statistic.date)
			categories.push(d)
		})

		series = [
			{
				name: i18n.t('gpr.workers_quantity'),
				data: workers,
			},
			{
				name: i18n.t('gpr.planned_workers_quantity'),
				data: planned_workers,
			},
			{
				name: i18n.t('gpr.equipments_quantity'),
				data: equipments,
			},
			{
				name: i18n.t('gpr.planned_equipments_quantity'),
				data: planned_equipments,
			},
		]

		title = '"' + props.work.title + '"'
	}
)
</script>

<template>
	<VDialog v-model="props.isVisible" :persistent="true">
		<DialogCloseBtn @click="setVisible(false)" />

		<VCard :title="title" v-if="statistics && statistics.length > 0">
			<VCardText>
				<Chart :categories="categories" :series="series" :colors="colors" />
			</VCardText>
		</VCard>

		<VCard v-else>
			<VCardText class="text-center">
				{{ $t('gpr.empty_data') }}
			</VCardText>
		</VCard>
	</VDialog>
</template>
