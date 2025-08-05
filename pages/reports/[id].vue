<script setup>
const route = useRoute('reports-id')
const { data } = await apiShow('reports', route.params.id)

const router = useRouter()

const goBack = () => {
	router.push({
		name: 'objects-id',
		params: { id: data.value.object.id },
		hash: '#reports',
	})
}
</script>

<template>
	<div v-if="data">
		<Caption
			:title="$t('report.report') + ' #' + data.id"
			:to="{
				name: 'objects-id',
				params: { id: data.object.id },
				hash: '#reports',
			}" />

		<VCard>
			<VCardText>
				<span class="text-h6"> {{ $t('report.created_at') }}: </span>
				{{ date(data.created_at) }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('report.work_type') }}: </span>
				{{ data.work.title }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('report.workers') }}: </span>
				{{ data.workers }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('report.equipment') }}: </span>
				{{ data.equipment }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('report.status') }}: </span>
				<Chip :items="settings().report.statuses" :value="data.status" />
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('report.completed') }}: </span>

				<span style="width: 200px; display: inline-block">
					{{ data.completed }}%
					<VProgressLinear
						:height="6"
						:model-value="data.completed"
						rounded
						:color="getProgressColor(data.completed)" />
				</span>
			</VCardText>

			<VCardText>
				<VRow>
					<VCol v-for="(file, index) in data.files" :key="index" cols="2">
						<a :href="file.url" target="_blank">
							<VImg :src="file.url" />
						</a>

						<div class="mt-2 text-center">{{ file.title }}</div>
					</VCol>
				</VRow>
			</VCardText>

			<VCardText>
				<VBtn color="secondary" variant="tonal" @click="goBack()" class="me-5">
					{{ $t('form.cancel') }}
				</VBtn>

				<ObjectReportAccept :data="data" buttonVariant="text" @submit="goBack()" />
			</VCardText>
		</VCard>
	</div>

	<VCard v-else>
		<VCardTitle>
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
