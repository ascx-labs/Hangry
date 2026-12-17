"use client";

import { memo, useState } from "react";
import { TagInput } from "@/hangry/components/tag-input";

export const TagInputDemo = memo(function TagInputDemo() {
  const [tags, setTags] = useState(["Design", "React", "Motion"]);
  return (
    <form className="w-full max-w-sm" onSubmit={(event) => event.preventDefault()}>
      <TagInput name="topics" label="Topics" value={tags} onValueChange={setTags} />
    </form>
  );
});
