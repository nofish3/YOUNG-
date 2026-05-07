import { useState } from "react";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

const scenes = [
  { id: "forest", title: "森林", desc: "宁静自然，舒缓放松", bg: "linear-gradient(180deg,#DDEEDB,#BFD8BE)" },
  { id: "beach", title: "海边", desc: "海浪轻拍，放松身心", bg: "linear-gradient(180deg,#BDE4FF,#8FCCEF)" },
  { id: "night", title: "夜晚星空", desc: "星空静谧，安心入睡", bg: "linear-gradient(180deg,#1C376D,#0F2145)" },
];

function SceneThumb({ id, bg }: { id: string; bg: string }) {
  return (
    <div style={{ height: "104px", background: bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))" }} />
      {id === "forest" && (
        <>
          <div style={{ position: "absolute", left: "8px", bottom: "-8px", width: "70px", height: "44px", background: "#B9D7B6", borderRadius: "999px" }} />
          <div style={{ position: "absolute", left: "10px", bottom: "8px", width: "8px", height: "36px", background: "#6F996C", borderRadius: "8px 8px 0 0" }} />
          <div style={{ position: "absolute", left: "26px", bottom: "8px", width: "12px", height: "46px", background: "#5E875C", borderRadius: "8px 8px 0 0" }} />
          <div style={{ position: "absolute", left: "46px", bottom: "8px", width: "9px", height: "30px", background: "#7BA978", borderRadius: "8px 8px 0 0" }} />
        </>
      )}
      {id === "beach" && (
        <>
          <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "26px", background: "#F8E9CC" }} />
          <div style={{ position: "absolute", left: "0", right: "0", bottom: "22px", height: "8px", background: "rgba(255,255,255,0.58)" }} />
          <div style={{ position: "absolute", right: "10px", top: "10px", width: "20px", height: "20px", borderRadius: "999px", border: "2px solid rgba(255,255,255,0.85)" }} />
        </>
      )}
      {id === "night" && (
        <>
          <span style={{ position: "absolute", left: "12px", top: "12px", color: "#fff", fontSize: "10px" }}>✦</span>
          <span style={{ position: "absolute", left: "28px", top: "26px", color: "#fff", fontSize: "9px" }}>✦</span>
          <div style={{ position: "absolute", right: "14px", top: "14px", width: "14px", height: "14px", borderRadius: "999px", background: "#F2E389" }} />
          <div style={{ position: "absolute", right: "10px", top: "14px", width: "12px", height: "12px", borderRadius: "999px", background: "#1D3968" }} />
          <div style={{ position: "absolute", left: "-8px", right: "-8px", bottom: "-10px", height: "44px", background: "#13305E", borderRadius: "999px" }} />
        </>
      )}
    </div>
  );
}

