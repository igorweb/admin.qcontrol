<script setup>
const emit = defineEmits(['submit'])
const addButton = resolveComponent('ObjectEmployeeAdd')
const object = inject('object')
const actionsButton = resolveComponent('ObjectEmployeesActions')
</script>

<template>
	<VRow>
		<VCol cols="12" md="5" lg="4">
			<VRow>
				<VCol cols="12">
					<ObjectAbout @submit="(e) => emit('submit', e)" />
				</VCol>

				<VCol cols="12">
					<Downloads fileableType="objects" :fileableId="object.id" />
				</VCol>
			</VRow>
		</VCol>

		<VCol cols="12" md="7" lg="8">
			<VRow>
				<VCol cols="12">
					<Weather />
				</VCol>

				<VCol cols="12" v-if="checkRole(['pm', 'teamlead'])">
					<EmployeeList
						:title="$t('object.employee')"
						:defaultFilters="{ 'objects.id': object.id }"
						:addButton
						:actionsButton
						@refresh="refresh" />
				</VCol>

				<VCol cols="12">
					<ObjectMap />
				</VCol>
			</VRow>
		</VCol>
	</VRow>
</template>
