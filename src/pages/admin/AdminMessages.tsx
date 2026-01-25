import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ChatWindow from '@/components/dashboard/ChatWindow';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockConversations = [
  { id: '1', name: 'TechCorp Ltd', lastMessage: 'Thank you for the update!', time: '5 min', unread: 2, isOnline: true },
  { id: '2', name: 'StartUp Inc', lastMessage: 'When can we schedule a call?', time: '1 hour', unread: 0, isOnline: true },
  { id: '3', name: 'Enterprise Co', lastMessage: 'The project is looking great!', time: '3 hours', unread: 0, isOnline: false },
  { id: '4', name: 'Digital Agency', lastMessage: 'Need some changes to the design', time: '1 day', unread: 1, isOnline: false },
  { id: '5', name: 'Local Business', lastMessage: 'Hello, I have a question', time: '2 days', unread: 0, isOnline: false },
];

const AdminMessages = () => {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = mockConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <DashboardHeader title="Messages" />
      
      <div className="p-6 h-[calc(100vh-4rem)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-full flex gap-6"
        >
          {/* Conversations List */}
          <div className="w-80 flex-shrink-0 card-glass rounded-xl border border-border/50 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 bg-muted/50 border-border"
                />
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={cn(
                      "w-full p-3 rounded-lg flex items-start gap-3 transition-colors",
                      selectedConversation.id === conv.id
                        ? "bg-primary/10"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                        {conv.name.charAt(0)}
                      </div>
                      {conv.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-foreground truncate">{conv.name}</p>
                        <span className="text-xs text-muted-foreground">{conv.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                        {conv.unread > 0 && (
                          <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Window */}
          <div className="flex-1">
            <ChatWindow
              recipientName={selectedConversation.name}
              recipientId={selectedConversation.id}
              isOnline={selectedConversation.isOnline}
            />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AdminMessages;
