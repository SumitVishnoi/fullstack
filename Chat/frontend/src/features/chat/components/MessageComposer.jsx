import { ArrowUp, LoaderCircle } from "lucide-react";
import { useState } from "react";

const MessageComposer = ({ onSend, sending, disabled }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = message.trim();
    if (!text || disabled || sending) return;

    const sentMessage = await onSend(text);
    if (sentMessage) setMessage("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div className="shrink-0 bg-white px-5 pb-5 pt-3 sm:px-8 sm:pb-7">
      <form
        className="mx-auto flex max-w-3xl items-end gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.3)] transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50"
        onSubmit={handleSubmit}
      >
        <textarea
          aria-label="Write a message"
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-2.5 py-3 text-sm leading-5 text-slate-800 outline-none placeholder:text-slate-400"
          disabled={disabled}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? "Choose someone to message" : "Write a message..."}
          rows={1}
          value={message}
        />
        <button
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          disabled={disabled || sending || !message.trim()}
          type="submit"
        >
          {sending ? <LoaderCircle className="animate-spin" size={18} /> : <ArrowUp size={19} />}
        </button>
      </form>
      <p className="mx-auto mt-2.5 max-w-3xl text-center text-[11px] text-slate-400">
        Press Enter to send | Shift + Enter for a new line
      </p>
    </div>
  );
};

export default MessageComposer;
