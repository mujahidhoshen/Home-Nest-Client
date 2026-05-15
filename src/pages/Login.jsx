import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Button from "../components/ui/Button.jsx";
import InputField from "../components/ui/InputField.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const authImage = "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80";

export default function Login() {
  const { user, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [navigate, redirectTo, user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form.email, form.password);
      toast.success("Welcome back to HomeNest");
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);

    try {
      await loginWithGoogle();
      toast.success("Signed in with Google");
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(error.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-pad">
      <div className="app-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="card-hn overflow-hidden">
          <img src={authImage} alt="Modern living room with warm natural light" className="h-full min-h-72 w-full object-cover" />
        </div>

        <div className="card-hn p-6 md:p-9">
          <p className="text-sm font-extrabold uppercase text-[var(--hn-accent)]">Account access</p>
          <h1 className="mt-3 text-3xl font-black text-[var(--hn-ink)] md:text-4xl">Log in to manage your nest.</h1>
          <p className="mt-4 leading-7 text-[var(--hn-muted)]">Continue to protected listings, reviews, saved ownership tools, and property details.</p>

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <InputField id="login-email" name="email" label="Email" type="email" value={form.email} onChange={handleChange} required />
            <InputField id="login-password" name="password" label="Password" type="password" value={form.password} onChange={handleChange} required />
            <Button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Log in"}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-sm font-bold text-[var(--hn-muted)]">
            <span className="h-px flex-1 bg-[var(--hn-line)]" />
            <span>or</span>
            <span className="h-px flex-1 bg-[var(--hn-line)]" />
          </div>

          <Button type="button" variant="secondary" className="w-full" onClick={handleGoogle} disabled={loading}>
            Continue with Google
          </Button>

          <p className="mt-7 text-center text-sm text-[var(--hn-muted)]">
            New to HomeNest?{" "}
            <Link className="font-extrabold text-[var(--hn-primary)] hover:underline" to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
