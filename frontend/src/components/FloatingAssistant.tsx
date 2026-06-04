import { type MouseEvent as ReactMouseEvent, useEffect, useMemo, useRef, useState } from "react";

import { askQuestion } from "../api";
import type { AskResponse } from "../types";

type AnswerMode = "30 sec" | "2 min" | "Deep answer" | "Follow-ups";

const modeLabels: AnswerMode[] = ["30 sec", "2 min", "Deep answer", "Follow-ups"];

interface Position {
  x: number;
  y: number;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<ArrayLike<SpeechRecognitionResultItem>>;
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export function FloatingAssistant() {
  const isDesktopOverlay = Boolean(window.overlayApi);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AskResponse | null>(null);
  const [mode, setMode] = useState<AnswerMode>("30 sec");
  const [minimized, setMinimized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const dragOffset = useRef<Position>({ x: 0, y: 0 });
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (isDesktopOverlay) {
      return;
    }

    const width = minimized ? 340 : 420;
    setPosition({
      x: Math.max(window.innerWidth - width - 28, 12),
      y: Math.max(window.innerHeight - 520, 24),
    });
  }, [isDesktopOverlay, minimized]);

  useEffect(() => {
    const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceSupported(false);
      return;
    }

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .join(" ")
        .trim();
      setQuery(transcript);
    };
    recognition.onerror = () => {
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setVoiceSupported(true);

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (query.trim().length < 2) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const data = await askQuestion(query);
        if (active) {
          setResult(data);
        }
      } catch {
        if (active) {
          setResult(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 180);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    if (isDesktopOverlay) {
      return;
    }

    function handleMove(event: globalThis.MouseEvent) {
      if (!dragging) {
        return;
      }

      setPosition({
        x: Math.min(Math.max(event.clientX - dragOffset.current.x, 8), window.innerWidth - 320),
        y: Math.min(Math.max(event.clientY - dragOffset.current.y, 8), window.innerHeight - 120),
      });
    }

    function handleUp() {
      setDragging(false);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [dragging, isDesktopOverlay]);

  const display = useMemo(() => {
    if (!result) {
      return "Speak or type your interview question and the popup will return the closest stored answer instantly.";
    }
    if (mode === "30 sec") {
      return result.short_answer;
    }
    if (mode === "2 min") {
      return result.medium_answer;
    }
    if (mode === "Deep answer") {
      return result.deep_answer;
    }
    return result.follow_up_questions.join("\n");
  }, [mode, result]);

  function handlePointerDown(event: ReactMouseEvent<HTMLDivElement>) {
    if (isDesktopOverlay) {
      return;
    }

    const bounds = popupRef.current?.getBoundingClientRect();
    if (!bounds) {
      return;
    }

    dragOffset.current = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
    setDragging(true);
  }

  function toggleListening() {
    const recognition = recognitionRef.current;
    if (!recognition) {
      return;
    }

    if (listening) {
      recognition.stop();
      setListening(false);
      return;
    }

    recognition.start();
    setListening(true);
  }

  return (
    <div
      ref={popupRef}
      className={isDesktopOverlay ? "h-full w-full animate-floatIn" : "fixed z-50 animate-floatIn"}
      style={
        isDesktopOverlay ? undefined : { left: position.x, top: position.y, width: minimized ? 340 : 420 }
      }
    >
      <div className="glass h-full overflow-hidden rounded-[28px] border border-glow/20 shadow-neon">
        <div
          onMouseDown={handlePointerDown}
          className={`flex items-center justify-between border-b border-line/80 px-4 py-3 ${
            isDesktopOverlay ? "drag-region" : "cursor-move"
          }`}
        >
          <div className="text-sm font-medium text-ink">Interview Copilot</div>
          <div className="no-drag flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMinimized((current) => !current)}
              className="rounded-full border border-line px-3 py-1 text-xs text-muted transition hover:border-glow/40 hover:text-ink"
            >
              {minimized ? "Expand" : "Collapse"}
            </button>
            {isDesktopOverlay ? (
              <button
                type="button"
                onClick={() => window.overlayApi?.minimizeWindow()}
                className="rounded-full border border-line px-3 py-1 text-xs text-muted transition hover:border-glow/40 hover:text-ink"
              >
                Hide
              </button>
            ) : null}
          </div>
        </div>

        {!minimized && (
          <div className="flex h-[calc(100%-57px)] flex-col p-4">
            <label className="no-drag flex items-center gap-3 rounded-2xl border border-line bg-black/20 px-3 py-3">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-glow">Mic</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ask the copilot..."
                className="w-full border-none bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={toggleListening}
                disabled={!voiceSupported}
                className={`rounded-full border px-3 py-2 text-xs uppercase tracking-[0.22em] transition ${
                  listening
                    ? "border-glow/40 bg-glow/10 text-glow"
                    : "border-line text-muted hover:border-glow/30 hover:text-ink"
                } ${!voiceSupported ? "cursor-not-allowed opacity-50" : ""}`}
              >
                {listening ? "Stop" : "Voice"}
              </button>
            </label>

            <div className="mt-2 text-xs text-muted">
              {voiceSupported
                ? listening
                  ? "Listening for your question..."
                  : "Tap Voice and speak your question."
                : "Voice input is available in supported browsers such as Chrome or Edge."}
            </div>

            <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-3xl border border-line/80 bg-black/20 p-4">
              <h3 className="text-lg font-semibold text-ink">{result?.matched_question ?? "Waiting for your prompt"}</h3>

              <div className="scrollbar mt-4 min-h-0 flex-1 overflow-y-auto whitespace-pre-line pr-2 text-sm leading-6 text-ink/90">
                {loading ? "Searching..." : display}
              </div>

              {result?.suggestions.length ? (
                <div className="mt-4 rounded-2xl border border-amber-300/15 bg-amber-200/5 p-3">
                  <div className="text-xs uppercase tracking-[0.24em] text-amber-100">Suggestions</div>
                  <div className="mt-2 space-y-2">
                    {result.suggestions.map((suggestion) => (
                      <button
                        key={suggestion.id}
                        type="button"
                        onClick={() => setQuery(suggestion.question)}
                        className="block w-full rounded-xl border border-line px-3 py-2 text-left text-sm text-muted transition hover:border-glow/30 hover:text-ink"
                      >
                        {suggestion.question}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="no-drag mt-4 grid grid-cols-2 gap-2">
              {modeLabels.map((label) => {
                const active = mode === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setMode(label)}
                    className={`rounded-2xl border px-3 py-3 text-sm transition ${
                      active
                        ? "border-glow/35 bg-glow/10 text-ink"
                        : "border-line bg-white/[0.02] text-muted hover:border-glow/20 hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
