<script lang="ts">
    import Button from '#lib/components/ui/button/button.svelte';
    import { cn } from '#lib/utils.ts';
    import { Separator } from '#lib/components/ui/separator/index.ts';

    import type { TreeEntry } from '#lib/server/projects.ts';

    let { data } = $props();
    let selectedPath = $state('');

    interface TreeNode {
        name: string;
        path: string;
        children?: TreeNode[];
    }

    function buildTree(entry: TreeEntry[]): TreeNode[] {
        const byPath = new Map<string, TreeNode>();

        const nodes: TreeNode[] = [];

        for (const tree of entry) {
            const node: TreeNode = {
                name: tree.path.split('/').at(-1) ?? tree.path,
                path: tree.path
            };

            byPath.set(tree.path, node);

            const parentPath = tree.path.split('/').slice(0, -1).join('/');

            const parent = byPath.get(parentPath);

            if (parent) {
                parent.children ??= [];
                parent.children.push(node);
            } else {
                nodes.push(node);
            }
        }

        sortNodes(nodes);

        return nodes;
    }

    function compareNodes(a: TreeNode, b: TreeNode): number {
        const aIsFolder = Boolean(a.children);
        const bIsFolder = Boolean(b.children);

        if (aIsFolder !== bIsFolder) {
            return aIsFolder ? -1 : 1;
        }

        return a.name.localeCompare(b.name);
    }

    function sortNodes(nodes: TreeNode[]): void {
        nodes.sort(compareNodes);

        for (const node of nodes) {
            if (node.children) {
                sortNodes(node.children);
            }
        }
    }

    const tree = $derived(buildTree(data.tree));
</script>

<div class="mx-auto flex flex-col space-y-6 px-5 py-6">
    <div class="flex flex-col gap-2">
        <h1 class="text-3xl font-bold">{data.project.title}</h1>
        <p class="text-muted-foreground">{data.project.description}</p>
    </div>

    <div class="grid grid-cols-1 divide-y border md:grid-cols-4 md:divide-x md:divide-y-0">
        <div class="p-6 md:col-span-2">
            <h2 class="text-base font-bold">Demo</h2>
        </div>
        <div class="p-6 md:col-span-2">
            <h2 class="pb-4 text-base font-bold">About it</h2>
            <div class="w-full py-0.5">
                <Separator class="mx-auto h-0.5 data-[orientation=horizontal]:w-full" />
            </div>

            <div class="divide-y">
                <div class="flex flex-row gap-4 py-3">
                    <div class="w-28 shrink-0 font-bold">Language</div>
                    <div>
                        <p class="text-muted-foreground">{data.project.languages.join(', ')}</p>
                    </div>
                </div>
                {#if data.project.topics.length > 0}
                    <div class="flex flex-row gap-4 py-3">
                        <div class="w-28 shrink-0 font-bold">Topics</div>
                        <div>
                            <p class="text-muted-foreground">{data.project.topics.join(', ')}</p>
                        </div>
                    </div>
                {/if}
                <div class="flex flex-row gap-4 py-3">
                    <div class="w-28 shrink-0 font-bold">Architecture</div>
                    <div>
                        <p class="text-muted-foreground">To be written</p>
                    </div>
                </div>
                <div class="flex flex-row gap-4 py-3">
                    <p class="pt-3 text-sm text-muted-foreground">Placeholder</p>
                </div>
            </div>

            <div class="flex flex-row gap-4 py-3">
                <Button
                    variant="outline"
                    size="lg"
                    class={cn('w-fit rounded-none border-foreground text-foreground')}
                    aria-label="view repo: {data.project.slug}"
                    href={data.project.href}
                >
                    Repo
                </Button>
            </div>
        </div>
        <div class="p-6 md:border-t">
            <h2 class="text-base font-bold">Files</h2>
            {#snippet branch(nodes: TreeNode[])}
                {#each nodes as node (node.path)}
                    {#if node.children}
                        <details>
                            <summary
                                class="cursor-pointer py-1 text-sm font-bold select-none hover:bg-muted hover:bg-transparent dark:hover:bg-transparent"
                                >{node.name}</summary
                            >
                            <div class="pl-4">{@render branch(node.children)}</div>
                        </details>
                    {:else}
                        <Button
                            variant="ghost"
                            size="sm"
                            class={cn(
                                'w-full cursor-pointer justify-start rounded-none pl-3.5 text-muted-foreground hover:bg-transparent hover:text-muted-foreground dark:hover:bg-transparent',
                                selectedPath === node.path && 'bg-muted text-foreground'
                            )}
                            onclick={() => {
                                selectedPath = node.path;
                                console.log(node.path);
                            }}
                        >
                            {node.name}
                        </Button>
                    {/if}
                {/each}
            {/snippet}
            {@render branch(tree)}
        </div>
        <div class="p-6 md:col-span-3 md:border-t">
            <h2 class="text-base font-bold">Code</h2>
            <p>{selectedPath}</p>
        </div>
    </div>
</div>
