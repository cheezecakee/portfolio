<script lang="ts">
    import * as Dialog from '#lib/components/ui/dialog/index.js';
    import ContactForm from './contact-form.svelte';

    interface Props {
        open: boolean;
        data: { form: any };
    }

    let { open = $bindable(), data }: Props = $props();
</script>

<Dialog.Root bind:open>
    <Dialog.Content
        class="gap-0 rounded-none border bg-background p-0 sm:max-w-[425px]"
        showCloseButton={false}
    >
        <Dialog.Header class="border-b">
            <div class="flex items-stretch justify-between">
                <div class="p-4">
                    <Dialog.Title class="text-lg font-bold">Contact Me</Dialog.Title>
                    <Dialog.Description class="text-sm font-medium text-foreground">
                        I usually reply within a week.
                    </Dialog.Description>
                </div>
                <Dialog.Close class="border-l px-4 hover:bg-muted">X</Dialog.Close>
            </div>
        </Dialog.Header>

        <ContactForm {data} />
    </Dialog.Content>
</Dialog.Root>
