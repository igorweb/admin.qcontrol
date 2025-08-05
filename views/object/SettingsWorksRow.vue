<script setup>
import { vDraggable } from 'vue-draggable-plus'

const emit = defineEmits(['submit'])
const props = defineProps(['parent', 'level', 'works', 'style'])
const works = ref(props.works)

async function onUpdate(e) {
	await apiCreateOrUpdate('works', { index: e.newIndex }, e.item.dataset.id)
}

const { destroyItem } = useForm()

async function deleteWork(work) {
	await destroyItem('works', work.id)

	emit('submit')

	works.value = works.value.filter((item) => item.id != work.id)
}

watch(
	() => props.works,
	() => {
		if (works.value.length != props.works.length) {
			props.works.forEach((newItem) => {
				if (!works.value.find((item) => item.id == newItem.id)) {
					works.value.push(newItem)
				}
			})
		}
	},
	{ deep: true }
)

function editWork(e) {
	works.value.forEach((item, index) => {
		if (item.id == e.data.id) {
			works.value[index].title = e.data.title
		}
	})

	emit('submit', e)
}
</script>

<template>
	<div v-draggable="[works, { handle: '.handle', onUpdate }]">
		<div v-for="(work, index) in works" :key="work.id" :class="style.row" :data-id="work.id">
			<div :class="style.handleCol">
				<VIcon icon="tabler-menu" />
			</div>

			<div :class="style.col" :style="'width: ' + (30 - 2 - level * 2) + '%'">
				{{ work.id }} - {{ work.title }}
			</div>

			<div :class="style.col">
				{{ work.cost }}
			</div>

			<div :class="style.col">
				{{ work.duration }}
			</div>

			<div :class="style.col">
				{{ dateDate(work.start) }}
			</div>

			<div :class="style.col">
				{{ work.planned_workers }}
			</div>

			<div :class="style.col">
				{{ work.planned_equipment }}
			</div>

			<div :class="style.actionsCol">
				<ObjectSettingsAddRow
					:parent="work.work_category_id"
					:data="work"
					@submit="editWork" />

				<ConfirmDialog
					:text="$t('object.settings_confirm_delete_row')"
					@confirm="deleteWork(work)" />
			</div>
		</div>
	</div>
</template>
