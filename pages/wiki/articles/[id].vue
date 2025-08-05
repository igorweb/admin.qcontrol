<script setup>
const route = useRoute('wiki-articles-id')
const articleId = route.params.id
const { data: article } = await apiShow('wiki-articles', articleId)
const fields = ref([
	{
		key: 'title',
		type: 'text',
		label: 'wiki.article_title',
		required: true,
	},
	{
		key: 'content',
		type: 'editor',
		label: 'wiki.article_content',
		required: true,
	},
])
</script>

<template>
	<div v-if="article">
		<Caption
			:title="article.title"
			:to="{
				name: 'wiki-id',
				params: { id: article.wiki_category_id },
			}" />

		<VCard>
			<VCardText>
				<Form
					endpoint="wiki-articles"
					:fields="fields"
					:data="article"
					v-if="checkRole(['admin', 'pm', 'teamlead'])" />

				<div v-else>
					{{ article.content }}
				</div>
			</VCardText>
		</VCard>
	</div>

	<VCard v-else>
		<VCardTitle class="text-center">
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
