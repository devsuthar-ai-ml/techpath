import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-10 py-32">
      <h1 className="heading-1 max-w-3xl">
        Build a real tech career.
        <br />
        <span className="text-muted">Not random tutorials.</span>
      </h1>

      <p className="text-body mt-6 max-w-2xl">
        TechPath gives you structured roadmaps, daily tasks, and real proof
        to crack AI/ML, Data, Cybersecurity, DevOps and Cloud roles — the right way.
      </p>

      <div className="mt-10 flex gap-4">
        <Link to="/get-started" className="btn-primary">
          Get Started Free
        </Link>

        <Link to="/roadmaps" className="btn-secondary">
          View Roadmaps
        </Link>
      </div>
    </section>
  );
}
