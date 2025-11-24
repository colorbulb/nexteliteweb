import { useState, useMemo, useRef, useEffect } from 'react'
import ReactQuill, { Quill } from 'react-quill'
import 'react-quill/dist/quill.snow.css'

export default function HtmlEditor({ value, onChange, placeholder = 'Enter content...' }) {
  const quillRef = useRef(null)
  const [editorValue, setEditorValue] = useState(value || '')

  useEffect(() => {
    if (value !== editorValue) {
      setEditorValue(value || '')
    }
  }, [value])

  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'color': [] }, { 'background': [] }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  }), [])

  const handleChange = (content) => {
    setEditorValue(content)
    if (onChange) {
      onChange(content)
    }
  }

  return (
    <div className="html-editor">
      <style>{`
        .html-editor .ql-container {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 0.5rem;
          color: white;
        }
        .html-editor .ql-editor {
          color: white;
          min-height: 200px;
        }
        .html-editor .ql-editor.ql-blank::before {
          color: rgba(255, 255, 255, 0.5);
        }
        .html-editor .ql-toolbar {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 0.5rem 0.5rem 0 0;
        }
        .html-editor .ql-stroke {
          stroke: white;
        }
        .html-editor .ql-fill {
          fill: white;
        }
        .html-editor .ql-picker-label {
          color: white;
        }
        .html-editor .ql-picker-options {
          background: #1f2937;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={editorValue}
        onChange={handleChange}
        modules={modules}
        placeholder={placeholder}
      />
    </div>
  )
}

