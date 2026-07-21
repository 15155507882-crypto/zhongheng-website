"use client";

import { useState, FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("admin_token", data.token);
        localStorage.setItem("admin_user", JSON.stringify(data.user));
        window.location.href = "/admin-manage";
      } else {
        setError("账号或密码错误");
      }
    } catch {
      setError("登录失败");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-lg shadow-sm border border-slate-200 w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg">中</div>
          <h1 className="text-xl font-semibold text-slate-800">中恒蜂创 后台管理</h1>
          <p className="text-xs text-slate-400 mt-1">请登录以继续</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div><label className="block text-xs text-slate-500 mb-1 font-medium">邮箱</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@zhongheng.com" required className="w-full p-2.5 text-sm border border-slate-200 rounded focus:outline-none focus:border-blue-500" /></div>
          <div><label className="block text-xs text-slate-500 mb-1 font-medium">密码</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="w-full p-2.5 text-sm border border-slate-200 rounded focus:outline-none focus:border-blue-500" /></div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="w-full p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors disabled:opacity-50">{loading ? "登录中..." : "登 录"}</button>
        </form>
      </div>
    </div>
  );
}
