<script lang="ts">
    import { AboutSection, BlogSection, ProjectsSection } from '#lib/sections/index.ts';
    import { Separator } from '#lib/components/ui/separator/index.ts';

    let { data } = $props();
</script>

<div class="flex w-full">
    <div class="mx-auto flex w-full flex-col items-center">
        <AboutSection class="scroll-mt-32 lg:scroll-mt-header-height" />

        <div class="w-full px-5 py-10">
            <Separator class="mx-auto h-0.5 data-[orientation=horizontal]:w-full" />
        </div>

        <ProjectsSection
            projects={data.projects}
            meta={data.meta}
            class="scroll-mt-32 lg:scroll-mt-header-height"
        />

        <div class="w-full px-5 py-10">
            <Separator class="mx-auto h-0.5 data-[orientation=horizontal]:w-full" />
        </div>

        <BlogSection
            class="min-h-[calc(100vh-(9rem*2))] scroll-mt-32 lg:min-h-[calc(100vh-(10.25rem*2))] lg:scroll-mt-header-height"
        />

        <div class="w-full px-5 py-10">
            <Separator class="mx-auto h-0.5 data-[orientation=horizontal]:w-full" />
        </div>
    </div>
</div>
