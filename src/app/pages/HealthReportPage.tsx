import { appAssets } from '../assets';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function HealthReportPage() {
  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '8px 12px 0' }}>
        <PageHero title="养生小报童" subtitle="今日个性化养生建议" />

        <Card style={{ borderRadius: '20px', padding: '11px 12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '30px 1fr', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '24px' }}>☀️</span>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#1F2522' }}>早安，小养为你准备了今日建议</div>
              <div style={{ marginTop: '4px', fontSize: '11px', color: '#69726D' }}>根据你的体质与生活习惯智能生成</div>
            </div>
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '40% 60%', gap: '8px' }}>
            <div style={{ borderRight: '1px solid rgba(105,114,109,0.14)', paddingRight: '8px' }}>
              <div style={{ fontSize: '13px', color: '#3E4643' }}>今日状态</div>
              <div style={{ marginTop: '8px', fontSize: '46px', color: '#38A85F', fontWeight: 800, lineHeight: 1 }}>
                86<span style={{ fontSize: '18px' }}>分</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#1F2522' }}>状态解析</div>
              <p style={{ margin: '8px 0 0', fontSize: '12px', lineHeight: 1.6, color: '#626A68' }}>
                精力充沛，情绪稳定，适合保持节奏，适度运动有助于提升状态。
              </p>
            </div>
          </div>
        </Card>

        <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {[
            ['饮食建议', '多吃时令蔬果，清淡饮食。', appAssets.iconPlantCup, '#FFFDF6'],
            ['睡眠建议', '建议23:00前入睡，保证7-8小时睡眠。', appAssets.iconMoon, '#F8FCFB'],
            ['运动建议', '今日推荐轻运动，如快走或拉伸。', appAssets.iconSneaker, '#F5FAFF'],
            ['生活建议', '多喝温水，保持心情愉悦。', appAssets.iconSproutCup, '#FFF8FA'],
          ].map(([title, text, img, bg]) => (
            <Card key={title as string} style={{ borderRadius: '20px', minHeight: '160px', padding: '11px', background: bg as string }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>{title as string}</div>
              <div style={{ marginTop: '6px', fontSize: '12px', color: '#626A68', lineHeight: 1.6 }}>{text as string}</div>
              <img src={img as string} alt={title as string} style={{ width: '58px', height: '58px', objectFit: 'contain', marginLeft: 'auto', marginTop: '4px' }} />
            </Card>
          ))}
        </div>
      </div>
    </MobilePage>
  );
}
