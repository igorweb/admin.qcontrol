<script setup>
	const props = defineProps(['page', 'total', 'limit'])
	const emit = defineEmits(['page'])

	const page = ref(props.page)

	watch(page, (newValue) => {
		emit('update:page', newValue)
	})

	const length = ref()

	watch([() => props.total, () => props.limit], () => {
		setLength()
	})

	const setLength = () => {
		length.value = Math.ceil(props.total / props.limit)
	}

	setLength()
</script>

<template>
	<div
		class="d-flex align-center justify-sm-space-between justify-center flex-wrap gap-3 pa-5 pt-3">
		<p class="text-sm text-disabled mb-0" />

		<VPagination
			v-if="length > 1"
			v-model="page"
			:length="length"
			:total-visible="$vuetify.display.xs ? 1 : 10">
			<template #prev="slotProps">
				<VBtn variant="tonal" color="default" v-bind="slotProps" :icon="false">
					{{ $t('pagination.previous') }}
				</VBtn>
			</template>

			<template #next="slotProps">
				<VBtn variant="tonal" color="default" v-bind="slotProps" :icon="false">
					{{ $t('pagination.next') }}
				</VBtn>
			</template>
		</VPagination>
	</div>
</template>
