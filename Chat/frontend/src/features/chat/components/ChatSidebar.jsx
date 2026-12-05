import { MessageCircle } from "lucide-react";

const ChatSidebar = () => {

  return (
    <aside className="flex h-full min-h-0 flex-col border-r border-slate-100 bg-white md:w-[320px] md:shrink-0">
      <div className="flex items-center gap-3 px-6 pb-6 pt-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
          <MessageCircle size={20} />
        </div>
        <div>
          <p className="text-[17px] font-semibold tracking-tight text-slate-900">Mingle</p>
          <p className="text-xs text-slate-400">Your conversations</p>
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Users
        </p>
      </div>

    </aside>
  );
};

export default ChatSidebar;
