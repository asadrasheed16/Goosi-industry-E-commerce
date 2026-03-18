import { MOCK_ORDERS } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

export default function AdminUsersPage() {
  const users = MOCK_ORDERS.map(o => o.profile).filter(Boolean);
  const unique = Array.from(new Map(users.map(u => [u!.id, u!])).values());
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-light text-2xl text-white">Users</h1>
        <p className="text-white/40 text-sm mt-0.5">{unique.length} registered users</p>
      </div>
      <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
              {['Name','Email','Company','Country','Role','Joined'].map(h=>(
                <th key={h} className="text-left px-5 py-3 text-[10px] tracking-[0.1em] uppercase font-semibold" style={{color:'rgba(255,255,255,0.25)',background:'#1a1a1a'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {unique.map(u => (
              <tr key={u.id} style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}} className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4 text-xs text-white/70 font-medium">{u.name}</td>
                <td className="px-5 py-4 text-xs text-white/40">{u.email}</td>
                <td className="px-5 py-4 text-xs text-white/40">{u.company||'—'}</td>
                <td className="px-5 py-4 text-xs text-white/40">{u.country||'—'}</td>
                <td className="px-5 py-4"><span className={`text-[10px] font-semibold px-2 py-0.5 ${u.role==='admin'?'bg-brand-red/10 text-brand-red':'bg-white/5 text-white/40'}`}>{u.role}</span></td>
                <td className="px-5 py-4 text-xs text-white/30">{formatDate(u.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
