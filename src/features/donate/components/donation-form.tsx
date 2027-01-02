"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, domMax, LazyMotion } from "framer-motion";
import { Building2, User } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MotionDiv, MuLink } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useDebounce } from "@/hooks/use-debounce";
import { submitDonationForm, submitSubscription } from "../api/donate.api";
import {
  individualOneTimeTiers,
  individualSubscriptionTiers,
  orgOneTimeTiers,
  orgSubscriptionTiers,
} from "../data/donate.data";
import { type DonationFormData, donationFormSchema } from "../schemas/donate.schema";
import type { DonationTier, PaymentEvents } from "../types/donate.types";
import {
  buildDonationParams,
  type DonationMode,
  type DonorType,
  parseDonationParams,
} from "../utils/donate.utils";
import { TierCard } from "./tier-card";

function getTiers(donorType: DonorType, mode: DonationMode): DonationTier[] {
  if (mode === "one-time") {
    return donorType === "org" ? orgOneTimeTiers : individualOneTimeTiers;
  }
  return donorType === "org" ? orgSubscriptionTiers : individualSubscriptionTiers;
}

export function DonationForm() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [donorType, setDonorType] = useState<DonorType>("individual");
  const [mode, setMode] = useState<DonationMode>("one-time");
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);
  const [amountReset, setAmountReset] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "open" | "verifying">("idle");
  const [unconfirmedPaymentId, setUnconfirmedPaymentId] = useState("");
  const urlAmount = useDebounce(customAmount, 400);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    watch,
    setValue,
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationFormSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      donationName: "",
      email: "",
      phone: "",
      panNumber: "",
      address: "",
      isOrganisation: false,
      organisationName: "",
      termsAccepted: false,
      donationAmount: 0,
      donationType: "one-time",
    },
  });

  const totalAmount = watch("donationAmount") || 0;
  const isOrganisation = donorType === "org";

  // Seed initial selection from the URL once on mount (deep-linking / shared links).
  useEffect(() => {
    const parsed = parseDonationParams(searchParams);
    const tiers = getTiers(parsed.donorType, parsed.mode);
    const matchedTier = parsed.tierId ? tiers.find((t) => t.id === parsed.tierId) : undefined;

    setDonorType(parsed.donorType);
    setMode(parsed.mode);
    setValue("isOrganisation", parsed.donorType === "org", { shouldValidate: true });

    if (matchedTier) {
      setSelectedTierId(matchedTier.id);
      setValue("donationAmount", matchedTier.amount, { shouldValidate: true });
    } else if (parsed.amount) {
      setCustomAmount(String(parsed.amount));
      setValue("donationAmount", parsed.amount, { shouldValidate: true });
    }

    setValue(
      "donationType",
      parsed.mode === "one-time" ? "one-time" : parsed.donorType === "org" ? "yearly" : "monthly",
      { shouldValidate: true },
    );

    setHydrated(true);
    // Intentionally runs once: this only seeds initial state from the URL the
    // page was loaded with, it does not re-sync on every searchParams change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the URL in sync with the current selection after the initial hydration.
  useEffect(() => {
    if (!hydrated) return;
    const params = buildDonationParams({
      donorType,
      mode,
      tierId: selectedTierId,
      amount: selectedTierId ? null : urlAmount ? Number(urlAmount) : null,
    });
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [hydrated, donorType, mode, selectedTierId, urlAmount, pathname, router]);

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setPaymentStatus("idle");
      toast.dismiss("donation-loading");
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const currentTiers = useMemo(() => getTiers(donorType, mode), [donorType, mode]);

  const cadenceLabel = mode === "one-time" ? "One-Time" : isOrganisation ? "Per Year" : "Per Month";

  const isPaying = isSubmitting || paymentStatus !== "idle";

  const submitHint =
    totalAmount <= 0
      ? "Choose an amount to continue."
      : errors.donationAmount
        ? "Correct the amount to continue."
        : isValid
          ? ""
          : "Fill in every field marked * and accept the terms to continue.";

  const resetAmount = () => {
    if (!selectedTierId && !customAmount) return;
    setSelectedTierId(null);
    setCustomAmount("");
    setValue("donationAmount", 0, { shouldValidate: true });
    setAmountReset(true);
  };

  const handleDonorTypeChange = (value: string) => {
    const next = value as DonorType;
    setDonorType(next);
    setValue("isOrganisation", next === "org", { shouldValidate: true });
    if (next !== "org") {
      setValue("address", "", { shouldValidate: true });
    }
    resetAmount();
    setValue(
      "donationType",
      mode === "one-time" ? "one-time" : next === "org" ? "yearly" : "monthly",
      {
        shouldValidate: true,
      },
    );
  };

  const handleModeChange = (value: string) => {
    const next = value as DonationMode;
    setMode(next);
    resetAmount();
    setValue(
      "donationType",
      next === "one-time" ? "one-time" : isOrganisation ? "yearly" : "monthly",
      { shouldValidate: true },
    );
  };

  const handleTierSelect = (tier: DonationTier) => {
    setSelectedTierId(tier.id);
    setAmountReset(false);
    setCustomAmount("");
    setValue("donationAmount", tier.amount, { shouldValidate: true });
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setAmountReset(false);
    setSelectedTierId(null);
    setValue("donationAmount", parseFloat(value) || 0, { shouldValidate: true });
  };

  const onSubmit = async (data: DonationFormData) => {
    try {
      const isOneTime = data.donationType === "one-time";

      toast.loading(
        isOneTime ? "Processing your donation..." : "Setting up your recurring support...",
        { id: "donation-loading" },
      );

      const payload = {
        amount: data.donationAmount,
        name: data.name,
        email: data.email,
        mobile: data.phone,
        pan: data.panNumber,
        address: data.isOrganisation ? data.address : undefined,
        donationType: data.donationType,
        isOrganisation: data.isOrganisation,
        organisationName: data.organisationName,
        donationName: data.donationName,
      };

      const events: PaymentEvents = {
        onDismiss: () => setPaymentStatus((status) => (status === "verifying" ? status : "idle")),
        onVerifying: () => {
          setPaymentStatus("verifying");
          toast.loading("Confirming your payment, please don't close this page", {
            id: "donation-loading",
          });
        },
        onVerifyFailed: (paymentId) => {
          setUnconfirmedPaymentId(paymentId);
          setPaymentStatus("idle");
          toast.dismiss("donation-loading");
        },
      };

      setPaymentStatus("open");

      if (isOneTime) {
        await submitDonationForm(payload, events);
      } else {
        await submitSubscription(payload, events);
      }

      toast.dismiss("donation-loading");
    } catch (error) {
      setPaymentStatus("idle");
      toast.dismiss("donation-loading");
      console.error("Donation submission error:", error);
    }
  };

  return (
    <Section id="donate-form" className="scroll-mt-20">
      <div>
        <div className="flex flex-col items-center gap-3">
          <Tabs value={donorType} onValueChange={handleDonorTypeChange}>
            <TabsList>
              <TabsTrigger
                value="individual"
                className="flex-1 whitespace-normal sm:whitespace-nowrap"
              >
                <User /> Individual / Alumni
              </TabsTrigger>
              <TabsTrigger value="org" className="flex-1 whitespace-normal sm:whitespace-nowrap">
                <Building2 /> Organisation / Institution
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs value={mode} onValueChange={handleModeChange}>
            <TabsList>
              <TabsTrigger value="one-time">One-time</TabsTrigger>
              <TabsTrigger value="subscription">Subscription</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <SectionHeading
          title={
            mode === "one-time"
              ? "One-time Donation"
              : isOrganisation
                ? "Annual Subscription"
                : "Monthly Subscription"
          }
          description={
            mode === "one-time"
              ? "Choose a pre-defined amount or enter a custom amount."
              : "Sustained support. Lasting impact."
          }
          className="mt-10"
        />

        <div role="status">
          {amountReset && (
            <p className="mt-4 text-center text-sm font-medium text-brand-blue">
              Your amount was reset. Please choose again.
            </p>
          )}
        </div>

        <div
          className={
            mode === "subscription" && !isOrganisation
              ? "mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5"
              : "mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
          }
        >
          <LazyMotion features={domMax}>
            <AnimatePresence mode="popLayout">
              {currentTiers.map((tier, i) => (
                <MotionDiv
                  key={`${donorType}-${mode}-${tier.id}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                >
                  <TierCard
                    tier={tier}
                    isSelected={selectedTierId === tier.id}
                    cadenceLabel={cadenceLabel}
                    onSelect={() => handleTierSelect(tier)}
                  />
                </MotionDiv>
              ))}
            </AnimatePresence>
          </LazyMotion>
        </div>

        <Card className="mt-6 flex flex-col gap-3 border-muted-foreground/20 p-5 shadow-none sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-foreground">Custom Amount</p>
            <p className="text-sm text-muted-foreground">
              Enter any amount you wish to contribute.
            </p>
            {errors.donationAmount && (
              <p id="custom-amount-error" className="mt-1 text-sm text-destructive">
                {errors.donationAmount.message}
              </p>
            )}
          </div>
          <div className="relative w-full sm:w-40">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              ₹
            </span>
            <Input
              type="number"
              min="1"
              aria-label="Custom amount in rupees"
              aria-invalid={customAmount && errors.donationAmount ? true : undefined}
              aria-describedby={errors.donationAmount ? "custom-amount-error" : undefined}
              placeholder="Enter amount"
              value={customAmount}
              onChange={(e) => handleCustomAmountChange(e.target.value)}
              className="pl-7"
            />
          </div>
        </Card>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
          <div className="space-y-6 border-t border-muted-foreground/10 pt-8">
            <h3 className="text-lg font-bold text-foreground">Your Details</h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField id="name" label="Full Name" required error={errors.name?.message}>
                <Input {...register("name")} autoComplete="name" placeholder="John Doe" />
              </FormField>

              <FormField id="donationName" label="Dedicate this donation to (optional)">
                <Input
                  {...register("donationName")}
                  placeholder="e.g. In honor of someone special"
                />
              </FormField>

              <FormField id="email" label="Email Address" required error={errors.email?.message}>
                <Input
                  type="email"
                  {...register("email")}
                  autoComplete="email"
                  placeholder="john@example.com"
                />
              </FormField>

              <FormField id="phone" label="Phone Number" required error={errors.phone?.message}>
                <Input
                  type="tel"
                  {...register("phone")}
                  autoComplete="tel"
                  placeholder="+91 9876543210"
                />
              </FormField>

              <FormField id="pan" label="PAN Number" required error={errors.panNumber?.message}>
                <Input
                  {...register("panNumber", {
                    onChange: (e) => {
                      e.target.value = e.target.value.toUpperCase();
                    },
                  })}
                  autoComplete="off"
                  placeholder="ABCDE1234F"
                  maxLength={10}
                />
              </FormField>

              {isOrganisation && (
                <FormField
                  id="orgName"
                  label="Organisation Name"
                  required
                  error={errors.organisationName?.message}
                >
                  <Input
                    {...register("organisationName")}
                    autoComplete="organization"
                    placeholder="Acme Corp"
                  />
                </FormField>
              )}
            </div>

            {isOrganisation && (
              <FormField id="address" label="Address" required error={errors.address?.message}>
                <Textarea
                  {...register("address")}
                  autoComplete="street-address"
                  placeholder="Full address"
                  rows={3}
                />
              </FormField>
            )}
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="termsAccepted"
              {...register("termsAccepted")}
              aria-required
              aria-invalid={errors.termsAccepted ? true : undefined}
              aria-describedby={errors.termsAccepted ? "termsAccepted-error" : undefined}
              className="mt-0.5"
            />
            <div className="flex-1">
              <Label
                htmlFor="termsAccepted"
                className="text-xs font-normal leading-relaxed text-muted-foreground"
              >
                I agree to the{" "}
                <MuLink
                  href="/terms-and-conditions"
                  newTab
                  className="text-brand-blue hover:underline"
                >
                  Terms
                </MuLink>
                ,{" "}
                <MuLink href="/privacy-policy" newTab className="text-brand-blue hover:underline">
                  Privacy Policy
                </MuLink>{" "}
                and{" "}
                <MuLink href="/refund-policy" newTab className="text-brand-blue hover:underline">
                  Refund Policy
                </MuLink>
                .
              </Label>
              {errors.termsAccepted && (
                <p id="termsAccepted-error" className="mt-1 text-sm text-destructive">
                  {errors.termsAccepted.message}
                </p>
              )}
            </div>
          </div>

          <div role="alert" className="empty:hidden">
            {unconfirmedPaymentId && (
              <Card className="gap-2 border-destructive p-4 text-sm">
                <p className="text-base font-semibold text-destructive">
                  We couldn&apos;t confirm your payment
                </p>
                <p className="text-sm">
                  Please don&apos;t pay again. If money was taken from your account, email{" "}
                  <MuLink
                    href={`mailto:donation@mulearn.org?subject=${encodeURIComponent(`Donation not confirmed: ${unconfirmedPaymentId}`)}`}
                    className="font-medium text-brand-blue hover:underline"
                  >
                    donation@mulearn.org
                  </MuLink>{" "}
                  with this payment ID:{" "}
                  <span className="break-all font-mono font-semibold">{unconfirmedPaymentId}</span>
                </p>
              </Card>
            )}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-muted-foreground/10 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Total Contribution
              </p>
              <p className="text-3xl font-bold tracking-tight text-foreground">
                ₹{Math.max(totalAmount, 0).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:items-end">
              <Button
                type="submit"
                size="lg"
                className="w-full text-base font-semibold sm:w-auto"
                disabled={!isValid || totalAmount === 0 || isPaying}
              >
                {paymentStatus === "verifying"
                  ? "Confirming payment..."
                  : isPaying
                    ? "Processing..."
                    : mode === "one-time"
                      ? "Proceed to Payment"
                      : "Subscribe"}
              </Button>
              <p role="status" className="text-sm text-muted-foreground">
                {submitHint}
              </p>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}
