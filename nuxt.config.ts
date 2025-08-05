import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import { fileURLToPath } from 'node:url'
import vuetify from 'vite-plugin-vuetify'

export default defineNuxtConfig({
	ssr: false,

	app: {
		head: {
			titleTemplate: '%s - Admin Panel',
			title: 'Q.Control',
			link: [
				{
					rel: 'icon',
					type: 'image/x-icon',
					href: '/favicon.ico',
				},
			],
		},
	},

	devtools: {
		enabled: false,
	},

	css: ['@core/scss/template/index.scss', '@styles/styles.scss', '@/plugins/iconify/icons.css'],

	components: {
		dirs: [
			{
				path: '@/@core/components',
				pathPrefix: false,
			},
			{
				path: '~/components/global',
				global: true,
			},
			{
				path: '~/components',
				pathPrefix: false,
			},
			{
				path: '~/views',
				pathPrefix: true,
			},
		],
	},

	plugins: [
		'@/plugins/vuetify/index.js',
		'@/plugins/iconify/index.js',
		'@/plugins/i18n/index.js',
	],

	imports: {
		dirs: ['./@core/utils', './@core/composable/', './plugins/*/composables/*'],
		presets: ['vue-i18n'],
	},

	hooks: {},

	// experimental: {
	// 	typedPages: true,
	// 	inlineSSRStyles: false,
	// },

	typescript: {
		tsConfig: {
			compilerOptions: {
				paths: {
					'@/*': ['../*'],
					'@themeConfig': ['../themeConfig.js'],
					'@layouts/*': ['../@layouts/*'],
					'@layouts': ['../@layouts'],
					'@core/*': ['../@core/*'],
					'@core': ['../@core'],
					'@images/*': ['../assets/images/*'],
					'@files/*': ['../assets/files/*'],
					'@styles/*': ['../assets/styles/*'],
					'@validators': ['../@core/utils/validators'],
					'@db/*': ['../server/fake-db/*'],
					'@api-utils/*': ['../server/utils/*'],
				},
			},
		},
	},

	// Disable source maps until this is resolved: https://github.com/vuetifyjs/vuetify-loader/issues/290
	sourcemap: {
		server: true,
		client: true,
	},

	vue: {
		compilerOptions: {
			isCustomElement: (tag) => tag === 'swiper-container' || tag === 'swiper-slide',
		},
	},

	vite: {
		define: { 'process.env': {} },

		resolve: {
			alias: {
				'@': fileURLToPath(new URL('.', import.meta.url)),
				'@themeConfig': fileURLToPath(new URL('./themeConfig.js', import.meta.url)),
				'@core': fileURLToPath(new URL('./@core', import.meta.url)),
				'@layouts': fileURLToPath(new URL('./@layouts', import.meta.url)),
				'@images': fileURLToPath(new URL('./assets/images/', import.meta.url)),
				'@files': fileURLToPath(new URL('./assets/files/', import.meta.url)),
				'@styles': fileURLToPath(new URL('./assets/styles/', import.meta.url)),
				'@configured-variables': fileURLToPath(
					new URL('./assets/styles/variables/_template.scss', import.meta.url)
				),
				apexcharts: fileURLToPath(
					new URL('node_modules/apexcharts-clevision', import.meta.url)
				),
				'@db': fileURLToPath(new URL('./server/fake-db/', import.meta.url)),
				'@api-utils': fileURLToPath(new URL('./server/utils/', import.meta.url)),
			},
		},

		build: {
			chunkSizeWarningLimit: 5000,
		},

		optimizeDeps: {
			exclude: ['vuetify'],
			entries: ['./**/*.vue'],
		},

		plugins: [
			vuetify({
				styles: {
					configFile: 'assets/styles/variables/_vuetify.scss',
				},
			}),
			VueI18nPlugin({
				runtimeOnly: true,
				compositionOnly: true,
				ssr: true,
				include: [fileURLToPath(new URL('./plugins/i18n/locales/**', import.meta.url))],
			}),
		],
	},

	build: {
		transpile: ['vuetify'],
	},

	modules: ['@vueuse/nuxt', '@nuxtjs/device', '@pinia/nuxt', 'nuxt-auth-sanctum'],

	nitro: {
		output: {
			publicDir: process.env.PUBLIC_DIR,
		},
	},

	sanctum: {
		mode: 'token',
		baseUrl: process.env.API_BASE_URL,
		redirectIfAuthenticated: true,
		redirectIfUnauthenticated: false,
		redirect: {
			onLogin: '/auth/login',
			onLogout: '/auth/login',
			onAuthOnly: '/auth/login',
			onGuestOnly: '/auth/login',
		},
		endpoints: {
			login: '/login',
			logout: '/logout',
			user: '/me',
		},
		globalMiddleware: {
			enabled: true,
		},
	},

	runtimeConfig: {
		public: {
			apiBaseUrl: process.env.API_BASE_URL,
			laravelEcho: {
				broadcaster: process.env.LARAVEL_ECHO_BROADCASTER,
				key: process.env.LARAVEL_ECHO_KEY,
				wsHost: process.env.LARAVEL_ECHO_WS_HOST,
				wsPort: process.env.LARAVEL_ECHO_WS_PORT,
				wssPort: process.env.LARAVEL_ECHO_WSS_PORT,
				forceTLS: process.env.LARAVEL_ECHO_FORCE_TLS === '1',
				encrypted: process.env.LARAVEL_ECHO_ENCRYPTED === '1',
			},
		},
	},

	compatibilityDate: '2024-10-15',
})

/*
To set variables from .env.dev:
npx nuxi generate --dotenv .env.dev
*/
