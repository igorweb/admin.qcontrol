<script setup>
import { vDraggable } from 'vue-draggable-plus'

const emit = defineEmits(['submit'])
const props = defineProps(['parent', 'level'])
const categories = inject('workCategories')
const style = {
	row: ['d-flex', 'flex-wrap', 'justify-end', 'my-3', 'works-row'],
	col: ['py-3', 'works-col'],
	actionsCol: ['py-3', 'd-flex', 'justify-end', 'works-col'],
	handleCol: ['py-3', 'works-col', 'handle'],
}

const localCategories = ref(getLocalCategories())

function getLocalCategories() {
	let result = []
	categories.value.forEach((category) => {
		if (category.parent == props.parent) {
			result.push(category)
		}
	})
	return result
}

async function onUpdate(e) {
	await apiCreateOrUpdate('work-categories', { index: e.newIndex }, e.item.dataset.id)
}

const { destroyItem } = useForm()

async function deleteCategory(category, index) {
	await destroyItem('work-categories', category.id)

	emit('submit')

	localCategories.value = localCategories.value.filter((item) => item.id != category.id)
}

watch(
	() => categories.value,
	() => {
		const newLocalCategories = getLocalCategories()

		if (localCategories.value.length != newLocalCategories.length) {
			newLocalCategories.forEach((newItem) => {
				if (!localCategories.value.find((item) => item.id == newItem.id)) {
					localCategories.value.push(newItem)
				}
			})
		}
	},
	{ deep: true }
)

function updateCategory(e) {
	localCategories.value.forEach((item, index) => {
		if (item.id == e.data.id) {
			localCategories.value[index].title = e.data.title
		}
	})

	emit('submit', e)
}
</script>

<template>
	<div v-if="parent == 0 && level == 0" :class="style.row" class="text-h6 works-header-row">
		<div :class="style.col"></div>
		<div :class="style.col">{{ $t('object.settings_work_title') }}</div>
		<div :class="style.col">{{ $t('object.settings_work_cost') }}</div>
		<div :class="style.col">{{ $t('object.settings_work_duration') }}</div>
		<div :class="style.col">{{ $t('object.settings_work_start') }}</div>
		<div :class="style.col">{{ $t('object.settings_planned_workers') }}</div>
		<div :class="style.col">{{ $t('object.settings_planned_equipment') }}</div>
		<div :class="style.col">
			<ObjectSettingsAddRow parent="0" @submit="emit('submit')" />
		</div>
	</div>

	<div v-draggable="[localCategories, { handle: '.handle', onUpdate }]" class="works-outer">
		<div v-for="(category, index) in localCategories" :key="category.id" :data-id="category.id">
			<div :class="style.row">
				<div :class="style.handleCol">
					<VIcon icon="tabler-menu" :data-id="category.id" />
				</div>

				<div :class="style.col" :style="'width: ' + (30 - level * 2) + '%'">
					{{ category.id }} - {{ category.title }}
				</div>

				<div :class="style.col">
					{{ category.cost }}
				</div>

				<div :class="style.col">
					{{ category.duration }}
				</div>

				<div :class="style.col">
					{{ dateDate(category.start) }}
				</div>

				<div :class="style.col">
					{{ category.planned_workers }}
				</div>

				<div :class="style.col">
					{{ category.planned_equipment }}
				</div>

				<div :class="style.actionsCol">
					<!-- Add category -->
					<ObjectSettingsAddRow :parent="category.id" @submit="emit('submit')" />

					<!-- Update category -->
					<ObjectSettingsAddRow
						:parent="category.parent"
						:data="category"
						@submit="updateCategory" />

					<!-- Delete category -->
					<ConfirmDialog
						:text="$t('object.settings_confirm_delete_row')"
						@confirm="deleteCategory(category, index)" />
				</div>
			</div>

			<!-- Works -->
			<ObjectSettingsWorksRow
				v-if="category.works && category.works.length > 0"
				:works="categories.find((item) => item.id == category.id).works"
				:parent="category.id"
				:style="style"
				:level="level + 1"
				@submit="(e) => emit('submit', e)" />

			<!-- Category children -->
			<ObjectSettingsCategoriesRow
				:parent="category.id"
				:level="level + 1"
				@submit="(e) => emit('submit', e)" />
		</div>
	</div>
</template>

<style>
.works-header-row .works-col {
	background: rgb(var(--v-theme-grey-100));
	border-color: rgb(var(--v-theme-grey-100));
}

.works-col {
	border: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.works-col:nth-child(1) {
	width: 5%;
	text-align: center;
	border-right: 0;
}

.works-col:nth-child(2) {
	width: 30%;
	border-width: 1px 0;
}

.works-col:nth-child(3) {
	width: 13%;
	border-width: 1px 0;
}

.works-col:nth-child(4) {
	width: 13%;
	border-width: 1px 0;
}

.works-col:nth-child(5) {
	width: 13%;
	border-width: 1px 0;
}

.works-col:nth-child(6) {
	width: 10%;
	border-width: 1px 0;
}

.works-col:nth-child(7) {
	width: 10%;
	border-width: 1px 0;
}

.works-col:nth-child(8) {
	width: 5%;
	border-left: 0;
	padding-top: 5px !important;
	padding-bottom: 5px !important;
}

.works-col.handle {
	cursor: move;
}
</style>
