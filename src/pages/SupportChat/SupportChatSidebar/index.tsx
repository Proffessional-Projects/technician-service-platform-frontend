import React, { useState } from 'react';

import Container from '@/components/Container';
import SearchBar from '@/components/SearchBar';
import { Button } from '@/components/ui/button';
import useDebounce from '@/hooks/useDebounce';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { getSupportChats } from '@/services/supportChat';

import CreateSupportChatModal from '../components/CreateSupportChatModal';

import SupportChatList from './SupportChatList';

const SupportChatSidebar = () => {
  const { isAdmin } = useAuth();
  const staticText = strings.supportChat;
  const [searchText, setSearchText] = useState('');
  const debouncedSearchText = useDebounce(searchText);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { isLoading } = useGenericQuery(['supportChats'], getSupportChats);

  return (
    <Container width='w-full lg:w-2/6' className='flex flex-col gap-4'>
      {!isAdmin && (
        <div className='p-4'>
          <Button className='w-full' onClick={() => setIsCreateModalOpen(true)}>
            Create Support Chat
          </Button>
        </div>
      )}
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        placeholder={staticText.search}
        entity='supportChats'
      />
      <div className='flex flex-col h-full gap-2 overflow-scroll scrollbarHidden'>
        <SupportChatList loading={isLoading} searchText={debouncedSearchText} />
      </div>
      <CreateSupportChatModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </Container>
  );
};

export default SupportChatSidebar;