export function MeditationPage() {
  const [scene, setScene] = useState("forest");
  const [minutes, setMinutes] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tip, setTip] = useState("");

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: "8px 0 0", fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>梦乡导航员</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>放松冥想与助眠</p>
          <img src={appAssets.mascotDefault} alt="小精灵" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "164px", height: "164px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>🍀 1. 场景选择</div>
          <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            {scenes.map((s) => (
              <button key={s.id} onClick={() => setScene(s.id)} style={{ borderRadius: "14px", border: s.id === scene ? "2px solid #61BD69" : "1px solid #E6EBE8", background: "#fff", padding: "0", overflow: "hidden", cursor: "pointer", textAlign: "left", boxShadow: s.id === scene ? "0 8px 18px rgba(97,189,105,0.14)" : "none", position: "relative" }}>
                <SceneThumb id={s.id} bg={s.bg} />
                <span style={{ position: "absolute", right: "8px", top: "8px", width: "20px", height: "20px", borderRadius: "999px", border: s.id === scene ? "none" : "2px solid rgba(255,255,255,0.92)", background: s.id === scene ? "#66BD6D" : "rgba(255,255,255,0.35)", color: "#fff", display: "grid", placeItems: "center", fontSize: "12px" }}>{s.id === scene ? "✓" : ""}</span>
                <div style={{ padding: "8px" }}>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#2B3632" }}>{s.title}</div>
                  <div style={{ marginTop: "2px", fontSize: "13px", color: "#747E79", lineHeight: 1.35 }}>{s.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>🍀 2. 时长选择</div>
          <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "6px" }}>
            {[10, 15, 20].map((m) => (
              <button key={m} onClick={() => setMinutes(m)} style={{ height: "40px", borderRadius: "999px", border: m === minutes ? "1.5px solid #61BD69" : "1px solid #E1E7E3", background: m === minutes ? "#F2FAF2" : "#fff", color: m === minutes ? "#4AA45C" : "#6E7672", fontSize: "16px", cursor: "pointer" }}>{m}分钟</button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>🍀 3. 正在播放</div>
          <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "92px 1fr auto", gap: "12px", alignItems: "center" }}>
            <div
              style={{
                width: "88px",
                height: "66px",
                borderRadius: "10px",
                background:
                  "radial-gradient(circle at 24% 28%, rgba(255,255,255,0.22), rgba(255,255,255,0) 46%), linear-gradient(180deg,#C3DBBF,#89AF85)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.45)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", left: "-6px", right: "-6px", bottom: "-14px", height: "34px", borderRadius: "999px", background: "#70986E" }} />
              <div style={{ position: "absolute", left: "14px", bottom: "8px", width: "6px", height: "22px", borderRadius: "6px 6px 0 0", background: "#5D825B" }} />
              <div style={{ position: "absolute", left: "30px", bottom: "8px", width: "8px", height: "28px", borderRadius: "6px 6px 0 0", background: "#527450" }} />
              <div style={{ position: "absolute", left: "48px", bottom: "8px", width: "6px", height: "18px", borderRadius: "6px 6px 0 0", background: "#6C946A" }} />
            </div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700, lineHeight: 1.2 }}>晚安舒缓冥想</div>
              <div style={{ marginTop: "4px", fontSize: "14px", color: "#6B7470" }}>放松身心，迎接美好睡眠</div>
              <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "34px 1fr 34px", alignItems: "center", gap: "6px", color: "#7D8582", fontSize: "12px" }}>
                <span>04:32</span>
                <span style={{ height: "6px", borderRadius: "999px", background: "#E5EAE7", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "58%", borderRadius: "999px", background: "#63BB69" }} />
                </span>
                <span>10:00</span>
              </div>
            </div>
            <button
              onClick={async () => {
                if (loading) return;
                setTip("");
                setLoading(true);
                try {
                  if (!playing) {
                    await api.meditationStart({ scene, duration_minutes: minutes });
                    setPlaying(true);
                    setTip("冥想已开始");
                  } else {
                    await api.meditationEnd({ scene, duration_minutes: minutes });
                    setPlaying(false);
                    setTip("冥想已结束");
                  }
                } catch {
                  setTip("操作失败，请稍后重试");
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
              style={{ width: "56px", height: "56px", borderRadius: "999px", border: "none", background: "#5AB867", color: "#fff", fontSize: "22px", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.75 : 1 }}
            >
              {loading ? "…" : playing ? "Ⅱ" : "▶"}
            </button>
          </div>
        </Card>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: "#5E8F69" }}>{tip}</div>}

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px", background: "linear-gradient(180deg,#F5FBF7,#EFF8F2)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 72px", gap: "8px", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#2F7F4E" }}>🍀 冥想小贴士</div>
              <div style={{ marginTop: "8px", fontSize: "14px", lineHeight: 1.8, color: "#5E6763" }}>睡前10分钟的冥想，有助于放松身心，缓解压力，为高质量睡眠做好准备。</div>
            </div>
            <img src={appAssets.iconBook} alt="贴士" style={{ width: "66px", height: "66px", objectFit: "contain", justifySelf: "end" }} />
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}

