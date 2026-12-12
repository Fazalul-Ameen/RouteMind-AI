export default function StatCard({ label, value, detail, icon: Icon, tone = 'green' }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18} /></span></div><strong>{value}</strong><p>{detail}</p></article>;
}
