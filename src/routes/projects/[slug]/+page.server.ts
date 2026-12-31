import { error } from "@sveltejs/kit";
import {
	fetchGitHubRepos,
	fetchRepoTree,
	processRepoData,
} from "#lib/server/projects.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const username = "cheezecakee";
	const repos = await fetchGitHubRepos(username);
	const projects = processRepoData(repos);

	for (const project of projects) {
		if (project.slug === params.slug) {
			const tree = await fetchRepoTree(username, params.slug);
			return { project, tree };
		}
	}

	error(404, "Project not found");
};
