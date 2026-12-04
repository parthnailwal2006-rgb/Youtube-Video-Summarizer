import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import VideoInput from "./components/VideoInput";
import ProcessingStatus from "./components/ProcessingStatus";
import ErrorBanner from "./components/ErrorBanner";
import EmptyState from "./components/EmptyState";
import VideoPlayer from "./components/VideoPlayer";
import SummaryPanel from "./components/SummaryPanel";
import ChatPanel from "./components/ChatPanel";
import {
  askQuestion,
  checkHealth,
  processVideo,
} from "./services/api";

function extractVideoId(url) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function App() {
  // Backend Status
  const [backendOnline, setBackendOnline] = useState(false);

  // Active Video
  const [activeVideo, setActiveVideo] = useState(null);
  const playerRef = useRef(null);

  // Processing
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);

  // Chat
  const [messages, setMessages] = useState([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Error & Mobile Tabs
  const [error, setError] = useState("");
  const [mobileTab, setMobileTab] = useState("summary");

  // Check backend health on mount
  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        await checkHealth();
        if (mounted) setBackendOnline(true);
      } catch {
        if (mounted) setBackendOnline(false);
      }
    }

    init();
    return () => {
      mounted = false;
    };
  }, []);

  // Process & summarize a YouTube video
  const handleProcessUrl = async (url) => {
    if (isProcessing) return;

    setError("");
    const videoId = extractVideoId(url);
    if (!videoId) {
      setError("Please enter a valid YouTube video URL.");
      return;
    }

    setIsProcessing(true);
    setProcessingStage(0);
    setActiveVideo(null);
    setMessages([]);

    // Advance UI stage indicators while the synchronous API call runs
    const t1 = setTimeout(() => setProcessingStage(1), 600);
    const t2 = setTimeout(() => setProcessingStage(2), 2000);
    const t3 = setTimeout(() => setProcessingStage(3), 5000);

    try {
      const data = await processVideo(url);

      setBackendOnline(true);
      setActiveVideo({
        videoId: data.video_id,
        sourceUrl: data.source_url,
        summary: data.summary,
        chunkCount: data.chunk_count,
        cached: data.cached,
      });
      setMobileTab("summary");
    } catch (err) {
      setError(err.message || "Something went wrong while processing the video.");
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      setIsProcessing(false);
    }
  };

  // Ask a question about the active video
  const handleSendMessage = async (question) => {
    if (!question.trim() || isChatLoading || !activeVideo?.videoId) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: question.trim(),
    };

    const historyPayload = messages.slice(-12).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setIsChatLoading(true);
    setError("");

    try {
      const data = await askQuestion(
        activeVideo.videoId,
        question.trim(),
        historyPayload
      );

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.answer,
        sources: data.sources || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message || "Failed to generate an answer. Please try again.");
    } finally {
      setIsChatLoading(false);
    }
  };

  // Seek video to clicked timestamp
  const handleTimestampClick = (seconds) => {
    playerRef.current?.seekTo(seconds);
  };

  // Reset to start a new video
  const handleNewVideo = () => {
    setActiveVideo(null);
    setMessages([]);
    setError("");
    setMobileTab("summary");
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-50">
      <Navbar
        backendOnline={backendOnline}
        showNewVideo={Boolean(activeVideo)}
        onNewVideo={handleNewVideo}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 p-4 lg:p-6">
        <ErrorBanner message={error} onDismiss={() => setError("")} />

        <div className="mb-6">
          <VideoInput onSubmit={handleProcessUrl} isProcessing={isProcessing} />
        </div>

        {isProcessing && (
          <ProcessingStatus
            isProcessing={isProcessing}
            currentStage={processingStage}
          />
        )}

        {!activeVideo && !isProcessing && <EmptyState />}

        {activeVideo && !isProcessing && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <VideoPlayer
                ref={playerRef}
                videoId={activeVideo.videoId}
              />

              <div className="grid grid-cols-2 rounded-lg bg-zinc-900 p-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTab("summary")}
                  className={`rounded-md py-2 text-sm font-medium transition-colors ${
                    mobileTab === "summary"
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Summary
                </button>

                <button
                  type="button"
                  onClick={() => setMobileTab("chat")}
                  className={`rounded-md py-2 text-sm font-medium transition-colors ${
                    mobileTab === "chat"
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Q&A Chat
                </button>
              </div>

              <div className={mobileTab === "summary" ? "block lg:block" : "hidden lg:block"}>
                <SummaryPanel
                  summary={activeVideo.summary}
                  cached={activeVideo.cached}
                />
              </div>

              <div className={mobileTab === "chat" ? "block lg:hidden" : "hidden"}>
                <ChatPanel
                  messages={messages}
                  isLoading={isChatLoading}
                  onSendMessage={handleSendMessage}
                  onTimestampClick={handleTimestampClick}
                />
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <ChatPanel
                messages={messages}
                isLoading={isChatLoading}
                onSendMessage={handleSendMessage}
                onTimestampClick={handleTimestampClick}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
