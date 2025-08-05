<script setup>
const route = useRoute('checklists-id')
const { data } = await apiShow('checklists', route.params.id)
const title = data.value.title
</script>

<template>
	<div v-if="data">
		<Caption
			:title="title"
			:to="{
				name: 'objects-id',
				params: { id: data.object.id },
				hash: '#checklist',
			}" />

		<VCard>
			<VCardText>
				<span class="text-h6"> {{ $t('checklist.date') }}: </span>
				{{ data.date }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('checklist.created_at') }}: </span>
				{{ date(data.created_at) }}
			</VCardText>

			<VCardText v-if="data.created_at != data.updated_at">
				<span class="text-h6"> {{ $t('checklist.updated_at') }}: </span>
				{{ date(data.updated_at) }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('checklist.employee') }}: </span>
				{{ data.employee.name }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('checklist.organization') }}: </span>
				{{ data.object.organization }}
			</VCardText>

			<VCardText v-if="data.notes">
				<span class="text-h6"> {{ $t('checklist.notes') }}: </span>
				{{ data.notes }}
			</VCardText>

			<VCardText v-if="data.corrections">
				<span class="text-h6"> {{ $t('checklist.corrections') }}: </span>
				{{ data.corrections }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('checklist.questions') }}: </span>

				<div v-for="question in data.questions" class="mt-2">
					{{ question.text }}
					<span v-if="question.value">
						- {{ $t('checklist.value_' + question.value) }}</span
					>
				</div>
			</VCardText>
		</VCard>
	</div>

	<VCard v-else>
		<VCardTitle>
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
