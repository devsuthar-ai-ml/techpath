import Roles from "./common/Roles";

export default function CareerPaths() {
  return (
    <section className="max-w-7xl mx-auto px-10 py-24">
      <h2 className="heading-2 text-center mb-12">
        Choose Your Career Path
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Roles
          title="AI / ML Engineer"
          desc="From Python & Math to ML, Deep Learning and FAANG-level interviews."
          link="/roadmaps/ai-ml"
        />

        <Roles
          title="Data Scientist"
          desc="Statistics, SQL, Python, ML and real-world data projects."
          link="/roadmaps/data-science"
        />

        <Roles
          title="Cybersecurity"
          desc="Networking, Linux, Blue Team, Red Team and security labs."
          link="/roadmaps/cybersecurity"
        />

        <Roles
          title="Full Stack Developer"
          desc="Frontend, Backend, APIs, databases and system design."
          link="/roadmaps/full-stack"
        />

        <Roles
          title="DevOps Engineer"
          desc="CI/CD, Docker, Kubernetes, Cloud and monitoring."
          link="/roadmaps/devops"
        />

        <Roles
          title="Cloud Engineer"
          desc="AWS, GCP, Azure, architecture and cost optimisation."
          link="/roadmaps/cloud"
        />
      </div>
    </section>
  );
}
