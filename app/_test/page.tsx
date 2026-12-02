import Link from "next/link";

export default function Contact() {
    return (
      <>
      <h1>Test Next js</h1>
      <Link href="/about">Go to about page</Link>
      <Link href="/contact/10"> Go to a specific user</Link>
      </>
    );
  }
  