"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle"; 
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, ExternalLink, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { handleContactForm } from "./action";

export default function Home() {
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    // 1. START LOADING (Disables the button)
    setIsPending(true);

    const formData = new FormData(event.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    }
    try{
      await handleContactForm(data);
      await new Promise((resolve) => setTimeout(resolve, 6000));
      
      setIsSuccess(true);
      (event.target as HTMLFormElement).reset();
    }
    catch(error){
      console.error("Submission failed", error);
    } finally {
      setIsPending(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }

    }

  return (
    <div className="min-h-screen bg-background font-sans">
      <nav className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-4xl mx-auto flex h-16 items-center justify-between px-6">
          <span className="font-bold text-xl tracking-tighter">DevName.</span>
          <ModeToggle />
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-20">
        <section className="space-y-6 pt-10">
          <Badge variant="secondary" className="rounded-full px-4">
            Available for new projects
          </Badge>
          <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
            Building digital products that <span className="text-emerald-600">actually work.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-[600px] leading-relaxed">
            I'm a Full-stack Developer specializing in Next.js and shadcn/ui. 
            I turn complex ideas into clean, functional code.
          </p>
          <div className="flex gap-4">
            <Button variant="success" size="lg" className="rounded-full" asChild>
              <a href="mailto:jerryrhq@gmail.com">
                <Mail className="mr-2 h-4 w-4" /> Hire Me
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full" asChild>
              <Link href="https://github.com/potatoboii69" target="_blank">
                <Github className="mr-2 h-4 w-4" /> GitHub
              </Link>
            </Button>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="space-y-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold tracking-tight">Featured Work</h2>
            <p className="text-muted-foreground">A few things I've built recently.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="overflow-hidden border-muted-foreground/20 hover:border-emerald-500/50 transition-colors transition-shadow hover:shadow-md">
              <div className="aspect-video bg-muted flex items-center justify-center text-muted-foreground italic">
                Project Preview Image
              </div>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>AI Content Engine</CardTitle>
                  <ExternalLink className="h-4 w-4 opacity-50" />
                </div>
                <CardDescription>Automated blog generation using OpenAI and Next.js 15.</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Badge variant="outline">Next.js</Badge>
                <Badge variant="outline">Tailwind</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-muted-foreground/20 hover:border-emerald-500/50 transition-colors transition-shadow hover:shadow-md">
              <div className="aspect-video bg-muted flex items-center justify-center text-muted-foreground italic">
                Project Preview Image
              </div>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>SaaS Dashboard</CardTitle>
                  <ExternalLink className="h-4 w-4 opacity-50" />
                </div>
                <CardDescription>Real-time analytics platform with shadcn/ui charts.</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Badge variant="outline">TypeScript</Badge>
                <Badge variant="outline">PostgreSQL</Badge>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CONTACT FORM SECTION */}
        <section className="space-y-8 border-t pt-20">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight">Get in touch</h2>
            <p className="text-muted-foreground">Have a project in mind? Fill out the form below.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-6 max-w-xl">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Enter your name" required disabled={isPending} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="Enter your email" required disabled={isPending} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="What can I help you with?" className="min-h-[120px]" required disabled={isPending} />
            </div>

            <Button 
              type="submit" 
              variant={isSuccess ? "outline" : "success"} 
              className="w-full sm:w-fit transition-all duration-300"
              disabled={isPending || isSuccess}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-500" />
                  Message Sent!
                </>
              ) : (
                "Send Message"
              )}
            </Button>
            
            {isSuccess && (
              <p className="text-sm text-emerald-600 font-medium animate-in fade-in slide-in-from-top-1">
                Thanks! I'll get back to you shortly.
              </p>
            )}
          </form>
        </section>

        <footer className="border-t py-10 text-center text-sm text-muted-foreground">
          <p>© 2026 Your Name. Built with React and Tailwind CSS.</p>
        </footer>
      </main>
    </div>
  );
}