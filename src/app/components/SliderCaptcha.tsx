import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Check, ArrowRight } from "lucide-react";

// A dependency-free "slide to verify" challenge used in place of a third-party
// captcha. It gates the forms against casual and manual spam and reads as a
// first-class part of the UI. It is intentionally a *client-side* check: real,
// server-verified bot protection comes from the hidden honeypot field that
// each form sends to Web3Forms. See the forms' submit handlers.
//
// The control is fully keyboard- and touch-accessible: it exposes an ARIA
// slider, responds to arrow / Home / End keys, and completes when dragged or
// nudged to the far right.

export type SliderCaptchaHandle = { reset: () => void };

type Props = {
  /** Fired once with a sentinel token when the visitor completes the slide. */
  onVerify: (token: string) => void;
  /** Kept for drop-in parity with the previous captcha; never fires here. */
  onExpire?: () => void;
  /** Kept for drop-in parity with the previous captcha; never fires here. */
  onUnavailable?: () => void;
  className?: string;
};

const HANDLE = 44; // px — handle width/height, matches the track height
const COMPLETE_RATIO = 0.985; // how close to the end counts as "done"

export const SliderCaptcha = forwardRef<SliderCaptchaHandle, Props>(
  function SliderCaptcha({ onVerify, className }, ref) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [maxX, setMaxX] = useState(0); // furthest-right handle offset in px
    const [x, setX] = useState(0); // current handle offset in px
    const [verified, setVerified] = useState(false);
    const [dragging, setDragging] = useState(false);

    const verifiedRef = useRef(false);
    verifiedRef.current = verified;
    const onVerifyRef = useRef(onVerify);
    onVerifyRef.current = onVerify;

    // Measure the usable travel (track width minus the handle), and keep it in
    // sync when the form column is resized.
    useLayoutEffect(() => {
      const el = trackRef.current;
      if (!el) return;
      const measure = () => setMaxX(Math.max(0, el.clientWidth - HANDLE));
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    // If the track shrinks below where the handle sits, clamp it back in.
    useEffect(() => {
      setX((prev) => (verifiedRef.current ? maxX : Math.min(prev, maxX)));
    }, [maxX]);

    useImperativeHandle(
      ref,
      () => ({
        reset() {
          setVerified(false);
          setDragging(false);
          setX(0);
        },
      }),
      []
    );

    const complete = useCallback(() => {
      setVerified(true);
      setDragging(false);
      setX(maxX);
      onVerifyRef.current("slider-verified");
    }, [maxX]);

    const moveTo = useCallback(
      (clientX: number) => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const next = Math.min(Math.max(clientX - rect.left - HANDLE / 2, 0), maxX);
        setX(next);
        if (maxX > 0 && next >= maxX * COMPLETE_RATIO) complete();
      },
      [maxX, complete]
    );

    const onPointerDown = (e: React.PointerEvent) => {
      if (verified) return;
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      setDragging(true);
      moveTo(e.clientX);
    };

    const onPointerMove = (e: React.PointerEvent) => {
      if (!dragging || verified) return;
      moveTo(e.clientX);
    };

    const endDrag = () => {
      if (verified) return;
      setDragging(false);
      setX(0); // snap back if they let go before the end
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (verified) return;
      const step = Math.max(maxX / 10, 8);
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setX((p) => {
          const n = Math.min(p + step, maxX);
          if (maxX > 0 && n >= maxX * COMPLETE_RATIO) complete();
          return n;
        });
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setX((p) => Math.max(p - step, 0));
      } else if (e.key === "Home") {
        e.preventDefault();
        setX(0);
      } else if (e.key === "End" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        complete();
      }
    };

    const pct = maxX > 0 ? Math.round((x / maxX) * 100) : 0;

    return (
      <div className={className}>
        <div
          ref={trackRef}
          className="relative w-full select-none rounded-xl border border-white/10 bg-white/[0.04] overflow-hidden"
          style={{ height: HANDLE }}
        >
          {/* Filled trail */}
          <div
            className={`absolute inset-y-0 left-0 ${
              verified ? "bg-[#c7a468]/25" : "bg-[#c7a468]/15"
            }`}
            style={{
              width: x + HANDLE,
              transition: dragging ? "none" : "width 220ms ease, background-color 200ms ease",
            }}
          />

          {/* Instruction / success label */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-12 text-center text-sm"
            aria-hidden="true"
          >
            <span
              className={verified ? "text-[#e6d0a1] font-medium" : "text-[#9aa3b2]"}
              style={{ opacity: verified ? 1 : Math.max(0, 1 - pct / 70) }}
            >
              {verified ? "Access secured" : "Slide right to secure your access"}
            </span>
          </div>

          {/* Handle */}
          <button
            type="button"
            role="slider"
            aria-label="Slide right to verify you are human"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={verified ? 100 : pct}
            aria-valuetext={verified ? "Verified" : `${pct}% — slide to the right to verify`}
            disabled={verified}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            className={`absolute top-0 left-0 flex items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#c7a468] ${
              verified
                ? "bg-[#c7a468] text-[#0A0F1A] cursor-default"
                : "bg-[#141B2B] text-[#e6d0a1] border border-white/15 cursor-grab active:cursor-grabbing"
            }`}
            style={{
              width: HANDLE,
              height: HANDLE,
              transform: `translateX(${x}px)`,
              transition: dragging ? "none" : "transform 220ms ease, background-color 200ms ease",
              touchAction: "none",
            }}
          >
            {verified ? <Check size={18} strokeWidth={3} /> : <ArrowRight size={18} />}
          </button>
        </div>

        {/* Screen-reader status */}
        <p className="sr-only" aria-live="polite">
          {verified ? "Verification complete." : ""}
        </p>
      </div>
    );
  }
);
