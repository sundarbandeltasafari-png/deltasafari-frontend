"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_FALLBACK_IMAGE = "/assets/images/noimage.jpg";

function isInvalidImageSrc(rawSrc) {
  if (!rawSrc) return true;
  const trimmed = rawSrc.trim();
  if (!trimmed) return true;
  if (trimmed === "null" || trimmed === "undefined") return true;
  if (/\/(null|undefined)(\?.*)?$/i.test(trimmed)) return true;
  return false;
}

function applyFallback(img) {
  if (!img || img.tagName !== "IMG") return;
  const currentSrc = img.getAttribute("src") || "";
  if (
    img.dataset.fallbackApplied === "true" ||
    currentSrc.includes("noimage.jpg")
  ) {
    return;
  }
  img.dataset.fallbackApplied = "true";
  img.removeAttribute("srcset");
  img.src = DEFAULT_FALLBACK_IMAGE;
}

function checkImageElement(img) {
  if (!img || img.tagName !== "IMG") return;
  const rawSrc = img.getAttribute("src");
  if (isInvalidImageSrc(rawSrc)) {
    applyFallback(img);
    return;
  }
  if (img.complete && img.naturalWidth === 0) {
    applyFallback(img);
  }
}

export default function GlobalImageFallback() {
  const pathname = usePathname();

  useEffect(() => {
    const handleImageError = (event) => {
      const target = event?.target;
      if (target && target.tagName === "IMG") {
        applyFallback(target);
      }
    };

    // Capture phase catches non-bubbling <img> error events globally
    window.addEventListener("error", handleImageError, true);

    // Check any images already rendered / broken before hydration
    document.querySelectorAll("img").forEach(checkImageElement);

    // Watch for newly mounted or updated <img> nodes with invalid/broken src
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes" && mutation.target.tagName === "IMG") {
          const img = mutation.target;
          const newSrc = img.getAttribute("src") || "";
          if (!newSrc.includes("noimage.jpg")) {
            delete img.dataset.fallbackApplied;
          }
          checkImageElement(img);
        } else if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType !== 1) return;
            if (node.tagName === "IMG") {
              checkImageElement(node);
            } else if (typeof node.querySelectorAll === "function") {
              node.querySelectorAll("img").forEach(checkImageElement);
            }
          });
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"],
    });

    return () => {
      window.removeEventListener("error", handleImageError, true);
      observer.disconnect();
    };
  }, []);

  // Re-scan images after client-side route transitions
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll("img").forEach(checkImageElement);
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
