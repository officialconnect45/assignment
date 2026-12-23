"use client";

import { motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FormSuccess({ title, onReset }) {
  return (
    <motion.div role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center">
      <CircleCheck size={52} strokeWidth={1.4} className="mx-auto text-gold" />
      <h2 className="mt-4 font-serif text-[28px] font-medium">{title}</h2>
      <p className="mx-auto mt-2 mb-6 max-w-sm text-sm text-muted">The form works, but this is a frontend demo, so your details were not sent or saved anywhere.</p>
      <Button variant="ghost" onClick={onReset}>Fill it in again</Button>
    </motion.div>
  );
}
