import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#13241f] px-4 text-white">
      <section className="max-w-xl text-center">
        <p className="text-sm font-extrabold uppercase text-[#d4a25f]">404</p>
        <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">This address is not listed.</h1>
        <p className="mt-5 text-lg leading-8 text-white/70">
          The page may have moved, or the property route does not exist in HomeNest.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/">
            Go Home
          </Button>
          <Button as={Link} to="/properties" variant="secondary">
            Browse Properties
          </Button>
        </div>
      </section>
    </main>
  );
}
