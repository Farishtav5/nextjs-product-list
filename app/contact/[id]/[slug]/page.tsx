import type { Metadata } from "next";
import { Suspense } from "react";

export async function generateMetadata({ params }: PageProps<"/contact/[id]/[slug]">): Promise<Metadata> {
  const {slug} = await params;

  return {
    title: `contact page ${slug}`,
    description: `Read blog about: ${slug}`
  }
}

// Same pattern as /contact/[id]: await params inside <Suspense>, not at the page level
export default function ContactIdChild({ params }: PageProps<"/contact/[id]/[slug]">) {
    return (
      <Suspense fallback={<h1>Loading contact...</h1>}>
        <ContactChildDetails params={params} />
      </Suspense>
    );
  }

async function ContactChildDetails({ params }: { params: PageProps<"/contact/[id]/[slug]">["params"] }) {
    const {id, slug} = await params;
    return (
      <>
      <h1>About a particular contact nested {id} {slug}</h1>
      </>
    );
  }
