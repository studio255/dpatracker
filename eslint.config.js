import { recommended } from '@nextcloud/eslint-config'

export default [
	{
		ignores: ['js/', 'css/', 'vendor/', 'vendor-bin/'],
	},
	...recommended,
	{
		rules: {
			'jsdoc/require-jsdoc': 'off',
			'vue/first-attribute-linebreak': 'off',
		},
	},
]
