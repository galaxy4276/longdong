"use client";
import { useState, useEffect, useCallback } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ld_favorites");
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      localStorage.setItem("ld_favorites", JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}

export function useVolunteerCount() {
  const [count, setCount] = useState(6);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ld_volunteer_count");
      if (saved) setCount(parseInt(saved));
    } catch {}
  }, []);

  const addCount = useCallback(() => {
    setCount((prev) => {
      const next = prev + 1;
      localStorage.setItem("ld_volunteer_count", String(next));
      return next;
    });
  }, []);

  return { count, addCount };
}

export function useAppliedVolunteers() {
  const [applied, setApplied] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ld_applied_volunteers");
      if (saved) setApplied(JSON.parse(saved));
    } catch {}
  }, []);

  const applyVolunteer = useCallback((id: string) => {
    setApplied((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem("ld_applied_volunteers", JSON.stringify(next));
      return next;
    });
  }, []);

  const isApplied = useCallback(
    (id: string) => applied.includes(id),
    [applied]
  );

  return { applied, applyVolunteer, isApplied };
}
