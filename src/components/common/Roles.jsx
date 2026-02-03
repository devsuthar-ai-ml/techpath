import { Link } from "react-router-dom";

export default function Roles({ title, desc, link }) {
  return (
    <Link
      to={link}
      className="group block rounded-xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
    >
      <h3 className="text-xl font-semibold mb-2 group-hover:text-white">
        {title}
      </h3>

      <p className="text-muted text-sm">
        {desc}
      </p>
    </Link>
  );
}
