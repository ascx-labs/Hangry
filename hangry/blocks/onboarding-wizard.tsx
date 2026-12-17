"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Progress } from "@/hangry/components/progress";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const titles = ["What’s your name?", "Name your workspace", "Review your details", "All done"];
export const OnboardingWizard = memo(function OnboardingWizard({
  onFinish,
}: Readonly<{ onFinish?: (profile: { name: string; team: string }) => Promise<void> }>) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [team, setTeam] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const reduced = useReducedMotion();
  return (
    <Card className="max-w-lg">
      <Progress
        label={"Step " + Math.min(step + 1, 3) + " of 3"}
        value={Math.min(100, (100 * (step + 1)) / 3)}
      />
      <motion.div
        key={step}
        initial={reduced ? false : { opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h2 className="mb-4 typography-section-title">{titles[step]}</h2>
        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (step < 2) {
              setStep(step + 1);
              return;
            }
            setBusy(true);
            try {
              await onFinish?.({ name, team });
              setStep(3);
            } catch {
              setError("Unable to finish setup.");
            } finally {
              setBusy(false);
            }
          }}
        >
          {step === 0 && (
            <Input
              value={name}
              required
              pattern=".*\S.*"
              autoComplete="name"
              aria-label="Your name"
              placeholder="Full name"
              onChange={(e) => setName(e.target.value)}
            />
          )}
          {step === 1 && (
            <Input
              value={team}
              required
              pattern=".*\S.*"
              aria-label="Workspace name"
              placeholder="Workspace name"
              onChange={(e) => setTeam(e.target.value)}
            />
          )}
          {step === 2 && (
            <p className="typography-body wrap-anywhere">
              {name} · {team}
            </p>
          )}
          {step === 3 ? (
            <>
              <output>
                {onFinish ? "Your workspace is ready." : "Preview finished. No data was saved."}
              </output>
              <Button onClick={() => setStep(0)}>Start again</Button>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                disabled={!step || busy}
                variant="secondary"
                onClick={() => {
                  setError("");
                  setStep(step - 1);
                }}
              >
                Back
              </Button>
              <Button type="submit" disabled={busy}>
                {step === 2 ? "Finish" : "Continue"}
              </Button>
            </div>
          )}
          <output className="typography-caption">{error}</output>
        </form>
      </motion.div>
    </Card>
  );
});
