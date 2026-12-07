"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { urlFor, type GaleriaSanity } from "@/lib/sanity";
import { formatDateLong } from "@/lib/utils";

const RED = "#B22222";

interface GaleriaProps {
  galerias: GaleriaSanity[];
}

export default function Galeria({ galerias }: GaleriaProps) {
  const [albumIdx, setAlbumIdx] = useState<number | null>(null);
  const [lb, setLb] = useState<number | null>(null);

  const album = albumIdx != null ? galerias[albumIdx] : null;
  const fotos = album?.fotos ?? [];

  useEffect(() => {
    if (lb == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowLeft") setLb((i) => (i! - 1 + fotos.length) % fotos.length);
      if (e.key === "ArrowRight") setLb((i) => (i! + 1) % fotos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lb, fotos.length]);

  if (galerias.length === 0) {
    return (
      <p className="text-sm text-center py-10" style={{ color: "var(--color-anchor)" }}>
        Em breve novos álbuns de fotos.
      </p>
    );
  }

  // ── Grade de álbuns ──
  if (album == null) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galerias.map((g, i) => {
          const cover = g.fotos?.[0];
          const url = cover ? urlFor(cover).width(560).height(374).fit("crop").url() : null;
          return (
            <button
              key={g._id}
              onClick={() => setAlbumIdx(i)}
              className="group text-left card-hover block overflow-hidden w-full"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-luxury)",
              }}
            >
              <div className="relative" style={{ aspectRatio: "3/2", backgroundColor: "#eef2f6" }}>
                {url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={url}
                    alt={cover?.alt || g.titulo}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                <span
                  className="absolute top-2.5 right-2.5 text-xs font-semibold text-white px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(10,22,40,0.72)" }}
                >
                  {g.fotos?.length ?? 0} fotos
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display font-bold text-base leading-snug transition-colors duration-200 group-hover:text-[#B22222]" style={{ color: "var(--color-ink)" }}>
                  {g.titulo}
                </h3>
                {g.data && (
                  <p className="text-xs mt-1" style={{ color: "var(--color-anchor)" }}>
                    {formatDateLong(g.data)}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // ── Fotos do álbum ──
  return (
    <div>
      <button
        onClick={() => setAlbumIdx(null)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold mb-5 transition-opacity hover:opacity-70"
        style={{ color: RED }}
      >
        <ArrowLeft className="w-4 h-4" /> Voltar aos álbuns
      </button>
      <h2 className="font-display font-bold text-xl" style={{ color: "var(--color-ink)" }}>
        {album.titulo}
      </h2>
      {album.data && (
        <p className="text-sm mb-7" style={{ color: "var(--color-anchor)" }}>
          {formatDateLong(album.data)}
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {fotos.map((f, j) => {
          const url = urlFor(f).width(520).height(520).fit("crop").url();
          return (
            <button
              key={f._key || j}
              onClick={() => setLb(j)}
              className="relative overflow-hidden group"
              style={{ aspectRatio: "1", borderRadius: "10px", backgroundColor: "#eef2f6" }}
              aria-label={f.legenda || `Foto ${j + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={f.alt || album.titulo}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              {f.legenda && (
                <span
                  className="absolute left-0 right-0 bottom-0 px-2.5 pt-6 pb-2 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.62), transparent)" }}
                >
                  {f.legenda}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Lightbox ── */}
      {lb != null && fotos[lb] && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setLb(null); }}
          className="fixed inset-0 z-50 flex flex-col p-4"
          style={{ background: "rgba(7,12,20,0.93)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Visualização de foto"
        >
          <div className="flex items-center justify-between text-white pb-3 px-1">
            <span className="font-display font-semibold text-sm opacity-85">
              {album.titulo} · {lb + 1}/{fotos.length}
            </span>
            <button
              onClick={() => setLb(null)}
              aria-label="Fechar"
              className="w-9 h-9 grid place-items-center rounded-full"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center gap-3 min-h-0">
            {fotos.length > 1 && (
              <button
                onClick={() => setLb((i) => (i! - 1 + fotos.length) % fotos.length)}
                aria-label="Anterior"
                className="flex-none w-11 h-11 grid place-items-center rounded-full text-white"
                style={{ background: "rgba(255,255,255,0.12)" }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}
            <div className="flex-1 max-w-4xl h-full flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={urlFor(fotos[lb]).width(1600).url()}
                alt={fotos[lb].alt || album.titulo}
                className="max-w-full max-h-full object-contain"
                style={{ borderRadius: "10px", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
              />
            </div>
            {fotos.length > 1 && (
              <button
                onClick={() => setLb((i) => (i! + 1) % fotos.length)}
                aria-label="Próxima"
                className="flex-none w-11 h-11 grid place-items-center rounded-full text-white"
                style={{ background: "rgba(255,255,255,0.12)" }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <div className="text-white text-center text-sm opacity-85 pt-3 pb-1 min-h-[20px]">
            {fotos[lb].legenda || ""}
          </div>

          {fotos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto py-2 justify-center">
              {fotos.map((f, k) => (
                <button
                  key={f._key || k}
                  onClick={() => setLb(k)}
                  aria-label={`Foto ${k + 1}`}
                  className="flex-none overflow-hidden rounded"
                  style={{
                    width: 72,
                    height: 48,
                    opacity: k === lb ? 1 : 0.5,
                    border: k === lb ? `2px solid ${RED}` : "2px solid transparent",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={urlFor(f).width(160).height(108).fit("crop").url()}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
