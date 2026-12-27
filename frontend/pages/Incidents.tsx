import { Plus } from "lucide-react";

export default function Incidents() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h1>Incident Dashboard</h1>
          <p>Monitor and manage incidents across your services</p>
        </div>
        <button className="primary-button">
          <Plus size={19} />
          New Incident
        </button>
      </div>
      <div className="development-placeholder">
        <p>Incident content will be built in the next step.</p>
      </div>
    </section>
  );
}
