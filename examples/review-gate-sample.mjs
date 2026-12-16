/**
 * Synthetic review fixture. It is not imported by any application code.
 * A review is eligible only when the exact operation has a verified $0 charge.
 */
export function reviewGate({ additionalChargeUsd, allowanceVerified, alreadyReviewed }) {
  if (!Number.isFinite(additionalChargeUsd) || additionalChargeUsd < 0) {
    return "hold";
  }

  if (allowanceVerified !== true || alreadyReviewed !== false) {
    return "hold";
  }

  return additionalChargeUsd === 0 ? "review" : "hold";
}
