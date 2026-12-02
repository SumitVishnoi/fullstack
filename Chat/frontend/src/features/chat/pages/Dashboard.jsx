import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { MessageCircle } from "lucide-react";
import ChatSidebar from "../components/ChatSidebar";
import ConversationHeader from "../components/ConversationHeader";
import MessageComposer from "../components/MessageComposer";
import MessageList from "../components/MessageList";
import { useChat } from "../hook/useChat";
import { useAuth } from "../../auth/hook/useAuth";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, handleLogoutUser } = useAuth();
  const {
    contacts,
    messages,
    contactsLoading,
    contactsError,
    messagesLoading,
    sending,
    error,
    setError,
    handleGetMessages,
    handleSendMessage,
  } = useChat();
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    if (selectedContact?._id) handleGetMessages(selectedContact._id);
  }, [selectedContact?._id, handleGetMessages]);

  const sendSelectedMessage = useCallback(
    (message) => handleSendMessage({ message, receiverId: selectedContact?._id }),
    [handleSendMessage, selectedContact?._id],
  );

  const handleLogout = async () => {
    try {
      await handleLogoutUser();
      navigate("/login");
    } catch (logoutError) {
      setError(logoutError.response?.data?.message || "Unable to log out. Please try again.");
    }
  };

  return (
    <main className="min-h-dvh bg-[#f4f6fb] p-0 text-slate-900 sm:p-4 lg:p-6">
      <div className="mx-auto flex h-dvh min-h-[560px] max-w-[1440px] overflow-hidden bg-white shadow-xl shadow-slate-200/60 sm:h-[calc(100dvh-32px)] sm:rounded-[26px] sm:border sm:border-white">
        <div className={selectedContact ? "hidden md:flex" : "flex w-full md:w-auto"}>
          <ChatSidebar
            contacts={contacts}
            contactsError={contactsError}
            contactsLoading={contactsLoading}
            onLogout={handleLogout}
            onSelectContact={(contact) => {
              setError("");
              setSelectedContact(contact);
            }}
            selectedContact={selectedContact}
            user={user}
          />
        </div>

        <section
          aria-label="Conversation"
          className={`min-w-0 flex-1 flex-col bg-[#fafbfe] ${
            selectedContact ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedContact ? (
            <>
              <ConversationHeader
                contact={selectedContact}
                onBack={() => setSelectedContact(null)}
              />
              {error && (
                <div
                  className="mx-5 mt-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:mx-8"
                  role="alert"
                >
                  {error}
                </div>
              )}
              <MessageList
                contactName={selectedContact.name}
                currentUserId={user?._id || user?.id}
                loading={messagesLoading}
                messages={messages}
              />
              <MessageComposer
                disabled={!selectedContact}
                onSend={sendSelectedMessage}
                sending={sending}
              />
            </>
          ) : contactsLoading ? (
            <div className="flex flex-1 items-center justify-center text-sm text-slate-400">
              Loading your conversations...
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center px-6">
              <div className="max-w-sm text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <MessageCircle size={23} />
                </div>
                <h1 className="text-lg font-semibold text-slate-800">Your space to connect</h1>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {error || "Choose someone from the list to start a conversation."}
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;
