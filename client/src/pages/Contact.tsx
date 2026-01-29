import { PageTransition } from "@/components/PageTransition";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useContactForm } from "@/hooks/use-contact";
import { motion } from "framer-motion";
import { Loader2, Send, Mail, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { Scene3D } from "@/components/Scene3D";
import React from "react";

export default function Contact() {
  const { mutate, isPending } = useContactForm();
  const [file, setFile] = React.useState<File | null>(null);

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    if (file) {
      formData.append("attachment", file);
    }

    mutate(formData as any, {
      onSuccess: () => {
        form.reset();
        setFile(null);
      }
    });
  };

  return (
    <PageTransition>
      <div className="fixed inset-0 z-0">
        <Scene3D />
      </div>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start pt-8 relative z-10 w-full">
        <div className="space-y-12">
          <div>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase text-neon-green leading-[0.8]">
              Let's <br /><span className="text-white">Talk</span>
            </h1>
            <p className="mt-8 font-mono text-gray-400 max-w-md">
              I am currently open to internship opportunities and technical partnerships. If you are looking for a developer who bridges the gap between complex AI algorithms and intuitive web design, let’s start a conversation. Reach out via the form below or connect with me on LinkedIn.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="p-3 border border-white/20 group-hover:border-neon-pink group-hover:bg-neon-pink/10 transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Email</p>
                <p className="font-mono text-lg">karthikuppar463@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="p-3 border border-white/20 group-hover:border-neon-blue group-hover:bg-neon-blue/10 transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Location</p>
                <p className="font-mono text-lg">Mysore, Karnataka, India</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            {[
              { Icon: Github, href: "https://github.com" },
              { Icon: Linkedin, href: "https://linkedin.com" }
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center border border-white/20 hover:bg-white hover:text-black hover:scale-110 transition-all duration-200"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="bg-black/90 backdrop-blur-md border border-white/10 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-pink/20 blur-[100px] pointer-events-none" />

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neon-blue">Name</label>
              <input
                {...form.register("name")}
                className="w-full bg-black/50 border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all placeholder:text-white/20"
                placeholder="JOHN DOE"
              />
              {form.formState.errors.name && (
                <span className="text-red-500 text-xs font-mono">{form.formState.errors.name.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neon-blue">Email</label>
              <input
                {...form.register("email")}
                className="w-full bg-black/50 border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all placeholder:text-white/20"
                placeholder="JOHN@EXAMPLE.COM"
              />
              {form.formState.errors.email && (
                <span className="text-red-500 text-xs font-mono">{form.formState.errors.email.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neon-blue">Message</label>
              <textarea
                {...form.register("message")}
                rows={5}
                className="w-full bg-black/50 border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all placeholder:text-white/20 resize-none"
                placeholder="SYSTEM.INIT_COMMUNICATION..."
              />
              {form.formState.errors.message && (
                <span className="text-red-500 text-xs font-mono">{form.formState.errors.message.message}</span>
              )}
            </div>



            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 bg-neon-green text-black font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  SEND MESSAGE
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
