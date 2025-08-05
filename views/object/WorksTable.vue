<script setup>
const works = inject('works')
const props = defineProps({
	cols: {
		type: Object,
	},
	colStyle: {
		type: Object,
		default: { height: '40px', padding: 0 },
	},
	headStyle: {
		type: Object,
		default: { height: '83px' },
	},
})

let headTableStyle = ref({})
let headCols = ref([])
const table = ref(null)

watch(
	() => table.value,
	() => {
		const tableWidth = table.value.$el.offsetWidth

		if (tableWidth == 0) {
			return
		}

		const tableCols = table.value.$el.querySelector('tr:nth-child(2)').querySelectorAll('td')

		props.cols.forEach((col, index) => {
			const colWidth = tableCols[index].offsetWidth

			headCols.value.push({
				title: col.title,
				style: {
					height: props.headStyle.height,
					width: colWidth + 'px',
					padding: '0',
				},
			})
		})

		headTableStyle.value = {
			position: 'fixed',
			width: tableWidth + 'px',
			background: '#fff',
			zIndex: 10,
		}
	}
)
</script>

<template>
	<VTable class="text-no-wrap" ref="table">
		<thead>
			<tr>
				<th v-for="(col, index) in cols" :key="index" :style="headStyle">
					{{ col.title }}
				</th>
			</tr>
		</thead>

		<tbody>
			<tr v-for="item in works" :key="item.id">
				<template v-for="col in cols" :key="col.key">
					<td v-if="col.type == 'date'" :style="colStyle">
						{{ item[col.key] ? dateDate(item[col.key]) : '' }}
					</td>

					<td v-else-if="col.key == 'title'" :style="colStyle">
						<div
							class="work-title-outer"
							:style="{
								'padding-left': item.level * 15 + 'px',
							}">
							<span v-if="item.level == 0" class="sign">◉</span>
							<span v-else-if="item.level == 1" class="sign">◎</span>
							<span v-else class="sign">○</span>

							<slot name="title" :item="item">{{ item.title }}</slot>
						</div>
					</td>

					<td v-else style="height: 30px">{{ item[col.key] }}</td>
				</template>
			</tr>
		</tbody>
	</VTable>
</template>

<style scoped>
.sign {
	display: inline-block;
	padding-right: 5px;
}
.work-title-outer {
	display: flex;
}
</style>
