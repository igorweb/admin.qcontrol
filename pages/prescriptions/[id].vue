<script setup>
const route = useRoute('prescriptions-id')
const { data } = await apiShow('prescriptions', route.params.id)
const title = data.value.title
</script>

<template>
	<div v-if="data">
		<Caption
			:title="title"
			:to="{
				name: 'objects-id',
				params: { id: data.object.id },
				hash: '#prescriptions',
			}" />

		<VCard>
			<VCardText>
				<span class="text-h6"> {{ $t('prescription.created_at') }}: </span>
				{{ date(data.created_at) }}
			</VCardText>

			<VCardText>
				<span class="text-h6"> {{ $t('prescription.resolve_before') }}: </span>
				{{ date(data.resolve_before) }}
			</VCardText>

			<VCardText v-if="data.extended_until">
				<span class="text-h6"> {{ $t('prescription.extended_until') }}: </span>
				{{ date(data.extended_until) }}
			</VCardText>

			<VCardText v-if="data.extended_reason">
				<span class="text-h6"> {{ $t('prescription.extended_reason') }}: </span>
				{{ date(data.extended_reason) }}
			</VCardText>

			<VCardText v-if="data.resolved">
				<span class="text-h6"> {{ $t('prescription.resolved') }}: </span>
				{{ date(data.resolved) }}
			</VCardText>

			<VCardText v-if="data.description">
				<span class="text-h6"> {{ $t('prescription.description') }}: </span>
				{{ data.description }}
			</VCardText>

			<VCardText>
				<span class="text-h6">{{ $t('prescription.coords') }}:</span>
				{{ data.coords.join(', ') }}
			</VCardText>

			<VCardText>
				<Map :markers="[{ coords: data.coords }]" />
			</VCardText>

			<VCardText>
				<VRow>
					<VCol
						v-for="(file, index) in data.files"
						:key="index"
						class="d-flex child-flex"
						cols="2">
						<VImg :src="file.url" />
					</VCol>
				</VRow>
			</VCardText>
		</VCard>
	</div>

	<VCard v-else>
		<VCardTitle>
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
