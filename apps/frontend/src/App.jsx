import { Outlet } from 'react-router-dom';
import Header from './components/Header';

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Header />
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </div>
  );
}