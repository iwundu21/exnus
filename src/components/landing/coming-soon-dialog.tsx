
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Rocket } from "lucide-react";

export function ComingSoonDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-white">
            <Rocket className="h-6 w-6 text-primary" />
            Coming Soon!
          </DialogTitle>
          <DialogDescription className="text-primary-paragraph-text pt-2">
            This feature is currently under development. Stay tuned for exciting updates as we build the future of decentralized collaboration.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="w-full h-40 bg-card-background rounded-lg border border-border flex items-center justify-center">
            <p className="text-muted-secondary-text">Diagram placeholder</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
