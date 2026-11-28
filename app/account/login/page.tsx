import Link from "next/link"

export default function LoginPage() {
  return (
    <main className="login-page">
      <Link className="wordmark login-wordmark" href="/" aria-label="Good Bird home"><span className="brand-mark">gb</span> good bird</Link>
      <section className="login-card" aria-labelledby="login-title">
        <span className="eyebrow">YOUR GOOD BIRD ACCOUNT</span>
        <h1 id="login-title">Good food starts here.</h1>
        <p>Sign in to keep your orders together and check out faster next time.</p>
        <button className="google-button" disabled aria-describedby="setup-note">
          <span className="google-g" aria-hidden="true">G</span> Continue with Google
        </button>
        <p className="setup-note" id="setup-note">Google sign-in is not connected yet. The account and checkout flow will activate when authentication is configured.</p>
        <div className="login-divider"><span>OR</span></div>
        <label className="email-label" htmlFor="email">Email address</label>
        <input className="email-input" id="email" type="email" placeholder="you@example.com" disabled />
        <button className="email-button" disabled>Continue with email</button>
        <p className="login-legal">By continuing, you agree to our terms and privacy policy.</p>
      </section>
      <Link className="back-link" href="/">← Back to the menu</Link>
    </main>
  )
}
