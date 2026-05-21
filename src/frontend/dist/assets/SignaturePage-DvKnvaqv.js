import { u as useAuth, d as useActor, r as reactExports, j as jsxRuntimeExports, B as Button, Q as unwrapResult, R as ue, e as createActor } from "./index-BjqLlHHP.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as Separator } from "./separator-DCN4XlBi.js";
import { S as Switch } from "./switch-CFH2XAKt.js";
import "./index-6o4rt6Wd.js";
import "./index-B6ajnR4z.js";
import "./index-Db0_-YJ2.js";
const TOOLBAR_ACTIONS = [
  { label: "B", title: "Bold", cmd: "bold" },
  { label: "I", title: "Italic", cmd: "italic" },
  { label: "U", title: "Underline", cmd: "underline" },
  { label: "S", title: "Strikethrough", cmd: "strikeThrough" },
  { label: "H1", title: "Heading 1", cmd: "formatBlock", value: "h2" },
  { label: "P", title: "Paragraph", cmd: "formatBlock", value: "p" }
];
function SignaturePage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { actor } = useActor(createActor);
  const [signatureEnabled, setSignatureEnabled] = reactExports.useState(
    !!(currentUser == null ? void 0 : currentUser.signature)
  );
  const [saving, setSaving] = reactExports.useState(false);
  function execCmd(cmd, value) {
    document.execCommand(cmd, false, value);
  }
  async function handleSave() {
    if (!actor || !currentUser) return;
    const editor = document.getElementById(
      "sig-editor"
    );
    const html = (editor == null ? void 0 : editor.innerHTML) ?? "";
    setSaving(true);
    try {
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          signature: signatureEnabled ? html : ""
        })
      );
      await refreshUser();
      ue.success("Signature saved");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save signature");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Email Signature" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Personalize the end of your emails" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Enable signature" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Append your signature to all outgoing emails" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          checked: signatureEnabled,
          onCheckedChange: setSignatureEnabled,
          "data-ocid": "signature.enable_toggle"
        }
      )
    ] }),
    signatureEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Signature editor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 p-2 border border-border rounded-t-xl bg-muted/40", children: [
        TOOLBAR_ACTIONS.map(({ label, title, cmd, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            title,
            onMouseDown: (e) => {
              e.preventDefault();
              execCmd(cmd, value);
            },
            className: "px-2.5 py-1 text-xs font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-150 border border-transparent hover:border-border",
            children: label
          },
          title
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-border mx-1 self-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "color",
            title: "Text color",
            onChange: (e) => execCmd("foreColor", e.target.value),
            className: "w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          id: "sig-editor",
          contentEditable: true,
          suppressContentEditableWarning: true,
          "data-ocid": "signature.editor",
          className: "min-h-[120px] p-4 border border-t-0 border-border rounded-b-xl bg-card text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
          ref: (el) => {
            if (el && !el.innerHTML)
              el.innerHTML = (currentUser == null ? void 0 : currentUser.signature) ?? "";
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    signatureEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Preview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/30 p-4 text-sm text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-2", children: "— Your email content above —" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pt-2 border-t border-border",
            dangerouslySetInnerHTML: {
              __html: (currentUser == null ? void 0 : currentUser.signature) || "<em>Your signature will appear here</em>"
            }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSave,
        disabled: saving,
        "data-ocid": "signature.save_button",
        children: saving ? "Saving…" : "Save signature"
      }
    )
  ] });
}
export {
  SignaturePage as default
};
