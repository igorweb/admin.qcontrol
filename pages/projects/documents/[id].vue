<script setup>
const { t } = useI18n()
const route = useRoute('reports-id')

const { data: doc, error } = await apiShow('project-documents', route.params.id, {
	defaultQuery: {
		relations: 1,
	},
})

const project = doc.value.project
const objects = doc.value.objects
const reports = doc.value.reports
const prescriptions = doc.value.prescriptions
const workTypeStatistics = doc.value.work_stats
const checklists = doc.value.checklists
const workTypes = doc.value.works

if (!doc.value.content) {
	doc.value.content = componentToString(resolveComponent('ProjectDocumentTemplate'), {
		doc: toValue(doc),
		project,
		reports,
		objects,
		workTypeStatistics,
		workTypes,
		prescriptions,
		checklists,
		t,
	})
}

const errorMessage = ref(null)
const { handleFormResponse } = useForm()

async function saveDoc(e) {
	const { error } = await apiCreateOrUpdate(
		'project-documents',
		{ content: doc.value.content },
		doc.value.id
	)

	const { errors } = handleFormResponse(error.value.valuer, { successText: 'form.data_updated' })

	errorMessage.value = errors
}

async function deleteDoc(e) {
	const { error } = await apiDestroy('project-documents', doc.value.id)

	const { errors } = handleFormResponse(error.value.valuer, { successText: 'form.deleted' })

	errorMessage.value = errors

	if (!errors) {
		navigateTo({
			name: 'projects-id',
			params: { id: doc.value.project.id },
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
				name: 'projects-id',
				params: { id: doc.project.id },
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
									<span class="text-h6"> {{ $t('document.date_start') }}: </span>
									{{ dateDate(doc.date_start) }}
								</div>

								<div>
									<span class="text-h6"> {{ $t('document.date_end') }}: </span>
									{{ dateDate(doc.date_end) }}
								</div>
							</div>

							<div class="d-flex gap-3">
								<VBtn
									variant="outlined"
									:to="`/projects/documents-preview/${doc.id}`"
									tag="a"
									target="_blank">
									{{ $t('document.preview') }}
								</VBtn>

								<ProjectDocumentAdd
									:data="doc"
									@submit="
										(e) => {
											doc.title = e.title
										}
									" />

								<ProjectDocumentPrint :doc="doc" :project="project" />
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
							<VBtn :text="$t('form.save')" @click="saveDoc" class="mt-5" />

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
