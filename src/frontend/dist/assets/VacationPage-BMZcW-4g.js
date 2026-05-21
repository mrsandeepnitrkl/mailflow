import { u as useAuth, d as useActor, r as reactExports, j as jsxRuntimeExports, M as TreePalm, H as Input, a4 as Textarea, B as Button, Q as unwrapResult, R as ue, e as createActor } from "./index-BjqLlHHP.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as Separator } from "./separator-DCN4XlBi.js";
import { S as Switch } from "./switch-CFH2XAKt.js";
import "./index-6o4rt6Wd.js";
import "./index-B6ajnR4z.js";
import "./index-Db0_-YJ2.js";
function VacationPage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { actor } = useActor(createActor);
  const [enabled, setEnabled] = reactExports.useState((currentUser == null ? void 0 : currentUser.vacationEnabled) ?? false);
  const [subject, setSubject] = reactExports.useState("Out of office");
  const [body, setBody] = reactExports.useState(
    (currentUser == null ? void 0 : currentUser.vacationMessage) || "Thank you for your email. I'm currently out of the office and will respond when I return."
  );
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  async function handleSave() {
    if (!actor || !currentUser) return;
    setSaving(true);
    try {
      const fullMessage = subject ? `Subject: ${subject}

${body}` : body;
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          vacationEnabled: enabled,
          vacationMessage: fullMessage
        })
      );
      await refreshUser();
      ue.success("Vacation responder saved");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { size: 20, className: "text-amber-600" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Vacation Responder" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Auto-reply to emails while you're away" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Vacation responder" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: enabled ? "Currently active — auto-replies are being sent" : "Currently inactive" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          checked: enabled,
          onCheckedChange: setEnabled,
          "data-ocid": "vacation.enable_toggle"
        }
      )
    ] }),
    enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-700 dark:text-amber-400", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" }),
      "Vacation responder is active"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vacation-subject", children: "Reply subject" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "vacation-subject",
            "data-ocid": "vacation.subject_input",
            value: subject,
            onChange: (e) => setSubject(e.target.value),
            placeholder: "e.g. Out of office: Back on [date]"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vacation-body", children: "Reply message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "vacation-body",
            "data-ocid": "vacation.body_textarea",
            value: body,
            onChange: (e) => setBody(e.target.value),
            rows: 5,
            placeholder: "Write your auto-reply message…"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vacation-start", children: "Start date (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "vacation-start",
              type: "date",
              "data-ocid": "vacation.start_date_input",
              value: startDate,
              onChange: (e) => setStartDate(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vacation-end", children: "End date (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "vacation-end",
              type: "date",
              "data-ocid": "vacation.end_date_input",
              value: endDate,
              onChange: (e) => setEndDate(e.target.value),
              min: startDate
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/30 p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Preview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: subject || "(no subject)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground whitespace-pre-line", children: body })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSave,
        disabled: saving,
        "data-ocid": "vacation.save_button",
        children: saving ? "Saving…" : "Save responder"
      }
    )
  ] });
}
export {
  VacationPage as default
};
