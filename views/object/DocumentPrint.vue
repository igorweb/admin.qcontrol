<script setup>
import '~/assets/styles/tiptap.scss'
import { useVueToPrint } from 'vue-to-print'

const props = defineProps(['doc', 'project'])
const branchLogo = await import('@files/logo.png')
const printContainer = ref()

const { handlePrint } = useVueToPrint({
	content: () => printContainer.value,
	documentTitle: 'document-' + props.doc.id,
	removeAfterPrint: true,
})
</script>

<template>
	<VBtn :text="$t('document.print_button')" @click="handlePrint" />

	<div class="print-container">
		<div ref="printContainer" style="padding: 20px 20px 20px 80px">
			<table width="100%">
				<thead>
					<th valign="top">
						<table width="100%" class="print-header">
							<tbody>
								<tr>
									<td>
										<img :src="branchLogo.default" width="100" />
									</td>

									<td style="text-align: right">
										{{ branch().contacts }}
									</td>
								</tr>
							</tbody>
						</table>
					</th>
				</thead>

				<tbody>
					<tr>
						<td v-html="doc.content" class="print-content"></td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.print-header {
	width: 100%;
	border-collapse: collapse;
	margin-bottom: 30px;

	td {
		border-bottom: 1px solid #ced4da;
		padding: 10px;
		text-align: left;
		width: 50%;
	}
}

.print-container {
	overflow: hidden;
	width: 0;
	height: 0px;
	opacity: 0;
}
</style>
