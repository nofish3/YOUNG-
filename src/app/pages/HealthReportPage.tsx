import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

type ReportData = {
  score: number;
  status_summary: string;
  cards: { diet: string; sleep: string; exercise: string; life: string };
};

export function HealthReportPage() {
  const navigate = useNavigate();
  const [report, setReport] = useState<ReportData>({
    score: 86,
    status_summary: "状态良好，继续保持哦！",
    cards: {
      diet: "多吃时令蔬果，清淡饮食，少油少盐，养护脾胃。",
      sleep: "建议23:00前入睡，保证7-8小时睡眠，提升身体修复力。",
      exercise: "今日推荐轻运动，如快走或拉伸20分钟，促进循环。",
      life: "多喝温水，注意保暖，保持心情愉悦，避免久坐。",
    },
  });
  const [refreshing, setRefreshing] = useState(false);
  const [tip, setTip] = useState("");

  const loadLatest = async () => {
    try {
      const latest = (await api.dailyReportLatest()) as ReportData;
      if (latest?.score) {
        setReport({
          score: latest.score,
          status_summary: latest.status_summary,
          cards: latest.cards,
        });
      }
    } catch {
      setTip("报告加载失败，已显示默认建议");
    }
  };

  useEffect(() => {
    loadLatest().catch(() => undefined);
  }, []);

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: 0, fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>养生小报童</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>今日个性化养生建议</p>
          <img src={appAssets.mascotNewspaper} alt="小养" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "162px", height: "162px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr auto", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "24px" }}>☀️</span>
            <div>
              <div style={{ fontSize: "16px", fontWeight: 700 }}>早安，小养为你准备了今日建议</div>
              <div style={{ marginTop: "4px", fontSize: "13px", color: "#707976" }}>根据你的体质与生活习惯智能生成</div>
            </div>
            <button
              onClick={async () => {
                setRefreshing(true);
                setTip("");
                try {
                  await api.dailyReportGenerate({ sleep_hours: 7.0, mood: "稳定", exercise_minutes: 20 });
                  await loadLatest();
                  setTip("建议已刷新");
                } catch {
                  setTip("刷新失败，请稍后再试");
                } finally {
                  setRefreshing(false);
                }
              }}
              style={{ border: "none", background: "#EEF8EF", color: "#56AC64", borderRadius: "999px", padding: "6px 10px", fontSize: "12px", cursor: "pointer" }}
            >
              {refreshing ? "生成中" : "刷新建议"}
            </button>
          </div>
        </Card>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: "#5E8F69" }}>{tip}</div>}

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div style={{ borderRight: "1px solid rgba(105,114,109,0.15)", paddingRight: "10px" }}>
              <div style={{ fontSize: "16px", color: "#39443F" }}>今日状态</div>
              <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "80px 1fr", alignItems: "center", gap: "4px" }}>
                <div style={{ width: "70px", height: "70px", borderRadius: "999px", border: "10px solid #EFF7EF", borderTopColor: "#8FCB8F" }} />
                <div style={{ fontSize: "58px", color: "#32A75B", lineHeight: 1, fontWeight: 800 }}>{report.score}<span style={{ fontSize: "24px" }}>分</span></div>
              </div>
              <div style={{ marginTop: "8px", background: "#8FCB8F", borderRadius: "999px", color: "#fff", fontSize: "13px", fontWeight: 600, width: "fit-content", padding: "5px 12px" }}>{report.status_summary}</div>
            </div>
            <div>
              <div style={{ fontSize: "16px", color: "#39443F", fontWeight: 700 }}>状态解析</div>
              <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6762", lineHeight: 1.65 }}>精力充沛，情绪稳定，适合保持节奏，适度运动有助于提升状态。</p>
              <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "4px", fontSize: "13px", color: "#2F9452" }}>
                <div>⚡ 充沛</div><div>🙂 稳定</div><div>🌙 7.0h</div>
              </div>
            </div>
          </div>
        </Card>

        <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {[
            { title: "饮食建议", text: report.cards.diet, img: appAssets.iconSproutCup, bg: "#FFFDF7", arrow: "#F2BD3A", route: "/medical" },
            { title: "睡眠建议", text: report.cards.sleep, img: appAssets.iconMoon, bg: "#F7FBF7", arrow: "#71C46D", route: "/sleep" },
            { title: "运动建议", text: report.cards.exercise, img: appAssets.iconSneaker, bg: "#F4F8FF", arrow: "#79AFFF", route: "/habit" },
            { title: "生活建议", text: report.cards.life, img: appAssets.iconPlantCup, bg: "#FFF7FA", arrow: "#F58897", route: "/home" },
          ].map((item) => (
            <Card key={item.title} style={{ borderRadius: "18px", background: item.bg, padding: "12px", minHeight: "170px", position: "relative" }}>
              <button onClick={() => navigate(item.route)} aria-label={item.title} style={{ position: "absolute", inset: 0, border: "none", background: "transparent", cursor: "pointer" }} />
              <div style={{ fontSize: "18px", fontWeight: 700 }}>{item.title}</div>
              <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#606966", lineHeight: 1.6, maxWidth: "74%" }}>{item.text}</p>
              <img src={item.img} alt={item.title} style={{ width: "60px", height: "60px", objectFit: "contain", position: "absolute", right: "12px", bottom: "18px" }} />
              <span style={{ position: "absolute", right: "10px", bottom: "10px", width: "20px", height: "20px", borderRadius: "999px", color: "#fff", display: "grid", placeItems: "center", background: item.arrow, fontSize: "12px" }}>›</span>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px", background: "linear-gradient(180deg,#F6FCF7,#EFF8F2)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "24px" }}>🍀</span>
            <div style={{ fontSize: "22px", color: "#2F9D59", fontWeight: 700 }}>今日宜</div>
          </div>
          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            {[
              { text: "清淡饮食", img: appAssets.iconSproutCup, route: "/medical" },
              { text: "早睡", img: appAssets.iconMoon, route: "/sleep" },
              { text: "轻运动", img: appAssets.iconSneaker, route: "/habit" },
            ].map((i) => (
              <button
                key={i.text}
                onClick={() => navigate(i.route)}
                style={{ border: "1px solid rgba(105,114,109,0.14)", borderRadius: "999px", background: "#fff", height: "38px", display: "grid", gridTemplateColumns: "20px 1fr", alignItems: "center", gap: "6px", padding: "0 10px", cursor: "pointer", width: "100%", textAlign: "left" }}
              >
                <img src={i.img} alt={i.text} style={{ width: "18px", height: "18px", objectFit: "contain" }} />
                <span style={{ fontSize: "14px", color: "#33A458", fontWeight: 700 }}>{i.text}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
