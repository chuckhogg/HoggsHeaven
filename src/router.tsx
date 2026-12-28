import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({ routeTree, defaultErrorComponent: AppErrorComponent });
}

// Redeploy marker: changes client chunk file names so cached 404s on the previous names are bypassed.
if (typeof globalThis !== "undefined") (globalThis as Record<string, unknown>).__hhClientRevision = 3;
