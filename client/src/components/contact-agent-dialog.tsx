import { useMutation } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { apiRequest } from "@/lib/queryClient";
import { trackEvent } from "@/lib/analytics";
import type { Agent } from "@shared/schema";

interface ContactAgentDialogProps {
  agent: Agent;
  isOpen: boolean;
  onClose: () => void;
}

export function ContactAgentDialog({ agent, isOpen, onClose }: ContactAgentDialogProps) {
  const trackClickMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/contact-clicks", {
        agentId: agent.id,
      });
      return response.json();
    },
  });

  const handleVisitSite = () => {
    trackClickMutation.mutate();
    trackEvent("contact_agent_click", "engagement", agent.name);
    if (agent.websiteUrl) {
      window.open(agent.websiteUrl, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Want to try {agent.name}?</DialogTitle>
          <DialogDescription className="pt-2">
            Visit their official website to get started with {agent.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-4">
          <p className="text-sm text-muted-foreground">
            {agent.name} is available at{" "}
            <span className="font-medium text-foreground">
              {agent.websiteUrl || "their official website"}
            </span>
          </p>
          <div className="flex gap-2">
            <Button
              onClick={handleVisitSite}
              className="flex-1"
              disabled={!agent.websiteUrl}
              data-testid="button-visit-site"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Visit Site
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              data-testid="button-close-contact"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
