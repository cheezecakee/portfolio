<script lang="ts">
    import { techCategories as techCategoriesData } from '#lib/components/bento-grid/index.ts';
    import { cn } from '#lib/utils.ts';
    import { Separator } from '#lib/components/ui/separator/index.ts';

    let { class: className }: { class?: string } = $props();

    const aboutDescription: string[] = [
        "Hello! I'm Anabel a self-taught software developer whose curiosity turned into a passion for building the invisible infrastructure that makes applications work. I love building tools in Golang that help create and enhance workflow.",
        "Currently I'm building a TUI framework built on Bubble Tea, you can follow that journey on my blog down below.",
        "I'm early in my career and hungry to learn. If you have any questions I would love to chat."
    ];
</script>

<div id="about" class={cn('mx-auto flex w-full items-center px-5 pt-10', className)}>
    <div class="grid w-full grid-cols-1 divide-y border md:grid-cols-2 md:divide-x md:divide-y-0">
        <!-- left column -->
        <div class="flex flex-col gap-4 p-6">
            <h2 class="text-xl font-bold">Anabel</h2>
            {#each aboutDescription as paragraph}
                <p>{paragraph}</p>
            {/each}
        </div>
        <!-- right column -->
        <div class="p-6">
            <h3 class="mb-2 text-xl font-bold">Tech Stack</h3>
            <div class="w-full py-0.5">
                <Separator class="mx-auto h-0.5 data-[orientation=horizontal]:w-full" />
            </div>

            <div class="divide-y">
                {#each techCategoriesData as category}
                    <div class="flex flex-row gap-4 py-3">
                        <div class="w-28 shrink-0">{category.name}</div>

                        <div>
                            <p>{category.items.map((f) => f.name).join(', ')}</p>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </div>
</div>
