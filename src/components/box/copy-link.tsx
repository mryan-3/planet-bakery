import { useEffect, useState } from "react"
import { Action } from "../ui/action"

type Result = "copied" | "failed" | null

const canShare = () => typeof navigator.share === "function" && window.matchMedia?.("(pointer: coarse)").matches

const CopyLink = ({ url }: { url: string }) => {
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
      <div className="flex flex-wrap gap-3">
        {canShare() && <Action onClick={share}>Send it</Action>}
        <Action onClick={copy}>{result === "copied" ? "Copied" : "Copy the link"}</Action>
      </div>
      <p role="status" className={result === "failed" ? "text-note font-bold" : "sr-only"}>
        {result === "copied" && "Link copied."}
        {result === "failed" && "That didn't copy. Select the link above and copy it yourself."}
      </p>
    </div>
  )
}

export { CopyLink }
