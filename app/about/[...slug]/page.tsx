import { Suspense } from "react";

// Heading doesn't need params, so it's part of the static shell.
// Only the part that awaits params is inside <Suspense> (required with cacheComponents).
export default function TestSlug({ params }: PageProps<"/about/[...slug]">) {
    return (
      <>
      <h1>About Next js</h1>
      <Suspense fallback={null}>
        <LogParams params={params} />
      </Suspense>
      </>
    );
  }

async function LogParams({ params }: { params: PageProps<"/about/[...slug]">["params"] }) {
    console.log("params", await params); // catch-all: slug is a string[], e.g. /about/a/b → ["a", "b"]
    return null;
}
