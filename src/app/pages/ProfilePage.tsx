import { appAssets } from '../assets';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function ProfilePage() {
  return (
    <MobilePage activeTab="profile">
      <div style={{ padding: '8px 8px 0' }}>
        <PageHero title="我的" subtitle="管理你的健康信息与偏好" mascotVariant="newspaper" />

        <Card style={{ borderRadius: '20px', padding: '14px', display: 'grid', gridTemplateColumns: '82px 1fr auto', alignItems: 'center', gap: '10px' }}>
          <img src={appAssets.mascotAvatar} alt="头像" style={{ width: '82px', height: '82px', borderRadius: '999px' }} />
          <div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#1F2522' }}>Young养生星人</div>
            <div style={{ marginTop: '4px', color: '#68716D', fontSize: '13px', lineHeight: 1.5 }}>坚持养生的每一天，遇见更好的自己</div>
          </div>
          <span style={{ color: '#A4AAB0', fontSize: '18px' }}>›</span>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 700 }}>本周健康趋势</div>
            <div style={{ fontSize: '12px', color: '#9AA3AA' }}>查看详情 ›</div>
          </div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', textAlign: 'center', gap: '8px' }}>
            {[
              ['睡眠', '7.0h', appAssets.iconMoon],
              ['饮食', '良好', appAssets.iconPlantCup],
              ['运动', '3次', appAssets.iconSneaker],
              ['情绪', '稳定', appAssets.iconSmile],
            ].map(([n, v, img]) => (
              <div key={n as string}>
                <img src={img as string} alt={n as string} style={{ width: '36px', height: '36px', objectFit: 'contain', margin: '0 auto' }} />
                <div style={{ marginTop: '4px', fontSize: '12px', color: '#5A6360' }}>{n as string}</div>
                <div style={{ marginTop: '2px', fontSize: '18px', color: '#36A657', fontWeight: 700 }}>{v as string}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '0 14px' }}>
          {['个人资料', '历史记录', '我的报告', '设置'].map((row, i) => (
            <div key={row} style={{ height: '52px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: i === 0 ? 'none' : '1px solid rgba(105,114,109,0.12)' }}>
              <span style={{ fontSize: '17px', color: '#1F2522' }}>{row}</span>
              <span style={{ color: '#A0A7AE' }}>›</span>
            </div>
          ))}
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px', textAlign: 'center', color: '#E56C63', fontSize: '20px', fontWeight: 700 }}>
          退出登录
        </Card>
      </div>
    </MobilePage>
  );
}

