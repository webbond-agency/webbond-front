"use client";
import { useEffect } from "react";
import { useRouter } from "@/i18n/navigation";

interface FeedbackModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * The contact form used to open in a popup. It now lives on its own page
 * (/contact) so visits and submissions can be tracked, so every button that
 * "opens" it goes to that page instead.
 */
const FeedbackModal = ({ isOpen, onOpenChange }: FeedbackModalProps) => {
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    router.push("/contact");
    onOpenChange(false);
  }, [isOpen, onOpenChange, router]);

  return null;
};

export default FeedbackModal;
