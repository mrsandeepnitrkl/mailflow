import { c as createLucideIcon, u as useAuth, a as useTheme, b as useNavigate, d as useActor, r as reactExports, j as jsxRuntimeExports, S as Shield, e as createActor } from "./index-BjqLlHHP.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import { L as Lock } from "./lock-CJ28BYD8.js";
import { R as RefreshCw } from "./refresh-cw-DXd_KRvI.js";
import { E as EyeOff, a as Eye } from "./eye-CgnfN2uV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "glassmorphism", label: "Glass" },
  { value: "material", label: "Material" },
  { value: "minimal", label: "Minimal" }
];
const FEATURES = [
  {
    icon: Mail,
    title: "Smart Inbox",
    desc: "AI-powered email organization and spam filtering"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "2FA, audit logs, and role-based access control"
  },
  {
    icon: Zap,
    title: "Instant Search",
    desc: "Full-text search across all your emails instantly"
  }
];
function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  ocid,
  disabled
}) {
  const [show, setShow] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        type: show ? "text" : "password",
        "data-ocid": ocid,
        value,
        onChange: (e) => onChange(e.target.value),
        disabled,
        placeholder: placeholder ?? "Password",
        className: "w-full px-4 py-2.5 pr-10 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        tabIndex: -1,
        onClick: () => setShow((s) => !s),
        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
        "aria-label": show ? "Hide password" : "Show password",
        children: show ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
      }
    )
  ] });
}
function LoginPage() {
  const { login, changePassword, isLoading } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const { actor: forgotActor } = useActor(createActor);
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [loginError, setLoginError] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [showChangePw, setShowChangePw] = reactExports.useState(false);
  const [newPw, setNewPw] = reactExports.useState("");
  const [confirmPw, setConfirmPw] = reactExports.useState("");
  const [changePwError, setChangePwError] = reactExports.useState("");
  const [changingPw, setChangingPw] = reactExports.useState(false);
  const [currentPwForChange, setCurrentPwForChange] = reactExports.useState("");
  const [showForgot, setShowForgot] = reactExports.useState(false);
  const [forgotEmail, setForgotEmail] = reactExports.useState("");
  const [forgotReason, setForgotReason] = reactExports.useState("");
  const [forgotSubmitting, setForgotSubmitting] = reactExports.useState(false);
  const [forgotSent, setForgotSent] = reactExports.useState(false);
  const [forgotError, setForgotError] = reactExports.useState("");
  async function handleLogin(e) {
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
      } else if (msg.toLowerCase().includes("too many") || msg.toLowerCase().includes("attempts")) {
        setLoginError("Too many failed attempts. Please try again later.");
      } else {
        setLoginError("Invalid email or password.");
      }
    } finally {
      setSubmitting(false);
    }
  }
  async function handleForcedPasswordChange(e) {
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
        err instanceof Error ? err.message : "Failed to change password."
      );
    } finally {
      setChangingPw(false);
    }
  }
  async function handleForgotSubmit(e) {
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
      const result = await forgotActor.requestPasswordReset(
        forgotEmail.trim(),
        forgotReason.trim()
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      setForgotSent(true);
    } catch (err) {
      setForgotError(
        err instanceof Error ? err.message : "Failed to submit request."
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col lg:flex-row",
      "data-ocid": "login.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex flex-col justify-between w-1/2 bg-primary px-12 py-10 text-primary-foreground relative overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-20 left-20 w-64 h-64 rounded-full border-4 border-primary-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-32 right-10 w-40 h-40 rounded-full border-4 border-primary-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/3 w-20 h-20 rounded-xl bg-primary-foreground/20 rotate-45" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-10 h-10 rounded-2xl bg-primary-foreground/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 22, className: "text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl", children: "MailFlow" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl xl:text-5xl leading-tight mb-4", children: "Professional email for your team" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg", children: "Powerful webmail with AI features, admin controls, and 5 stunning themes." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: FEATURES.map((f) => {
              const Icon = f.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-9 h-9 rounded-xl bg-primary-foreground/15 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: f.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-xs", children: f.desc })
                ] })
              ] }, f.title);
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/mailflow-hero.dim_800x500.jpg",
              alt: "MailFlow interface preview",
              className: "rounded-2xl w-full object-cover opacity-80 shadow-elevated",
              style: { maxHeight: 220 }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex lg:hidden items-center gap-2 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-10 h-10 rounded-2xl bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 22, className: "text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-foreground", children: "MailFlow" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground mb-2", children: "Welcome back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in to your MailFlow account" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleLogin,
                className: "bg-card border border-border rounded-2xl p-6 shadow-elevated space-y-4",
                "data-ocid": "login.form",
                children: [
                  loginError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      "data-ocid": "login.error_state",
                      className: "flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/30 px-3 py-2.5 text-sm text-destructive",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14, className: "shrink-0" }),
                        loginError
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "login-email",
                        className: "text-xs font-medium text-foreground",
                        children: "Email address"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Mail,
                        {
                          size: 15,
                          className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "login-email",
                          type: "email",
                          "data-ocid": "login.email_input",
                          value: email,
                          onChange: (e) => setEmail(e.target.value),
                          disabled: submitting || isLoading,
                          placeholder: "you@mailflow.com",
                          autoComplete: "email",
                          className: "w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "login-password",
                        className: "text-xs font-medium text-foreground",
                        children: "Password"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PasswordInput,
                      {
                        id: "login-password",
                        value: password,
                        onChange: setPassword,
                        ocid: "login.password_input",
                        disabled: submitting || isLoading,
                        placeholder: "Your password"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "login.forgot_password_button",
                      onClick: () => {
                        setShowForgot(true);
                        setForgotEmail(email);
                      },
                      className: "text-xs text-primary hover:underline",
                      children: "Forgot password?"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      "data-ocid": "login.submit_button",
                      disabled: submitting || isLoading,
                      className: "w-full flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-smooth",
                      children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
                        "Signing in…"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { size: 16 }),
                        "Sign in"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border-t border-border" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-card px-2 text-muted-foreground", children: "Secured with MailFlow" }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mb-3", children: "Choose your theme" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-2", children: THEME_OPTIONS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `login.theme_${t.value}`,
                  onClick: () => setTheme(t.value),
                  className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 ${theme === t.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`,
                  children: t.label
                },
                t.value
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "mt-auto pt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            ". Built with love using",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-primary hover:underline",
                children: "caffeine.ai"
              }
            )
          ] }) })
        ] }),
        showChangePw && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4",
            "data-ocid": "login.change_password_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-elevated w-full max-w-sm p-6 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 20, className: "text-amber-600" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Change Your Password" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Required on first login — choose a new secure password." })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleForcedPasswordChange, className: "space-y-4", children: [
                changePwError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": "login.change_password_error_state",
                    className: "text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2",
                    children: changePwError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "new-pw",
                      className: "text-xs font-medium text-foreground",
                      children: "New password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PasswordInput,
                    {
                      id: "new-pw",
                      value: newPw,
                      onChange: setNewPw,
                      ocid: "login.new_password_input",
                      placeholder: "Minimum 8 characters",
                      disabled: changingPw
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "confirm-pw",
                      className: "text-xs font-medium text-foreground",
                      children: "Confirm password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PasswordInput,
                    {
                      id: "confirm-pw",
                      value: confirmPw,
                      onChange: setConfirmPw,
                      ocid: "login.confirm_password_input",
                      placeholder: "Repeat new password",
                      disabled: changingPw
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    "data-ocid": "login.change_password_submit_button",
                    disabled: changingPw || !newPw || !confirmPw,
                    className: "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-smooth",
                    children: changingPw ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
                      "Saving…"
                    ] }) : "Set new password"
                  }
                )
              ] })
            ] })
          }
        ),
        showForgot && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4",
            "data-ocid": "login.forgot_password_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-elevated w-full max-w-sm p-6 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 18, className: "text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Request Password Reset" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Your admin will review and approve the reset." })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "login.forgot_password_close_button",
                    onClick: closeForgot,
                    className: "text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted",
                    "aria-label": "Close",
                    children: "✕"
                  }
                )
              ] }),
              forgotSent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "login.forgot_password_success_state",
                  className: "flex flex-col items-center gap-3 py-4 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 22, className: "text-green-600" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Request submitted" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your admin will review your request and contact you with a temporary password." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "login.forgot_password_done_button",
                        onClick: closeForgot,
                        className: "mt-2 px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-smooth",
                        children: "Done"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleForgotSubmit, className: "space-y-4", children: [
                forgotError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": "login.forgot_password_error_state",
                    className: "text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2",
                    children: forgotError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "forgot-email",
                      className: "text-xs font-medium text-foreground",
                      children: "Your email address"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Mail,
                      {
                        size: 14,
                        className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "forgot-email",
                        type: "email",
                        "data-ocid": "login.forgot_email_input",
                        value: forgotEmail,
                        onChange: (e) => setForgotEmail(e.target.value),
                        disabled: forgotSubmitting,
                        placeholder: "you@mailflow.com",
                        className: "w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "forgot-reason",
                      className: "text-xs font-medium text-foreground",
                      children: "Reason / identity note"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      id: "forgot-reason",
                      "data-ocid": "login.forgot_reason_textarea",
                      value: forgotReason,
                      onChange: (e) => setForgotReason(e.target.value),
                      disabled: forgotSubmitting,
                      rows: 3,
                      placeholder: "Describe how your admin can verify your identity (e.g. employee ID, department…)",
                      className: "w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none disabled:opacity-60"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "login.forgot_password_cancel_button",
                      onClick: closeForgot,
                      className: "flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-muted transition-smooth",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      "data-ocid": "login.forgot_password_submit_button",
                      disabled: forgotSubmitting || !forgotEmail.trim() || !forgotReason.trim(),
                      className: "flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-smooth",
                      children: forgotSubmitting ? "Submitting…" : "Submit request"
                    }
                  )
                ] })
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  LoginPage as default
};
