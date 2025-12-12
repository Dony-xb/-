import { Button, Card, Form, Input, message } from "antd";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  async function onFinish(v: any) {
    try {
      await api("/api/auth/register", { method: "POST", body: JSON.stringify({ email: v.email || null, phone: v.phone || null, password: v.password, name: v.name || null }) });
      message.success("注册成功");
      nav("/login");
    } catch (e: any) {
      message.error(e?.error || "注册失败");
    }
  }
  return (
    <Card title="注册" style={{ maxWidth: 480, margin: "48px auto" }}>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item name="email" label="邮箱">
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="手机号">
          <Input />
        </Form.Item>
        <Form.Item name="name" label="昵称">
          <Input />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>注册</Button>
      </Form>
    </Card>
  );
}
