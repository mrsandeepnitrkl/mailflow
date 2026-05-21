import { Button } from "@/components/ui/button";
import { PenSquare } from "lucide-react";
import { useState } from "react";

interface ComposeButtonProps {
  onCompose: () => void;
  collapsed?: boolean;
}

export function ComposeButton({
  onCompose,
  collapsed = false,
}: ComposeButtonProps) {
  const [hovering, setHovering] = useState(false);

  return (
    <Button
      type="button"
      data-ocid="compose.open_modal_button"
      onClick={onCompose}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={`${
        collapsed
          ? "w-12 h-12 rounded-full p-0 justify-center"
          : "w-full justify-start gap-3 rounded-2xl px-4 py-3 h-auto text-sm font-medium"
      } bg-primary text-primary-foreground shadow-elevated hover:shadow-elevated transition-smooth`}
      aria-label="Compose new email"
    >
      <PenSquare
        size={18}
        className={`shrink-0 ${hovering && !collapsed ? "rotate-6 transition-transform" : ""}`}
      />
      {!collapsed && <span>Compose</span>}
    </Button>
  );
}
