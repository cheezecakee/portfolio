<script lang="ts">
    import { BentoGrid, ProjectCard } from '#lib/components/bento-grid/index.ts';
    import { cn } from '#lib/utils.ts';
    import type { ProcessedProject } from '#lib/server/projects.ts';

    let {
        class: className,
        projects = [],
        meta = {}
    }: {
        class?: string;
        projects?: ProcessedProject[];
        meta?: any;
    } = $props();
</script>

<div id="projects" class={cn('mx-auto flex w-full flex-col px-5', className)}>
    <h2 class="mb-2 text-xl font-bold">Projects</h2>

    {#if meta?.error}
        <p class="px-5 text-sm text-neutral-500 dark:text-neutral-400">
            Unable to load projects from GitHub. Please try again later.
        </p>
    {:else if projects.length > 0}
        <div class="w-full">
            <div class="grid grid-cols-1 gap-px border bg-border md:grid-cols-2">
                {#each projects as project (project.id)}
                    <a href="/projects/{project.slug}" class="bg-background p-6 hover:bg-muted">
                        <h3 class="mb-2 text-lg font-bold">{project.title}</h3>

                        <div class="flex flex-col gap-3">
                            <p class="line-clamp-3">{project.description}</p>
                            <div class="flex flex-wrap gap-2">
                                {#each project.languages as language}
                                    <span class="border px-2 py-0.5 text-xs">{language}</span>
                                {/each}
                            </div>
                        </div>
                    </a>
                {/each}
            </div>
            <div class="w-full py-4 text-start">
                <a
                    href="https://github.com/cheezecakee?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                    View all projects on GitHub ->
                </a>
            </div>
        </div>
    {:else}
        <div class="w-full border p-6">
            <div>
                <h3 class="text-lg font-medium text-neutral-900 dark:text-neutral-100">
                    No projects found
                </h3>
                <p class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    Projects will appear here once they're available.
                </p>
            </div>
        </div>
    {/if}
</div>
