<script setup>
const props = defineProps(['document', 'object', 'project', 'reports', 'weatherConditions'])
</script>

<template>
	<div>
		<h1 style="text-align: center">ЕЖЕДНЕВНЫЙ ОТЧЕТ № {{ document.id }}</h1>

		<table width="100%">
			<tbody>
				<tr>
					<th colwidth="200">
						<strong>Проект</strong>
					</th>

					<td>
						{{ project.title }}
					</td>

					<td>
						<strong>{{ project.progress }}%</strong>
					</td>
				</tr>

				<tr>
					<th>
						<strong>Контракт №</strong>
					</th>

					<td colspan="2">
						{{ project.contract }}
					</td>
				</tr>
			</tbody>
		</table>

		<p></p>

		<table width="100%">
			<tbody>
				<tr>
					<td>
						{{ object.address }}
					</td>

					<td v-if="document.weather">
						<strong>
							{{
								weatherConditions.find(
									(condition) => condition.key === document.weather.condition
								)?.title?.ru
							}}
						</strong>

						<div>Температура - {{ document.weather.avg_temp }}°C</div>

						<div>Ветер - {{ document.weather.max_wind }}м/с</div>
					</td>
				</tr>
			</tbody>
		</table>

		<p></p>

		<table width="100%">
			<tbody>
				<tr>
					<th colwidth="200">
						<strong>Исполнитель</strong>
					</th>

					<td>{{ object.implementer.name }}</td>
				</tr>

				<tr>
					<th>
						<strong>Объект</strong>
					</th>

					<td>
						{{ object.title }}
					</td>
				</tr>

				<tr>
					<th>
						<strong>Проектная компания</strong>
					</th>

					<td>
						{{ object.project_company }}
					</td>
				</tr>

				<tr>
					<th>
						<strong>Подрядчик</strong>
					</th>

					<td>
						{{ object.organization }}
					</td>
				</tr>

				<tr>
					<th>
						<strong>Дата</strong>
					</th>

					<td>
						{{ date(document.created_at) }}
					</td>
				</tr>
			</tbody>
		</table>

		<p></p>

		<table width="100%">
			<thead>
				<tr>
					<th>Выполненные работы</th>
					<th>Объем,%</th>
					<th>К-во рабочих,шт</th>
					<th>К-во техники,шт</th>
				</tr>
			</thead>

			<tbody>
				<tr v-for="report in reports" :key="report.id">
					<td>
						<div v-for="category in report.categories" :key="category.id">
							{{ category.title }}
						</div>

						<strong>
							{{ report.work.title }}
						</strong>
					</td>
					<td>
						{{ report.completed }}
					</td>
					<td>
						{{ report.workers }}
					</td>
					<td>
						{{ report.equipment }}
					</td>
				</tr>
			</tbody>
		</table>

		<p></p>

		<h2>Фотоотчет:</h2>

		<template v-for="report in reports" :key="report.id">
			<template v-if="report.files.length > 0">
				<h3>{{ report?.work?.title }}</h3>

				<table>
					<tbody>
						<tr v-for="(files, index) in groupItems(report.files, 4)" :key="index">
							<td v-for="file in files" :key="file.url" colwidth="250">
								<img :src="file.url" />
								<p>{{ file.title }}</p>
							</td>
						</tr>
					</tbody>
				</table>
				<p></p>
			</template>
		</template>

		<p></p>

		<table width="100%">
			<tbody>
				<tr>
					<td>
						<strong> Ответственный за проведение инспекции:</strong>
						{{ object.implementer.name }}, тел.{{ object.implementer.phone }}
					</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<style>
.tiptap .img {
	max-width: 100% !important;
}
</style>
