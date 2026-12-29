import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	GITHUB_TOKEN: { static: true },
	RESEND_API_KEY: { static: true }
});
