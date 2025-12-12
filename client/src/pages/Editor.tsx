import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { createEditor } from "slate";
import { Slate, Editable, withReact } from "slate-react";
import { io } from "socket.io-client";
import useAuth from "../store/auth";
import { api } from "../services/api";

export default function EditorPage() {
  const { id } = useParams();
  const token = useAuth(s => s.accessToken);
  const editor = useMemo(() => withReact(createEditor()), []);
  const [value, setValue] = useState<any[]>([{ type: "paragraph", children: [{ text: "" }] }]);
  useEffect(() => {
    api(`/api/docs/${id}`, { headers: { Authorization: `Bearer ${token}` } }).then(d => {
      if (d.content && Array.isArray(d.content)) setValue(d.content);
    }).catch(() => {});
  }, [id, token]);
  useEffect(() => {
    const s = io("http://localhost:3000/collab");
    s.emit("join_doc", id);
    s.on("op", op => {
      setValue(v => v);
    });
    return () => {
      s.disconnect();
    };
  }, [id]);
  return (
    <Slate editor={editor} value={value} onChange={setValue}>
      <Editable placeholder="开始编辑" />
    </Slate>
  );
}
