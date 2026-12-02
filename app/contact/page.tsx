import Link from "next/link";

export default function Contact() {
    return (
      <>
      <h1>Contact Next js</h1>
      <Link href="/about">Go to about page</Link>
      <a href="/contact/10"> Go to user</a>
      </>
    );
  }
  