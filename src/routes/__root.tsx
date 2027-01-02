import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Caeris Homes — Luxury Builders & Architects in Kerala" },
      {
        name: "description",
        content:
          "Top home builders and architectural consultants in Kerala, focused on delivering sustainable, innovative homes through turnkey construction.",
      },
      { property: "og:image", content: "https://caerishomes.com/og-image.jpg" },
    ],
    links: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADE0lEQVR4nM2XP0wTURzHf+fAoGCIRoMYwxnBEIihJAILJqCDKIlOdRFiWybpYBfrorEkLIYBHcRJioku1kUTFZdKIg5ajTWGRqWG0wQlGImx1USW+v1deS13vbtXtTR8krv+3vWX3/u+937vn0KrUPeop0ghD2UyLhSr8ZQWRYlThi5rH7QbKOkoeEh1qdWUpscrFa89LKSSurW49l35m8p3bq+i7rZdVLWxgmphp34u4/lNb7UleplYoB8oFw1EaEmtVVHr1QAqH8UnW/p6m+h4VwM1qltQsoYrj8Y+0a37CQj6hi9FsEHxKhj3OaKMSha0Ne+goKfdsWIruEcGQg91UY6gFyCgLgOzgKCng/rR8n9lfjFNgZEoxDj3hqWAwROtdNrtglUId/OLmQUEXqKqTRV677Q119D+phr8a4R7gEXEZr6gZE2BAB7rYX8nLCM3HyTo2u1XelArNkPMleAhg5C7U0k6f/UJLHsMAhrVrXQ91KMHE7xDS8+gFfOLKZTknPN2UN/RJlQ8DQGz+OKMQcCw/wB6oB5WFq7cFyoimUzwdC1WcE4At/rpxElYWVK/lsl3cRJj7ZxE/0tOgDnxZOM39z6Bd57de61njMwvJyA8dMSQQL7QpGP2ygILZH45AW8iXrzz7HOH8bZHFlgg81ufAj5/TdPhwQgse2SBBTI/SwFM2Xvg0ZibardVwsriPnvPcQqaAxeLrQDzIiRbyUouoL+3GTtgO6wsMWw4vAraUXIBvHxGRo7ppx2BUy+UXABjXg15DxjAgmSVC2YB5sACmZ9BAGNORhZxYWyaos8/opRHFlgg8ysQwMewcWzJZjgneDh4j2BkgQUyvwIBzMH2OsyKTkM+CEReyAILZH6WAhg+nIwP9RSI6PHf0fd6WWCBzM9WAMMzg5NSrA+rl2hZYIHMj+8FcdwLWsgBPqz0YZ3gQ+il8DN8kQcWOPopymsWEICAURTLD19M8EMQEYeIFpjlA63XkporKyB7P5wqmwhUjstpl345RTGH2qB6cH0OrJkQrljB9XxWm6AV/gBcYY93vk/cuAAAAABJRU5ErkJggg==",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        sizes: "any",
        href: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20width%3D%2232%22%20height%3D%2232%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%226%22%20fill%3D%22%2320231f%22%2F%3E%3Cpath%20fill%3D%22none%22%20stroke%3D%22%23f3ce80%22%20stroke-width%3D%224%22%20d%3D%22M23%208A11%2011%200%201%200%2012%2026%22%2F%3E%3Cpath%20fill%3D%22%23fffdf5%22%20d%3D%22M14%2011h4v6h6v-6h4v17h-4v-7h-6v7h-4z%22%2F%3E%3C%2Fsvg%3E",
      },
      { rel: "canonical", href: "https://caerishomes.com" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: "Caeris Homes",
          image: "https://caerishomes.com/og-image.jpg",
          url: "https://caerishomes.com",
          telephone: "+918075931749",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Neduvelil H, Mutholapuram PO",
            addressLocality: "Elanji, Ernakulam",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
          {children}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SmoothScroll>
    </QueryClientProvider>
  );
}
