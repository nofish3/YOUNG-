import { useEffect, useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function HabitPage() {
  const [habits, setHabits] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  const load = async () => {
    const [list, st] = await Promise.all([api.habits(), api.habitStats()]);
    setHabits(list as any[]);
    setStats(st);
  };

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  const checkin = async (id: number) => {
    await api.habitCheckin(id);
    await load();
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="打卡小星球" subtitle="养成你的轻养习惯" mascotVariant="checklist" />
        <div style={{ display: "grid", gap: "10px" }}>
          {habits.map((h) => (
            <Card key={h.id} style={{ borderRadius: "18px", padding: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "18px", fontWeight: 700 }}>{h.name}</div>
                <div style={{ fontSize: "12px", color: "#69726D" }}>已完成 {h.progress}</div>
              </div>
              <button onClick={() => checkin(h.id)} style={{ border: "none", borderRadius: "999px", background: "#e8f7e9", color: "#48a95e", padding: "8px 14px", fontWeight: 700 }}>
                已打卡
              </button>
            </Card>
          ))}
        </div>
        <Card style={{ marginTop: "10px", borderRadius: "18px", padding: "12px" }}>
          <div style={{ fontSize: "14px", color: "#69726D" }}>连续打卡</div>
          <div style={{ fontSize: "32px", fontWeight: 800, color: "#f0a027" }}>{stats?.streak_days ?? 0}天</div>
        </Card>
      </div>
    </MobilePage>
  );
}
