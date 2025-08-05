<script setup>
const object = inject('object')
const config = settings().map
const objectValue = toValue(object)
const coords = object.value.coords ?? config.defaultCoords.circle
const radius = object.value.radius ?? config.radius
const figures = ref([
	{
		type: 'circle',
		coords,
		radius,
	},
])

const apiError = ref(null)

async function submit() {
	const figuresValue = toValue(figures)
	const formData = {
		coords: figuresValue[0].coords,
		radius: figuresValue[0].radius,
	}

	const { error } = await apiCreateOrUpdate('objects', formData, objectValue.id)

	const { handleFormResponse } = useForm()
	handleFormResponse(error)
}
</script>

<template>
	<VCard>
		<VCardItem>
			<VCardTitle>
				{{ $t('object.map_title') }}
			</VCardTitle>
		</VCardItem>

		<VCardText>
			<VForm @submit.prevent="submit()">
				<VRow>
					<VCol cols="4">
						<AppTextField
							v-model="figures[0].coords[0]"
							:label="$t('object.map_lat')"
							:disabled="true" />
					</VCol>

					<VCol cols="4">
						<AppTextField
							v-model="figures[0].coords[1]"
							:label="$t('object.map_lng')"
							:disabled="true" />
					</VCol>

					<VCol cols="2">
						<AppTextField
							v-model="figures[0].radius"
							:label="$t('object.map_radius')"
							:disabled="true" />
					</VCol>

					<VCol cols="2">
						<VBtn type="submit" class="mt-7">
							{{ $t('dialog.save') }}
						</VBtn>
					</VCol>
				</VRow>
			</VForm>
		</VCardText>

		<VCardText>
			<Map v-model:figures="figures" :mapCenter="coords" />
		</VCardText>
	</VCard>
</template>
