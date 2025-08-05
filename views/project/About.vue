<script setup>
const emit = defineEmits(['submit'])
const project = inject('project')

async function destroy() {
	await apiDestroy('projects', toValue(project).id)
	await navigateTo('/projects')
}
</script>

<template>
	<VCard v-if="project">
		<VCardItem>
			<div class="text-center text-h4">
				<Back to="/projects" />
				{{ project.title }}
			</div>
		</VCardItem>

		<VCardText>
			<div class="text-h6 text-center">
				<div>{{ $t('project.date_created_full') }}:</div>
				{{ dateTime(project.created_at) }}
			</div>
		</VCardText>

		<VCardText>
			<div class="d-flex justify-center gap-5">
				<div class="text-h6 text-center">
					<div>{{ $t('project.date_start_full') }}:</div>
					{{ dateDate(project.date_start) }}
				</div>

				<div class="text-h6 text-center">
					<div>{{ $t('project.date_end_full') }}:</div>
					{{ dateDate(project.date_end) }}
				</div>
			</div>
		</VCardText>

		<VCardText>
			<div class="text-h6 mb-2">{{ $t('project.progress') }}: {{ project.progress }}%</div>

			<VProgressLinear
				:model-value="project.progress"
				:color="getProgressColor(project.progress)"
				rounded />
		</VCardText>

		<VCardText>
			<VList class="card-list mt-2">
				<VListItem>
					<VListItemTitle>
						<h6 class="text-h6">
							{{ $t('project.contract') }}:
							<span class="text-body-1">
								{{ project.contract }}
							</span>
						</h6>
					</VListItemTitle>
				</VListItem>

				<VListItem>
					<VListItemTitle>
						<h6 class="text-h6">
							{{ $t('project.branch') }}:
							<span class="text-body-1">
								{{ project.branch.title }}
							</span>
						</h6>
					</VListItemTitle>
				</VListItem>

				<VListItem>
					<VListItemTitle>
						<h6 class="text-h6">{{ $t('project.description') }}:</h6>
					</VListItemTitle>
					<div>
						{{ project.description }}
					</div>
				</VListItem>
			</VList>
		</VCardText>

		<VCardText class="d-flex justify-center">
			<div class="d-flex justify-end flex-wrap gap-3">
				<ProjectAdd :data="project" @submit="(e) => emit('submit', e)" />

				<ConfirmDialog
					button-color="error"
					button-variant="tonal"
					:button-text="$t('project.delete')"
					:text="$t('project.confirm_delete_text')"
					@confirm="destroy()" />
			</div>
		</VCardText>
	</VCard>
</template>

<style lang="scss" scoped>
.card-list {
	--v-card-list-gap: 0.75rem;
}

.text-capitalize {
	text-transform: capitalize !important;
}
</style>
