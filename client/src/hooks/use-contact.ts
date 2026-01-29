import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InsertMessage } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useContactForm() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertMessage | FormData) => {
      const isFormData = data instanceof FormData;

      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: isFormData ? undefined : { "Content-Type": "application/json" },
        body: isFormData ? data : JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.contact.submit.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to send message");
      }

      return api.contact.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Message Sent! 🚀",
        description: "Thanks for reaching out. I'll get back to you ASAP.",
        className: "bg-primary text-primary-foreground border-none font-mono",
      });
    },
    onError: (error) => {
      toast({
        title: "Error 💀",
        description: error.message,
        variant: "destructive",
        className: "font-mono",
      });
    },
  });
}
