import React, { useMemo, useRef } from 'react';
import JoditEditor from 'jodit-react';

const Editor = ({ content, setContent }) => {
    const editor = useRef(null);
    // const [content, setContent] = useState('');
    const placeholder = "Start typing...";
    const config = useMemo(() => ({
        readonly: false,
        placeholder: placeholder
    }), []);

    return (
        <div>
            <JoditEditor
                ref={editor}
                value={content}
                config={config}
                tabIndex={1}
                onBlur={newContent => setContent(newContent)}
                onChange={() => {}}
            />
        </div>
    );
};

export default Editor;