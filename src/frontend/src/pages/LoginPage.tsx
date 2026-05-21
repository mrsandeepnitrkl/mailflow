import { createActor } from "@/backend";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import type { Theme } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  RefreshCw,
  Shield,
  Zap,
} from "lucide-react";
import { useState } from "react";

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "glassmorphism", label: "Glass" },
  { value: "material", label: "Material" },
  { value: "minimal", label: "Minimal" },
];

const FEATURES = [
  {
    icon: Mail,
    title: "Smart Inbox",
    desc: "AI-powered email organization and spam filtering",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "2FA, audit logs, and role-based access control",
  },
  {
    icon: Zap,
    title: "Instant Search",
    desc: "Full-text search across all your emails instantly",
  },
];

function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  ocid,
  disabled,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ocid: string;
  disabled?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        data-ocid={ocid}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder ?? "Password"}
        className="w-full px-4 py-2.5 pr-10 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={() => setShow((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  );
}

export default function LoginPage() {
  const { login, changePassword, isLoading } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const { actor: forgotActor } = useActor(createActor);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Force change password modal
  const [showChangePw, setShowChangePw] = useState(false);
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [changePwError, setChangePwError] = useState("");
  const [changingPw, setChangingPw] = useState(false);
  // keep old pw for the changePassword call (need current pw)
  const [currentPwForChange, setCurrentPwForChange] = useState("");

  // Forgot password modal
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotReason, setForgotReason] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotError, setForgotError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError("Email and password are required.");
      return;
    }
    setLoginError("");
    setSubmitting(true);
    try {
      const result = await login(email.trim(), password);
      if (result.mustChangePassword) {
        setCurrentPwForChange(password);
        setShowChangePw(true);
      } else {
        navigate({ to: "/mail/$folder", params: { folder: "inbox" } });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed";
      if (msg.toLowerCase().includes("locked")) {
        setLoginError("Your account is locked. Contact your administrator.");
      } else if (
        msg.toLowerCase().includes("too many") ||
        msg.toLowerCase().includes("attempts")
      ) {
        setLoginError("Too many failed attempts. Please try again later.");
      } else {
        setLoginError("Invalid email or password.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleForcedPasswordChange(e: React.FormEvent) {
    e.preventDefault();
    if (!newPw || newPw.length < 8) {
      setChangePwError("Password must be at least 8 characters.");
      return;
    }
    if (newPw !== confirmPw) {
      setChangePwError("Passwords do not match.");
      return;
    }
    setChangePwError("");
    setChangingPw(true);
    try {
      await changePassword(currentPwForChange, newPw);
      setShowChangePw(false);
      navigate({ to: "/mail/$folder", params: { folder: "inbox" } });
    } catch (err) {
      setChangePwError(
        err instanceof Error ? err.message : "Failed to change password.",
      );
    } finally {
      setChangingPw(false);
    }
  }

  async function handleForgotSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotError("Email address is required.");
      return;
    }
    if (!forgotReason.trim()) {
      setForgotError("Please provide a reason for the reset request.");
      return;
    }
    setForgotError("");
    setForgotSubmitting(true);
    try {
      const result = await forgotActor!.requestPasswordReset(
        forgotEmail.trim(),
        forgotReason.trim(),
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      setForgotSent(true);
    } catch (err) {
      setForgotError(
        err instanceof Error ? err.message : "Failed to submit request.",
      );
    } finally {
      setForgotSubmitting(false);
    }
  }

  function closeForgot() {
    setShowForgot(false);
    setForgotEmail("");
    setForgotReason("");
    setForgotSent(false);
    setForgotError("");
  }

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      data-ocid="login.page"
    >
      {/* Left hero panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-primary px-12 py-10 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full border-4 border-primary-foreground" />
          <div className="absolute bottom-32 right-10 w-40 h-40 rounded-full border-4 border-primary-foreground" />
          <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-xl bg-primary-foreground/20 rotate-45" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-primary-foreground/20">
              <Mail size={22} className="text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-2xl">MailFlow</span>
          </div>
        </div>
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="font-display font-bold text-4xl xl:text-5xl leading-tight mb-4">
              Professional email for your team
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Powerful webmail with AI features, admin controls, and 5 stunning
              themes.
            </p>
          </div>
          <div className="space-y-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-foreground/15 shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{f.title}</p>
                    <p className="text-primary-foreground/70 text-xs">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative z-10">
          <img
            src="/assets/generated/mailflow-hero.dim_800x500.jpg"
            alt="MailFlow interface preview"
            className="rounded-2xl w-full object-cover opacity-80 shadow-elevated"
            style={{ maxHeight: 220 }}
          />
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-primary">
            <Mail size={22} className="text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-2xl text-foreground">
            MailFlow
          </span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="font-display font-bold text-3xl text-foreground mb-2">
              Welcome back
            </h2>
            <p className="text-muted-foreground text-sm">
              Sign in to your MailFlow account
            </p>
          </div>

          {/* Login card */}
          <form
            onSubmit={handleLogin}
            className="bg-card border border-border rounded-2xl p-6 shadow-elevated space-y-4"
            data-ocid="login.form"
          >
            {loginError && (
              <div
                data-ocid="login.error_state"
                className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/30 px-3 py-2.5 text-sm text-destructive"
              >
                <Shield size={14} className="shrink-0" />
                {loginError}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="login-email"
                className="text-xs font-medium text-foreground"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="login-email"
                  type="email"
                  data-ocid="login.email_input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting || isLoading}
                  placeholder="you@mailflow.com"
                  autoComplete="email"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="text-xs font-medium text-foreground"
              >
                Password
              </label>
              <PasswordInput
                id="login-password"
                value={password}
                onChange={setPassword}
                ocid="login.password_input"
                disabled={submitting || isLoading}
                placeholder="Your password"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                data-ocid="login.forgot_password_button"
                onClick={() => {
                  setShowForgot(true);
                  setForgotEmail(email);
                }}
                className="text-xs text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              data-ocid="login.submit_button"
              disabled={submitting || isLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-smooth"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  Sign in
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">
                  Secured with MailFlow
                </span>
              </div>
            </div>
          </form>

          {/* Theme picker */}
          <div className="mt-6">
            <p className="text-xs text-muted-foreground text-center mb-3">
              Choose your theme
            </p>
            <div className="flex items-center justify-center gap-2">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  data-ocid={`login.theme_${t.value}`}
                  onClick={() => setTheme(t.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 ${
                    theme === t.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>

      {/* ─── Force Change Password Modal ─── */}
      {showChangePw && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          data-ocid="login.change_password_dialog"
        >
          <div className="bg-card border border-border rounded-2xl shadow-elevated w-full max-w-sm p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                <Lock size={20} className="text-amber-600" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-foreground">
                  Change Your Password
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Required on first login — choose a new secure password.
                </p>
              </div>
            </div>

            <form onSubmit={handleForcedPasswordChange} className="space-y-4">
              {changePwError && (
                <div
                  data-ocid="login.change_password_error_state"
                  className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2"
                >
                  {changePwError}
                </div>
              )}
              <div className="space-y-1.5">
                <label
                  htmlFor="new-pw"
                  className="text-xs font-medium text-foreground"
                >
                  New password
                </label>
                <PasswordInput
                  id="new-pw"
                  value={newPw}
                  onChange={setNewPw}
                  ocid="login.new_password_input"
                  placeholder="Minimum 8 characters"
                  disabled={changingPw}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="confirm-pw"
                  className="text-xs font-medium text-foreground"
                >
                  Confirm password
                </label>
                <PasswordInput
                  id="confirm-pw"
                  value={confirmPw}
                  onChange={setConfirmPw}
                  ocid="login.confirm_password_input"
                  placeholder="Repeat new password"
                  disabled={changingPw}
                />
              </div>
              <button
                type="submit"
                data-ocid="login.change_password_submit_button"
                disabled={changingPw || !newPw || !confirmPw}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-smooth"
              >
                {changingPw ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                    Saving…
                  </>
                ) : (
                  "Set new password"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ─── Forgot Password Modal ─── */}
      {showForgot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          data-ocid="login.forgot_password_dialog"
        >
          <div className="bg-card border border-border rounded-2xl shadow-elevated w-full max-w-sm p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <RefreshCw size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground">
                    Request Password Reset
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Your admin will review and approve the reset.
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-ocid="login.forgot_password_close_button"
                onClick={closeForgot}
                className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {forgotSent ? (
              <div
                data-ocid="login.forgot_password_success_state"
                className="flex flex-col items-center gap-3 py-4 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
                  <Shield size={22} className="text-green-600" />
                </div>
                <p className="font-semibold text-foreground">
                  Request submitted
                </p>
                <p className="text-sm text-muted-foreground">
                  Your admin will review your request and contact you with a
                  temporary password.
                </p>
                <button
                  type="button"
                  data-ocid="login.forgot_password_done_button"
                  onClick={closeForgot}
                  className="mt-2 px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-smooth"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {forgotError && (
                  <div
                    data-ocid="login.forgot_password_error_state"
                    className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2"
                  >
                    {forgotError}
                  </div>
                )}
                <div className="space-y-1.5">
                  <label
                    htmlFor="forgot-email"
                    className="text-xs font-medium text-foreground"
                  >
                    Your email address
                  </label>
                  <div className="relative">
                    <Mail
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      id="forgot-email"
                      type="email"
                      data-ocid="login.forgot_email_input"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      disabled={forgotSubmitting}
                      placeholder="you@mailflow.com"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="forgot-reason"
                    className="text-xs font-medium text-foreground"
                  >
                    Reason / identity note
                  </label>
                  <textarea
                    id="forgot-reason"
                    data-ocid="login.forgot_reason_textarea"
                    value={forgotReason}
                    onChange={(e) => setForgotReason(e.target.value)}
                    disabled={forgotSubmitting}
                    rows={3}
                    placeholder="Describe how your admin can verify your identity (e.g. employee ID, department…)"
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none disabled:opacity-60"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    data-ocid="login.forgot_password_cancel_button"
                    onClick={closeForgot}
                    className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-muted transition-smooth"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    data-ocid="login.forgot_password_submit_button"
                    disabled={
                      forgotSubmitting ||
                      !forgotEmail.trim() ||
                      !forgotReason.trim()
                    }
                    className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-smooth"
                  >
                    {forgotSubmitting ? "Submitting…" : "Submit request"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
