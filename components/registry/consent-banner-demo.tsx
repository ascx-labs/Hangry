"use client";

import { memo, useState } from "react";
import { Button } from "@/hangry/components/button";
import { ConsentBanner } from "@/hangry/components/consent-banner";

export const ConsentBannerDemo = memo(function ConsentBannerDemo() {
  const [result, setResult] = useState<string>();

  return (
    <div className="flex w-full justify-center">
      {result ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <output className="typography-body">{result}</output>
          <Button
            variant="outline"
            onClick={() => setResult(undefined)}
            ref={(button) => button?.focus()}
          >
            Show banner again
          </Button>
        </div>
      ) : (
        <ConsentBanner
          onAccept={() => setResult("Analytics accepted.")}
          onReject={() => setResult("Analytics rejected.")}
          onDismiss={() => setResult("Notice dismissed.")}
        />
      )}
    </div>
  );
});
