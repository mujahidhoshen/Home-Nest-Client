import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--hn-line)] bg-[#13241f] text-white">
      <div className="app-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3 text-white no-underline" aria-label="HomeNest home">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-sm font-black text-[var(--hn-primary)]">HN</span>
            <span className="text-2xl font-black">HomeNest</span>
          </Link>
          <p className="mt-5 max-w-md leading-7 text-white/70">
            Premium property discovery for renters, buyers, owners, and teams who want a calmer way to move through real estate decisions.
          </p>
        </div>

        <div>
          <h2 className="text-base font-extrabold">Contact</h2>
          <address className="mt-5 grid gap-3 not-italic text-white/70">
            <a className="transition hover:text-white" href="mailto:hello@homenest.com">
              hello@homenest.com
            </a>
            <a className="transition hover:text-white" href="tel:+15550191009">
              +1 (555) 019-1009
            </a>
            <span>400 Market Street, Suite 18, San Francisco, CA</span>
          </address>
        </div>

        <div>
          <h2 className="text-base font-extrabold">Company</h2>
          <div className="mt-5 grid gap-3 text-white/70">
            <Link className="transition hover:text-white" to="/properties">
              Browse Properties
            </Link>
            <a className="transition hover:text-white" href="#terms">
              Terms & Conditions
            </a>
            <div className="flex items-center gap-3 pt-2" aria-label="Social links">
              <a className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 font-black transition hover:bg-white hover:text-[#13241f]" href="https://x.com" aria-label="HomeNest on X">
                X
              </a>
              <a className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 font-black transition hover:bg-white hover:text-[#13241f]" href="https://linkedin.com" aria-label="HomeNest on LinkedIn">
                in
              </a>
              <a className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 font-black transition hover:bg-white hover:text-[#13241f]" href="https://instagram.com" aria-label="HomeNest on Instagram">
                ig
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="terms" className="border-t border-white/10 py-5">
        <div className="app-container flex flex-col gap-2 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} HomeNest. All rights reserved.</p>
          <p>Terms apply to listing accuracy, owner permissions, and respectful community reviews.</p>
        </div>
      </div>
    </footer>
  );
}
