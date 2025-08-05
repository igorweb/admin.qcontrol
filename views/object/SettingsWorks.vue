<script setup>
const object = inject('object')
const { data, refresh } = await apiIndex('work-categories', {
	defaultLimit: 1000,
	defaultSort: 'index',
	defaultFilters: { object_id: object.value.id },
})

provide('workCategories', data)
</script>

<template>
	<div class="mb-5 ml-3">
		<ObjectCopyWork @submit="refresh()" />
	</div>

	<ObjectSettingsCategoriesRow :parent="0" :level="0" @submit="refresh()" />
</template>
