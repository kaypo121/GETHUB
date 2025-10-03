'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Send, X } from 'lucide-react';
import Balancer from 'react-wrap-balancer';
import { Button } from '@/components/ui/button';
import { AssistantIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import { chatWithAssistant } from '@/ai/flows/assistant-flow';
import { users } from '@/lib/data';

type Message = {
  role: 'user' | 'model';
  content: string;
};

const assistantUser = {
    name: 'DevShare AI',
    avatar: <AssistantIcon />,
}

const currentUser = users[0];

export function Assistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Send initial message
      handleSendMessage("Hi, can you tell me about this app?");
    }
  }, [isOpen]);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (messageContent?: string) => {
    const message = messageContent || input;
    if (!message.trim()) return;

    const userMessage: Message = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithAssistant({
        history: messages,
        message: message,
      });
      const modelMessage: Message = { role: 'model', content: response };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error chatting with assistant:", error);
      const errorMessage: Message = { role: 'model', content: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 z-50 w-full max-w-sm"
          >
            <div className="flex h-[60vh] flex-col rounded-lg border bg-card shadow-xl">
              <header className="flex items-center justify-between rounded-t-lg border-b bg-muted/50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {assistantUser.avatar}
                    <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-500 ring-2 ring-card" />
                  </div>
                  <h3 className="font-semibold">{assistantUser.name}</h3>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </header>
              <div ref={chatContainerRef} className="flex-1 space-y-4 overflow-y-auto p-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-end gap-2',
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {msg.role === 'model' && (
                       <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                         {assistantUser.avatar}
                       </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[80%] rounded-lg p-3 text-sm',
                        msg.role === 'user'
                          ? 'rounded-br-none bg-primary text-primary-foreground'
                          : 'rounded-bl-none bg-muted'
                      )}
                    >
                      <Balancer>{msg.content}</Balancer>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-end gap-2 justify-start">
                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {assistantUser.avatar}
                     </div>
                    <div className="rounded-bl-none max-w-[80%] rounded-lg bg-muted p-3 text-sm">
                      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t p-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="relative"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about DevShare..."
                    className="w-full rounded-md border bg-transparent px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    variant="ghost"
                    className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                    disabled={isLoading || !input.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.3, type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-4 right-4 z-40"
      >
        <Button
          size="lg"
          className="h-14 w-14 rounded-full p-0 shadow-lg"
          onClick={() => setIsOpen(prev => !prev)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <AssistantIcon className="h-7 w-7 text-primary-foreground" />}
        </Button>
      </motion.div>
    </>
  );
}
