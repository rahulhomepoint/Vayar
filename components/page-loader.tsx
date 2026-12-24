"use client"

import { usePageLoading } from "@/hooks/use-page-loading"

// Shows that a clicked link is loading: a bar at the top at once, and a spinner
// if it takes longer (see .page-loader in globals.css). The admin panel has its own.
export default function PageLoader() {
  const loading = usePageLoading()
  return (
    <div role="status" className="page-loader">
      {loading && (
        <>
          <span className="page-loader-bar" />
          <span className="page-loader-spinner" />
          <span className="sr-only">Loading</span>
        </>
      )}
    </div>
  )
}
