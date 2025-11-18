'use client';

import { Plate, PlateContent } from '@udecode/plate-common';
import { createPlateEditor, createPlugins } from '@udecode/plate-common';
import { createParagraphPlugin } from '@udecode/plate-paragraph';
import { createHeadingPlugin } from '@udecode/plate-heading';
import { createBoldPlugin, createItalicPlugin, createUnderlinePlugin } from '@udecode/plate-basic-marks';
import { createListPlugin, createTodoListPlugin } from '@udecode/plate-list';

const plugins = createPlugins([
  createParagraphPlugin(),
  createHeadingPlugin(),
  createBoldPlugin(),
  createItalicPlugin(),
  createUnderlinePlugin(),
  createListPlugin(),
  createTodoListPlugin(),
], {
  components: {},
});

interface PlateEditorProps {
  value: any;
  onChange: (value: any) => void;
  readOnly?: boolean;
}

export default function PlateEditor({ value, onChange, readOnly = false }: PlateEditorProps) {
  const editor = createPlateEditor({
    plugins,
    value: value || [
      {
        type: 'p',
        children: [{ text: '' }],
      },
    ],
  });

  return (
    <div className={`plate-container rounded-xl p-5 transition-all ${
      readOnly
        ? 'bg-[var(--grey-50)] border border-[var(--border)]'
        : 'bg-white border-2 border-[var(--border)] hover:border-[var(--primary-light)]'
    }`}>
      <Plate
        editor={editor}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
      >
        {!readOnly && (
          <div className="plate-toolbar mb-5 pb-4 border-b border-[var(--border)] flex flex-wrap gap-2">
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.mark({ key: 'bold' })}
              title="Bold"
            >
              <strong>B</strong>
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.mark({ key: 'italic' })}
              title="Italic"
            >
              <em>I</em>
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.mark({ key: 'underline' })}
              title="Underline"
            >
              <u>U</u>
            </button>
            <div className="border-l border-[var(--border)] mx-1"></div>
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.block({ type: 'h1' })}
              title="Heading 1"
            >
              H1
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.block({ type: 'h2' })}
              title="Heading 2"
            >
              H2
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[var(--grey-100)] hover:bg-[var(--grey-200)] rounded-lg text-sm font-semibold text-[var(--foreground)] transition-colors hover:shadow-sm"
              onClick={() => editor.tf.toggle.block({ type: 'h3' })}
              title="Heading 3"
            >
              H3
            </button>
          </div>
        )}
        <PlateContent
          className="min-h-[200px] focus:outline-none prose max-w-none text-[var(--foreground)] prose-headings:text-gradient prose-p:text-[var(--foreground)] prose-strong:text-[var(--primary)] prose-a:text-[var(--primary)] prose-a:no-underline hover:prose-a:underline"
          placeholder={readOnly ? '' : 'Start typing your chapter content...'}
        />
      </Plate>
    </div>
  );
}
