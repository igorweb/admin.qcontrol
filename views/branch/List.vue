<script setup>
const { data: branches, refresh } = await apiIndex('branches')

function selectBranch(branch) {
	setBranch(branch.id, branch.title)
	window.location = '/'
}
</script>

<template>
	<VCard :title="$t('branch.branches')">
		<template #append>
			<div class="mt-n4 me-n2">
				<BranchAdd @submit="refresh()" />
			</div>
		</template>

		<VCardText style="height: 250px; overflow: auto">
			<VList class="card-list">
				<VListItem v-for="branch in branches" :key="branch.id">
					<VListItemTitle
						class="list-item font-weight-medium"
						@click="selectBranch(branch)">
						{{ branch.title }}
					</VListItemTitle>

					<VListItemSubtitle class="text-disabled">
						{{ $t('branch.projects') }}: {{ branch.projects }}
					</VListItemSubtitle>

					<template #append>
						<BranchAdd :data="branch" @submit="refresh()" />
						<BranchDelete :data="branch" @submit="refresh()" />
					</template>
				</VListItem>
			</VList>
		</VCardText>
	</VCard>
</template>

<style lang="scss" scoped>
.card-list {
	--v-card-list-gap: 30px;
}
.list-item {
	cursor: pointer;
}
</style>
