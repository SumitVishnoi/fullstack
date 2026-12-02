import { useCallback, useEffect, useRef, useState } from "react";
import {
  deleteMessage,
  getContacts,
  getMessages,
  sendMessage,
  updateMessage,
} from "../service/chat.service";

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "Something went wrong";

export const useChat = () => {
  const [contacts, setContacts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [contactsLoading, setContactsLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [contactsError, setContactsError] = useState("");
  const requestId = useRef(0);

  useEffect(() => {
    let active = true;

    getContacts()
      .then((response) => {
        if (active) setContacts(response.data);
      })
      .catch((requestError) => {
        if (active) setContactsError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setContactsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleGetMessages = useCallback(async (userId) => {
    const currentRequestId = ++requestId.current;
    setMessages([]);
    setMessagesLoading(true);
    setError("");

    try {
      const response = await getMessages(userId);
      if (currentRequestId === requestId.current) setMessages(response.data);
    } catch (requestError) {
      if (currentRequestId === requestId.current) setError(getErrorMessage(requestError));
    } finally {
      if (currentRequestId === requestId.current) setMessagesLoading(false);
    }
  }, []);

  const handleSendMessage = useCallback(async ({ message, receiverId }) => {
    setSending(true);
    setError("");

    try {
      const response = await sendMessage({ message, receiverId });
      setMessages((currentMessages) => [...currentMessages, response.data]);
      return response.data;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return null;
    } finally {
      setSending(false);
    }
  }, []);

  const handleUpdateMessage = useCallback(async ({ message, id }) => {
    const response = await updateMessage({ message, id });
    setMessages((currentMessages) =>
      currentMessages.map((item) => (item._id === id ? response.data : item)),
    );
    return response.data;
  }, []);

  const handleDeleteMessage = useCallback(async (id) => {
    await deleteMessage(id);
    setMessages((currentMessages) => currentMessages.filter((item) => item._id !== id));
  }, []);

  return {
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
    handleUpdateMessage,
    handleDeleteMessage,
  };
};
