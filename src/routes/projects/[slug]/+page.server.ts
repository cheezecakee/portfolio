import { error } from "@sveltejs/kit";
import { fetchGitHubRepos, processRepoData } from "#lib/server/projects.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const username = "cheezecakee";
	const repos = await fetchGitHubRepos(username);
	const projects = processRepoData(repos);

	for (const project of projects) {
		if (project.slug === params.slug) {
			return { project };
		}
	}

	error(404, "Project not found");
};
