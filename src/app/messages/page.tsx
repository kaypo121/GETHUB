
'use client';

import { useState } from 'react';
import { users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Send, Smile } from 'lucide-react';
import type { User } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';


// Mock message and conversation structure
type Message = {
  id: string;
  sender: User;
  content: string;
  createdAt: string;
};

type Conversation = {
  user: User;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
};


const initialConversations: Conversation[] = [
  {
    user: users[1],
    lastMessage: "Yeah, I'm looking into it now.",
    time: '5m',
    unread: 2,
    online: true,
    messages: [
      {
        id: '1',
        sender: users[1],
        content: 'This is so cool! Really clean implementation. How did you decide on this tech stack?',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        sender: users[0],
        content: 'Thanks! I chose Next.js for the great developer experience and performance. The AI features are powered by Genkit.',
        createdAt: new Date().toISOString(),
      },
    ],
  },
  {
    user: users[2],
    lastMessage: 'Sounds good, let me know!',
    time: '1h',
    unread: 0,
    online: false,
    messages: [
      {
        id: '3',
        sender: users[2],
        content: 'Hey, saw your new project. Looks great!',
        createdAt: new Date(Date.now() - 3600 * 1000).toISOString(),
      },
       {
        id: '4',
        sender: users[0],
        content: 'Thank you! Appreciate you checking it out.',
        createdAt: new Date(Date.now() - 3540 * 1000).toISOString(),
      },
      {
        id: '5',
        sender: users[2],
        content: 'Sounds good, let me know!',
        createdAt: new Date(Date.now() - 3500 * 1000).toISOString(),
      }
    ]
  },
];


export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedConversation, setSelectedConversation] = useState<Conversation>(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const currentUser = users[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedConversation) {
      const message: Message = {
        id: (selectedConversation.messages.length + 1).toString(),
        sender: currentUser,
        content: newMessage,
        createdAt: new Date().toISOString(),
      };
      
      const updatedConversations = conversations.map(convo => {
        if (convo.user.id === selectedConversation.user.id) {
          const updatedConvo = {
            ...convo,
            messages: [...convo.messages, message]
          };
          setSelectedConversation(updatedConvo);
          return updatedConvo;
        }
        return convo;
      });
      
      setConversations(updatedConversations);
      setNewMessage('');
    }
  };
  
  const handleEmojiClick = (emojiData: EmojiClickData) => {
    setNewMessage(prevMessage => prevMessage + emojiData.emoji);
  }

  return (
    <div className="h-[calc(100vh-8rem)] rounded-lg border bg-card text-card-foreground shadow-sm flex">
      {/* Conversation List */}
      <div className="w-1/3 border-r flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold tracking-tight font-headline">
            Messages
          </h1>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages..." className="pl-9" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((convo) => (
            <div
              key={convo.user.id}
              className={cn(
                'p-4 flex items-start gap-4 cursor-pointer hover:bg-muted/50',
                selectedConversation?.user.id === convo.user.id && 'bg-muted/80'
              )}
              onClick={() => setSelectedConversation(convo)}
            >
              <Avatar
                className={`h-12 w-12 border-2 ${
                  convo.online ? 'border-green-500' : 'border-transparent'
                }`}
              >
                <AvatarImage src={convo.user.avatarUrl} alt={convo.user.name} />
                <AvatarFallback>{convo.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="font-semibold">{convo.user.name}</p>
                  <p className="text-xs text-muted-foreground">{convo.time}</p>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {convo.user.id === currentUser.id ? 'You: ' : ''}{convo.lastMessage}
                </p>
              </div>
              {convo.unread > 0 && (
                <div className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {convo.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="w-2/3 flex flex-col">
        {selectedConversation ? (
          <>
            <div className="p-4 border-b flex items-center gap-4">
              <Avatar
                className={`h-10 w-10 border-2 ${
                  selectedConversation.online
                    ? 'border-green-500'
                    : 'border-transparent'
                }`}
              >
                <AvatarImage
                  src={selectedConversation.user.avatarUrl}
                  alt={selectedConversation.user.name}
                />
                <AvatarFallback>
                  {selectedConversation.user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{selectedConversation.user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedConversation.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-3 ${
                    message.sender.id === currentUser.id ? 'justify-end' : ''
                  }`}
                >
                  {message.sender.id !== currentUser.id && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.sender.avatarUrl} />
                      <AvatarFallback>
                        {message.sender.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`p-3 rounded-lg max-w-xs ${
                      message.sender.id === currentUser.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  {message.sender.id === currentUser.id && (
                     <Avatar className="h-8 w-8">
                        <AvatarImage src={currentUser.avatarUrl} />
                        <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                     </Avatar>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <form onSubmit={handleSendMessage} className="relative">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="pr-24"
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" type="button">
                        <Smile className="h-5 w-5 text-muted-foreground" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border-0">
                      <EmojiPicker onEmojiClick={handleEmojiClick} />
                    </PopoverContent>
                  </Popover>
                  <Button variant="ghost" size="icon" type="submit">
                    <Send className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}
