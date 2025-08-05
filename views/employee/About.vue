<script setup>
const emit = defineEmits(['submit'])
const employee = inject('employee')
const snackbar = inject('snackbar')

async function destroy() {
	const { isError, errors, errorMessage } = await apiDestroy('employees', toValue(employee).id)

	if (isError.value) {
		const errorText = errors.value?.id[0] ?? errorMessage.value
		snackbar.value = snackbarSet({ type: 'error', text: errorText })
	} else {
		snackbar.value = snackbarSet({ type: 'success' })
		await navigateTo('/employees')
	}
}
</script>

<template>
	<VCard v-if="employee">
		<VCardItem>
			<VCardTitle class="text-center text-h4">
				<Back to="/employees" />

				{{ employee.name }}
			</VCardTitle>
		</VCardItem>

		<VCardText>
			<div class="text-h6 text-center">
				{{ $t('employee.role') }}:
				{{ getSettingsItem(settings().employee.roles, employee.role)?.title }}
			</div>
		</VCardText>

		<VCardText>
			<VList class="card-list">
				<VListItem>
					<span class="text-h6"> {{ $t('employee.branch') }}: </span>

					<span class="text-body-1">
						{{ employee.branch.title }}
					</span>
				</VListItem>

				<VListItem v-for="key in ['phone', 'email', 'login', 'post']" :key="key">
					<span class="text-h6"> {{ $t('employee.' + key) }}: </span>

					<span class="text-body-1">
						{{ employee[key] }}
					</span>
				</VListItem>
			</VList>
		</VCardText>

		<VCardText class="d-flex justify-center">
			<div class="d-flex justify-end flex-wrap gap-3">
				<EmployeeAdd :data="employee" @submit="(e) => emit('submit', e)" />

				<ConfirmDialog
					button-color="error"
					button-variant="tonal"
					:button-text="$t('employee.delete')"
					:text="$t('employee.confirm_delete_text')"
					@confirm="destroy()" />
			</div>
		</VCardText>
	</VCard>
</template>
