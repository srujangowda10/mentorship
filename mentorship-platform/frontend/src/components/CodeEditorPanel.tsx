"use client";

import Editor from "@monaco-editor/react";

type Props = {
  code: string;
  onChange: (value: string) => void;
};

export default function CodeEditorPanel({ code, onChange }: Props) {
  return (
    <div className="card p-3 h-[420px]">
      <div className="text-sm font-medium mb-2">Collaborative Code Editor</div>
      <Editor
        defaultLanguage="javascript"
        language="javascript"
        value={code}
        onChange={(value) => onChange(value ?? "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true
        }}
      />
    </div>
  );
}

