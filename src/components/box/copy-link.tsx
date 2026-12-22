import { useEffect, useState, type ReactNode } from "react"
import { Action } from "../ui/action"

type Result = "copied" | "failed" | null

const canShare = () => typeof navigator.share === "function" && window.matchMedia?.("(pointer: coarse)").matches

const CopyLink = ({ url, centred, children }: { url: string; centred?: boolean; children?: ReactNode }) => {
  const [result, setResult] = useState<Result>(null)

  useEffect(() => {
    if (result !== "copied") return
    const timer = setTimeout(() => setResult(null), 2500)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setResult("copied")
    } catch {
      setResult("failed")
    }
  }
  const share = () => navigator.share({ url }).catch(() => undefined)

  return (
    <div className="flex flex-col gap-2">
      <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${centred ? "justify-center" : ""}`}>
        {canShare() && <Action onClick={share}>Send it</Action>}
        <Action onClick={copy}>{result === "copied" ? "Copied" : "Copy the link"}</Action>
        {children}
      </div>
      <p role="status" className={result === "failed" ? "max-w-120 text-note font-bold" : "sr-only"}>
        {result === "copied" && "Link copied."}
        {result === "failed" && (
          <>
            That didn't copy. Here's the link to copy yourself:{" "}
            <span className="wrap-anywhere select-all">{url}</span>
          </>
        )}
      </p>
    </div>
  )
}

export { CopyLink }
