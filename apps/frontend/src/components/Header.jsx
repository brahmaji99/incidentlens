import { NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
  padding: '8px 12px',
  borderRadius: 6,
  textDecoration: 'none',
  color: isActive ? 'white' : '#222',
  background: isActive ? '#2563eb' : 'transparent'
});

export default function Header() {
  return (
    <header
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderBottom: '1px solid #e5e7eb'
      }}
    >
      <strong>IncidentLens</strong>
      <nav style={{ display: 'flex', gap: 8 }}>
        <NavLink to="/" style={linkStyle} end>
          Home
        </NavLink>
        <NavLink to="/incidents" style={linkStyle}>
          Incidents
        </NavLink>
        <NavLink to="/logs" style={linkStyle}>
          Logs
        </NavLink>
      </nav>
    </header>
  );
}
``