import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertContactRequestSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ButtonComponent } from "../atoms/button";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";

const contactFormSchema = insertContactRequestSchema.extend({
  phone: z.string().optional()
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Повідомлення надіслано!",
        description: "Ми зв'яжемося з вами найближчим часом.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Помилка",
        description: "Не вдалося надіслати повідомлення. Спробуйте пізніше.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Адреса",
      content: "вул. Хрещатик 22, Київ, 01001"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Телефон",
      content: "+380 67 123 45 67"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "info@zrobysesesama.ua"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Режим роботи",
      content: "Пн-Пт: 9:00-18:00\nСб-Нд: 10:00-16:00"
    }
  ];

  const socialLinks = [
    { icon: <Instagram className="w-6 h-6" />, href: "#", label: "Instagram" },
    { icon: <Facebook className="w-6 h-6" />, href: "#", label: "Facebook" },
    { icon: <MessageCircle className="w-6 h-6" />, href: "#", label: "Telegram" }
  ];

  return (
    <section id="contact" className="py-20 bg-cream-light" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-brown-warm mb-4" data-testid="contact-title">
            Зв'яжіться з нами
          </h2>
          <p className="text-xl text-brown-light max-w-2xl mx-auto" data-testid="contact-description">
            Маєте питання або хочете зробити індивідуальне замовлення? Ми завжди готові допомогти!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                  <div className="bg-rose-warm p-3 rounded-2xl text-white">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-warm text-lg">{info.title}</h3>
                    <p className="text-brown-light whitespace-pre-line">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>


            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-brown-warm" data-testid="social-title">
                Слідкуйте за нами
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href} 
                    className="bg-rose-warm hover:bg-rose-light text-white p-3 rounded-2xl transition-colors duration-300"
                    data-testid={`social-link-${index}`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-off-white p-8 rounded-3xl shadow-lg">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-brown-warm font-medium">Ім'я *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Ваше ім'я" 
                          className="bg-cream-warm border-transparent rounded-2xl focus:ring-2 focus:ring-rose-warm focus:border-transparent"
                          data-testid="input-name"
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
                      <FormLabel className="text-brown-warm font-medium">Email *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          className="bg-cream-warm border-transparent rounded-2xl focus:ring-2 focus:ring-rose-warm focus:border-transparent"
                          data-testid="input-email"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-brown-warm font-medium">Телефон</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel"
                          placeholder="+380 67 123 45 67" 
                          className="bg-cream-warm border-transparent rounded-2xl focus:ring-2 focus:ring-rose-warm focus:border-transparent"
                          data-testid="input-phone"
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
                      <FormLabel className="text-brown-warm font-medium">Повідомлення *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Розкажіть нам про ваше бажане замовлення..."
                          rows={4}
                          className="bg-cream-warm border-transparent rounded-2xl focus:ring-2 focus:ring-rose-warm focus:border-transparent resize-none"
                          data-testid="textarea-message"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={contactMutation.isPending}
                  className="w-full bg-rose-warm hover:bg-rose-light text-white py-4 px-6 rounded-2xl text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  data-testid="button-submit"
                >
                  {contactMutation.isPending ? "Надсилання..." : "Надіслати повідомлення"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
