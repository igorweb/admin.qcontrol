<script setup>
	import { vDraggable } from 'vue-draggable-plus'

	const props = defineProps(['parent', 'level'])
	const works = inject('works')
</script>

<template>
	<div v-for="work in works" :key="work.id" :class="style.row">
		<div :class="style.handleCol">
			<VIcon icon="tabler-menu" />
		</div>

		<div :class="style.col" :style="'width: ' + (40 - 2 - level * 2) + '%'">
			{{ work.title }}
		</div>

		<div :class="style.col">
			{{ work.duration }}
		</div>

		<div :class="style.col">
			{{ work.start }}
		</div>

		<div :class="style.actionsCol">
			<ObjectSettingsEditWork :data="work" />

			<ConfirmDialog
				:text="$t('object.settings_confirm_delete_row')"
				@confirm="deleteWork(work, index)" />
		</div>
	</div>
</template>
