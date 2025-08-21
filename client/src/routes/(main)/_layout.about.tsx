import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(main)/_layout/about")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/(main)/About"!</div>;
}
