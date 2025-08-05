<script setup>
const object = inject('object')
const dataForm = ref({
	reports_previous_days: object.value.settings?.reports_previous_days ?? false,
	daily_reports: object.value.settings?.daily_reports ?? false,
})

const { handleFormResponse } = useForm()

watch(() => dataForm, async () => {
	const data = {
		settings: dataForm.value
	}

	const { error } = await apiCreateOrUpdate('objects', data, object.value.id)

	handleFormResponse(error)
},
{deep: true})
</script>

<template>
	<VRow>
		<VCol cols="12">
			<VCard>
				<VCardText>
					<VList lines="two">
						<VListItem :title="$t('object.settings_reports_previous_days')">
							<template #append>
								<VSwitch
									v-model="dataForm.reports_previous_days"
									false-value="false"
									true-value="true" />
							</template>
						</VListItem>

						<VListItem :title="$t('object.settings_daily_reports')">
							<template #append>
								<VSwitch
									v-model="dataForm.daily_reports"
									false-value="false"
									true-value="true" />
							</template>
						</VListItem>
					</VList>
				</VCardText>
			</VCard>
		</VCol>

		<VCol cols="12">
			<VCard>
				<VCardItem>
					<VCardTitle>
						{{ $t('object.settings_work_types') }}
					</VCardTitle>
				</VCardItem>

				<VCardText>
					<ObjectSettingsWorks />
				</VCardText>
			</VCard>
		</VCol>
	</VRow>
</template>
