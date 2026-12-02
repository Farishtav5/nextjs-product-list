import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Contact-us page",
    description: "This page tells us all about contact page"
}

// With cacheComponents on, `params` is runtime data (the id is only known per request).
// So the page itself is NOT async: it renders a static shell, and only the part that
// awaits params sits inside <Suspense> and streams in at request time.
export default function ContactIdPage({ params }: PageProps<"/contact/[id]">) {
    return (
      <Suspense fallback={<h1>Loading contact...</h1>}>
        <ContactDetails params={params} />
      </Suspense>
    );
  }

async function ContactDetails({ params }: { params: PageProps<"/contact/[id]">["params"] }) {
    const {id} = await params;
    return (
      <>
      <h1>About a particular contact {id} </h1>
      </>
    );
  }
