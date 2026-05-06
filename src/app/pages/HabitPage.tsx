import { appAssets } from '../assets';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function HabitPage() {
  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '8px 8px 0' }}>
        <PageHero title="打卡小星球" subtitle="养成你的轻养习惯" mascotVariant="checklist" />

        <Card style={{ borderRadius: '20px', padding: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', textAlign: 'center', gap: '4px' }}>
            {['一', '二', '三', '四', '五', '六', '日', '今天'].map((d, i) => (
              <div key={d}>
                <div style={{ fontSize: '11px', color: '#6C7470' }}>{d}</div>
                <div style={{ margin: '5px auto 0', width: '27px', height: '27px', borderRadius: '999px', border: i < 4 ? '2px solid #7FC589' : '2px solid #D3D8D6', lineHeight: '23px', fontSize: '11px', color: '#4A5752', background: i === 7 ? '#66B96C' : '#fff' }}>{20 + i}</div>
              </div>
            ))}
          </div>
        </Card>

        {[
          ['每日八杯水', '已完成 6 / 8 杯', appAssets.iconPlantCup],
          ['23:00前睡觉', '已完成 5 / 7 天', appAssets.iconMoon],
        ].map(([title, progress, icon]) => (
          <Card key={title as string} style={{ marginTop: '10px', borderRadius: '20px', padding: '11px', display: 'grid', gridTemplateColumns: '68px 1fr auto', alignItems: 'center', gap: '8px' }}>
            <img src={icon as string} alt={title as string} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#1F2522' }}>{title as string}</div>
              <div style={{ marginTop: '3px', color: '#666F6B', fontSize: '12px' }}>{progress as string}</div>
            </div>
            <button style={{ border: 'none', background: '#EEF8EF', color: '#4CA75D', borderRadius: '999px', padding: '6px 10px', fontSize: '11px' }}>已打卡</button>
          </Card>
        ))}

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '12px', border: '1px dashed #BDE2C4' }}>
          <div style={{ fontSize: '20px', color: '#2A8A4E', fontWeight: 700 }}>+ 新增打卡习惯</div>
          <div style={{ marginTop: '4px', fontSize: '12px', color: '#727A77' }}>自定义你的轻养习惯</div>
        </Card>

        <button style={{ marginTop: '12px', width: '100%', height: '48px', border: 'none', borderRadius: '999px', background: 'linear-gradient(120deg,#66B96C,#4EA85E)', color: '#fff', fontSize: '15px', fontWeight: 700 }}>
          今日一键打卡
        </button>

        <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <Card style={{ borderRadius: '18px', padding: '12px', background: '#FFFDF8' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#2B3130' }}>连续打卡</div>
            <div style={{ marginTop: '4px', fontSize: '36px', color: '#F0AC2B', fontWeight: 700 }}>12<span style={{ fontSize: '18px', color: '#2B3130' }}>天</span></div>
          </Card>
          <Card style={{ borderRadius: '18px', padding: '12px', background: '#F8FBFF' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#2B3130' }}>本周勋章</div>
            <div style={{ marginTop: '4px', fontSize: '36px', color: '#4F87D5', fontWeight: 700 }}>3<span style={{ fontSize: '18px', color: '#2B3130' }}>枚</span></div>
          </Card>
        </div>
      </div>
    </MobilePage>
  );
}

