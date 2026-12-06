import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

import { indexed } from "../indexing.mjs";

export const onRequest = defineRouteMiddleware((context) => {
  if (!indexed(context.url.pathname)) {
    context.locals.starlightRoute.head.push({
      tag: "meta",
      attrs: { name: "robots", content: "noindex" },
    });
  }
});
