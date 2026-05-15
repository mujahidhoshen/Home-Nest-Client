import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Button from "../components/ui/Button.jsx";
import InputField from "../components/ui/InputField.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const authImage = "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80";

function validatePassword(password) {
  if (password.length < 6) return "Password must be at least 6 characters long";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter";
  return "";
}

export default function Register() {
  const { user, createAccount, updateUserProfile, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "" });
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [navigate, redirectTo, user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (name === "password") setPasswordError(validatePassword(value));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const error = validatePassword(form.password);
    setPasswordError(error);
    if (error) {
      toast.error(error);
      return;
    }

    setLoading(true);
    try {
      await createAccount(form.email, form.password);
      await updateUserProfile({ displayName: form.name, photoURL: form.photoURL });
      toast.success("Account created successfully");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.message || "Registration failed");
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
      toast.error(error.message || "Google signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-pad">
      <div className="app-container grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="card-hn p-6 md:p-9">
          <p className="text-sm font-extrabold uppercase text-[var(--hn-accent)]">Create profile</p>
          <h1 className="mt-3 text-3xl font-black text-[var(--hn-ink)] md:text-4xl">Start listing and reviewing with confidence.</h1>
          <p className="mt-4 leading-7 text-[var(--hn-muted)]">Your profile powers private property tools, owner attribution, and review history.</p>

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            <InputField id="register-name" name="name" label="Name" value={form.name} onChange={handleChange} required />
            <InputField id="register-email" name="email" label="Email" type="email" value={form.email} onChange={handleChange} required />
            <InputField id="register-photo" name="photoURL" label="Photo URL" type="url" value={form.photoURL} onChange={handleChange} required />
            <InputField
              id="register-password"
              name="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              error={passwordError}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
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
            Already have an account?{" "}
            <Link className="font-extrabold text-[var(--hn-primary)] hover:underline" to="/login">
              Log in
            </Link>
          </p>
        </div>

        <div className="card-hn overflow-hidden">
          <img src={authImage} alt="Premium residential exterior at sunset" className="h-full min-h-72 w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
