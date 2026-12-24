// A field visitors never see. Spam programs fill it in, and sendMessage then drops the message.
export default function SpamTrap() {
  return <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
}
