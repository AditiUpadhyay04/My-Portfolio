import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X, Sparkles } from "lucide-react";

function PortfolioBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([
    "Tell me about CodeBattle",
    "What are Aditi's skills?",
    "Tell me about her experience",
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, suggestions, isLoading]);

  const sendMessage = async (text) => {
    const userMessage = text.trim();

    if (!userMessage || isLoading) return;

    setMessage("");

    // Add user's message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    // Hide old suggestions while AI is responding
    setSuggestions([]);

    setIsLoading(true);

    try {
      const response = await fetch(
        "https://my-portfolio-6n63.onrender.com/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);

      // Add dynamically generated suggestions
      if (Array.isArray(data.suggestions)) {
        setSuggestions(data.suggestions);
      } else {
        setSuggestions([]);
      }
    } catch (error) {
      console.error("Chat Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, I'm unable to respond right now. Please try again later.",
        },
      ]);

      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(message);
  };

  // Render **bold** text
  const renderBold = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }

      return <span key={index}>{part}</span>;
    });
  };

  // Render AI response
  const renderText = (text) => {
    const lines = text.split("\n");

    return lines.map((line, index) => {
      const trimmedLine = line.trim();

      if (!trimmedLine) {
        return <div key={index} className="h-2" />;
      }

      // Headings
      if (trimmedLine.startsWith("### ") || trimmedLine.startsWith("## ")) {
        const heading = trimmedLine
          .replace(/^###\s*/, "")
          .replace(/^##\s*/, "");

        return (
          <p key={index} className="mb-2 mt-3 text-sm font-semibold text-white">
            {renderBold(heading)}
          </p>
        );
      }

      // Bullet points
      if (trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ")) {
        const content = trimmedLine.slice(2);

        return (
          <div key={index} className="flex items-start gap-2 leading-6">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

            <span>{renderBold(content)}</span>
          </div>
        );
      }

      // Numbered points
      if (/^\d+\.\s/.test(trimmedLine)) {
        const match = trimmedLine.match(/^(\d+)\.\s(.*)/);

        return (
          <div key={index} className="flex items-start gap-2 leading-6">
            <span className="font-medium text-violet-400">{match[1]}.</span>

            <span>{renderBold(match[2])}</span>
          </div>
        );
      }

      return (
        <p key={index} className="leading-6">
          {renderBold(line)}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-violet-400/30 bg-black/90 px-5 py-3 text-sm font-medium text-white shadow-2xl shadow-violet-500/10 backdrop-blur-xl transition-colors hover:border-violet-400/60"
        >
          <Sparkles size={17} className="text-violet-400" />
          Ask Aditi
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 25,
              scale: 0.95,
            }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[calc(100%-3rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#09090b]/95 shadow-2xl shadow-black/50 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-400/10">
                  <Bot size={18} className="text-violet-400" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">Ask Aditi</p>

                  <p className="text-xs text-gray-500">Portfolio Assistant</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsOpen(false);
                  setMessages([]);
                  setMessage("");
                }}
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="chat-scrollbar flex-1 overflow-y-auto p-5">
              {/* Initial Welcome */}
              {messages.length === 0 && (
                <div className="rounded-2xl rounded-tl-sm border border-violet-400/10 bg-violet-400/[0.05] p-4">
                  <p className="text-sm leading-6 text-gray-300">
                    Hi! I'm Aditi's portfolio assistant. Ask me about her
                    projects, skills, experience, or coding journey.
                  </p>
                </div>
              )}

              {/* Chat Messages */}
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                        msg.role === "user"
                          ? "rounded-br-sm bg-violet-400 text-black"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-gray-300"
                      }`}
                    >
                      {msg.role === "assistant"
                        ? renderText(msg.text)
                        : msg.text}
                    </div>
                  </motion.div>
                ))}

                {/* Thinking Animation */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{
                            opacity: [0.3, 1, 0.3],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: dot * 0.2,
                          }}
                          className="h-1.5 w-1.5 rounded-full bg-violet-400"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Dynamic Suggestions */}
                {!isLoading && suggestions.length > 0 && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="pt-2"
                  >
                    <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-gray-600">
                      {messages.length === 0
                        ? "Try asking"
                        : "You might also ask"}
                    </p>

                    <div className="flex flex-col gap-2">
                      {suggestions.map((suggestion, index) => (
                        <motion.button
                          key={`${suggestion}-${index}`}
                          initial={{
                            opacity: 0,
                            y: 5,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            duration: 0.25,
                            delay: index * 0.05,
                          }}
                          onClick={() => sendMessage(suggestion)}
                          className="rounded-xl border border-white/10 px-3 py-2.5 text-left text-xs text-gray-400 transition-all hover:border-violet-400/30 hover:bg-violet-400/[0.05] hover:text-gray-200"
                        >
                          {suggestion}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-white/10 p-4">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask something..."
                  disabled={isLoading}
                  className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-gray-600 disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={isLoading || !message.trim()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-400 text-black transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PortfolioBot;
