import { startTransition, useActionState, type FormEvent } from "react"
import { sendMessage, type MessageKind, type MessageState } from "@/app/(site)/actions"

// For the forms that email the shop. `state` is a new object after every try.
export function useMessageForm(kind: MessageKind) {
  const [state, action, pending] = useActionState(
    (previous: MessageState, data: FormData) => sendMessage(kind, previous, data),
    null,
  )
  return {
    state,
    pending,
    sent: state !== null && "sent" in state,
    error: state && "error" in state ? state.error : null,
    onSubmit(e: FormEvent<HTMLFormElement>) {
      // Not the form's `action`: React would clear the fields when the server returns an error.
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      if (!pending) startTransition(() => action(data))
    },
  }
}
