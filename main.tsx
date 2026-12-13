import { createRoot } from 'react-dom/client';
import '../index.css';
import StudioApp from './StudioApp.tsx';

createRoot(document.getElementById('studio-root')!).render(<StudioApp />);
