<script setup>
import '~/assets/styles/tiptap.scss'

const route = useRoute('reports-id')

const { data: doc } = await apiShow('object-documents', route.params.id)

const { data: objectApi } = await apiShow('objects', doc.value.object_id)
const object = toValue(objectApi)
const project = object.project

const { data: reportsApi } = await apiIndex('reports', {
	defaultFilters: {
		object_id: object.id,
		date: doc.value.date,
	},
})
const reports = reportsApi.value

const { data: workCategoriesApi } = await apiIndex('work-categories', {
	defaultFilters: {
		object_id: object.id,
	},
})

const workCategories = workCategoriesApi.value

reports.map((report) => {
	report.categories = mergeWorkCategory(report.work.work_category_id, 0, []).sort(
		(a, b) => b.level - a.level
	)

	return report
})

const { data: weatherConditions } = await apiIndex('weather-conditions')

function mergeWorkCategory(id, level, categories) {
	const category = workCategories.find((item) => item.id == id)

	if (!category) return []

	category.level = level + 1

	categories.push(category)

	if (category.parent) {
		mergeWorkCategory(category.parent, category.level, categories)
	}

	return categories
}

if (!doc.value.content) {
	const component = resolveComponent('ObjectDocumentTemplate')

	doc.value.content = componentToString(component, {
		document: toValue(doc),
		object: toValue(object),
		project: toValue(project),
		reports: toValue(reports),
		weatherConditions: toValue(weatherConditions),
	})
}
</script>

<template>
	<div style="background: #fff; width: 900px; margin: auto" id="document-content">
		<div style="padding: 20px 20px 20px 80px">
			<table width="100%" v-if="doc">
				<tbody>
					<tr>
						<td v-html="doc.content" class="print-content"></td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>

<script>
definePageMeta({
	layout: false,
})
</script>
