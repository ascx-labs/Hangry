import { memo, type ComponentProps } from "react";
import { FolderOpen } from "lucide-react";
import { Button } from "@/hangry/components/button";

type EmptyStateProps = Omit<ComponentProps<"section">, "title"> & {
  title?: string;
  description?: string;
  action?: { href: string; label: string };
};

export const EmptyState = memo(function EmptyState({
  title = "No projects yet",
  description = "Create a project to keep your work in one place.",
  action,
  className = "",
  children,
  ...props
}: EmptyStateProps = {}) {
  return (
    <section
      {...props}
      className={`grid w-full justify-items-center rounded-md border border-dashed border-border px-5 py-10 text-center sm:py-14 ${className}`}
    >
      <div className="grid size-12 place-items-center rounded-md bg-muted text-muted-foreground">
        <FolderOpen size={24} aria-hidden="true" />
      </div>
      <h2 className="mt-5 typography-section-title">{title}</h2>
      <p className="mt-2 max-w-md typography-body">{description}</p>
      {action && (
        <Button className="mt-6" href={action.href}>
          {action.label}
        </Button>
      )}
      {children}
    </section>
  );
});
