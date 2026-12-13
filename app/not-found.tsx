import Link from "next/link"

export default function Lost() {
  return (
    <main className="finish">
      <section className="final">
        <h1>404</h1>
        <p>This floor is missing from the plans.</p>
        <Link href="/">Prumada</Link>
      </section>
    </main>
  )
}
