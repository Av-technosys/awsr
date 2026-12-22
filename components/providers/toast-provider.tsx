"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Toast as ToastPrimitive } from "radix-ui";
import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

type ToastMessage = { title: string; description: string; variant: "success" | "error" };
const ToastContext = createContext<((message: ToastMessage) => void) | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const [message, setMessage] = useState<(ToastMessage & { id: number }) | null>(null);
  const nextId = useRef(0);
  const notify = useCallback((toast: ToastMessage) => setMessage({ ...toast, id: ++nextId.current }), []);
  const Icon = message?.variant === "success" ? CheckCircle2 : CircleAlert;

  return (
    <ToastContext.Provider value={notify}>
      <ToastPrimitive.Provider swipeDirection="right" label={language === "hi" ? "सूचना" : "Notification"}>
        {children}
        {message && (
          <ToastPrimitive.Root
            key={message.id}
            open
            onOpenChange={(open) => { if (!open) setMessage(null); }}
            duration={message.variant === "error" ? 9000 : 6000}
            lang={language}
            className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 shadow-lg data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-bottom-2 data-[swipe=end]:translate-x-[calc(100%+2rem)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)]"
          >
            <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${message.variant === "success" ? "text-success" : "text-secondary"}`} />
            <div className="min-w-0 flex-1">
              <ToastPrimitive.Title className="text-sm font-semibold text-primary">{message.title}</ToastPrimitive.Title>
              <ToastPrimitive.Description className="mt-1 text-sm leading-6 text-text-secondary">{message.description}</ToastPrimitive.Description>
            </div>
            <ToastPrimitive.Close aria-label={language === "hi" ? "सूचना बंद करें" : "Dismiss notification"} className="-mt-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-md text-text-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              <X aria-hidden="true" className="size-4" />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        )}
        <ToastPrimitive.Viewport className="fixed right-4 bottom-4 z-[100] m-0 flex w-[calc(100%-2rem)] max-w-sm list-none flex-col gap-3 p-0 outline-none" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("ToastProvider is required.");
  return notify;
}
