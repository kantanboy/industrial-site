'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { TableKit } from '@tiptap/extension-table';
import TextAlign from '@tiptap/extension-text-align';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import {
  Bold, Italic, Underline as UnderlineIcon, Heading2, List, ListOrdered,
  Undo, Redo, AlignLeft, AlignCenter, AlignRight, Table as TableIcon,
  Highlighter, Strikethrough,
} from 'lucide-react';

interface Props {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({ content, onChange, placeholder }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Image,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: placeholder || '' }),
      TableKit,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-invert prose-sm max-w-none focus:outline-none min-h-[150px] p-3 text-industrial-100',
      },
    },
  });

  if (!editor) {
    return (
      <div className="border border-industrial-600/40 rounded-lg p-4 bg-industrial-800 text-industrial-400 text-sm">
        Loading editor...
      </div>
    );
  }

  const btn = (onClick: () => void, active: boolean, title: string, children: React.ReactNode) => (
    <button
      type="button"
      onClick={onClick}
      className={`p-1.5 rounded ${active ? 'bg-accent-cyan/20 text-accent-cyan' : 'text-industrial-400 hover:text-white hover:bg-industrial-700'}`}
      title={title}
    >
      {children}
    </button>
  );

  const divider = <span className="w-px h-5 bg-industrial-600/50 mx-0.5 self-center" />;

  return (
    <div className="border border-industrial-600/40 rounded-lg overflow-hidden">
      <div className="flex flex-wrap gap-0.5 p-1.5 border-b border-industrial-600/30 bg-industrial-800">
        {btn(() => editor.chain().focus().toggleBold().run(), editor.isActive('bold'), 'Bold', <Bold size={15} />)}
        {btn(() => editor.chain().focus().toggleItalic().run(), editor.isActive('italic'), 'Italic', <Italic size={15} />)}
        {btn(() => editor.chain().focus().toggleUnderline().run(), editor.isActive('underline'), 'Underline', <UnderlineIcon size={15} />)}
        {btn(() => editor.chain().focus().toggleStrike().run(), editor.isActive('strike'), 'Strikethrough', <Strikethrough size={15} />)}
        {btn(() => editor.chain().focus().toggleHighlight().run(), editor.isActive('highlight'), 'Highlight', <Highlighter size={15} />)}
        {divider}
        {btn(() => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive('heading', { level: 2 }), 'Heading', <Heading2 size={15} />)}
        {divider}
        {btn(() => editor.chain().focus().setTextAlign('left').run(), editor.isActive({ textAlign: 'left' }), 'Align Left', <AlignLeft size={15} />)}
        {btn(() => editor.chain().focus().setTextAlign('center').run(), editor.isActive({ textAlign: 'center' }), 'Align Center', <AlignCenter size={15} />)}
        {btn(() => editor.chain().focus().setTextAlign('right').run(), editor.isActive({ textAlign: 'right' }), 'Align Right', <AlignRight size={15} />)}
        {divider}
        {btn(() => editor.chain().focus().toggleBulletList().run(), editor.isActive('bulletList'), 'Bullet List', <List size={15} />)}
        {btn(() => editor.chain().focus().toggleOrderedList().run(), editor.isActive('orderedList'), 'Ordered List', <ListOrdered size={15} />)}
        {divider}
        {btn(() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), editor.isActive('table'), 'Insert Table', <TableIcon size={15} />)}
        {divider}
        <input
          type="color"
          onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
          className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0 self-center"
          title="Text Color"
        />
        {divider}
        {btn(() => editor.chain().focus().undo().run(), false, 'Undo', <Undo size={15} />)}
        {btn(() => editor.chain().focus().redo().run(), false, 'Redo', <Redo size={15} />)}
      </div>
      <EditorContent editor={editor} className="bg-industrial-850" />
    </div>
  );
}
