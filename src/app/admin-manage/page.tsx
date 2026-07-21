"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>({});
  useEffect(() => {
    const t = localStorage.getItem("admin_token");
    const h = { Authorization: `Bearer ${t}` };
    Promise.all([
      fetch("/api/cases?limit=1",{headers:h}).then(r=>r.json()),
      fetch("/api/solutions?limit=1",{headers:h}).then(r=>r.json()),
      fetch("/api/business-lines?limit=1",{headers:h}).then(r=>r.json()),
      fetch("/api/ai-source-content?limit=1",{headers:h}).then(r=>r.json()),
      fetch("/api/globals/site-settings",{headers:h}).then(r=>r.json()),
    ]).then(([c,s,b,a,st])=>{setStats({cases:c.totalDocs||0,solutions:s.totalDocs||0,business:b.totalDocs||0,ai:a.totalDocs||0,site:st.companyName||st.siteName||"未设置"});});
  },[]);
  return <div><h1 className="text-2xl font-bold text-slate-800 mb-2">管理概览</h1><p className="text-sm text-slate-500 mb-8">站点：{stats.site}</p><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{[{l:"项目案例",c:stats.cases,cl:"bg-blue-50 text-blue-700 border-blue-200"},{l:"解决方案",c:stats.solutions,cl:"bg-green-50 text-green-700 border-green-200"},{l:"业务线",c:stats.business,cl:"bg-amber-50 text-amber-700 border-amber-200"},{l:"企业百科",c:stats.ai,cl:"bg-purple-50 text-purple-700 border-purple-200"}].map(s=><div key={s.l} className={`${s.cl} border rounded-lg p-5`}><div className="text-3xl font-bold">{s.c}</div><div className="text-sm mt-1 opacity-80">{s.l}</div></div>)}</div></div>;
}
