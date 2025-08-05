<script setup>
const props = defineProps(['project', 'headersLength'])

const { data } = await apiIndex('objects', { defaultFilters: { project_id: props.project.id } })
</script>

<template>
	<tr class="v-data-table__tr" v-if="data">
		<td :colspan="headersLength" class="px-0">
			<div v-for="(object, index) in data" :key="object.id">
				<div class="object-title">
					<NuxtLink :to="{ name: 'objects-id', params: { id: object.id } }">
						{{ index + 1 }}.{{ object.title }}
					</NuxtLink>
				</div>

				<v-table>
					<thead>
						<tr>
							<th>
								{{ $t('project.date_created') }}
							</th>
							<th>{{ $t('project.status') }}</th>
							<th>
								{{ $t('project.progress') }}
							</th>
							<th>
								{{ $t('project.priority') }}
							</th>
							<th>
								{{ $t('project.object_employee') }}
							</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>
								{{ dateDate(object.created_at) }}
							</td>
							<td>
								<VChip
									:color="
										getSettingsItem($settings.object.statuses, object.status)
											.color
									"
									class="font-weight-medium"
									size="small">
									{{
										getSettingsItem($settings.object.statuses, object.status)
											.title
									}}
								</VChip>
							</td>
							<td>
								<VProgressLinear
									:height="6"
									:model-value="object.progress"
									rounded
									:color="getProgressColor(object.progress)" />
							</td>
							<td>
								<VChip
									:color="
										getSettingsItem(
											$settings.object.priorities,
											object.priority
										).color
									"
									class="font-weight-medium"
									size="small">
									{{
										getSettingsItem(
											$settings.object.priorities,
											object.priority
										).title
									}}
								</VChip>
							</td>
							<td>
								<div v-for="employee in object.employees" :key="employee.id">
									{{ employee.name }}
								</div>
							</td>
						</tr>
					</tbody>
				</v-table>
			</div>
		</td>
	</tr>
</template>
