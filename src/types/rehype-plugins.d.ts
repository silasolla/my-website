declare module './plugins/rehype-link-card-assets.mjs' {
  import type { Root } from 'hast';
  export function rehypeLinkCardAssets(): (tree: Root) => Promise<void>;
}

declare module './plugins/rehype-external-links.mjs' {
  import type { Root } from 'hast';
  export function rehypeExternalLinks(): (tree: Root) => void;
}

declare module './plugins/remark-image-url.mjs' {
  import type { Root } from 'mdast';
  export function remarkImageUrl(): (tree: Root) => void;
}
