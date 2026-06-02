"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { voiceChat } from "@/lib/api";
import Navbar from "@/components/Navbar";

export default function VoicePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState("Press the mic and speak");
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [intent, setIntent] = useState("");
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null,
  );

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = async () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        await sendAudio(blob);
        stream.getTracks().forEach((t) => t.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setStatus("Recording... press again to stop");
    } catch {
      setStatus("Microphone access denied");
    }
  };

  const stopRecording = () => {
    mediaRecorder?.stop();
    setIsRecording(false);
    setStatus("Processing...");
  };

  const sendAudio = async (blob: Blob) => {
    try {
      const formData = new FormData();
      formData.append("audio", blob, "recording.webm");
      // Phone comes from cookie/JWT — no need to pass it manually

      const { data } = await voiceChat(formData);

      setTranscript(data.transcript);
      setIntent(data.intent);
      setResponse(data.message);
      setStatus("Done! Press mic to speak again");

      // Speak response
      window.speechSynthesis.cancel();
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(data.message);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }, 100);
    } catch {
      setStatus("Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-md mx-auto px-6 py-16 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-2">Voice Banking 🎙️</h2>
        <p className="text-gray-400 text-sm mb-12 text-center">
          Speak naturally — try "check my balance" or "send 2000 naira to Emeka"
        </p>

        {/* Mic Button */}
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`w-28 h-28 rounded-full text-4xl flex items-center justify-center transition-all shadow-lg mb-6 ${
            isRecording
              ? "bg-red-500 animate-pulse scale-110"
              : "bg-green-400 hover:bg-green-300 hover:scale-105"
          }`}
        >
          {isRecording ? "⏹️" : "🎙️"}
        </button>

        <p className="text-gray-400 text-sm mb-10">{status}</p>

        {/* Response */}
        {transcript && (
          <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">You said</p>
              <p className="text-sm text-gray-300">{transcript}</p>
            </div>
            {intent && (
              <span className="self-start bg-green-900 text-green-400 text-xs px-3 py-1 rounded-full">
                {intent}
              </span>
            )}
            {response && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Response</p>
                <p className="text-white font-medium">{response}</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
