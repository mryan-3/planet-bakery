import { giftUrl, type Gift } from "../../lib/gift-link"
import { Action } from "../ui/action"
import { CopyLink } from "./copy-link"

const PreviewBar = ({ gift, onReplay }: { gift: Gift; onReplay: () => void }) => (
  <aside
    aria-label="Preview"
    className="sticky bottom-0 z-50 mt-auto flex flex-col items-center justify-center gap-x-8 gap-y-2 bg-white px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ink wide:flex-row"
  >
    <p className="text-center font-bold wrap-anywhere wide:text-lg">
      {`This is what ${gift.name.trim() || "they"}'ll see.`}
    </p>
    <CopyLink url={giftUrl(gift)} centred>
      <Action quiet onClick={onReplay}>
        Replay
      </Action>
      <Action quiet href="#/box/send">
        Change it
      </Action>
    </CopyLink>
  </aside>
)

export { PreviewBar }
