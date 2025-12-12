import { useEffect, useState } from "react";
import { Table, Button, Input, Space } from "antd";
import { api } from "../services/api";
import useAuth from "../store/auth";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const token = useAuth(s => s.accessToken);
  const [data, setData] = useState<any[]>([]);
  const [q, setQ] = useState("");
  useEffect(() => {
    api("/api/docs", { headers: { Authorization: `Bearer ${token}` } }).then(setData).catch(() => {});
  }, [token]);
  async function createDoc() {
    const d = await api("/api/docs", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ title: `文档${Date.now()}` }) });
    setData([d, ...data]);
  }
  const filtered = q ? data.filter(d => String(d.title || "").includes(q)) : data;
  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={createDoc}>新建文档</Button>
        <Input placeholder="搜索标题" value={q} onChange={e => setQ(e.target.value)} allowClear />
      </Space>
      <Table rowKey="id" dataSource={filtered} pagination={false} columns={[{ title: "标题", dataIndex: "title" }, { title: "操作", render: (_, r) => <Link to={`/doc/${r.id}`}>编辑</Link> }]} />
    </div>
  );
}
