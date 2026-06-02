"use client";

import { useRouter } from "next/navigation";

export default function FloatingMic() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/voice")}
      className="fixed bottom-8 right-8 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center text-2xl shadow-lg hover:bg-green-300 hover:scale-110 transition-all z-50"
      title="Voice Chat"
    >
      🎙️
    </button>
  );
}
