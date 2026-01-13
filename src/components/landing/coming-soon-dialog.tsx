
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Lock, Rocket, Vote } from "lucide-react";

export function ComingSoonDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-white">
            <Rocket className="h-6 w-6 text-primary" />
            Under Construction!
          </DialogTitle>
          <DialogDescription className="text-primary-paragraph-text pt-2">
            Key protocol features like decentralized governance and token staking are on the way. Stay tuned for exciting updates!
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="w-full h-40 bg-card-background rounded-lg border border-border flex flex-col items-center justify-center gap-6 p-4">
              <div className="flex items-center gap-4 w-full">
                <div className="bg-card p-3 rounded-full border border-border">
                  <Vote className="w-6 h-6 text-purple-accent"/>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Protocol Governance</h4>
                  <p className="text-sm text-muted-secondary-text">A robust on-chain voting system is coming.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 w-full">
                <div className="bg-card p-3 rounded-full border border-border">
                  <Lock className="w-6 h-6 text-teal-accent"/>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Staking & Yield</h4>
                  <p className="text-sm text-muted-secondary-text">Earn rewards by securing the network.</p>
                </div>
              </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
