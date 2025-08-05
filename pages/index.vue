<script setup></script>

<template>
	<div>
		<VRow class="match-height">
			<VCol cols="12" md="4" v-if="checkRole()">
				<BranchList />
			</VCol>

			<VCol cols="12" md="8">
				<Weather />
			</VCol>
		</VRow>

		<VRow v-if="checkRole(['pm', 'teamlead'])">
			<VCol cols="12">
				<ProjectProjectsMap />
			</VCol>
		</VRow>

		<VRow v-if="checkRole(['pm', 'teamlead'])">
			<VCol cols="12">
				<EmployeeList :title="$t('employee.employees')" />
			</VCol>
		</VRow>

		<VRow v-if="checkRole(['pm', 'teamlead'])">
			<VCol cols="12">
				<ProjectList :isAddButton="false" :title="$t('project.projects')" />
			</VCol>
		</VRow>

		<VRow v-if="checkRole(['pm', 'teamlead'])">
			<VCol cols="12">
				<EmployeeTasks :title="$t('employee.all_tasks')" />
			</VCol>
		</VRow>
	</div>
</template>
