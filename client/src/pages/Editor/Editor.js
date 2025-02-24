import React, { useEffect, useRef, useState } from 'react';
import 'quill/dist/quill.snow.css';
import Quill from 'quill';
import ImageResize from 'quill-resize-image'; // Import the resize module
import LinkModal from './LinkModal'; // Import your modal

Quill.register('modules/resizeImage', ImageResize);

const Editor = ({ setEditorContent, initialContent }) => {
  const editorRef = useRef(null); // Ref to avoid re-initializing Quill
  const [isModalVisible, setModalVisible] = useState(false);
  const [quill, setQuill] = useState(null); // Store Quill instance

  useEffect(() => {
    // Prevent re-initialization if Quill is already set
    if (quill) return;

    // Initialize Quill editor
    const quillInstance = new Quill(editorRef.current, {
      modules: {
        toolbar: {
          container: '#toolbar-container',
          handlers: {
            link: () => setModalVisible(true),
            color: function (value) {
              if (value) this.quill.format('color', value);
            },
            background: function (value) {
              if (value) this.quill.format('background', value);
            },
          },
        },
        resizeImage: true, // Enable image resizing
      },
      placeholder: 'Compose an epic...',
      theme: 'snow',
    });

    // Set initial content only if it exists
    if (initialContent) {
      quillInstance.clipboard.dangerouslyPasteHTML(initialContent);
    }

    // Save quill instance in state
    setQuill(quillInstance);

    // Listen for changes in the editor content
    quillInstance.on('text-change', () => {
      setEditorContent(quillInstance.root.innerHTML);
    });
  }, [quill, initialContent, setEditorContent]);

  const handleLinkSubmit = (url, isNofollow, linkText) => {
    if (url && quill) {
      const range = quill.getSelection();
      
      if (range && range.length > 0) {
        // If text is selected, format it as a link
        quill.format('link', url);
      } else {
        // If no text is selected, insert the link text
        const index = range ? range.index : quill.getLength();
        quill.insertText(index, linkText || url, { link: url });
      }
  
      // Set link attributes after a brief delay
      setTimeout(() => {
        const [linkElement] = quill.container.querySelectorAll(`a[href="${url}"]`);
        if (linkElement) {
          // Apply appropriate rel attributes
          if (isNofollow) {
            linkElement.setAttribute('rel', 'nofollow');
          } else {
            linkElement.setAttribute('rel', 'noopener noreferrer'); // Dofollow with security attributes
          }
          linkElement.setAttribute('target', '_blank'); // Open in a new tab
        }
      }, 0);
    }
  };
  

  // Reapply initialContent if it changes after Quill has been initialized
  useEffect(() => {
    if (quill && initialContent) {
      // Only reapply initial content if it's different from what Quill already has
      if (quill.root.innerHTML !== initialContent) {
        quill.clipboard.dangerouslyPasteHTML(initialContent);
      }
    }
  }, [quill, initialContent]);

  return (
    <div>
      <div id="toolbar-container">
        {/* Toolbar */}
        <span className="ql-formats">
          <select className="ql-font"></select>
          <select className="ql-size"></select>
        </span>
        <span className="ql-formats">
          <button className="ql-bold"></button>
          <button className="ql-italic"></button>
          <button className="ql-underline"></button>
          <button className="ql-strike"></button>
        </span>
        <span className="ql-formats">
          <input
            type="color"
            className="ql-color-picker"
            onChange={(e) => quill && quill.format('color', e.target.value)}
          />
          <input
            type="color"
            className="ql-background-picker"
            onChange={(e) => quill && quill.format('background', e.target.value)}
          />
        </span>
        <span className="ql-formats">
          <button className="ql-script" value="sub"></button>
          <button className="ql-script" value="super"></button>
        </span>
        <span className="ql-formats">
          <select className="ql-header">
            <option value="">Normal</option>
            <option value="1">Heading 1</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
            <option value="4">Heading 4</option>
            <option value="5">Heading 5</option>
            <option value="6">Heading 6</option>
          </select>
          <button className="ql-blockquote"></button>
          <button className="ql-code-block"></button>
        </span>
        <span className="ql-formats">
          <button className="ql-list" value="ordered"></button>
          <button className="ql-list" value="bullet"></button>
          <button className="ql-indent" value="-1"></button>
          <button className="ql-indent" value="+1"></button>
        </span>
        <span className="ql-formats">
          <button className="ql-direction" value="rtl"></button>
          <select className="ql-align"></select>
        </span>
        <span className="ql-formats">
          <button className="ql-link"></button>
          <button className="ql-image"></button>
          <button className="ql-video"></button>
          <button className="ql-formula"></button>
        </span>
        <span className="ql-formats">
          <button className="ql-clean"></button>
        </span>
      </div>
      <div id="editor" ref={editorRef} style={{ height: '400px' }}></div>
      <LinkModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleLinkSubmit}
      />
    </div>
  );
};

export default Editor;
