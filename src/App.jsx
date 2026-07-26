import ServiceRecordForm from './components/ServiceRecordForm.jsx';
import './components/ServiceRecordForm.css';

export default function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>FlyRank</h1>
        <p className="app-tagline">Log vehicle service records</p>
      </header>
      <ServiceRecordForm />
    </main>
  );
}
