import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";

const formatTime = (date) => {
  if (!date) return "";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "";
  return parsedDate.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

const MessageList = ({ messages, currentUserId, loading, contactName }) => {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  return (
    <div
      aria-live="polite"
      className="min-h-0 flex-1 overflow-y-auto px-5 py-8 sm:px-8"
      ref={listRef}
    >
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-end">
        {loading ? (
          <p className="py-8 text-center text-sm text-slate-400">Loading conversation...</p>
        ) : messages.length ? (
          <div className="space-y-5">
            {messages.map((message) => {
              const senderId =
                typeof message.sender === "object" ? message.sender?._id : message.sender;
              const isMine = String(senderId) === String(currentUserId);

              return (
                <article
                  className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
                  key={message._id}
                >
                  <p className="mb-1.5 px-1 text-[11px] text-slate-400">
                    {isMine ? "You" : contactName} <span className="px-1">·</span>{" "}
                    {formatTime(message.createdAt)}
                  </p>
                  <p
                    className={`max-w-[min(85%,34rem)] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      isMine
                        ? "rounded-br-md bg-indigo-600 text-white shadow-indigo-100"
                        : "rounded-bl-md border border-slate-100 bg-white text-slate-700"
                    }`}
                  >
                    {message.message}
                  </p>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto max-w-sm py-12 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <MessageCircle size={21} />
            </div>
            <p className="text-sm font-medium text-slate-700">A fresh start</p>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              Send {contactName} a message to get the conversation going.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageList;
