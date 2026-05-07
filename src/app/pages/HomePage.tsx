import { useMemo } from "react";
import { useNavigate } from "react-router";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";

const featureCards = [
  { title: "医知小精灵", subtitle: "小知识，大健康", image: appAssets.iconBook, route: "/medical", bg: "#F7FCF8", arrow: "#8FCB8F" },
  { title: "养生小报童", subtitle: "日报送达，养生有方", image: appAssets.mascotNewspaper, route: "/health-report", bg: "#F9FCFA", arrow: "#8FCB8F" },
  { title: "安眠小侦探", subtitle: "睡得更好，精神更好", image: appAssets.iconSleepDetective, route: "/sleep", bg: "#FBFAFF", arrow: "#AFA2EA" },
  { title: "打卡小星球", subtitle: "打卡每一天，养成好习惯", image: appAssets.iconPlanet, route: "/habit", bg: "#F8FBFF", arrow: "#7CB4FF" },
  { title: "梦乡导航员", subtitle: "引导入梦，伴你好眠", image: appAssets.iconCloud, route: "/meditation", bg: "#FFF9FB", arrow: "#F48B9A" },
  { title: "日记小阁楼", subtitle: "记录点滴，遇见更好的自己", image: appAssets.iconHouse, route: "/diary", bg: "#FFFEFA", arrow: "#F4BA3E" },
];

export function HomePage() {
  const navigate = useNavigate();
  const todayRecs = useMemo(
    () => [
      { label: "清淡饮食", img: appAssets.iconSproutCup, route: "/health-report" },
      { label: "早睡", img: appAssets.iconMoon, route: "/sleep" },
      { label: "轻运动", img: appAssets.iconSneaker, route: "/habit" },
    ],
    []
  );

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <Card style={{ minHeight: "182px", borderRadius: "24px", padding: "18px 18px 14px", position: "relative", overflow: "hidden" }}>
          <h1 style={{ margin: 0, fontSize: "19px", lineHeight: 1.14, fontWeight: 800, color: "#245846", letterSpacing: "-0.01em", width: "56%", whiteSpace: "nowrap" }}>Hi, 小养来啦</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5B6560" }}>今天也要好好照顾自己哦</p>
          <img src={appAssets.mascotDefault} alt="小养" style={{ width: "134px", height: "134px", objectFit: "contain", position: "absolute", right: "10px", bottom: "2px" }} />
          <div style={{ position: "absolute", left: "14px", bottom: "18px", width: "66px", height: "66px", borderRadius: "999px", background: "rgba(143,203,143,0.13)" }} />
        </Card>

        <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          {featureCards.map((item) => (
            <Card key={item.title} style={{ minHeight: "118px", borderRadius: "18px", background: item.bg, padding: "10px", position: "relative", overflow: "hidden" }}>
              <button onClick={() => navigate(item.route)} style={{ position: "absolute", inset: 0, border: "none", background: "transparent", cursor: "pointer" }} aria-label={item.title} />
              <div style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "56px 1fr", gap: "8px", alignItems: "start" }}>
                <img src={item.image} alt={item.title} style={{ width: "54px", height: "54px", objectFit: "contain" }} />
                <div>
                  <div style={{ fontSize: "15px", lineHeight: 1.15, color: "#1C2220", fontWeight: 700 }}>{item.title}</div>
                  <div style={{ marginTop: "4px", fontSize: "11px", color: "#69726D", lineHeight: 1.35 }}>{item.subtitle}</div>
                </div>
              </div>
              <div style={{ position: "absolute", right: "10px", bottom: "10px", width: "20px", height: "20px", borderRadius: "999px", background: item.arrow, color: "#fff", fontSize: "12px", display: "grid", placeItems: "center", zIndex: 1 }}>›</div>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "24px", lineHeight: 1 }}>🍀</span>
            <div style={{ fontSize: "20px", lineHeight: 1, color: "#38A85F", fontWeight: 700, letterSpacing: "0.02em" }}>今日宜</div>
          </div>
          <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            {todayRecs.map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                style={{ minHeight: "56px", borderRadius: "14px", border: "1px solid rgba(105,114,109,0.16)", background: "#FFFFFF", display: "grid", gridTemplateColumns: "22px 1fr", alignItems: "center", padding: "8px 10px", gap: "8px", cursor: "pointer", width: "100%", textAlign: "left" }}
              >
                <img src={item.img} alt={item.label} style={{ width: "22px", height: "22px", objectFit: "contain" }} />
                <div style={{ color: "#47A85D", fontSize: "15px", fontWeight: 700 }}>{item.label}</div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
