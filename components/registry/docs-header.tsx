import { memo } from "react";
import { getRegistryItem } from "@/lib/registry";
import InstallActions from "./install-actions";

const DocsHeader = memo(function DocsHeader({
  name,
  title: titleOverride,
  showTitleDescription = false,
  showActions = true,
}: {
  name: string;
  title?: string;
  showTitleDescription?: boolean;
  showActions?: boolean;
}) {
  const item = getRegistryItem(name);
  if (!item || (!showActions && !showTitleDescription)) return null;
  const title = titleOverride ?? item.title;
  return (
    <header className="max-w-7xl!">
      {showActions && (
        <div data-preview-actions className="flex justify-end">
          <InstallActions name={name} />
        </div>
      )}
      {showTitleDescription && <h1 className="mb-8 typography-page-title text-4xl">{title}</h1>}
    </header>
  );
});

export default DocsHeader;
