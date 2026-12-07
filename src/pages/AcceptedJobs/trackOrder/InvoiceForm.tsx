/* eslint-disable max-lines */
import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import * as z from 'zod';

import CircularLoader from '@/components/ClipLoader';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scrollArea';
import { Separator } from '@/components/ui/separator';
import useGenerateInvoice from '@/hooks/useGenerateInvoice';
import { strings } from '@/locales';
import { ILineItem } from '@/services/stripe';
import { formatPrice } from '@/utils/helpers';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';

const generateDueDate = (days: number = 1) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};
const formSchema = z.object({
  customerName: z.string(),
  customerAddress: z.string(),
  taxExempted: z.boolean().optional(),
  dueDate: z
    .date({ coerce: true })
    // minimum 1 day from now
    .min(generateDueDate(0), 'Due Date must be at least 1 day from now'),
  services: z.array(
    z.object({
      description: z.string().nonempty({ message: 'Required' }),
      rate: z.number().min(0, { message: 'Number must be ≥ 0' }),
      qty: z.number().min(0, { message: 'Number must be ≥ 0' }).optional(),
      hours: z.number().min(0, { message: 'Number must be ≥ 0' }).optional(),
      amount: z.number().min(0, { message: 'Number must be ≥ 0' }),
      pricingType: z.enum(['HOURLY', 'FIXED']),
    }),
  ),
});

type FormValues = z.infer<typeof formSchema>;

interface ICustomerData {
  customerName: string;
  customerAddress: string;
  bookingId: string;
  pricingType?: 'HOURLY' | 'FIXED';
  hourlyRate?: number;
}

