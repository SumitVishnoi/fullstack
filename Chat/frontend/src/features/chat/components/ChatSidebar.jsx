import { LogOut, MessageCircle, Search } from "lucide-react";
import { useMemo, useState } from "react";
import Avatar from "./Avatar";

const ChatSidebar = ({
  contacts,
  contactsLoading,
  contactsError,
  selectedContact,
  onSelectContact,
  user,
  onLogout,
}) => {
  const [query, setQuery] = useState("");
  const filteredContacts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return contacts;

    return contacts.filter(
      (contact) =>
        contact.name?.toLowerCase().includes(normalizedQuery) ||
        contact.email?.toLowerCase().includes(normalizedQuery),
    );
  }, [contacts, query]);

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

      <div className="px-5 pb-5">
        <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 transition focus-within:border-indigo-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50">
          <Search size={17} className="shrink-0 text-slate-400" />
          <input
            aria-label="Search people"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people"
            value={query}
          />
        </label>
      </div>

      <div className="flex items-center justify-between px-6 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Messages
        </p>
        <span className="text-xs text-slate-400">{contacts.length}</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {contactsLoading ? (
          <p className="px-3 py-6 text-sm text-slate-400">Loading people...</p>
        ) : filteredContacts.length ? (
          <ul className="space-y-1">
            {filteredContacts.map((contact) => {
              const isSelected = selectedContact?._id === contact._id;
              return (
                <li key={contact._id}>
                  <button
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      isSelected
                        ? "bg-indigo-50 ring-1 ring-indigo-100"
                        : "hover:bg-slate-50"
                    }`}
                    onClick={() => onSelectContact(contact)}
                    type="button"
                  >
                    <Avatar name={contact.name} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-800">
                        {contact.name}
                      </span>
                      <span className="mt-1 block truncate text-xs text-slate-400">
                        {contact.email}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-3 py-6 text-sm leading-6 text-slate-400">
            {contactsError ? (
              <p className="text-rose-600" role="alert">
                {contactsError}
              </p>
            ) : (
              <p>{query ? "No people match your search." : "No other people have joined yet."}</p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-slate-100 px-5 py-4">
        <Avatar name={user?.name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-slate-800">{user?.name || "Your account"}</p>
          <p className="truncate text-xs text-slate-400">{user?.email}</p>
        </div>
        <button
          aria-label="Log out"
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          onClick={onLogout}
          type="button"
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
};

export default ChatSidebar;
