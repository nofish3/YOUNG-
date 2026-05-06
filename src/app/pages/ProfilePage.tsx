import { useEffect, useState } from "react";

import { MobilePage, Card } from "../components/MobilePage";
import { PageHero } from "../components/designSystem";
import { api } from "../services/api";

export function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [trend, setTrend] = useState<any>(null);

  useEffect(() => {
    Promise.all([api.profile(), api.weeklyTrend()])
      .then(([p, t]) => {
        setProfile(p);
        setTrend(t);
      })
      .catch(() => undefined);
  }, []);

  return (
    <MobilePage activeTab="profile">
      <div style={{ padding: "8px 12px 0" }}>
        <PageHero title="我的" subtitle="管理你的健康信息与偏好" mascotVariant="newspaper" />
        <Card style={{ borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontSize: "24px", fontWeight: 700 }}>{profile?.nickname ?? "Young养生星人"}</div>
          <div style={{ fontSize: "13px", color: "#66706b" }}>{profile?.goal ?? "规律作息，轻运动"}</div>
        </Card>
        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>本周健康趋势</div>
          <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "8px", textAlign: "center" }}>
            <div><div style={{ fontSize: "12px", color: "#69726D" }}>睡眠</div><div style={{ fontSize: "20px", color: "#38a75f", fontWeight: 700 }}>{trend?.sleep_hours ?? 0}h</div></div>
            <div><div style={{ fontSize: "12px", color: "#69726D" }}>饮食</div><div style={{ fontSize: "20px", color: "#38a75f", fontWeight: 700 }}>{trend?.diet ?? "-"}</div></div>
            <div><div style={{ fontSize: "12px", color: "#69726D" }}>运动</div><div style={{ fontSize: "20px", color: "#38a75f", fontWeight: 700 }}>{trend?.exercise_times ?? 0}次</div></div>
            <div><div style={{ fontSize: "12px", color: "#69726D" }}>情绪</div><div style={{ fontSize: "20px", color: "#38a75f", fontWeight: 700 }}>{trend?.mood ?? "-"}</div></div>
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
