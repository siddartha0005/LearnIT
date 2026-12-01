import { useState } from "react";
import { DEMO_ADMIN_EMAIL, DEMO_MEMBER_EMAIL, useLearning } from "../LearningContext";

export default function Login() {
  const { signIn } = useLearning();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const signedIn = await signIn(email, password);
      if (!signedIn) setError("Incorrect email or password.");
    } catch (signInError) {
      setError(`Could not sign in: ${signInError.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="login-brand">🎓 LearnIT</div>
        <h1>Welcome to LearnIT</h1>
        <p className="subtitle">Sign in to continue learning.</p>
        <label className="field-label" htmlFor="login-email">Email address</label>
        <input
          id="login-email"
          className="form-input"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <label className="field-label" htmlFor="login-password">Password</label>
        <input
          id="login-password"
          className="form-input"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="primary-btn login-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
        <p className="demo-notice">
          <strong>Demo accounts</strong><br />
          Admin: {DEMO_ADMIN_EMAIL} / <code>admin1234</code><br />
          Member: {DEMO_MEMBER_EMAIL} / <code>member1234</code>
        </p>
        <p className="meta login-registration">
          New member? Enter your email and a password to create a local demo account.
          Passwords and roles are stored only in this browser; this is not secure authentication.
        </p>
      </form>
    </div>
  );
}
