import { Button, Card, Form, Input, message } from "antd";
import { api } from "../services/api";
import useAuth from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const set = useAuth(s => s.setTokens);
  const nav = useNavigate();
  async function onFinish(v: any) {
    try {
      const r = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ account: v.account, password: v.password }) });
      set(r.access, r.refresh);
      nav("/");
    } catch (e: any) {
      message.error(e?.error || "登录失败");
    }
  }
  return (
    <Card title="登录" style={{ maxWidth: 400, margin: "48px auto" }}>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item name="account" label="邮箱或手机号" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>登录</Button>
      </Form>
    </Card>
  );
}