export const InvoiceForm: React.FC<{
  data: ICustomerData;
  onClose: (status?: boolean) => void;
}> = ({ data, onClose }) => {
  const { id } = useParams();
  const staticText = strings.invoice.billing;
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dueDate: generateDueDate(),
      customerName: data?.customerName || '',
      customerAddress: data?.customerAddress || '',
      taxExempted: false,
      services: [
        {
          description: '',
          rate: data?.pricingType === 'HOURLY' ? data?.hourlyRate || 0 : 0,
          qty: 0,
          amount: 0,
          pricingType: data?.pricingType || 'FIXED',
          hours: 0,
        },
      ],
    },
  });

  const {
    formState: { errors },
    setValue,
    getValues,
    clearErrors,
  } = form;

  const { fields, append, remove } = useFieldArray({
    name: 'services',
    control: form.control,
  });

  const { data: invoiceData, isPending, mutate } = useGenerateInvoice();
  const queryClient = useQueryClient();
  const [total, setTotal] = useState(0);

  const calculateTotals = () => {
    const { services } = getValues();
    const newSubtotal = services.reduce((sum, service, idx) => {
      const amount =
        service.pricingType === 'HOURLY'
          ? (service.rate || 0) * (service.hours || 0)
          : (service.rate || 0) * (service.qty || 0);
      // Update the amount in the form
      setValue(`services.${idx}.amount`, amount);
      return sum + amount;
    }, 0);
    setTotal(newSubtotal);
  };

  const onSubmit = (formData: FormValues) => {
    if (isPending) {
      toast.error('Invoice is being generated');
      return;
    }
    const lineItems: ILineItem[] = formData.services.map((service) => ({
      description:
        service.pricingType === 'HOURLY'
          ? `${service.description} (${service.hours} hours @ $${service.rate}/hr)`
          : service.description,
      amount: service.amount,
      rate: service.rate,
      ...(service.pricingType === 'HOURLY'
        ? { hours: service.hours }
        : { qty: service.qty }),
    }));
    mutate(
      {
        bookingId: id || '',
        lineItems,
        taxExempted: formData?.taxExempted || false,
        dueDate: new Date(formData.dueDate),
      },
      {
        onSuccess: () => {
          const pathName = window.location.pathname;
          const bookingId = pathName.split('/').pop();
          queryClient.invalidateQueries({
            queryKey: ['getBookingsById', bookingId],
          });
        },
      },
    );
  };

  useEffect(() => {
    if (invoiceData) {
      onClose(true);
    }
  }, [invoiceData, onClose]);

  return (
    <ScrollArea className='h-full'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, (errors) => {
            console.log(errors);
          })}
          className='px-2 md:px-8 mx-auto space-y-6 pb-6'
        >
          {/* Bill To Section */}
          <div>
            <h2 className='text-lg font-semibold mb-4'>{staticText.billTo}</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <FormField
                disabled
                control={form.control}
                name='customerName'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{staticText.customerName}</FormLabel>
                    <FormControl>
                      <Input placeholder='Client name' {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                disabled
                control={form.control}
                name='customerAddress'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{staticText.customerAddress}</FormLabel>
                    <FormControl>
                      <Input placeholder='Address' {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Due Date Section */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <FormField
                  control={form.control}
                  name='dueDate'
                  render={({ field }) => (
                    <FormItem className='space-y-1'>
                      <FormLabel>{staticText.dueDate}</FormLabel>
                      <FormControl>
                        <Input
                          type='date'
                          {...field}
                          value={
                            field.value instanceof Date
                              ? field.value.toISOString().split('T')[0]
                              : field.value
                          }
                          onChange={(e) => {
                            field.onChange(e.target.value);
                            clearErrors('dueDate');
                          }}
                        />
                      </FormControl>
                      {/* Reserve a small space for errors (avoids pushing content) */}
                      <p className='text-xs text-red-500 h-4'>
                        {errors.dueDate?.message ?? ''}
                      </p>
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name='taxExempted'
                render={({ field }) => (
                  <FormItem className='space-y-0 flex items-center gap-2'>
                    <FormLabel>{staticText.taxExempted}</FormLabel>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <Separator className='my-8' />

          {/* Services Section */}
          <div className='space-y-4'>
            <div className='grid grid-cols-4 gap-2 md:gap-4 text-sm text-primary font-semibold'>
              <FormLabel>{staticText.serviceDescription}</FormLabel>
              <FormLabel>{staticText.rate}</FormLabel>
              <FormLabel>
                {data?.pricingType === 'HOURLY'
                  ? staticText.hours
                  : staticText.qty}
              </FormLabel>
              <FormLabel>{staticText.amount}</FormLabel>
            </div>

            {fields.map((field, index) => (
              <div
                key={field.id}
                className='grid grid-cols-4  gap-2 items-start'
              >
                {/* Description */}
                <FormField
                  control={form.control}
                  name={`services.${index}.description`}
                  render={({ field }) => (
                    <FormItem className='space-y-1'>
                      <FormControl>
                        <Input
                          placeholder='Enter service description'
                          {...field}
                        />
                      </FormControl>
                      <p className='text-xs text-red-500 h-4'>
                        {errors.services?.[index]?.description?.message ?? ''}
                      </p>
                    </FormItem>
                  )}
                />

                {/* Rate */}
                <FormField
                  control={form.control}
                  name={`services.${index}.rate`}
                  render={({ field }) => (
                    <FormItem className='space-y-1'>
                      <FormControl>
                        <Input
                          {...field}
                          type='number'
                          min='0'
                          onChange={(e) => {
                            field.onChange(Number.parseFloat(e.target.value));
                            clearErrors(`services.${index}.rate`);
                            calculateTotals();
                          }}
                        />
                      </FormControl>
                      <p className='text-xs text-red-500 h-4'>
                        {errors.services?.[index]?.rate?.message ?? ''}
                      </p>
                    </FormItem>
                  )}
                />

                {/* Quantity or Hours */}
                <FormField
                  control={form.control}
                  name={
                    field.pricingType === 'HOURLY'
                      ? `services.${index}.hours`
                      : `services.${index}.qty`
                  }
                  render={({ field: qtyField }) => (
                    <FormItem className='space-y-1'>
                      <FormControl>
                        <Input
                          {...qtyField}
                          type='number'
                          min='0'
                          placeholder={
                            field.pricingType === 'HOURLY'
                              ? 'Hours'
                              : 'Quantity'
                          }
                          onChange={(e) => {
                            qtyField.onChange(
                              Number.parseInt(e.target.value, 10),
                            );
                            clearErrors(
                              `services.${index}.${field.pricingType === 'HOURLY' ? 'hours' : 'qty'}`,
                            );
                            calculateTotals();
                          }}
                        />
                      </FormControl>
                      <p className='text-xs text-red-500 h-4'>
                        {field.pricingType === 'HOURLY'
                          ? (errors.services?.[index]?.hours?.message ?? '')
                          : (errors.services?.[index]?.qty?.message ?? '')}
                      </p>
                    </FormItem>
                  )}
                />
                <div className='grid grid-cols-[2fr_1fr] gap-4 items-start justify-end align-middle'>
                  {/* Amount (Read-Only) */}
                  <FormField
                    disabled
                    control={form.control}
                    name={`services.${index}.amount`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input {...field} readOnly />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {/* Remove Button */}
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => {
                      remove(index);
                      calculateTotals();
                    }}
                    className={`px-2  ${fields.length <= 1 ? 'hidden' : ''}`}
                  >
                    <X className='w-4 h-4' />
                    <span className='sr-only'>{staticText.deleteRow}</span>
                  </Button>
                </div>
              </div>
            ))}

            <Button
              type='button'
              variant='outline'
              size='sm'
              className='mt-2'
              onClick={() =>
                append({
                  description: '',
                  rate: 0,
                  qty: 0,
                  amount: 0,
                  pricingType: data?.pricingType || 'FIXED',
                  hours: 0,
                })
              }
            >
              <Plus className='w-4 h-4 mr-2' />
              {staticText.addAdditionalService}
            </Button>
          </div>

          {/* Totals */}
          <div className='flex flex-col items-end space-y-2 text-right'>
            <div className='text-lg font-bold'>
              {staticText.totalAmount}{' '}
              <span>{formatPrice(total * 100, 'FIXED')}</span>
            </div>
          </div>

          {/* Submit Button */}
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            <div className='text-sm text-muted-foreground'>
              {staticText.desc}
            </div>
            <Button
              disabled={isPending}
              type='submit'
              className='bg-primary min-w-40'
            >
              {isPending && (
                <CircularLoader
                  color='#fff'
                  size={16}
                  className='mr-2 h-4 w-4 animate-spin'
                />
              )}
              {staticText.generateInvoice}
            </Button>
          </div>
        </form>
      </Form>
    </ScrollArea>
  );
};

export default InvoiceForm;
