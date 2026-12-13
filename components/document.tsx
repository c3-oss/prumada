export function Document({ text, chapter, evidence }: { text: string; chapter: number; evidence: boolean }) {
  const [caption, ...sections] = text.split("\n\n")
  if (evidence && chapter === 0)
    return (
      <figure className="folio">
        <div className="inscription">{sections.at(-1)}</div>
      </figure>
    )
  const laundry = !evidence && chapter === 0
  return (
    <figure className={"folio" + (laundry ? " laundry" : "")}>
      <figcaption>{caption}</figcaption>
      {sections.map((part, i) => {
        const lines = part.split("\n")
        if (lines.length === 1 || !/  |　/.test(part))
          return (
            <div className="inscription" key={i}>
              {part}
            </div>
          )
        return (
          <div key={i} className="ledger">
            {lines.map((line, j) => {
              const fields = line.trim().split(/\s{2,}/)
              return (
                <div key={j}>
                  {fields.map((bit, k) => (
                    <span key={k}>{bit}</span>
                  ))}
                </div>
              )
            })}
          </div>
        )
      })}
    </figure>
  )
}
