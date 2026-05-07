import { useState } from "react";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

export function SleepPage() {
  const [date, setDate] = useState("2025-05-12");
  const [bedtime, setBedtime] = useState("23:30");
  const [wakeup, setWakeup] = useState("07:00");
  const [wakeCount, setWakeCount] = useState("1次");
  const [dream, setDream] = useState("偶尔");
  const [energy, setEnergy] = useState("一般");
  const [remark, setRemark] = useState("");
  const [score, setScore] = useState(78);
  const [durationHours, setDurationHours] = useState(7.5);
  const [summary, setSummary] = useState("你的睡眠时长基本达标，建议继续保持规律作息。");
  const [tips, setTips] = useState<string[]>([
    "夜间醒来 1 次，建议睡前避免摄入咖啡因和大量饮水。",
    "可尝试将入睡时间提前 15-30 分钟。",
    "起床后尽量接触自然光。",
  ]);
  const [tip, setTip] = useState("");
  const [generating, setGenerating] = useState(false);

  const generate = async () => {
    const payload = { date, bedtime, wakeup_time: wakeup, wake_count: Number(wakeCount.replace(/[^\d]/g, "")) || 1, remark };
    if (generating) return;
    setTip("");
    setGenerating(true);
    try {
      await api.sleepRecordCreate(payload);
      const res = (await api.sleepReportGenerate(payload)) as { score?: number; duration_hours?: number; summary?: string; tips?: string[] };
      if (res?.score) setScore(res.score);
      if (res?.duration_hours) setDurationHours(Number(res.duration_hours));
      if (res?.summary) setSummary(res.summary);
      if (res?.tips?.length) setTips(res.tips);
      setTip("睡眠报告已更新");
    } catch {
      setTip("报告生成失败，请稍后重试");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: 0, fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>安眠小侦探</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>睡眠评估与建议</p>
          <img src={appAssets.mascotDefault} alt="小养" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "162px", height: "162px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#2C3833" }}>睡眠记录表</div>
          <div style={{ marginTop: "6px", fontSize: "14px", color: "#717A75" }}>填写昨晚的睡眠情况，获取专属睡眠评估与建议</div>

          {[
            ["日期", date, setDate],
            ["昨晚入睡时间", bedtime, setBedtime],
            ["今日醒来时间", wakeup, setWakeup],
            ["夜间醒来次数", wakeCount, setWakeCount],
          ].map(([label, value, setter]) => (
            <div key={label} style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "110px 1fr 14px", alignItems: "center", gap: "8px" }}>
              <div style={{ color: "#3F4A45", fontSize: "14px" }}>{label}</div>
              <input value={value as string} onChange={(e) => (setter as (v: string) => void)(e.target.value)} style={{ height: "36px", borderRadius: "10px", border: "1px solid #EEF1EE", background: "#F8FAF8", padding: "0 10px", fontSize: "14px", color: "#5E6763" }} />
              <span style={{ color: "#A5ADA8" }}>›</span>
            </div>
          ))}

          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px", alignItems: "center" }}>
            <div style={{ color: "#3F4A45", fontSize: "14px" }}>是否做梦</div>
            <div style={{ display: "flex", gap: "6px" }}>
              {["没有", "偶尔", "经常"].map((t) => (
                <button key={t} onClick={() => setDream(t)} style={{ flex: 1, borderRadius: "999px", border: t === dream ? "1.5px solid #61BD69" : "1px solid #DDE3DE", background: "#fff", color: t === dream ? "#3A9C56" : "#707A75", height: "32px", fontSize: "13px", cursor: "pointer" }}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px", alignItems: "center" }}>
            <div style={{ color: "#3F4A45", fontSize: "14px" }}>精神状态</div>
            <div style={{ display: "flex", gap: "6px" }}>
              {["疲惫", "一般", "良好"].map((t) => (
                <button key={t} onClick={() => setEnergy(t)} style={{ flex: 1, borderRadius: "999px", border: t === energy ? "1.5px solid #61BD69" : "1px solid #DDE3DE", background: "#fff", color: t === energy ? "#3A9C56" : "#707A75", height: "32px", fontSize: "13px", cursor: "pointer" }}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px", alignItems: "center" }}>
            <div style={{ color: "#3F4A45", fontSize: "14px" }}>备注（可选）</div>
            <input value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="如：喝了咖啡 / 压力大等" style={{ height: "36px", borderRadius: "10px", border: "1px solid #EEF1EE", background: "#F8FAF8", padding: "0 10px", fontSize: "14px", color: "#5E6763" }} />
          </div>

          <button disabled={generating} onClick={generate} style={{ marginTop: "12px", width: "100%", height: "46px", border: "none", borderRadius: "23px", background: "#57B764", color: "#fff", fontSize: "20px", fontWeight: 700, cursor: generating ? "not-allowed" : "pointer", opacity: generating ? 0.8 : 1 }}>{generating ? "生成中..." : "生成睡眠报告"}</button>
        </Card>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: "#5E8F69" }}>{tip}</div>}

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "88px 1fr", gap: "10px", alignItems: "center" }}>
            <img src={appAssets.mascotDefault} alt="小养" style={{ width: "82px", height: "82px", objectFit: "contain" }} />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ fontSize: "22px", fontWeight: 700 }}>今日睡眠报告</div>
                <span style={{ fontSize: "12px", color: "#6FB879", background: "#EFF9F1", borderRadius: "999px", padding: "2px 8px" }}>示例</span>
              </div>
              <div style={{ marginTop: "4px", fontSize: "13px", color: "#73807A" }}>根据你的记录，小养为你生成如下评估</div>
            </div>
          </div>

          <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <div style={{ background: "#EEF4FF", borderRadius: "12px", padding: "10px" }}>
              <div style={{ color: "#6D798A", fontSize: "13px" }}>睡眠时长</div>
              <div style={{ color: "#4E88E3", fontSize: "42px", fontWeight: 700 }}>{durationHours.toFixed(1)}<span style={{ fontSize: "18px" }}>小时</span></div>
            </div>
            <div style={{ background: "#FFF8E9", borderRadius: "12px", padding: "10px" }}>
              <div style={{ color: "#7F7566", fontSize: "13px" }}>睡眠评分</div>
              <div style={{ color: "#53A95D", fontSize: "42px", fontWeight: 700 }}>{score}<span style={{ fontSize: "18px" }}>分</span> <span style={{ color: "#6CAE72", fontSize: "16px" }}>良好</span></div>
            </div>
          </div>

          <div style={{ marginTop: "10px", fontSize: "22px", fontWeight: 700, color: "#296F45" }}>小养建议</div>
          <div style={{ marginTop: "6px", color: "#5B6761", fontSize: "14px", lineHeight: 1.8 }}>{summary}</div>
          <ul style={{ margin: "6px 0 0", paddingLeft: "20px", color: "#5B6761", fontSize: "14px", lineHeight: 1.8 }}>
            {tips.map((tip, idx) => (
              <li key={`${tip}-${idx}`}>{tip}</li>
            ))}
          </ul>
        </Card>
      </div>
    </MobilePage>
  );
}
