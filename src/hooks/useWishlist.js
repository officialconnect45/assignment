"use client";

import { useSyncExternalStore } from "react";

// Saved packages live in localStorage, so hearts stay red after a refresh.
const STORAGE_KEY = "tourkatha-wishlist";
const CHANGE_EVENT = "wishlist-change";

const readSaved = () => localStorage.getItem(STORAGE_KEY) ?? "[]";

function subscribe(onChange) {
  window.addEventListener(CHANGE_EVENT, onChange); // this tab
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export default function useWishlist(slug) {
  // The server has no localStorage, so it renders an empty list.
  const saved = JSON.parse(useSyncExternalStore(subscribe, readSaved, () => "[]"));
  const isSaved = saved.includes(slug);

  const toggle = () => {
    const next = isSaved ? saved.filter((item) => item !== slug) : [...saved, slug];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { isSaved, toggle };
}
