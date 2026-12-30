<script lang="ts">
    import Button from '#lib/components/ui/button/button.svelte';
    import { getPosts } from '#lib/blog/parser.ts';
    import { cn } from '#lib/utils.ts';

    let { class: className }: { class?: string } = $props();

    const posts = getPosts();

    type Post = (typeof posts)[number];

    const archive = $derived(
        (() => {
            const archiveMap = new Map<string, Map<string, Post[]>>();

            for (const post of posts) {
                const date = new Date(post.meta.date);
                const year = String(date.getFullYear());
                const month = date.toLocaleString('en-US', { month: 'long' });

                if (!archiveMap.has(year)) archiveMap.set(year, new Map());
                const yearMap = archiveMap.get(year)!;

                if (!yearMap.has(month)) yearMap.set(month, []);
                yearMap.get(month)!.push(post);
            }

            return Array.from(archiveMap.entries()).map(([year, months]) => ({
                year,
                months: Array.from(months.entries()).map(([month, posts]) => ({ month, posts }))
            }));
        })()
    );
</script>

<div id="blog" class={cn('mx-auto flex w-full flex-col px-5', className)}>
    <h2 class="mb-2 text-xl font-bold">Blog</h2>

    <div class="w-full">
        <div
            class="grid w-full grid-cols-1 divide-y border md:grid-cols-2 md:divide-x md:divide-y-0"
        >
            <!-- Left column: Latest posts -->
            <div class="flex flex-col p-6">
                <h3 class="mb-2 text-xs font-bold">Latest</h3>

                {#each posts.slice(0, 1) as post}
                    <div class="flex flex-col gap-2 bg-background">
                        <h3 class="text-lg font-bold">
                            <a href="/blog/{post.slug}" class="hover:underline">
                                {post.meta.title}
                            </a>
                        </h3>
                        <time datetime={post.meta.date} class="block text-xs text-muted-foreground">
                            {new Date(post.meta.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            })}
                        </time>
                        <div class="flex flex-col gap-3">
                            <p class="line-clamp-3">{post.meta.description}</p>
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            class={cn('w-fit rounded-none border-foreground text-foreground')}
                            aria-label="read article: {post.meta.title}"
                            href="/blog/{post.slug}"
                        >
                            Read article
                        </Button>
                    </div>
                {/each}
            </div>

            <!-- Right column: Archive + filters -->
            <div class="p-6">
                <h3 class="mb-2 text-xs font-bold">Archive</h3>

                <div class="divide-y border">
                    {#each archive as group, i}
                        <details open={i === 0}>
                            <summary class="cursor-pointer p-3 font-bold select-none hover:bg-muted"
                                >{group.year}</summary
                            >
                            {#each group.months as month}
                                {#each month.posts as post}
                                    <a
                                        href="/blog/{post.slug}"
                                        class="block border-t py-3 pr-3 pl-7 hover:bg-muted"
                                    >
                                        {post.meta.title}
                                    </a>
                                {/each}
                            {/each}
                        </details>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</div>
