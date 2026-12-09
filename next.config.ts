import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/index.html",
        permanent: true,
      },
      {
        source: "/:appSlug(speakanything|mysolarsupervisor)",
        destination: "/:appSlug.html",
        permanent: true,
      },
      {
        source: "/:appSlug(speakanything|mysolarsupervisor)/private_policy",
        destination: "/:appSlug/private_policy.html",
        permanent: true,
      },
      {
        source: "/:appSlug(speakanything|mysolarsupervisor)/refund_policy",
        destination: "/:appSlug/refund_policy.html",
        permanent: true,
      },
      {
        source: "/:appSlug(speakanything|mysolarsupervisor)/terms_and_conditions",
        destination: "/:appSlug/terms_and_conditions.html",
        permanent: true,
      },
      {
        source: "/apps/:slug(speakanything|mysolarsupervisor)",
        destination: "/apps/:slug.html",
        permanent: true,
      },
      {
        source: "/apps/:slug(speakanything|mysolarsupervisor)/privacy-policy",
        destination: "/apps/:slug/privacy-policy.html",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/index.html",
          destination: "/",
        },
        {
          source: "/:appSlug(speakanything|mysolarsupervisor).html",
          destination: "/:appSlug",
        },
        {
          source: "/:appSlug(speakanything|mysolarsupervisor)/private_policy.html",
          destination: "/:appSlug/private_policy",
        },
        {
          source: "/:appSlug(speakanything|mysolarsupervisor)/refund_policy.html",
          destination: "/:appSlug/refund_policy",
        },
        {
          source: "/:appSlug(speakanything|mysolarsupervisor)/terms_and_conditions.html",
          destination: "/:appSlug/terms_and_conditions",
        },
        {
          source: "/apps/:slug(speakanything|mysolarsupervisor).html",
          destination: "/apps/:slug",
        },
        {
          source: "/apps/:slug(speakanything|mysolarsupervisor)/privacy-policy.html",
          destination: "/apps/:slug/privacy-policy",
        },
      ],
    };
  },
};

export default nextConfig;
