/**
 * Opens external Markdown/MDX links in a new tab and adds the rel values
 * required for that behavior.
 */
export const rehypeExternalLinks = () => tree => {
  const visit = node => {
    if (!node.children) return;

    for (const child of node.children) {
      if (
        child.type === "element" &&
        child.tagName === "a" &&
        typeof child.properties?.href === "string"
      ) {
        const href = child.properties.href;
        const isExternal =
          href.startsWith("http://") ||
          href.startsWith("https://") ||
          href.startsWith("//");

        if (isExternal) {
          child.properties.target = "_blank";

          const existingRel = Array.isArray(child.properties.rel)
            ? child.properties.rel
            : typeof child.properties.rel === "string"
              ? child.properties.rel.split(/\s+/)
              : [];
          const rel = new Set(existingRel);
          rel.add("noopener");
          rel.add("noreferrer");
          child.properties.rel = [...rel];
        }
      }

      visit(child);
    }
  };

  visit(tree);
};
