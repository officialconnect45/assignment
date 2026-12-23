"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import validateForm from "@/lib/validateForm";

export default function NewsletterForm() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateForm(event.target, ["email"]);
    if (!errors.email) event.target.reset();
    setMessage(errors.email ?? "Thanks! This is a demo, so no email was stored.");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full md:max-w-[480px]">
      <div className="flex items-center gap-2.5 rounded-[10px] bg-white py-2 pr-2 pl-4">
        <Mail size={16} className="shrink-0 text-gold" />
        <input name="email" type="email" aria-label="Email address" autoComplete="email" placeholder="Your email address" className="min-w-0 flex-1 text-sm text-ink outline-none placeholder:text-muted" />
        <Button type="submit" size="sm">Subscribe</Button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-gold-light">{message}</p>
    </form>
  );
}
