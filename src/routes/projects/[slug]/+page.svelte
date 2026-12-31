<script lang="ts">
    import Button from '#lib/components/ui/button/button.svelte';
    import { cn } from '#lib/utils.ts';
    import { Separator } from '#lib/components/ui/separator/index.ts';
    let { data } = $props();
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
        </div>
        <div class="p-6 md:col-span-3 md:border-t">
            <h2 class="text-base font-bold">Code</h2>
        </div>
    </div>
</div>
