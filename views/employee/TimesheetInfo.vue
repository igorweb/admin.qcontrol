<script setup>
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

const props = defineProps({
	isDrawerOpen: {
		type: Boolean,
		required: true,
	},
	data: {
		type: Object,
		required: true,
	},
})

const drawer = ref(false)

watch(
	() => props.isDrawerOpen,
	() => {
		drawer.value = props.isDrawerOpen
	}
)

watch(drawer, () => {
	if (!drawer.value) {
		emit('update:isDrawerOpen', false)
	}
})

const emit = defineEmits(['update:isDrawerOpen'])
</script>

<template>
	<VNavigationDrawer
		temporary
		location="end"
		v-model="drawer"
		width="420"
		class="scrollable-content">
		<AppDrawerHeaderSection
			:title="$t('employee.timesheet')"
			@cancel="$emit('update:isDrawerOpen', false)">
		</AppDrawerHeaderSection>

		<PerfectScrollbar :options="{ wheelPropagation: false }">
			<VCard flat>
				<VCardText>
					<VList density="compact">
						<VListItem v-for="key in ['id', 'title', 'start']" :key="key" :value="key">
							<template #prepend>
								<div class="text-h6">{{ $t('employee.timesheet_' + key) }}:</div>
							</template>

							<template #append>
								<template v-if="key == 'start'">
									{{ dateDate(data[key]) }}
								</template>

								<template v-else>
									{{ data[key] }}
								</template>
							</template>
						</VListItem>
					</VList>
				</VCardText>
			</VCard>
		</PerfectScrollbar>
	</VNavigationDrawer>
</template>
