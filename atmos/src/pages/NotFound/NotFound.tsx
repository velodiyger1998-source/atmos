import { Link } from "react-router";
import { CloudOff, ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <CloudOff size={80} className="mb-6 text-blue-400" />

      <h1 className="text-8xl font-bold text-blue-500">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-white">Page not found</h2>

      <p className="mt-3 text-slate-400">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-8 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-500"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>
    </section>
  );
}

export default NotFound;
