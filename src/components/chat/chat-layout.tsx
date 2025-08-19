"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, Send, Paperclip, Smile, LogOut } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import { users as initialUsers, messages as initialMessages } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import Message from "./message";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Icons } from "@/components/icons";

export function ChatLayout() {
  const [users, setUsers] = useState(initialUsers);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [messageText, setMessageText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentUser = { id: "0", name: "You", avatar: "https://placehold.co/40x40.png" };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedUser]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim() === "") return;

    const newMessage = {
      id: String(Date.now()),
      sender: currentUser,
      text: messageText,
      timestamp: Date.now(),
    };

    const updatedMessages = messages.map((msgObj) =>
      msgObj.userId === selectedUser.id
        ? { ...msgObj, messages: [...msgObj.messages, newMessage] }
        : msgObj
    );

    setMessages(updatedMessages);
    setMessageText("");
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setUsers(
      initialUsers.filter((user) => user.name.toLowerCase().includes(term))
    );
  };

  const currentChatMessages =
    messages.find((m) => m.userId === selectedUser.id)?.messages || [];

  return (
    <div className="flex h-[calc(100vh-2rem)] w-full max-w-7xl mx-auto bg-card rounded-xl shadow-lg border">
      {/* Sidebar */}
      <div className="flex flex-col w-1/4 min-w-[280px] border-r">
        <div className="p-4 border-b">
          <div className="flex items-center gap-3 mb-4">
             <Icons.logo className="h-8 w-8 text-primary" />
             <h1 className="text-2xl font-bold text-primary">PrivChat</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              className="pl-10"
              onChange={handleSearch}
            />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2">
            {users.map((user) => (
              <Button
                key={user.id}
                variant="ghost"
                onClick={() => setSelectedUser(user)}
                className={cn(
                  "w-full justify-start h-14 p-2",
                  selectedUser.id === user.id && "bg-muted"
                )}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.online ? "Online" : "Offline"}
                    </p>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t">
          <Button asChild variant="ghost" className="w-full justify-start">
             <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
             </Link>
          </Button>
        </div>
      </div>

      {/* Main Chat Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedUser.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col flex-1"
        >
          {/* Chat Header */}
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={selectedUser.avatar} alt={selectedUser.name} data-ai-hint="person portrait" />
                <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{selectedUser.name}</p>
                <div className="flex items-center gap-1.5">
                    <span className={cn(
                        "h-2 w-2 rounded-full",
                        selectedUser.online ? 'bg-green-500' : 'bg-gray-400'
                    )}></span>
                    <p className="text-xs text-muted-foreground">
                        {selectedUser.online ? "Online" : "Offline"}
                    </p>
                </div>
              </div>
            </div>
          </div>

          {/* Message List */}
          <ScrollArea className="flex-1 p-4 bg-background/50">
            <div className="space-y-4">
              <AnimatePresence>
                {currentChatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{
                      opacity: { duration: 0.2 },
                      layout: {
                        type: "spring",
                        bounce: 0.4,
                        duration: 0.5,
                      },
                    }}
                  >
                    <Message message={msg} isCurrentUser={msg.sender.id === currentUser.id} />
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex items-end gap-3">
              <Textarea
                placeholder="Type a message..."
                rows={1}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                    }
                }}
                className="flex-1 resize-none max-h-40"
              />
              <div className="flex items-center gap-1">
                <Button type="button" variant="ghost" size="icon">
                  <Smile className="h-5 w-5 text-muted-foreground" />
                  <span className="sr-only">Add Emoji</span>
                </Button>
                <Button type="button" variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5 text-muted-foreground" />
                  <span className="sr-only">Attach File</span>
                </Button>
                <Button type="submit" size="icon" className="bg-accent hover:bg-accent/90">
                  <Send className="h-5 w-5 text-accent-foreground" />
                  <span className="sr-only">Send Message</span>
                </Button>
              </div>
            </form>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
