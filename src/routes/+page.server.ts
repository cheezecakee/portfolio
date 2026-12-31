import { error } from "@sveltejs/kit";
import {
	FEATURED_PROJECTS,
	fetchGitHubRepos,
	processRepoData,
} from "#lib/server/projects.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
	try {
		const username = "cheezecakee";
		const repos = await fetchGitHubRepos(username);
		const projects = processRepoData(repos);

		// Log missing projects for debugging
		const missingProjects = FEATURED_PROJECTS.filter(
			(projectName) => !repos.some((repo) => repo.name === projectName),
		);

		if (missingProjects.length > 0) {
			console.warn("Featured projects not found:", missingProjects);
		}

		return {
			projects,
			meta: {
				totalRepos: repos.length,
				featuredCount: projects.length,
				lastUpdated: new Date().toISOString(),
			},
		};
	} catch (err) {
		console.error("Error loading GitHub projects:", err);

		// Return empty state instead of throwing error for better UX
		return {
			projects: [],
			meta: {
				totalRepos: 0,
				featuredCount: 0,
				lastUpdated: new Date().toISOString(),
				error: "Failed to load projects",
			},
		};
	}
};
