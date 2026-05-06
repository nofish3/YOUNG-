import { useEffect, useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function MeditationPage() {
  const [scenes, setScenes] = useState<any[]>([]);
  const [scene, setScene] = useState("forest");
  const [minutes, setMinutes] = useState(10);
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.meditationScenes()
      .then((rows) => {
        const list = rows as any[];
        setScenes(list);
        if (list[0]) setScene(list[0].id);
      })
      .catch(() => undefined);
  }, []);

  const start = async () => {
    await api.meditationStart({ scene, duration_minutes: minutes });
    setStatus("已开始播放");
  };

  const end = async () => {
    await api.meditationEnd({ scene, duration_minutes: minutes });
    setStatus("已结束播放");
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="梦乡导航员" subtitle="放松冥想与助眠" mascotVariant="meditate" />
        <Card style={{ borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontWeight: 700 }}>1. 场景选择</div>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            {scenes.map((s) => (
              <button key={s.id} onClick={() => setScene(s.id)} style={{ border: scene === s.id ? "1px solid #55b765" : "1px solid #e5ece7", borderRadius: "10px", padding: "8px 12px", background: "#fff" }}>
                {s.name}
              </button>
            ))}
          </div>
        </Card>
        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontWeight: 700 }}>2. 时长选择</div>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            {[10, 15, 20].map((m) => (
              <button key={m} onClick={() => setMinutes(m)} style={{ border: minutes === m ? "1px solid #55b765" : "1px solid #e5ece7", borderRadius: "999px", padding: "8px 12px", background: "#fff" }}>
                {m}分钟
              </button>
            ))}
          </div>
          <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
            <button onClick={start} style={{ flex: 1, height: "42px", border: "none", borderRadius: "21px", background: "#55B765", color: "#fff", fontWeight: 700 }}>开始</button>
            <button onClick={end} style={{ flex: 1, height: "42px", border: "1px solid #55B765", borderRadius: "21px", background: "#fff", color: "#55B765", fontWeight: 700 }}>结束</button>
          </div>
          {status ? <p style={{ fontSize: "12px", color: "#60706a" }}>{status}</p> : null}
        </Card>
      </div>
    </MobilePage>
  );
}
