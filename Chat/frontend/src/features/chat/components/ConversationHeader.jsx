import { ArrowLeft } from "lucide-react";
import Avatar from "./Avatar";

const ConversationHeader = ({ contact, onBack }) => (
  <header className="flex h-[84px] shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 sm:px-8">
    <div className="flex min-w-0 items-center gap-3">
      <button
        aria-label="Back to conversations"
        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 md:hidden"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft size={19} />
      </button>
      <Avatar name={contact.name} />
      <div className="min-w-0">
        <h1 className="truncate text-[15px] font-semibold text-slate-900">{contact.name}</h1>
        <p className="mt-1 truncate text-xs text-slate-400">{contact.email}</p>
      </div>
    </div>
  </header>
);

export default ConversationHeader;
