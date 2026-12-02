import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export const getContacts = async () => {
    const response = await api.get("/api/chat/users")

    return response.data
}

export const sendMessage = async ({message, receiverId})=> {
    const response = await api.post(`/api/chat/message/${receiverId}`, { message })

    return response.data
}

export const getMessages = async (userId) => {
    const response = await api.get(`/api/chat/${userId}`)

    return response.data
}

export const updateMessage = async ({message, id})=> {
    const response = await api.put(`/api/chat/${id}`, {message})

    return response.data
}

export const deleteMessage = async (id)=> {
    const response = await api.delete(`/api/chat/${id}`)

    return response.data
}