"use client";

import confetti from "canvas-confetti";
import { Check, Copy, Download, Mail } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { MuImage, MuLink } from "@/components/layouts";
import { Section } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StateDisplay } from "@/components/ui/state-display";

interface DonationData {
  donationType: string;
  amount: number;
  name: string;
  email: string;
  paymentId?: string;
  invoiceNumber?: string;
  invoicePdf?: string;
}

export function DonateSuccessView() {
  const [donationData, setDonationData] = useState<DonationData | null>(null);
  const [loading, setLoading] = useState(true);

  const triggerConfetti = useCallback(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Confetti from left side
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#5bc0de", "#0275d8", "#5cb85c", "#f0ad4e", "#d9534f", "#6c5ce7", "#00b894"],
      });

      // Confetti from right side
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#5bc0de", "#0275d8", "#5cb85c", "#f0ad4e", "#d9534f", "#6c5ce7", "#00b894"],
      });
    }, 250);

    return interval;
  }, []);

  useEffect(() => {
    localStorage.removeItem("donationData");
    const storedData = sessionStorage.getItem("donationData");
    if (storedData) {
      try {
        setDonationData(JSON.parse(storedData));
        setLoading(false);
        return;
      } catch (error) {
        console.error("Failed to parse donation data:", error);
      }
    }
    const timeout = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!donationData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = triggerConfetti();
    }, 300);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
      confetti.reset();
    };
  }, [donationData, triggerConfetti]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Could not copy. Please select and copy the ID yourself.");
    }
  };

  const formatDonationType = (type: string) => {
    return type
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (!loading && !donationData) {
    return (
      <Section>
        <StateDisplay
          variant="no-results"
          title="No recent donation found"
          description="If you have just donated, contact donation@mulearn.org and we'll help."
          action={
            <Button asChild>
              <MuLink href="/donate">Go to Donate</MuLink>
            </Button>
          }
        />
      </Section>
    );
  }

  if (!donationData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin"></div>
          <p className="text-muted-foreground font-medium animate-pulse">Processing...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted flex items-center font-sans">
      <Section className="w-full">
        {/* Main Card - Split Layout */}
        <Card className="gap-0 border-0 p-0 rounded-4xl shadow-2xl shadow-brand-blue/10 overflow-hidden flex flex-col md:flex-row min-h-[500px] animate-scale-in">
          {/* Left Side: Brand & Status */}
          <div className="w-full md:w-5/12 relative overflow-hidden flex flex-col items-center justify-center p-10 text-center text-primary-foreground bg-brand-blue">
            {/* Decorative Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 bg-cyan-400/20"></div>

            <div className="relative z-10 w-full">
              <div className="mx-auto w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 ring-4 ring-white/20 shadow-xl">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm">
                  <Check className="w-8 h-8 text-brand-blue stroke-3" />
                </div>
              </div>

              <h1 className="text-3xl font-bold tracking-tight mb-3 text-primary-foreground">
                Payment Successful
              </h1>
              <p className="text-primary-foreground text-lg leading-relaxed max-w-xs mx-auto">
                Thank you for empowering the next generation of learners.
              </p>
            </div>
          </div>

          {/* Right Side: Receipt Details */}
          <div className="w-full md:w-7/12 bg-card p-8 sm:p-12 flex flex-col justify-center relative">
            {/* Watermark Logo */}
            <div className="absolute top-6 right-6 opacity-5 pointer-events-none">
              <MuImage
                src="/assets/logo.webp"
                alt=""
                className="h-16 w-auto grayscale"
                width={64}
                height={64}
              />
            </div>

            <div className="mb-8">
              <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground/60 mb-1">
                Total Contribution
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">
                  ₹{donationData.amount.toLocaleString("en-IN")}
                </span>
                <span className="text-sm font-medium text-muted-foreground">INR</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium text-muted-foreground">Donation Type</span>
                <span className="text-sm font-bold text-foreground">
                  {formatDonationType(donationData.donationType)}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium text-muted-foreground">Donor Name</span>
                <span className="text-sm font-bold text-foreground truncate max-w-[180px]">
                  {donationData.name}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <span className="text-sm font-medium text-muted-foreground">Date</span>
                <span className="text-sm font-bold text-foreground">
                  {new Date().toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              {/* Transaction ID for Razorpay */}
              {donationData.paymentId && (
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm font-medium text-muted-foreground">Transaction ID</span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    aria-label="Copy transaction ID"
                    className="font-mono text-xs"
                    onClick={() => copyToClipboard(donationData.paymentId || "")}
                  >
                    {donationData.paymentId.slice(0, 16)}...
                    <Copy />
                  </Button>
                </div>
              )}
            </div>

            {/* Status Message */}
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-8 bg-brand-blue/5 p-3 rounded-lg border border-brand-blue/10">
              <div className="bg-background p-1.5 rounded-full shadow-xs">
                <Mail className="w-4 h-4 text-brand-blue" />
              </div>
              <p>
                Receipt sent to{" "}
                <span className="font-semibold text-foreground">{donationData.email}</span>
              </p>
            </div>

            {donationData.invoicePdf && donationData.invoiceNumber && (
              <Button
                asChild
                variant="outline"
                className="mb-3 h-12 w-full text-base font-semibold"
              >
                <MuLink
                  href={`data:application/pdf;base64,${donationData.invoicePdf}`}
                  newTab={false}
                  download={`${donationData.invoiceNumber}.pdf`}
                >
                  <Download /> Download receipt
                </MuLink>
              </Button>
            )}

            <Button
              asChild
              variant="default"
              className="w-full h-12 text-base font-semibold shadow-lg shadow-brand-blue/20 hover:shadow-xl transition-all"
            >
              <MuLink href="/">Return to Home</MuLink>
            </Button>
          </div>
        </Card>

        {/* Footer Text */}
        <p className="text-center mt-6 text-sm text-muted-foreground/60">
          Need help?{" "}
          <MuLink
            href="mailto:donation@mulearn.org"
            className="text-brand-blue font-medium hover:underline"
          >
            Contact Support
          </MuLink>
        </p>
      </Section>
    </div>
  );
}
