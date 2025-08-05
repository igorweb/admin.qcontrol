<script setup>
import '~/assets/styles/tiptap.scss'
import { BubbleMenu, Editor, EditorContent, FloatingMenu, useEditor } from '@tiptap/vue-3'
import { StarterKit } from '@tiptap/starter-kit'
import { Table } from '@tiptap/extension-table'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { TableRow } from '@tiptap/extension-table-row'
import { TextAlign } from '@tiptap/extension-text-align'
import { Image } from '@tiptap/extension-image'

const props = defineProps({
	modelValue: {
		type: String,
		default: '',
	},
})
const emit = defineEmits(['update:modelValue'])
const content = ref(props.modelValue)
const editor = useEditor({
	content: content.value,
	extensions: [
		StarterKit,
		Table.configure({
			resizable: true,
		}),
		TableRow,
		TableHeader,
		TableCell,
		TextAlign.configure({
			types: ['heading', 'paragraph', 'image'],
		}),
		Image.configure({
			inline: true,
			allowBase64: true,
			HTMLAttributes: {
				class: 'img',
			},
		}),
	],
	onUpdate: (e) => {
		emit('update:modelValue', editor.value.getHTML())
	},
})

const buttons = [
	{
		title: 'editor.text_formatting',
		buttons: [
			{
				title: 'editor.bold',
				icon: 'tabler-bold',
				active: (editor) => editor.isActive('bold'),
				click: (editor) => editor.chain().focus().toggleBold().run(),
			},
			{
				title: 'editor.italic',
				icon: 'tabler-italic',
				active: (editor) => editor.isActive('italic'),
				click: (editor) => editor.chain().focus().toggleItalic().run(),
			},
			{
				title: 'editor.strike',
				icon: 'tabler-strikethrough',
				active: (editor) => editor.isActive('strike'),
				click: (editor) => editor.chain().focus().toggleStrike().run(),
			},
			{
				title: 'editor.paragraph',
				icon: 'tabler-box-margin',
				click: (editor) => editor.chain().focus().setParagraph().run(),
			},
			{
				title: 'editor.h1',
				icon: 'tabler-h-1',
				active: (editor) => editor.isActive('heading', { level: 1 }),
				click: (editor) => editor.chain().focus().toggleHeading({ level: 1 }).run(),
			},
			{
				title: 'editor.h2',
				icon: 'tabler-h-2',
				active: (editor) => editor.isActive('heading', { level: 2 }),
				click: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
			},
			{
				title: 'editor.h3',
				icon: 'tabler-h-3',
				active: (editor) => editor.isActive('heading', { level: 3 }),
				click: (editor) => editor.chain().focus().toggleHeading({ level: 3 }).run(),
			},
			{
				title: 'editor.bullet_list',
				icon: 'tabler-list',
				active: (editor) => editor.isActive('bulletList'),
				click: (editor) => editor.chain().focus().toggleBulletList().run(),
			},
			{
				title: 'editor.ordered_list',
				icon: 'tabler-list-numbers',
				active: (editor) => editor.isActive('orderedList'),
				click: (editor) => editor.chain().focus().toggleOrderedList().run(),
			},
			{
				title: 'editor.align_left',
				icon: 'tabler-align-left',
				active: (editor) => editor.isActive({ textAlign: 'left' }),
				click: (editor) => editor.chain().focus().setTextAlign('left').run(),
			},
			{
				title: 'editor.align_center',
				icon: 'tabler-align-center',
				active: (editor) => editor.isActive({ textAlign: 'center' }),
				click: (editor) => editor.chain().focus().setTextAlign('center').run(),
			},
			{
				title: 'editor.align_right',
				icon: 'tabler-align-right',
				active: (editor) => editor.isActive({ textAlign: 'right' }),
				click: (editor) => editor.chain().focus().setTextAlign('right').run(),
			},
			{
				title: 'editor.clean',
				icon: 'tabler-eraser',
				click: (editor) => editor.chain().focus().clearNodes().run(),
			},
		],
	},
	{
		title: 'editor.table',
		buttons: [
			{
				title: 'editor.add_row_after',
				click: (editor) => editor.chain().focus().addRowAfter().run(),
				icon: 'tabler-row-insert-bottom',
			},
			{
				title: 'editor.add_row_before',
				click: (editor) => editor.chain().focus().addRowBefore().run(),
				icon: 'tabler-row-insert-top',
			},
			{
				title: 'editor.row_delete',
				click: (editor) => editor.chain().focus().deleteRow().run(),
				icon: 'tabler-row-remove',
			},
			{
				title: 'editor.add_column_after',
				click: (editor) => editor.chain().focus().addColumnAfter().run(),
				icon: 'tabler-column-insert-right',
			},
			{
				title: 'editor.add_column_before',
				click: (editor) => editor.chain().focus().addColumnBefore().run(),
				icon: 'tabler-column-insert-left',
			},
			{
				title: 'editor.column_delete',
				click: (editor) => editor.chain().focus().deleteColumn().run(),
				icon: 'tabler-column-remove',
			},
			{
				title: 'editor.merge_cells',
				click: (editor) => editor.chain().focus().mergeCells().run(),
				icon: 'tabler-columns-1',
			},
			{
				title: 'editor.split_cell',
				click: (editor) => editor.chain().focus().splitCell().run(),
				icon: 'tabler-columns-2',
			},
			{
				title: 'editor.toggle_header_cell',
				click: (editor) => editor.chain().focus().toggleHeaderCell().run(),
				icon: 'tabler-table-row',
			},
			{
				title: 'editor.insert_table',
				click: (editor) =>
					editor
						.chain()
						.focus()
						.insertTable({ rows: 1, cols: 5, withHeaderRow: false })
						.run(),
				icon: 'tabler-table-plus',
			},
		],
	},
]
</script>

<template>
	<div v-if="editor">
		<div class="d-flex gap-10 mb-3 pb-2" style="overflow: auto">
			<div v-for="row in buttons" :key="row.title">
				<div class="d-flex gap-2 editor-buttons">
					<VBtn
						v-for="button in row.buttons"
						:key="button.title"
						:title="$t(button.title)"
						:icon="button.icon"
						@click="button.click(editor)"
						color="secondary"
						:variant="button.active && button.active(editor) ? 'flat' : 'outlined'"
						rounded
						height="40px"
						width="40px" />
				</div>
			</div>
		</div>

		<div style="border: 1px dashed #a8aaae">
			<EditorContent :editor="editor" />
		</div>
	</div>
</template>

<style lang="scss" scoped>
.editor-buttons {
	.v-icon {
		--v-icon-size-multiplier: 1 !important;
	}
}

.tiptap {
	.resize-cursor {
		cursor: ew-resize;
		cursor: col-resize;
	}
}
</style>
