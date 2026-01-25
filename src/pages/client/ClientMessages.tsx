import { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ChatWindow from '@/components/dashboard/ChatWindow';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const mockContacts = [
  { id: '1', name: 'Joachim Euphrase', role: 'Lead Developer', isOnline: true, lastMessage: 'The app is looking great!' },
  { id: '2', name: 'Kevin Mranda', role: 'Backend Engineer', isOnline: true, lastMessage: 'API integration complete' },
  { id: '3', name: 'Support Team', role: 'DevHub Support', isOnline: true, lastMessage: 'How can we help?' },
];

const ClientMessages = () => {
  const [selectedContact, setSelectedContact] = useState(mockContacts[0]);

  return (
    <DashboardLayout>
      <DashboardHeader title="Messages" />
      
      <div className="p-6 h-[calc(100vh-4rem)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-full flex gap-6"
        >
          {/* Contacts List */}
          <div className="w-72 flex-shrink-0 card-glass rounded-xl border border-border/50 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">DevHub Team</h3>
              <p className="text-sm text-muted-foreground">Contact our engineers directly</p>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2">
                {mockContacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={cn(
                      "w-full p-3 rounded-lg flex items-start gap-3 transition-colors",
                      selectedContact.id === contact.id
                        ? "bg-primary/10"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                        {contact.name.charAt(0)}
                      </div>
                      {contact.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="font-medium text-foreground truncate">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Window */}
          <div className="flex-1">
            <ChatWindow
              recipientName={selectedContact.name}
              recipientId={selectedContact.id}
              isOnline={selectedContact.isOnline}
            />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ClientMessages;
