<script setup>
const route = useRoute('reports-id')

const { data: doc, error } = await apiShow('object-documents', route.params.id)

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

const errorMessage = ref(null)
const { handleFormResponse } = useForm()

async function save(e) {
	const { error } = await apiCreateOrUpdate(
		'object-documents',
		{ content: doc.value.content },
		doc.value.id
	)

	const { errors } = handleFormResponse(error.value.valuer, { successText: 'form.data_updated' })

	errorMessage.value = errors
}

async function deleteDoc(e) {
	const { error } = await apiDestroy('object-documents', doc.value.id)

	const { errors } = handleFormResponse(error.value.valuer, { successText: 'form.deleted' })

	errorMessage.value = errors

	if (!errors) {
		navigateTo({
			name: 'objects-id',
			params: { id: object.id },
			hash: '#documents',
		})
	}
}
</script>

<template>
	<div v-if="doc">
		<Caption
			:title="doc.title"
			:to="{
				name: 'objects-id',
				params: { id: doc.object_id },
				hash: '#documents',
			}" />

		<VRow>
			<VCol cols="12">
				<VCard>
					<VCardText>
						<div class="d-flex justify-space-between">
							<div class="d-flex gap-8">
								<div>
									<span class="text-h6"> {{ $t('document.title') }}: </span>
									{{ doc.title }}
								</div>

								<div>
									<span class="text-h6"> {{ $t('document.date') }}: </span>
									{{ doc.date }}
								</div>
							</div>

							<div class="d-flex gap-3">
								<ObjectDocumentAdd :data="doc" />

								<ObjectDocumentPrint :doc="doc" :project="project" />
							</div>
						</div>
					</VCardText>
				</VCard>
			</VCol>
		</VRow>

		<VRow>
			<VCol cols="12">
				<VCard :title="$t('document.content')">
					<VCardText>
						<Editor v-model="doc.content" />

						<FormMessage
							v-if="errorMessage"
							type="error"
							:message="errorMessage"
							class="mt-5" />

						<div class="d-flex justify-space-between flex-wrap gap-4">
							<VBtn :text="$t('form.save')" @click="save" class="mt-5" />

							<ConfirmDialog
								v-if="checkRole(['admin', 'pm'])"
								:buttonText="$t('form.delete')"
								buttonColor="error"
								buttonVariant="tonal"
								buttonClass="mt-5"
								:text="$t('document.confirm_delete')"
								@confirm="deleteDoc" />
						</div>
					</VCardText>
				</VCard>
			</VCol>
		</VRow>
	</div>

	<ErrorResponse :error="error" />
</template>
