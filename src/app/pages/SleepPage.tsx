import { useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function SleepPage() {
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), bedtime: "23:30", wakeup_time: "07:00", wake_count: 1 });
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState("");

  const generate = async () => {
    try {
      setError("");
      await api.sleepRecordCreate(form);
      const data = await api.sleepReportGenerate(form);
      setReport(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "生成报告失败");
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="安眠小侦探" subtitle="睡眠评估与建议" mascotVariant="sleep" />
        <Card style={{ borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>睡眠记录表</div>
          {([
            ["日期", "date"],
            ["昨晚入睡时间", "bedtime"],
            ["今日醒来时间", "wakeup_time"],
            ["夜间醒来次数", "wake_count"],
          ] as const).map(([label, key]) => (
            <div key={key} style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "100px 1fr", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "12px", color: "#4f5a54" }}>{label}</span>
              <input
                value={String(form[key])}
                onChange={(e) => setForm((prev) => ({ ...prev, [key]: key === "wake_count" ? Number(e.target.value) : e.target.value }))}
                style={{ border: "1px solid #e5ebe7", borderRadius: "10px", height: "34px", padding: "0 10px" }}
              />
            </div>
          ))}
          <button onClick={generate} style={{ marginTop: "12px", width: "100%", border: "none", borderRadius: "24px", height: "48px", background: "#55B765", color: "#fff", fontWeight: 700, fontSize: "30px" }}>
            生成睡眠报告
          </button>
          {error ? <p style={{ color: "#d34a4a", fontSize: "12px" }}>{error}</p> : null}
        </Card>

        {report ? (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#2f76d8" }}>{report.duration_hours}小时</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#ce9d2e" }}>{report.score}分</div>
            <p style={{ fontSize: "12px", color: "#5f6a64" }}>{report.summary}</p>
          </Card>
        ) : null}
      </div>
    </MobilePage>
  );
}
