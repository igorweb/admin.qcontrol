module.exports = {
	env: {
		browser: true,
		es2021: true,
	},
	extends: [
		'.eslintrc-auto-import.json',
		'plugin:import/recommended',
		'plugin:promise/recommended',
		'plugin:case-police/recommended',
		// 'plugin:sonarjs/recommended',
	],
	parser: 'vue-eslint-parser',
	parserOptions: {
		ecmaVersion: 'latest',
		sourceType: 'module',
	},
	plugins: ['vue', 'regex'],
	ignorePatterns: ['plugins/iconify/*.js', 'node_modules', 'dist', '*.d.ts', 'vendor'],
	settings: {
		'import/resolver': {
			node: true,
			'eslint-import-resolver-custom-alias': {
				alias: {
					'@': '.',
					'@themeConfig': './themeConfig.js',
					'@core': './@core',
					'@layouts': './@layouts',
					'@images': './assets/images/',
					'@styles': './assets/styles/',
					'@configured-variables': './assets/styles/variables/_template.scss',
					apexcharts: 'node_modules/apexcharts-clevision',
					'@db': './plugins/fake-api/handlers/',
					'@api-utils': './plugins/fake-api/utils/',
				},
				extensions: ['.ts', '.js', '.tsx', '.jsx', '.mjs'],
			},
			typescript: {
				project: './.nuxt/tsconfig.json',
			},
		},
	},
	rules: {
		'vue/no-unused-vars': [0],
		'import/no-unresolved': [
			2,
			{
				ignore: [
					'~pages$',
					'virtual:generated-layouts',

					// Ignore vite's ?raw imports
					'.*?raw',
				],
			},
		],
	},
}
