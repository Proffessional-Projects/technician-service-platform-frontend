import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useDebounce } from 'use-debounce';

import { ISearchResponse } from '@/@types/search';
import { cn } from '@/lib/utils';
import { searchEntities } from '@/services/search';

import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

interface Props<T> {
  placeholder?: string;
  searchIcon?: React.ReactNode;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  onSearchResults?: (results: ISearchResponse<T> | null) => void;
  entity: string;
  button?: React.ReactNode;
  separator?: boolean;
  containerClassName?: string;
  inputFieldClassName?: string;
  debounceMs?: number;
  limit?: number;
  page?: number;
  mode?: 'contains' | 'startsWith' | 'endsWith' | 'equals';
  tokenize?: boolean;
  disabled?: boolean;
  filters?: Record<string, string | boolean | number>;
  setSearchLoading?: Dispatch<SetStateAction<boolean>>;
}

function SearchBar<T>({
  placeholder = 'Search...',
  searchIcon = <FiSearch className='mr-1 text-quickSilver flex-shrink-0' />,
  searchText,
  setSearchText,
  onSearchResults,
  entity,
  button,
  separator = false,
  containerClassName,
  inputFieldClassName,
  debounceMs = 300,
  limit = 5,
  page,
  mode = 'contains',
  tokenize = true,
  disabled,
  filters,
  setSearchLoading,
}: Props<T>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previousPageRef = useRef(page);
  const [debouncedSearchText] = useDebounce(searchText, debounceMs);
  const previousSearchRef = useRef(debouncedSearchText);

  const searchParams = useCallback(
    () => ({
      search: debouncedSearchText,
      page,
      limit,
      mode,
      tokenize,
      sortOrder: 'desc' as const,
      filters,
    }),
    [debouncedSearchText, page, limit, mode, tokenize, filters],
  );

  useEffect(() => {
    const performSearch = async () => {
      // Skip if no search text
      if (!debouncedSearchText) {
        onSearchResults?.(null);
        return;
      }

      // Check if either the search text changed or the page changed
      const isSearchTextChanged =
        previousSearchRef.current !== debouncedSearchText;
      const isPageChanged = previousPageRef.current !== page;

      // Only search if something changed and not disabled
      if (!disabled && (isSearchTextChanged || isPageChanged)) {
        setSearchLoading?.(true);
        // Update refs before the search
        previousSearchRef.current = debouncedSearchText;
        previousPageRef.current = page;
        try {
          const results = await searchEntities(entity, searchParams());
          onSearchResults?.(results as ISearchResponse<T>);
        } catch (error) {
          console.error(error);
        } finally {
          setSearchLoading?.(false);
        }
      }
    };

    performSearch();
  }, [
    debouncedSearchText,
    page,
    entity,
    searchParams,
    onSearchResults,
    disabled,
    setSearchLoading,
  ]);

  const handleClear = () => {
    setSearchText('');
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        'bg-white border-greyWhite border flex justify-center items-center px-2 md:py-0 py-0 overflow-hidden rounded-lg',
        containerClassName,
      )}
    >
      {searchIcon}
      <div className='w-full relative ml-1 h-12 flex justify-start items-center'>
        <Input
          ref={inputRef}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className={cn(
            'bg-white border-none text-sm font-semibold p-0',
            inputFieldClassName,
          )}
          placeholder={placeholder}
          disabled={disabled}
        />
      </div>
      {searchText ? (
        <Button
          onClick={handleClear}
          size='icon'
          variant='link'
          aria-label='Clear search'
          disabled={disabled}
        >
          <FiX className='text-quickSilver size-4' />
        </Button>
      ) : null}
      {separator && <Separator orientation='vertical' className='h-8 m-2' />}
      {button}
    </div>
  );
}

export default SearchBar;
