"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { ModalPaywall } from "./paywalls/modal-paywall"
import { FadePaywall } from "./paywalls/fade-paywall"
import { StickyPaywall } from "./paywalls/sticky-paywall"
import { PricingPaywall } from "./paywalls/pricing-paywall"
import { ArticleDebugPanel, PaywallType } from "./article-debug-panel"

interface ArticleWithPaywallProps {
  isPremium: boolean
  children: React.ReactNode
  // For fade/sticky paywalls, we need to split content
  previewContent?: React.ReactNode
}

function ArticlePaywallContent({ isPremium, children, previewContent }: ArticleWithPaywallProps) {
  const searchParams = useSearchParams()
  const paywallParam = searchParams.get("paywall") as PaywallType | null
  
  // Default to "none" if no paywall param, or use the param value
  const currentPaywall: PaywallType = paywallParam || "none"
  
  // For demo purposes, we show paywalls based on query param
  // In production, you'd check if user is subscribed
  const showPaywall = currentPaywall !== "none"

  return (
    <>
      {/* Modal Paywall */}
      {showPaywall && currentPaywall === "modal" && (
        <ModalPaywall />
      )}

      {/* Article Content */}
      <div className={showPaywall && currentPaywall === "modal" ? "blur-sm pointer-events-none" : ""}>
        {showPaywall && (currentPaywall === "fade" || currentPaywall === "sticky" || currentPaywall === "pricing") ? (
          <>
            {/* Show preview content only */}
            {previewContent}
            
            {/* Paywall */}
            {currentPaywall === "fade" && <FadePaywall />}
            {currentPaywall === "pricing" && <PricingPaywall />}
            {currentPaywall === "sticky" && (
              <>
                <StickyPaywall />
                {/* Add bottom padding for sticky bar */}
                <div className="h-24" />
              </>
            )}
          </>
        ) : (
          // Full content
          children
        )}
      </div>

      {/* Debug Panel */}
      <ArticleDebugPanel currentPaywall={currentPaywall} />
    </>
  )
}

export function ArticleWithPaywall(props: ArticleWithPaywallProps) {
  return (
    <Suspense fallback={<div>{props.children}</div>}>
      <ArticlePaywallContent {...props} />
    </Suspense>
  )
}
