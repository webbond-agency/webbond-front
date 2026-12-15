"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useMemo, useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { ChevronDown } from "lucide-react";
import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { sendNotification } from "@/app/actions/telegram-action";
import GooeyWhiteButton from "./ui/gooey-white-button";

interface FeedbackFormContentProps {
  onSuccess?: () => void;
  className?: string;
  /** "page" hides the built-in title (the page has its own) and never scrolls inside. */
  variant?: "modal" | "page";
}

const FIELD =
  "h-[54px] w-full border border-white/25 bg-white/[0.04] px-4 font-montserrat text-[16px] font-light text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] placeholder:text-white/55 transition-colors hover:border-white/45 focus-visible:border-white focus-visible:ring-0 md:text-[15px]";

function Chips({
  options,
  value,
  onChange,
  name,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  name: string;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-[8px]">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "min-h-[44px] border px-[14px] py-[10px] text-left font-montserrat text-[14px] font-light leading-[120%] transition-colors",
              active
                ? "border-white bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_45%,#a7a9ad_100%)] text-black"
                : "border-white/25 bg-white/[0.04] text-white hover:border-white/60",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

const LABEL =
  "mb-[10px] block font-montserrat text-[12px] font-normal uppercase tracking-[0.12em] text-white/60";

const INTERESTED_SERVICE_VALUES = [
  "system",
  "automation",
  "traffic",
  "website",
  "consultation",
  "audit",
  "other",
] as const;

const FeedbackFormContent = ({
  onSuccess,
  className,
  variant = "modal",
}: FeedbackFormContentProps) => {
  const isPage = variant === "page";
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const t = useTranslations("FeedbackModal");

  const languageOptions = useMemo(
    () => [
      { value: "da", label: t("form.languages.da") },
      { value: "en", label: t("form.languages.en") },
      { value: "uk", label: t("form.languages.uk") },
      { value: "ru", label: t("form.languages.ru") },
    ],
    [t],
  );

  const serviceOptions = useMemo(
    () => [
      { value: "system", label: t("form.services.system") },
      { value: "automation", label: t("form.services.automation") },
      { value: "traffic", label: t("form.services.traffic") },
      { value: "website", label: t("form.services.website") },
      { value: "consultation", label: t("form.services.consultation") },
      { value: "audit", label: t("form.services.audit") },
      { value: "other", label: t("form.services.other") },
    ],
    [t],
  );

  const formSchema = z
    .object({
      username: z.string().min(2, {
        message: t("validation.nameMin"),
      }),
      phone: z
        .string()
        .min(1, { message: t("validation.phoneRequired") })
        .refine(
          (value) => {
            if (!isValidPhoneNumber(value)) return false;
            // Strict check for Ukraine: +380 XX XXX XX XX is exactly 13 characters
            if (value.startsWith("+380") && value.length !== 13) return false;
            return true;
          },
          {
            message: t("validation.phoneInvalid"),
          },
        ),
      email: z.email({
        message: t("validation.emailInvalid"),
      }),
      preferredLanguage: z
        .string()
        .refine((v) => ["da", "en", "uk", "ru"].includes(v), {
          message: t("validation.languageRequired"),
        }),
      interestedService: z
        .string()
        .refine(
          (v) => (INTERESTED_SERVICE_VALUES as readonly string[]).includes(v),
          {
            message: t("validation.serviceRequired"),
          },
        ),
      otherServiceNote: z.string().max(200, {
        message: t("validation.messageMax"),
      }),
      message: z
        .string()
        .min(1, {
          message: t("validation.messageRequired"),
        })
        .max(1000, {
          message: t("validation.messageMax"),
        }),
    })
    .superRefine((data, ctx) => {
      if (
        data.interestedService === "other" &&
        data.otherServiceNote.trim().length === 0
      ) {
        ctx.addIssue({
          code: "custom",
          message: t("validation.otherServiceRequired"),
          path: ["otherServiceNote"],
        });
      }
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      username: "",
      phone: "",
      email: "",
      preferredLanguage: "",
      interestedService: "system",
      otherServiceNote: "",
      message: "",
    },
  });

  const interestedService = useWatch({
    control: form.control,
    name: "interestedService",
  });

  useEffect(() => {
    if (interestedService !== "other") {
      form.setValue("otherServiceNote", "");
      form.clearErrors("otherServiceNote");
    }
  }, [interestedService, form]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setSubmissionError(null);
    try {
      const languageLabel =
        languageOptions.find((o) => o.value === data.preferredLanguage)
          ?.label ?? data.preferredLanguage;
      const serviceLabel =
        serviceOptions.find((o) => o.value === data.interestedService)?.label ??
        data.interestedService;
      const otherServiceNoteLine = data.otherServiceNote.trim()
        ? `\n📝 <b>Andet (præcisering):</b> ${data.otherServiceNote.trim()}`
        : "";
      const message = `<b>🔔 Ny anmodning om konsultation</b>\n\n👤 <b>Navn:</b> ${data.username}\n📱 <b>Telefon:</b> <code>${data.phone}</code>\n📧 <b>E-mail:</b> ${data.email}\n🌐 <b>Sprog:</b> ${languageLabel}\n🛠 <b>Service:</b> ${serviceLabel}${otherServiceNoteLine}\n💬 <b>Besked:</b> ${data.message}\n\n<i>🚀 Anmodning fra kontaktformularen</i>`;

      await sendNotification(message, { parseMode: "HTML" });

      // Success - notify parent to switch view or close
      if (onSuccess) onSuccess();
      form.reset();
    } catch (error) {
      console.error("Failed to send notification:", error);
      setSubmissionError(t("validation.submitError"));
    }
  };

  return (
    <div className={cn("relative w-full", className)}>
      <div
        className={cn(
          !isPage &&
            "[@media(max-height:800px)]:max-h-[calc(90dvh-80px)] [@media(max-height:800px)]:overflow-y-auto [@media(max-height:800px)]:overflow-x-hidden scrollbar scrollbar-w-[2px] scrollbar-thumb-white/30 scrollbar-track-transparent pr-1",
        )}
      >
        {!isPage && (
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col"
          >
            <h2 className="mb-[16px] font-manrope text-[32px] font-light uppercase leading-[115%] text-white md:text-[44px]">
              {t("title")}
            </h2>
            <p className="mb-[24px] font-montserrat text-[14px] font-light leading-[140%] text-white/80">
              {t("description")}
            </p>
          </m.div>
        )}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="flex w-full flex-col gap-[18px]"
          >
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder={t("form.namePlaceholder")}
                        autoComplete="name"
                        {...field}
                        className={FIELD}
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
                    <FormControl>
                      <Input
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder={t("form.emailPlaceholder")}
                        {...field}
                        className={FIELD}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div
                      className={cn(
                        "relative flex h-[54px] items-center overflow-hidden border bg-white/[0.04] transition-colors focus-within:border-white",
                        form.formState.errors.phone
                          ? "border-red-500"
                          : "border-white/25 hover:border-white/45",
                      )}
                    >
                      <PhoneInput
                        placeholder={t("form.phonePlaceholder")}
                        defaultCountry="DK"
                        countries={[
                          "DK", "UA", "PL", "DE", "FR", "IT", "ES", "RO", "MD", "SK", "HU",
                          "AT", "BE", "BG", "CY", "CZ", "EE", "FI", "GR", "IE", "LT", "LU",
                          "MT", "NL", "PT", "SE", "SI", "NO", "CH", "GB", "US",
                        ]}
                        international
                        withCountryCallingCode
                        limitMaxLength={true}
                        autoComplete="tel"
                        value={field.value}
                        onChange={field.onChange}
                        className="flex h-full w-full items-center font-montserrat text-[16px] font-light text-white md:text-[15px]
                        [&>input]:h-full [&>input]:min-w-0 [&>input]:border-none [&>input]:bg-transparent [&>input]:px-4 [&>input]:outline-none [&>input]:placeholder:text-white/55
                        [&_select]:appearance-none
                        [&_.PhoneInputCountry]:flex [&_.PhoneInputCountry]:h-full [&_.PhoneInputCountry]:items-center [&_.PhoneInputCountry]:gap-[8px] [&_.PhoneInputCountry]:border-r [&_.PhoneInputCountry]:border-white/20 [&_.PhoneInputCountry]:pl-4 [&_.PhoneInputCountry]:pr-[36px]
                        [&_.PhoneInputCountryIcon]:h-[20px]! [&_.PhoneInputCountryIcon]:w-[28px]! [&_.PhoneInputCountryIcon]:shadow-none!
                        [&_.PhoneInputCountrySelectArrow]:hidden!"
                      />
                      <div className="pointer-events-none absolute left-[52px]">
                        <ChevronDown className="h-5 w-5 text-white/80" />
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interestedService"
              render={({ field }) => (
                <FormItem>
                  <span className={LABEL}>{t("form.serviceLabel")}</span>
                  <FormControl>
                    <Chips
                      name={t("form.serviceLabel")}
                      options={serviceOptions}
                      value={field.value}
                      onChange={(v) => field.onChange(v)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {interestedService === "other" ? (
              <FormField
                control={form.control}
                name="otherServiceNote"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder={t("form.servicePlaceholder")}
                        {...field}
                        className={FIELD}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}

            <FormField
              control={form.control}
              name="preferredLanguage"
              render={({ field }) => (
                <FormItem>
                  <span className={LABEL}>{t("form.languagePlaceholder")}</span>
                  <FormControl>
                    <Chips
                      name={t("form.languagePlaceholder")}
                      options={languageOptions}
                      value={field.value}
                      onChange={(v) => field.onChange(v)}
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
                  <FormControl>
                    <Textarea
                      placeholder={t("form.messagePlaceholder")}
                      {...field}
                      className={cn(FIELD, "h-auto min-h-[130px] resize-y py-[14px] leading-[140%]")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {submissionError && (
              <p className="text-center font-montserrat text-[14px] text-red-500">
                {submissionError}
              </p>
            )}
            <GooeyWhiteButton
              type="submit"
              text={t("form.submit")}
              loadingText={t("form.loading")}
              disabled={form.formState.isSubmitting}
              isLoading={form.formState.isSubmitting}
              className="mt-[6px] w-full text-center font-montserrat text-[14px] font-light text-black"
              height={56}
            />
          </form>
        </Form>
      </div>
    </div>
  );
};

export default FeedbackFormContent;
