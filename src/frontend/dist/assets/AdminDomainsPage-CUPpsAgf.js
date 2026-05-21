import { j as jsxRuntimeExports, B as Button, al as Globe, am as Settings } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Capmyccs.js";
import { P as Plus } from "./plus-DNGHnWrW.js";
import { C as CircleCheckBig } from "./circle-check-big-B6N3dDSX.js";
import { C as CircleX } from "./circle-x-4cy1MIgk.js";
const MOCK_DOMAINS = [
  {
    id: "1",
    domain: "company.org",
    isDefault: true,
    verified: true,
    mx: true,
    spf: true,
    dkim: true,
    dmarc: true,
    userCount: 120
  },
  {
    id: "2",
    domain: "mail.company.org",
    isDefault: false,
    verified: true,
    mx: true,
    spf: true,
    dkim: false,
    dmarc: false,
    userCount: 45
  },
  {
    id: "3",
    domain: "college.edu",
    isDefault: false,
    verified: false,
    mx: false,
    spf: false,
    dkim: false,
    dmarc: false,
    userCount: 0
  }
];
function StatusCheck({ ok }) {
  return ok ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 16, className: "text-green-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 16, className: "text-destructive" });
}
function AdminDomainsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_domains.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Domain Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              MOCK_DOMAINS.length,
              " domains configured"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "admin_domains.add_button", className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
            "Add Domain"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4", children: MOCK_DOMAINS.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": `admin_domains.item.${i + 1}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 18, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: d.domain }),
                  d.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs", children: "Default" }),
                  !d.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs", children: "Unverified" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  d.userCount,
                  " users on this domain"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
                "data-ocid": `admin_domains.settings_button.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 14 }),
                  "Configure"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
            { label: "MX Records", ok: d.mx },
            { label: "SPF", ok: d.spf },
            { label: "DKIM", ok: d.dkim },
            { label: "DMARC", ok: d.dmarc }
          ].map((rec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusCheck, { ok: rec.ok }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: rec.ok ? "text-foreground" : "text-muted-foreground",
                    children: rec.label
                  }
                )
              ]
            },
            rec.label
          )) }) })
        ] }, d.id)) })
      ]
    }
  );
}
export {
  AdminDomainsPage as default
};
