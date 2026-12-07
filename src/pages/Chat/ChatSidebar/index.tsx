import React, { useState } from 'react';

import Container from '@/components/Container';
import SearchBar from '@/components/SearchBar';
import { Typography } from '@/components/Typography';
import { USER_TYPE } from '@/constants';
import useDebounce from '@/hooks/useDebounce';
import { useGenericQuery } from '@/hooks/useQueryData';
import { strings } from '@/locales';
import { useAuth } from '@/provider/AuthProvider';
import { getChatList } from '@/services/chat';

import ChatAccordion from './chatAccordion';

const ChatSidebar = () => {
  const staticText = strings.chatScreen;
  const [searchText, setSearchText] = useState('');
  const { isAuthenticated, auth } = useAuth();

  const debouncedSearchText = useDebounce(searchText);

  const { isLoading } = useGenericQuery(['chatList'], getChatList, {
    enabled:
      !!isAuthenticated &&
      auth?.user?.role &&
      auth?.user?.role !== USER_TYPE.ADMIN,
    refetchOnWindowFocus: false,
  });
  return (
    <>
      <Container width='w-full lg:w-2/6' className='flex flex-col gap-4'>
        <div className='flex justify-between xs:items-center flex-col xs:flex-row'>
          <Typography variant='subheading'>{staticText.messages}</Typography>
        </div>
        <SearchBar
          entity='chat'
          searchText={searchText}
          setSearchText={setSearchText}
          placeholder={staticText.search}
        />
        <div className='flex flex-col h-full gap-2 overflow-scroll scrollbarHidden'>
          <ChatAccordion loading={isLoading} searchText={debouncedSearchText} />
        </div>
      </Container>
    </>
  );
};

export default ChatSidebar;
