import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Globe, Plus, Settings, XCircle } from "lucide-react";

interface Domain {
  id: string;
  domain: string;
  isDefault: boolean;
  verified: boolean;
  mx: boolean;
  spf: boolean;
  dkim: boolean;
  dmarc: boolean;
  userCount: number;
}

const MOCK_DOMAINS: Domain[] = [
  {
    id: "1",
    domain: "company.org",
    isDefault: true,
    verified: true,
    mx: true,
    spf: true,
    dkim: true,
    dmarc: true,
    userCount: 120,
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
    userCount: 45,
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
    userCount: 0,
  },
];

function StatusCheck({ ok }: { ok: boolean }) {
  return ok ? (
    <CheckCircle size={16} className="text-green-600" />
  ) : (
    <XCircle size={16} className="text-destructive" />
  );
}

export default function AdminDomainsPage() {
  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin_domains.page"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Domain Management
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {MOCK_DOMAINS.length} domains configured
          </p>
        </div>
        <Button data-ocid="admin_domains.add_button" className="gap-2">
          <Plus size={16} />
          Add Domain
        </Button>
      </div>

      <div className="grid gap-4">
        {MOCK_DOMAINS.map((d, i) => (
          <Card key={d.id} data-ocid={`admin_domains.item.${i + 1}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Globe size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base">{d.domain}</CardTitle>
                      {d.isDefault && (
                        <Badge className="text-xs">Default</Badge>
                      )}
                      {!d.verified && (
                        <Badge variant="destructive" className="text-xs">
                          Unverified
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {d.userCount} users on this domain
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  data-ocid={`admin_domains.settings_button.${i + 1}`}
                >
                  <Settings size={14} />
                  Configure
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(
                  [
                    { label: "MX Records", ok: d.mx },
                    { label: "SPF", ok: d.spf },
                    { label: "DKIM", ok: d.dkim },
                    { label: "DMARC", ok: d.dmarc },
                  ] as const
                ).map((rec) => (
                  <div
                    key={rec.label}
                    className="flex items-center gap-2 text-sm"
                  >
                    <StatusCheck ok={rec.ok} />
                    <span
                      className={
                        rec.ok ? "text-foreground" : "text-muted-foreground"
                      }
                    >
                      {rec.label}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
