<script setup>
const emit = defineEmits(['submit'])
const project = inject('project')
const isFormDialogVisible = ref(false)

const fields = [
	{
		key: 'name',
		type: 'text',
		label: 'customer.name',
		required: true,
	},
	{
		key: 'coordinator',
		type: 'text',
		label: 'customer.coordinator',
		required: true,
	},
	{
		key: 'contact_person',
		type: 'text',
		label: 'customer.contact_person',
		required: true,
	},
	{
		key: 'contact_person_post',
		type: 'text',
		label: 'customer.contact_person_post',
		required: true,
	},
	{
		key: 'address',
		type: 'text',
		label: 'customer.address',
		required: true,
	},
	{
		key: 'contacts',
		type: 'text',
		label: 'customer.contacts',
		required: true,
	},
]
</script>

<template>
	<VRow>
		<VCol cols="12">
			<VCard>
				<VCardItem v-if="project.customer">
					<VCardTitle>
						{{ project.customer.name }}
					</VCardTitle>
				</VCardItem>

				<VDivider />

				<VCardText v-if="project.customer">
					<VList density="compact">
						<VListItem
							v-for="(key, i) in [
								'coordinator',
								'contact_person',
								'address',
								'contacts',
							]"
							:key="i"
							:value="key">
							<template #prepend>
								<div class="text-h6">{{ $t('customer.' + key) }}:</div>
							</template>

							<template #append>{{ project.customer[key] }} </template>
						</VListItem>
					</VList>
				</VCardText>

				<VCardText>
					<FormDialog
						endpoint="customers"
						:data="project?.customer ?? {}"
						v-model:isVisible="isFormDialogVisible"
						:fields="fields"
						:hiddenData="{ project_id: project.id }"
						@submit="(e) => emit('submit', e)" />
				</VCardText>
			</VCard>
		</VCol>

		<VCol cols="12" v-if="project.customer">
			<Downloads fileableType="customer" :fileableId="project.customer.id" />
		</VCol>
	</VRow>
</template>
