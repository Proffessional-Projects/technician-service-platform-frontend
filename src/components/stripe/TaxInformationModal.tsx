/* eslint-disable camelcase */
/* eslint-disable max-lines */

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { z } from 'zod';

import { TaxInfo } from '@/@types/invoice';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scrollArea';
import { useGenericMutation } from '@/hooks/useMutationData';
import { createCustomerTaxInfoFn } from '@/services/stripe';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';

import { Dialog, DialogContent } from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

// Validation schema
const taxInformationSchema = z.object({
  businessName: z.string().min(1, 'Business name is required'),
  taxIdType: z.enum(['us_ein']).optional().or(z.literal('')),
  taxId: z.string().optional().or(z.literal('')),
  address: z.object({
    streetAddress: z.string().min(1, 'Street address is required'),
    apartmentSuite: z.string().optional(),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    zipCode: z.string().min(1, 'ZIP code is required'),
    country: z.string().default('US'),
  }),
});

type TaxInformationSchema = z.infer<typeof taxInformationSchema>;

interface TaxInformationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taxInfo: TaxInfo) => void;
  initialData?: TaxInfo | null;
}

export default function TaxInformationModal({
  isOpen,
  onClose,
  initialData,
}: TaxInformationModalProps) {
  // const [documents, setDocuments] = useState<File[]>([]);
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);
  const { mutateAsync, isPending } = useGenericMutation(
    createCustomerTaxInfoFn,
    {
      mutationKey: ['customerTechInformation'],
      onError: (error) =>
        setError(
          error instanceof Error ? error.message : 'An unknown error occurred',
        ),

      onSuccess: () => {
        onClose();
        queryClient.invalidateQueries({
          queryKey: ['customerTechInformation'],
        });
      },
    },
  );

  const form = useForm<TaxInformationSchema>({
    resolver: zodResolver(taxInformationSchema),
    defaultValues: {
      businessName: initialData?.businessName || '',
      taxIdType: (initialData?.taxIdType as 'us_ein') || undefined,
      taxId: initialData?.taxId || '',

      address: {
        streetAddress: initialData?.address?.streetAddress || '',
        apartmentSuite: initialData?.address?.apartmentSuite || '',
        city: initialData?.address?.city || '',
        state: initialData?.address?.state || '',
        zipCode: initialData?.address?.zipCode || '',
        country: initialData?.address?.country || 'US',
      },
    },
  });

  const handleSubmit = async (data: TaxInformationSchema) => {
    // Clean up the data - convert empty strings to undefined for optional fields
    const cleanedData = {
      ...data,
      taxIdType: data.taxIdType || undefined,
      taxId: data.taxId || undefined,
      address: {
        ...data.address,
        apartmentSuite: data.address.apartmentSuite || undefined,
      },
    };

    // Allow submission with or without tax ID fields
    await mutateAsync(cleanedData);
  };

  useEffect(() => {
    if (initialData) {
      form.setValue('businessName', initialData.businessName);
      form.setValue(
        'taxIdType',
        (initialData.taxIdType as 'us_ein') || undefined,
      );
      form.setValue('taxId', initialData?.taxId || '');
      form.setValue('address.streetAddress', initialData.address.streetAddress);
      form.setValue(
        'address.apartmentSuite',
        initialData.address.apartmentSuite || '',
      );
      form.setValue('address.city', initialData.address.city);
      form.setValue('address.state', initialData.address.state);
      form.setValue('address.zipCode', initialData.address.zipCode);
      form.setValue('address.country', initialData.address.country);
    }
  }, [initialData, form]);
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='w-full max-w-2xl rounded-xl sm:rounded-xl'>
        <div className='flex items-center justify-between border-b'>
          <h3 className='text-lg font-semibold'>Tax Information Form</h3>
          <button
            onClick={onClose}
            className='text-[#667085] hover:text-[#344054]'
          >
            <X size={20} />
          </button>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className='flex flex-col flex-1'
          >
            <ScrollArea className='flex-1'>
              <div className='space-y-6 mx-1'>
                {/* Business Information */}
                <div className='space-y-4'>
                  <h4 className='font-medium'>Business Information</h4>

                  <FormField
                    control={form.control}
                    name='businessName'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name='taxIdType'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax ID Type (Optional)</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder='Select type' />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className='bg-white'>
                              <SelectItem value='us_ein'>EIN (US)</SelectItem>
                              {/* <SelectItem value='eu_vat'>EU VAT</SelectItem>
                              <SelectItem value='au_abn'>AU ABN</SelectItem>
                              <SelectItem value='gb_vat'>GB VAT</SelectItem> */}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='taxId'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax ID (Optional)</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Business Address */}
                <div className='space-y-4'>
                  <h4 className='font-medium'>Business Address</h4>

                  <FormField
                    control={form.control}
                    name='address.streetAddress'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='address.apartmentSuite'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Apartment, suite, etc. (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <FormField
                      control={form.control}
                      name='address.city'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='address.state'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='address.zipCode'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Tax Documents */}
                {/* <div className='space-y-4'>
                  <h4 className='font-medium'>Tax Documents</h4>

                  <div className='space-y-2'>
                    <label className='block text-sm font-medium text-[#344054]'>
                      Upload Tax Documents
                    </label>
                    <div className='border-2 border-dashed border-[#e4e7ec] rounded-lg p-4'>
                      <div className='flex flex-col items-center justify-center text-center'>
                        <Upload className='text-[#5932ea] mb-2' size={24} />
                        <p className='text-sm font-medium mb-1'>
                          Drag and drop your documents here
                        </p>
                        <p className='text-sm text-[#667085] mb-4'>
                          or click to browse from your computer
                        </p>
                        <input
                          type='file'
                          multiple
                          onChange={(e) => {
                            if (e.target.files) {
                              setDocuments(Array.from(e.target.files));
                            }
                          }}
                          className='hidden'
                          id='tax-documents'
                          accept='.pdf,.jpg,.jpeg,.png'
                        />
                        <label
                          htmlFor='tax-documents'
                          className='bg-[#5932ea] text-white py-2 px-4 rounded-lg hover:bg-[#4a29c4] transition-colors cursor-pointer'
                        >
                          Browse Files
                        </label>
                      </div>
                    </div>
                    <p className='text-xs text-[#667085]'>
                      Accepted file types: PDF, JPG, PNG. Maximum file size:
                      10MB
                    </p>
                  </div>

                  {documents.length > 0 && (
                    <div className='space-y-2'>
                      <label className='block text-sm font-medium text-[#344054]'>
                        Selected Documents
                      </label>
                      <div className='space-y-2'>
                        {documents.map((doc, index) => (
                          <div
                            key={index}
                            className='flex items-center justify-between p-2 border rounded-lg'
                          >
                            <div className='flex items-center'>
                              <FileText
                                className='text-[#5932ea] mr-2'
                                size={16}
                              />
                              <span className='text-sm'>{doc.name}</span>
                            </div>
                            <button
                              type='button'
                              onClick={() => {
                                setDocuments(
                                  documents.filter((_, i) => i !== index),
                                );
                              }}
                              className='text-[#667085] hover:text-[#ef4444]'
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div> */}

                {error && <div className='text-sm text-red-600'>{error}</div>}
              </div>
            </ScrollArea>

            <div className='flex justify-end space-x-3 p-6 border-t bg-white'>
              <Button type='button' variant='outline' onClick={onClose}>
                Cancel
              </Button>
              <Button type='submit' disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Tax Information'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
