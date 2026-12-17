"use client";
import { memo, useRef, useState, useEffect } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { useReducedMotion } from "motion/react";
import { Mic, Square } from "lucide-react";

export const AIVoiceAssistant = memo(function AIVoiceAssistant({
  onClip,
}: Readonly<{ onClip?: (clip: Blob) => Promise<string> }>) {
  const [state, setState] = useState("Ready");
  const [audio, setAudio] = useState("");
  const [level, setLevel] = useState<number[]>(() => Array(25).fill(0));
  const reduced = useReducedMotion();
  const session = useRef<{ stop: () => void } | null>(null);
  const player = useRef<HTMLAudioElement>(null);
  useEffect(
    () => () => {
      session.current?.stop();
      session.current = null;
    },
    [],
  );
  useEffect(
    () => () => {
      if (audio) URL.revokeObjectURL(audio);
    },
    [audio],
  );
  async function record() {
    if (session.current) return;
    setState("Requesting permission");
    let stream: MediaStream | undefined;
    let ctx: AudioContext | undefined;
    let frame = 0;
    const cancel = () => {
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      if (ctx && ctx.state !== "closed") void ctx.close();
      ctx = undefined;
    };
    const run = { stop: cancel };
    session.current = run;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (session.current !== run) {
        cancel();
        return;
      }
      const recorder = new MediaRecorder(stream);
      ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const samples = new Uint8Array(analyser.frequencyBinCount);
      const chunks: Blob[] = [];
      function draw() {
        analyser.getByteFrequencyData(samples);
        setLevel(Array.from(samples.slice(0, 25)));
        frame = requestAnimationFrame(draw);
      }
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = async () => {
        if (session.current !== run) return;
        cancel();
        const clip = new Blob(chunks, { type: recorder.mimeType });
        setAudio(URL.createObjectURL(clip));
        setLevel(Array(25).fill(0));
        setState("Processing");
        try {
          setState(onClip ? await onClip(clip) : "Saved locally for playback.");
        } catch {
          setState("Could not process audio.");
        } finally {
          session.current = null;
        }
      };
      recorder.start();
      run.stop = () => {
        if (recorder.state === "recording") recorder.stop();
        cancel();
      };
      player.current?.pause();
      if (!reduced) draw();
      setState("Recording");
    } catch {
      cancel();
      session.current = null;
      setState("Microphone unavailable. Check permissions and browser support.");
    }
  }
  return (
    <Card className="max-w-md text-center">
      <h2 className="typography-section-title">Voice assistant</h2>
      <div aria-hidden="true" className="flex h-24 items-center justify-center gap-1">
        {level
          .map((value, i) => ({ value, band: i + 1 }))
          .map((b) => (
            <span
              key={b.band}
              className="w-1.5 rounded-full bg-indigo-500"
              style={{ height: 5 + b.value / 3 }}
            />
          ))}
      </div>
      <output className="typography-caption">{state}</output>
      <Button
        disabled={state === "Requesting permission" || state === "Processing"}
        onClick={() => (state === "Recording" ? session.current?.stop() : record())}
      >
        {state === "Recording" ? <Square size={18} /> : <Mic size={18} />}
        {state === "Recording" ? "Stop recording" : "Start recording"}
      </Button>
      {Boolean(audio) && (
        <>
          <audio ref={player} src={audio} />
          <Button
            variant="secondary"
            onClick={() => {
              const el = player.current;
              if (el) {
                el.currentTime = 0;
                void el.play();
              }
            }}
          >
            Play recording
          </Button>
        </>
      )}
    </Card>
  );
});
