<script setup>
import L from 'leaflet'
import 'leaflet-editable'
import 'leaflet-path-drag'
import 'leaflet-fullscreen'
import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch'

import 'leaflet/dist/leaflet.css'
import 'leaflet-fullscreen/dist/leaflet.fullscreen.css'
import 'leaflet-geosearch/dist/geosearch.css'

const props = defineProps({
	figures: {
		type: Object,
	},
	markers: {
		type: Object,
	},
	style: {
		type: Object,
	},
	mapCenter: {
		type: Array,
		default: null,
	},
	mapZoom: {
		type: Array,
		default: null,
	},
})

const emit = defineEmits(['update:figures'])

let map = null
const config = settings().map

onMounted(() => {
	let container = L.DomUtil.get('map')
	if (container._leaflet_id) {
		container.outerHTML = ''
	}
	L.Icon.Default.imagePath = '/'

	map = L.map('map', {
		scrollWheelZoom: false,
		gestureHandling: true,
		editable: true,
		fullscreenControl: {
			pseudoFullscreen: false,
		},
	})

	L.tileLayer(config.mapTile).addTo(map)

	const mapCenter = props.mapCenter ?? config.mapCenter
	const mapZoom = props.mapZoom ?? config.mapZoom

	map.setView(mapCenter, mapZoom)

	const search = new GeoSearchControl({
		provider: new OpenStreetMapProvider(),
		notFoundMessage: 'Sorry, that address could not be found.',
		style: 'button',
		popupFormat: ({ result }) => {
			return `${result.label}<br>${result.y}, ${result.x}`
		},
		showPopup: true,
	})

	map.addControl(search)

	const popup = L.popup()
	map.on('click', (e) => {
		popup
			.setLatLng(e.latlng)
			.setContent(e.latlng.lat.toString() + ' ' + e.latlng.lng.toString())
			.openOn(map)
	})

	initMarkers()
	initFigs()

	setTimeout(() => {
		map.invalidateSize() //Update panel. Fixed problem with view.
	}, 1000)
})

function initMarkers() {
	if (props.markers) {
		props.markers.forEach((markerItem) => {
			const coords = markerItem?.coords ?? config.defaultCoords.marker
			const marker = L.marker(coords).addTo(map)
			const popup = markerItem.popup ?? markerItem?.coords.join(', ')

			marker.bindPopup(popup)
		})
	}
}

function initFigs() {
	if (props.figures) {
		props.figures.forEach((figure) => {
			if (figure.type === 'polygon') {
				addPolygon(figure)
			} else if (figure.type === 'circle') {
				addCircle(figure)
			}
		})
	}
}

function getCoords(figure) {
	return figure.getLatLngs()[0].map((item) => [item.lat, item.lng])
}

let figs = []

function addPolygon(figure) {
	const coords = figure?.coords ?? config.defaultCoords.polygon
	const options = {
		color: figure?.color ?? config.colors[0].key,
		draggable: true,
	}

	const polygon = L.polygon(coords, options).addTo(map)

	polygon.enableEdit()

	figure.layer = polygon

	figs.push(figure)

	polygon.on('editable:editing', (e) => {
		figs = figs.map((fig) => {
			if (fig.layer._leaflet_id === e.layer._leaflet_id) {
				fig.coords = getCoords(e.layer)
				fig.layer = e.layer
				return fig
			}
		})

		emit('update:figures', figs)
	})
}

function addCircle(figure) {
	const coords = figure?.coords ?? config.defaultCoords.circle
	const color = figure?.color ?? config.colors[0].key
	const options = {
		color: figure?.color ?? config.colors[0].key,
		draggable: true,
		fillColor: color,
		fillOpacity: 0.5,
		radius: figure?.radius ?? 5000,
	}

	const circle = L.circle(coords, options).addTo(map)

	circle.enableEdit()

	figure.layer = circle

	figs.push(figure)

	circle.on('editable:dragend', (e) => {
		updateCircle(e)
	})

	circle.on('editable:editing', (e) => {
		updateCircle(e)
	})
}

function updateCircle(e) {
	figs = figs.map((fig) => {
		if (fig.layer._leaflet_id === e.layer._leaflet_id) {
			const coords = e.layer.getLatLng()
			const radius = e.layer.getRadius()

			fig.coords = [coords.lat, coords.lng]
			fig.layer = e.layer
			fig.radius = Math.round(radius)
			return fig
		}
	})

	emit('update:figures', figs)
}

function deletePolygon(key) {
	figs[key].remove()
	figs = figs.filter((item, index) => index !== key)
}
</script>

<template>
	<div id="map" :style="props.style ?? { height: '400px' }"></div>
</template>
