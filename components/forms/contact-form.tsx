"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useModalStore } from "@/hooks/use-modal-store";
import { useLanguage } from "@/providers/language-provider";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  social?: string;
}

export function ContactForm() {
  const storeModal = useModalStore();
  const { t } = useLanguage();

  const formSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(3, {
          message: t.contact.form.nameMinError,
        }),
        email: z.string().email(t.contact.form.emailInvalidError),
        message: z.string().min(10, {
          message: t.contact.form.messageMinError,
        }),
        social: z
          .string()
          .url(t.contact.form.socialInvalidError)
          .optional()
          .or(z.literal("")),
      }),
    [t]
  );

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      social: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      form.reset();

      if (response.status === 200) {
        storeModal.onOpen({
          title: t.contact.form.successTitle,
          description: t.contact.form.successDescription,
          icon: Icons.successAnimated,
        });
      }
    } catch (err) {
      console.log("Err!", err);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 min-w-full"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.contact.form.nameLabel}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.contact.form.namePlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.contact.form.emailLabel}</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  dir="ltr"
                  className="rtl:placeholder:text-right"
                  placeholder={t.contact.form.emailPlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.contact.form.messageLabel}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t.contact.form.messagePlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="social"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.contact.form.socialLabel}</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  dir="ltr"
                  className="rtl:placeholder:text-right"
                  placeholder={t.contact.form.socialPlaceholder}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">{t.contact.form.submit}</Button>
      </form>
    </Form>
  );
}
