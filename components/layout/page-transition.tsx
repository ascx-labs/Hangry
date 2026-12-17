"use client";

import { memo, useRef, useLayoutEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAnimate, useReducedMotion } from "motion/react";

const PageTransition = memo(function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  const previous = useRef(path);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = path;
    if (from !== "/" || path !== "/components" || reduced || document.hidden) return;
    const animation = animate(
      scope.current,
      { y: ["100vh", "0vh"] },
      {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    );
    return () => animation.cancel();
  }, [animate, path, reduced, scope]);

  return (
    <div ref={scope} className="flex min-h-0 w-full flex-1 flex-col">
      {children}
    </div>
  );
});

export default PageTransition;
