import { useNavigate } from 'react-router';
import { appAssets } from '../assets';
import { MobilePage, Card } from '../components/MobilePage';
import { Mascot } from '../components/Mascot';

const featureCards = [
  {
    key: 'medical',
    title: '医知小精灵',
    subtitle: '小知识，大健康',
    image: appAssets.iconBook,
    route: '/medical',
    bg: '#F6FBF6',
    arrow: '#8FCB8F',
  },
  {
    key: 'report',
    title: '养生小报童',
    subtitle: '日报送达，养生有方',
    image: appAssets.mascotAvatar,
    route: '/health-report',
    bg: '#F8FBF8',
    arrow: '#8FCB8F',
  },
  {
    key: 'sleep',
    title: '安眠小侦探',
    subtitle: '睡得更好，精神更好',
    image: appAssets.iconSleepDetective,
    route: '/sleep',
    bg: '#FAF9FF',
    arrow: '#AFA2EA',
  },
  {
    key: 'habit',
    title: '打卡小星球',
    subtitle: '打卡每一天，养成好习惯',
    image: appAssets.iconPlanet,
    route: '/habit',
    bg: '#F8FBFF',
    arrow: '#7CB4FF',
  },
  {
    key: 'meditation',
    title: '梦乡导航员',
    subtitle: '引导入梦，伴你好眠',
    image: appAssets.iconCloud,
    route: '/meditation',
    bg: '#FFF8FA',
    arrow: '#FF9AA5',
  },
  {
    key: 'diary',
    title: '日记小阁楼',
    subtitle: '记录点滴，遇见更好的自己',
    image: appAssets.iconHouse,
    route: '/diary',
    bg: '#FFFDF8',
    arrow: '#F6BE44',
  },
];

const todayRecs = [
  { label: '清淡饮食', img: appAssets.iconPlantCup },
  { label: '早睡', img: appAssets.iconMoon },
  { label: '轻运动', img: appAssets.iconSneaker },
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '6px 12px 0' }}>
        <Card style={{ minHeight: '152px', borderRadius: '26px', padding: '18px 18px 10px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: '14px', bottom: '10px', width: '76px', height: '76px', borderRadius: '999px', background: 'rgba(143,203,143,0.16)' }} />
          <div style={{ position: 'absolute', right: '-36px', top: '-30px', width: '136px', height: '136px', borderRadius: '999px', background: 'rgba(233,241,236,0.88)' }} />
          <div style={{ position: 'absolute', right: '-26px', bottom: '-18px', width: '132px', height: '132px', borderRadius: '999px', background: 'rgba(247,243,234,0.78)' }} />

          <h1 style={{ margin: '8px 0 0', fontSize: '34px', lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.02em', color: '#245846' }}>Hi, 小养来啦</h1>
          <p style={{ margin: '6px 0 0', fontSize: '10px', color: '#555E5A' }}>今天也要好好照顾自己哦</p>
          <Mascot variant="wave" size={106} style={{ position: 'absolute', right: '24px', bottom: '8px' }} />
        </Card>

        <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {featureCards.map((item) => (
            <Card key={item.key} style={{ minHeight: '120px', borderRadius: '20px', background: item.bg, padding: '10px 10px 12px', position: 'relative' }}>
              <button
                onClick={() => navigate(item.route)}
                aria-label={item.title}
                style={{ position: 'absolute', inset: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
              />
              <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '68px 1fr', alignItems: 'center', gap: '4px' }}>
                <img src={item.image} alt={item.title} style={{ width: '64px', height: '64px', objectFit: 'contain' }} />
                <div>
                  <div style={{ fontSize: '15px', lineHeight: 1.15, color: '#171717', fontWeight: 700 }}>{item.title}</div>
                  <div style={{ marginTop: '4px', fontSize: '8px', color: '#69726D', lineHeight: 1.35 }}>{item.subtitle}</div>
                </div>
              </div>
              <div style={{ position: 'absolute', right: '10px', bottom: '10px', width: '22px', height: '22px', borderRadius: '999px', background: item.arrow, color: '#fff', fontSize: '12px', display: 'grid', placeItems: 'center', zIndex: 1 }}>›</div>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: '12px', borderRadius: '22px', padding: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '23px', lineHeight: 1 }}>🍀</span>
            <div style={{ fontSize: '28px', lineHeight: 1.06, color: '#38A85F', fontWeight: 700 }}>今日宜</div>
          </div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {todayRecs.map((item) => (
              <div key={item.label} style={{ minHeight: '66px', borderRadius: '12px', border: '1px solid rgba(105,114,109,0.12)', background: '#FFFFFF', display: 'grid', gridTemplateColumns: '36px 1fr', alignItems: 'center', padding: '6px 7px', gap: '6px' }}>
                <img src={item.img} alt={item.label} style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
                <div style={{ color: '#4EAD61', fontSize: '13px', fontWeight: 700 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
