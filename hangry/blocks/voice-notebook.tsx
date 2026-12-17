"use client";
import { memo, useRef, useState, useEffect } from "react";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { AudioPlayer } from "@/hangry/components/audio-player";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Mic, Square, Circle, Download } from "lucide-react";
type Session = {
  recorder: MediaRecorder;
  stream: MediaStream;
  timer: number;
  context?: AudioContext;
};
const empty = Array.from({ length: 48 }, (_, key) => ({ key, height: 0.04 }));
function extension(type: string) {
  if (type.includes("mp4")) return "m4a";
  if (type.includes("ogg")) return "ogg";
  return "webm";
}
function release(active: Session | null) {
  if (!active) return;
  clearInterval(active.timer);
  const { recorder, stream } = active;
  recorder.onstop = null;
  recorder.onerror = null;
  recorder.ondataavailable = null;
  if (recorder.state !== "inactive") recorder.stop();
  stream.getTracks().forEach((t) => t.stop());
  void active.context?.close();
}
function meter(active: Session) {
  try {
    const context = new AudioContext();
    active.context = context;
    const analyser = context.createAnalyser();
    context.createMediaStreamSource(active.stream).connect(analyser);
    analyser.fftSize = 512;
    const values = new Float32Array(512);
    return () => {
      analyser.getFloatTimeDomainData(values);
      return Math.min(
        1,
        Math.max(
          0.04,
          Math.sqrt(values.reduce((total, x) => total + x * x, 0) / values.length) * 5,
        ),
      );
    };
  } catch {
    return () => 0.04;
  }
}
function useVoiceRecorder() {
  const [status, setStatus] = useState("Ready");
  const [elapsed, setElapsed] = useState(0);
  const [levels, setLevels] = useState(empty);
  const [message, setMessage] = useState("Recordings stay in this tab.");
  const [clip, setClip] = useState<{ url: string; ext: string }>();
  const session = useRef<Session | null>(null);
  const ticket = useRef(0);
  const reduced = useReducedMotion();
  const recording = status === "Recording";
  const pending = status === "Requesting";
  useEffect(
    () => () => {
      ticket.current++;
      release(session.current);
    },
    [],
  );
  useEffect(
    () => () => {
      if (clip) URL.revokeObjectURL(clip.url);
    },
    [clip],
  );
  function discard() {
    setClip(undefined);
    setElapsed(0);
    setLevels(empty);
    setStatus("Ready");
    setMessage("Recording discarded.");
  }
  function cancel() {
    ticket.current++;
    setStatus("Ready");
    setMessage("Recording cancelled.");
  }
  function stop() {
    const active = session.current;
    if (!active || active.recorder.state === "inactive") return;
    setStatus("Saving");
    active.recorder.stop();
    clearInterval(active.timer);
    active.stream.getTracks().forEach((track) => track.stop());
  }
  function fail() {
    release(session.current);
    session.current = null;
    setStatus("Ready");
    setMessage("Can’t record. Check microphone access and browser support.");
  }
  function finish(active: Session, parts: Blob[]) {
    if (session.current !== active) return;
    release(active);
    session.current = null;
    const type = parts[0]?.type || active.recorder.mimeType;
    const blob = new Blob(parts, { type });
    if (!blob.size) {
      setStatus("Ready");
      setMessage("No audio captured. Try again.");
      return;
    }
    setClip({ url: URL.createObjectURL(blob), ext: extension(type) });
    setStatus("Saved");
    setMessage("Download the take before you leave this page.");
  }
  function begin(stream: MediaStream) {
    const recorder = new MediaRecorder(stream);
    const active: Session = { stream, recorder, timer: 0 };
    session.current = active;
    const parts: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size) parts.push(e.data);
    };
    recorder.onstop = () => finish(active, parts);
    recorder.onerror = fail;
    const level = meter(active);
    recorder.start();
    setElapsed(0);
    setLevels(empty);
    setStatus("Recording");
    setMessage("Microphone on. Stops automatically after five minutes.");
    const startTime = performance.now();
    active.timer = window.setInterval(
      () => {
        const seconds = Math.min(300, Math.floor((performance.now() - startTime) / 1000));
        setElapsed(seconds);
        const height = level();
        setLevels((old) =>
          old.map(({ key }, i) => ({ key, height: old[i + 1]?.height ?? height })),
        );
        if (seconds === 300) stop();
      },
      reduced ? 500 : 100,
    );
  }
  async function start() {
    if (status === "Saving" || pending || recording) return;
    const id = ++ticket.current;
    setStatus("Requesting");
    setMessage("Waiting for microphone permission…");
    let stream: MediaStream | undefined;
    try {
      if (typeof MediaRecorder === "undefined") throw new Error("Unsupported");
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (id !== ticket.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      begin(stream);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      if (id === ticket.current) fail();
    }
  }
  return {
    status,
    elapsed,
    levels,
    message,
    clip,
    reduced,
    recording,
    pending,
    discard,
    cancel,
    stop,
    start,
  };
}
export const VoiceNotebook = memo(function VoiceNotebook() {
  const {
    status,
    elapsed,
    levels,
    message,
    clip,
    reduced,
    recording,
    pending,
    discard,
    cancel,
    stop,
    start,
  } = useVoiceRecorder();
  return (
    <Card className="w-full max-w-md">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="typography-section-title">Voice notebook</h2>
          <Mic size={18} />
        </div>
        <div className="grid min-w-0 gap-3 rounded-xl bg-zinc-950 p-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-2">
              <span
                className={"size-2 rounded-full " + (recording ? "bg-red-500" : "bg-zinc-500")}
              />
              {status}
            </span>
            <span>05:00 MAX</span>
          </div>
          <div aria-hidden className="flex h-24 items-center gap-0.5">
            {levels.map(({ key, height }) => (
              <motion.span
                key={key}
                className="h-full flex-1 rounded-full bg-lime-400"
                animate={{ scaleY: height }}
                transition={{ duration: reduced ? 0 : 0.09 }}
              />
            ))}
          </div>
          <span role="timer" className="text-center font-mono text-4xl tracking-tight">
            {String(Math.floor(elapsed / 60)).padStart(2, "0")}:
            {String(elapsed % 60).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {recording ? (
            <Button onClick={stop}>
              <Square size={15} />
              Stop
            </Button>
          ) : (
            <Button disabled={pending || status === "Saving"} onClick={start}>
              <Circle size={14} className="fill-red-500 text-red-500" />
              {clip ? "Record again" : "Record"}
            </Button>
          )}
          {pending ? (
            <Button variant="outline" onClick={cancel}>
              Cancel
            </Button>
          ) : null}
          {clip && !recording && !pending && status !== "Saving" ? (
            <Button variant="outline" onClick={discard}>
              Discard
            </Button>
          ) : null}
        </div>
        {clip && !recording && !pending && status !== "Saving" ? (
          <>
            <AudioPlayer title="Latest take" src={clip.url} />
            <Button variant="outline" href={clip.url} download={"voice-note." + clip.ext}>
              <Download size={16} />
              Download take
            </Button>
          </>
        ) : null}
        <output className="text-center typography-caption">{message}</output>
      </div>
    </Card>
  );
});
