import { useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function MedicalPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ analysis: string; suggestions: string[]; disclaimer: string } | null>(null);

  const ask = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.medicalQa(question || "最近总是犯困怎么办？") as { analysis: string; suggestions: string[]; disclaimer: string };
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "获取建议失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="医知小精灵" subtitle="智能健康问答" mascotVariant="newspaper" />

        <Card style={{ borderRadius: "20px", padding: "8px 11px", display: "grid", gridTemplateColumns: "20px 1fr auto", alignItems: "center", gap: "8px" }}>
          <span style={{ color: "#7A8188", fontSize: "16px" }}>⌕</span>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="输入健康问题，如“睡眠不好怎么办？”" style={{ border: "none", outline: "none", fontSize: "12px", color: "#3a3a3a", background: "transparent" }} />
          <button onClick={ask} style={{ border: "none", background: "#EEF8EF", color: "#56AC64", borderRadius: "999px", padding: "6px 12px", fontSize: "12px", fontWeight: 700 }}>
            {loading ? "查询中" : "搜索"}
          </button>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontSize: "16px", fontWeight: 700, color: "#1F2522" }}>小养为你解答</div>
          {error ? <p style={{ color: "#d34a4a", fontSize: "12px" }}>{error}</p> : null}
          <div style={{ marginTop: "10px", border: "1px solid rgba(105,114,109,0.12)", borderRadius: "14px", padding: "12px" }}>
            <div style={{ fontSize: "15px", color: "#39A55A", fontWeight: 700 }}>健康分析</div>
            <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#626A68", lineHeight: 1.65 }}>{result?.analysis ?? "点击“搜索”获取智能分析。"}</p>
            <div style={{ marginTop: "8px", fontSize: "12px", color: "#4e5a56" }}>
              {(result?.suggestions ?? ["保持规律作息", "每天轻运动", "不适持续请及时就医"]).map((s) => (
                <div key={s}>• {s}</div>
              ))}
            </div>
            <p style={{ marginTop: "8px", fontSize: "11px", color: "#97a09a" }}>{result?.disclaimer ?? "仅供健康管理参考，不作为诊断依据。"}</p>
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
