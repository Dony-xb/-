import { Layout, Menu } from "antd";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EditorPage from "./pages/Editor";
import useAuth from "./store/auth";

export default function App() {
  const authed = useAuth(s => !!s.accessToken);
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Header>
        <Menu theme="dark" mode="horizontal" items={[{ key: "home", label: <Link to="/">首页</Link> }]} />
      </Layout.Header>
      <Layout.Content style={{ padding: 24 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={authed ? <Dashboard /> : <Navigate to="/login" replace />} />
          <Route path="/doc/:id" element={authed ? <EditorPage /> : <Navigate to="/login" replace />} />
        </Routes>
      </Layout.Content>
    </Layout>
  );
}
