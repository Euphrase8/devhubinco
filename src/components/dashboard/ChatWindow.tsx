import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
}

interface ChatWindowProps {
  recipientName: string;
  recipientId: string;
  isOnline?: boolean;
}

const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    senderName: 'Joachim Euphrase',
    content: 'Hello! How can I help you with your project today?',
    timestamp: new Date(Date.now() - 3600000),
    isOwn: false,
  },
  {
    id: '2',
    senderId: '3',
    senderName: 'Demo Client',
    content: 'Hi! I wanted to discuss the mobile app development project we talked about last week.',
    timestamp: new Date(Date.now() - 3500000),
    isOwn: true,
  },
  {
    id: '3',
    senderId: '1',
    senderName: 'Joachim Euphrase',
    content: 'Of course! We\'ve made great progress. The React Native implementation is about 60% complete. Would you like to see a demo?',
    timestamp: new Date(Date.now() - 3400000),
    isOwn: false,
  },
  {
    id: '4',
    senderId: '3',
    senderName: 'Demo Client',
    content: 'That would be great! Can we schedule a call for tomorrow?',
    timestamp: new Date(Date.now() - 3300000),
    isOwn: true,
  },
];

const ChatWindow = ({ recipientName, isOnline = true }: ChatWindowProps) => {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: user?.id || '0',
      senderName: user?.fullName || 'You',
      content: newMessage,
      timestamp: new Date(),
      isOwn: true,
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: '1',
        senderName: recipientName,
        content: 'Thank you for your message! I\'ll get back to you shortly.',
        timestamp: new Date(),
        isOwn: false,
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
            {recipientName.charAt(0)}
          </div>
          <span className={cn(
            "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card",
            isOnline ? "bg-green-500" : "bg-gray-500"
          )} />
        </div>
        <div>
          <p className="font-medium text-foreground">{recipientName}</p>
          <p className="text-xs text-muted-foreground">
            {isOnline ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex",
                message.isOwn ? "justify-end" : "justify-start"
              )}
            >
              <div className={cn(
                "max-w-[70%] rounded-2xl px-4 py-2.5",
                message.isOwn
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-muted text-foreground rounded-bl-md"
              )}>
                <p className="text-sm">{message.content}</p>
                <p className={cn(
                  "text-xs mt-1",
                  message.isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                )}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Paperclip size={20} />
          </Button>
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="bg-muted/50 border-border"
          />
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Smile size={20} />
          </Button>
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="btn-primary"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
