import { useState } from "react";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

const moods = ["开心", "平静", "一般", "难过", "生气"];
const moodVisual = [
  { emoji: "🙂", bg: "#FFECA3" },
  { emoji: "😊", bg: "#FFEFAF" },
  { emoji: "😐", bg: "#CFE2FF" },
  { emoji: "☹️", bg: "#DCCBFF" },
  { emoji: "😠", bg: "#FFC8C8" },
];

export function DiaryPage() {
  const [mood, setMood] = useState("开心");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["感恩"]);
  const [bgName, setBgName] = useState("默认背景");
  const [stickerName, setStickerName] = useState("无贴纸");
  const [saving, setSaving] = useState(false);
  const [tip, setTip] = useState("");
  const [happiest, setHappiest] = useState("");
  const [learned, setLearned] = useState("");
  const [tomorrowGoal, setTomorrowGoal] = useState("");
  const [insight, setInsight] = useState<string>("");

  const save = async () => {
    if (!content.trim()) {
      setTip("先写一点今天的感受再保存吧");
      return;
    }
    setSaving(true);
    setTip("");
    try {
      await api.journalCreate({ mood, content, tags: selectedTags });
      const data = (await api.journalInsight({ mood, content, tags: selectedTags })) as {
        mood_summary?: string;
        gratitude?: string;
        next_goal?: string;
      };
      const summary = [data.mood_summary, data.gratitude, data.next_goal].filter(Boolean).join(" ");
      if (summary) setInsight(summary);
      setTip("日记已保存");
    } catch {
      setTip("保存失败，请稍后重试");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: "8px 0 0", fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>日记小阁楼</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>记录今天的心情</p>
          <img src={appAssets.mascotNewspaper} alt="小精灵" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "162px", height: "162px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "14px 12px 12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>今天的心情是？</div>
          <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "8px", textAlign: "center" }}>
            {moods.map((m, idx) => (
              <button key={m} onClick={() => setMood(m)} style={{ border: "none", background: "transparent", cursor: "pointer" }}>
                <div style={{ width: "46px", height: "46px", margin: "0 auto", borderRadius: "999px", border: mood === m ? "2px solid #61BD69" : "1px solid #E5EBE8", background: moodVisual[idx].bg, display: "grid", placeItems: "center", fontSize: "20px" }}>{moodVisual[idx].emoji}</div>
                <div style={{ marginTop: "6px", fontSize: "14px", color: "#4C5651" }}>{m}</div>
              </button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ color: "#8E9892", fontSize: "15px" }}>✎ 写下今天的感受...</div>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} maxLength={500} style={{ marginTop: "8px", width: "100%", height: "140px", border: "none", resize: "none", outline: "none", background: "transparent", color: "#3F4743", fontSize: "14px", lineHeight: 1.7 }} />
          <div style={{ textAlign: "right", color: "#A5ACA8", fontSize: "14px" }}>{content.length}/500</div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "10px 12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1px 1fr", alignItems: "center" }}>
            <button
              onClick={() => setBgName((v) => (v === "默认背景" ? "薄荷绿背景" : "默认背景"))}
              style={{ border: "none", background: "transparent", height: "42px", fontSize: "18px", color: "#42504A", textAlign: "left", cursor: "pointer" }}
            >
              🖼️ 选择背景
            </button>
            <div style={{ height: "24px", background: "rgba(105,114,109,0.18)" }} />
            <button
              onClick={() => setStickerName((v) => (v === "无贴纸" ? "星星贴纸" : "无贴纸"))}
              style={{ border: "none", background: "transparent", height: "42px", fontSize: "18px", color: "#42504A", textAlign: "left", cursor: "pointer", paddingLeft: "12px" }}
            >
              🌟 添加贴纸
            </button>
          </div>
          <div style={{ marginTop: "6px", fontSize: "13px", color: "#8C9690" }}>背景：{bgName} ｜ 贴纸：{stickerName}</div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>🍀 心情标签</div>
          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "6px" }}>
            {[
              ["感恩", "#EAF7EC", "#47A45C"],
              ["充实", "#FDF2D9", "#D99A25"],
              ["放松", "#EAF2FF", "#5986E3"],
              ["期待", "#FFE9EC", "#E07D89"],
            ].map(([t, bg, c]) => (
              <button
                key={t}
                onClick={() =>
                  setSelectedTags((prev) => (prev.includes(t as string) ? prev.filter((x) => x !== t) : [...prev, t as string]))
                }
                style={{
                  border: selectedTags.includes(t as string) ? `1px solid ${c}` : `1px solid ${c}40`,
                  background: selectedTags.includes(t as string) ? "#fff" : (bg as string),
                  color: c as string,
                  borderRadius: "999px",
                  padding: "6px 0",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px 14px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>🍀 今日回顾</div>
          <div style={{ marginTop: "10px", display: "grid", gap: "0", color: "#6B7570", fontSize: "14px" }}>
            <div style={{ padding: "8px 0", borderBottom: "1px dashed rgba(105,114,109,0.2)", display: "grid", gridTemplateColumns: "106px 1fr", alignItems: "center" }}>
              <span>☀ 最开心的事：</span>
              <input value={happiest} onChange={(e) => setHappiest(e.target.value)} placeholder="记录今天最开心的一件事..." style={{ border: "none", outline: "none", background: "transparent", fontSize: "14px", color: "#4E5954" }} />
            </div>
            <div style={{ padding: "8px 0", borderBottom: "1px dashed rgba(105,114,109,0.2)", display: "grid", gridTemplateColumns: "106px 1fr", alignItems: "center" }}>
              <span>🌱 学到的东西：</span>
              <input value={learned} onChange={(e) => setLearned(e.target.value)} placeholder="记录今天学到的新知识..." style={{ border: "none", outline: "none", background: "transparent", fontSize: "14px", color: "#4E5954" }} />
            </div>
            <div style={{ padding: "8px 0", display: "grid", gridTemplateColumns: "106px 1fr", alignItems: "center" }}>
              <span>🌙 明天的小目标：</span>
              <input value={tomorrowGoal} onChange={(e) => setTomorrowGoal(e.target.value)} placeholder="写下明天想完成的一件事..." style={{ border: "none", outline: "none", background: "transparent", fontSize: "14px", color: "#4E5954" }} />
            </div>
          </div>
        </Card>

        {insight && (
          <Card style={{ marginTop: "10px", borderRadius: "16px", padding: "10px 12px", background: "#F5FBF6" }}>
            <div style={{ fontSize: "13px", color: "#44895C", lineHeight: 1.7 }}>小养洞察：{insight}</div>
          </Card>
        )}

        <button onClick={save} style={{ marginTop: "12px", width: "100%", height: "50px", border: "none", borderRadius: "25px", background: "#57B764", color: "#fff", fontSize: "22px", fontWeight: 700, cursor: "pointer" }}>{saving ? "保存中..." : "保存日记"}</button>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: tip.includes("失败") ? "#D66E6E" : "#5E8F69" }}>{tip}</div>}
      </div>
    </MobilePage>
  );
}
