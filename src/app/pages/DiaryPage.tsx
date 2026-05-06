import { useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function DiaryPage() {
  const [mood, setMood] = useState("开心");
  const [content, setContent] = useState("");
  const [insight, setInsight] = useState<any>(null);
  const [error, setError] = useState("");

  const save = async () => {
    try {
      setError("");
      await api.journalCreate({ mood, content, tags: ["放松"] });
      const data = await api.journalInsight({ mood, content, tags: ["放松"] });
      setInsight(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "保存失败");
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="日记小阁楼" subtitle="记录今天的心情" mascotVariant="wave" />
        <Card style={{ borderRadius: "20px", padding: "12px" }}>
          <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
            {["开心", "平静", "一般", "难过"].map((m) => (
              <button key={m} onClick={() => setMood(m)} style={{ border: mood === m ? "1px solid #55b765" : "1px solid #e5ece7", borderRadius: "999px", background: "#fff", padding: "6px 12px" }}>
                {m}
              </button>
            ))}
          </div>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="写下今天的感受..." style={{ width: "100%", height: "120px", borderRadius: "12px", border: "1px solid #e5ece7", padding: "10px" }} />
          <button onClick={save} style={{ marginTop: "10px", width: "100%", border: "none", borderRadius: "22px", height: "44px", background: "#55B765", color: "#fff", fontWeight: 700 }}>保存日记</button>
          {error ? <p style={{ color: "#d34a4a", fontSize: "12px" }}>{error}</p> : null}
        </Card>
        {insight ? (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
            <div style={{ fontWeight: 700 }}>今日洞察</div>
            <p style={{ fontSize: "12px" }}>{insight.mood_summary}</p>
            <p style={{ fontSize: "12px" }}>感恩：{insight.gratitude}</p>
            <p style={{ fontSize: "12px" }}>明日目标：{insight.next_goal}</p>
          </Card>
        ) : null}
      </div>
    </MobilePage>
  );
}
