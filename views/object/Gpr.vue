<script setup>
const props = defineProps(['refreshKey'])
const object = inject('object')
const works = ref([])
const categories = ref([])

const { data } = await apiIndex('work-categories', {
	defaultFilters: { object_id: object.value.id },
})

works.value = []
categories.value = data.value

concatCategories(0, 0)

function concatCategories(parent, level) {
	const filteredCategories = categories.value
		.filter((category) => category.parent == parent)
		.sort((a, b) => a.index - b.index)

	filteredCategories.forEach((category) => {
		category.level = level
		works.value.push(category)

		concatCategories(category.id, level + 1)
		concatTypes(category, level + 1)
	})
}

function concatTypes(category, level) {
	if (category?.works && category.works.length > 0) {
		category.works
			.sort((a, b) => a.index - b.index)
			.forEach((type) => {
				type.level = level
				works.value.push(type)
			})
	}
}

provide('works', works)
provide('categories', categories)
</script>

<template>
	<VRow v-if="works.length > 0">
		<VCol cols="12">
			<VCard>
				<VCardText>
					<VRow>
						<VCol cols="6">
							<ObjectGprWorks />
						</VCol>
						<VCol cols="6">
							<ObjectGprGantt />
						</VCol>
					</VRow>
				</VCardText>
			</VCard>
		</VCol>

		<VCol cols="12">
			<VCard>
				<VCardText>
					<ObjectGprChart />
				</VCardText>
			</VCard>
		</VCol>
	</VRow>

	<EmptyData v-else />
</template>
