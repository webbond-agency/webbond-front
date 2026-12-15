"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import GooeyWhiteButton from "./ui/gooey-white-button";

const FeedbackModal = dynamic(() => import("@/components/feedback-modal"), {
  ssr: false,
});

/** White gooey button that opens the contact form. */
export default function OrderButton(props: {
  text: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <GooeyWhiteButton {...props} onClick={() => setOpen(true)} />
      <FeedbackModal isOpen={open} onOpenChange={setOpen} />
    </>
  );
}
