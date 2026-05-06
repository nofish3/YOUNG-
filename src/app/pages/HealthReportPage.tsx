import { useEffect, useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function HealthReportPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await api.dailyReportLatest();
        setReport(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "加载失败");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="养生小报童" subtitle="今日个性化养生建议" mascotVariant="newspaper" />
        <Card style={{ borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "30px", color: "#30A45A", fontWeight: 800 }}>{loading ? "--" : `${report?.score ?? 86}分`}</div>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#5f6864" }}>{error || report?.status_summary || "状态良好，继续保持哦。"}</p>
        </Card>
        <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {[
            ["饮食建议", report?.cards?.diet],
            ["睡眠建议", report?.cards?.sleep],
            ["运动建议", report?.cards?.exercise],
            ["生活建议", report?.cards?.life],
          ].map(([title, content]) => (
            <Card key={title} style={{ borderRadius: "18px", padding: "12px", minHeight: "120px" }}>
              <div style={{ fontSize: "16px", fontWeight: 700 }}>{title}</div>
              <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#636d67", lineHeight: 1.5 }}>{(content as string) ?? "暂无建议"}</p>
            </Card>
          ))}
        </div>
      </div>
    </MobilePage>
  );
}
