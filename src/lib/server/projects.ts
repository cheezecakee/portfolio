import { error } from "@sveltejs/kit";
import { GITHUB_TOKEN } from "$app/env/private";

export interface GitHubRepo {
	id: number;
	name: string;
	description: string | null;
	html_url: string;
	language: string | null;
	topics: string[];
	stargazers_count: number;
	forks_count: number;
	updated_at: string;
	created_at: string;
	pushed_at: string;
}

export interface ProcessedProject {
	id: number;
	title: string;
	description: string;
	href: string;
	languages: string[];
	topics: string[];
	stats: {
		stars: number;
		forks: number;
	};
	slug: string;
	updatedAt: Date;
}

// Featured projects list
export const FEATURED_PROJECTS = [
	"atlas",
	"mpris-daemon",
	"eww-notify-go",
	"discordBot-speech-nlp",
];

export interface TreeEntry {
	path: string;
	type: string;
}

export async function fetchRepoTree(
	username: string,
	repoName: string,
): Promise<TreeEntry[]> {
	const apiUrl = `https://api.github.com/repos/${username}/${repoName}/git/trees/HEAD?recursive=1`;

	const response = await fetch(`${apiUrl}`, {
		headers: {
			Authorization: `Bearer ${GITHUB_TOKEN}`,
			Accept: "application/vnd.github+json",
			"X-GitHub-Api-Version": "2022-11-28",
			"User-Agent": "Portfolio-App",
		},
	});

	if (!response.ok) {
		console.error("GitHub API Error:", response.status, response.statusText);
		throw error(
			response.status,
			`Failed to fetch repo tree: ${response.statusText}`,
		);
	}

	const data: { tree: TreeEntry[] } = await response.json();

	return data.tree;
}

export async function fetchGitHubRepos(
	username: string,
): Promise<GitHubRepo[]> {
	const apiUrl = `https://api.github.com/users/${username}/repos`;
	const params = new URLSearchParams({
		type: "public",
		sort: "updated",
		direction: "desc",
		per_page: "100",
	});

	const response = await fetch(`${apiUrl}?${params}`, {
		headers: {
			Authorization: `Bearer ${GITHUB_TOKEN}`,
			Accept: "application/vnd.github+json",
			"X-GitHub-Api-Version": "2022-11-28",
			"User-Agent": "Portfolio-App",
		},
	});

	if (!response.ok) {
		console.error("GitHub API Error:", response.status, response.statusText);
		throw error(
			response.status,
			`Failed to fetch repositories: ${response.statusText}`,
		);
	}

	return response.json();
}

export function processRepoData(repos: GitHubRepo[]): ProcessedProject[] {
	// Filter to only include featured projects
	const featuredRepos = repos.filter(
		(repo) => FEATURED_PROJECTS.includes(repo.name) && repo.description,
	);

	// Sort featured repos to match the order in FEATURED_PROJECTS array
	const sortedFeaturedRepos = featuredRepos.sort((a, b) => {
		const indexA = FEATURED_PROJECTS.indexOf(a.name);
		const indexB = FEATURED_PROJECTS.indexOf(b.name);
		return indexA - indexB;
	});

	return sortedFeaturedRepos.map((repo) => ({
		id: repo.id,
		title: formatRepoName(repo.name),
		description: repo.description || "No description available",
		href: repo.html_url,
		languages: extractLanguages(repo),
		topics: extractTopics(repo),
		stats: {
			stars: repo.stargazers_count,
			forks: repo.forks_count,
		},
		slug: repo.name,
		updatedAt: new Date(repo.updated_at),
	}));
}

function formatRepoName(name: string): string {
	return name
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

function extractTopics(repo: GitHubRepo): string[] {
	const topics = [];

	if (repo.topics && repo.topics.length > 0) {
		topics.push(...repo.topics.slice(0, 3));
	}

	return topics;
}

function extractLanguages(repo: GitHubRepo): string[] {
	const languages = [];

	if (repo.language) {
		languages.push(repo.language);
	}

	return languages;
}
