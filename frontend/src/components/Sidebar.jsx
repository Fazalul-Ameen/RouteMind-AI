import { Activity, Boxes, LayoutDashboard, Map, Route, Truck } from 'lucide-react';

const items = [
  [LayoutDashboard, 'Overview', true], [Boxes, 'Orders'], [Activity, 'Risk signals'],
  [Route, 'Route planning'], [Truck, 'Fleet'], [Map, 'Network'],
];

export default function Sidebar() {
  return <aside className="sidebar">
    <a className="brand" href="#overview" aria-label="RouteMind AI home"><span className="brand-mark"><Route size={19} /></span><span>route<span className="brand-light">mind</span><small>LOGISTICS INTELLIGENCE</small></span></a>
    <div className="workspace-label">WORKSPACE</div>
    <nav aria-label="Main navigation">{items.map(([Icon, label, active]) => <a className={`nav-item ${active ? 'active' : ''}`} href="#overview" key={label} aria-current={active ? 'page' : undefined}><Icon size={18} strokeWidth={1.8} />{label}{label === 'Risk signals' && <span className="nav-dot" />}</a>)}</nav>
    <div className="sidebar-bottom"><div className="live-indicator"><span /> System ready</div><div className="profile"><div className="avatar">RM</div><span>Operations team<small>Project workspace</small></span><span className="profile-menu">···</span></div></div>
  </aside>;
}
