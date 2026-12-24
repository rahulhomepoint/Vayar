"use client"

import { useFormStatus } from "react-dom"
import { Eye, EyeOff } from "lucide-react"
import { setProductHidden } from "@/app/admin/actions"
import IconAction from "@/components/admin/icon-action"
import type { Product } from "@/lib/catalogue"

function Submit({ product: { name, hidden } }: { product: Product }) {
  const { pending } = useFormStatus()
  return (
    <IconAction
      submit
      loading={pending}
      color={hidden ? "error" : "default"}
      tip={hidden ? "Hidden. Show on website" : "Shown. Hide from website"}
      label={hidden ? `Show ${name} on website` : `Hide ${name} from website`}
    >
      {hidden ? <EyeOff size={19} /> : <Eye size={19} />}
    </IconAction>
  )
}

// Eye button that shows or hides a product on the website.
export default function VisibilityButton({ product }: { product: Product }) {
  return (
    <form action={setProductHidden}>
      <input type="hidden" name="id" value={product.id} />
      <input type="hidden" name="hidden" value={product.hidden ? "0" : "1"} />
      <Submit product={product} />
    </form>
  )
}
