import { toast } from "sonner";
import { clientEnv } from "@/config/env.client";
import { publicGateway } from "@/lib/fetcher";
import { endpoints } from "@/shared/api/endpoints";
import { getApiResponseError } from "@/shared/hooks/use-get-error";
import type { ApiResponse } from "@/shared/types/api.types";
import type {
  DonateOrderApiResponse,
  DonateSubscriptionCreateApiResponse,
  DonateVerifyApiResponse,
  DonationFormPayload,
  PaymentEvents,
  RazorpayErrorResponse,
  RazorpayOrderResponse,
  RazorpaySubscriptionResponse,
} from "../types/donate.types";

const createBaseRazorpayOptions = (data: DonationFormPayload, razorpayKey: string) => ({
  key: razorpayKey,
  name: "MuLearn Foundation",
  image: "/assets/logo.webp",
  prefill: {
    name: data.name,
    email: data.email,
    contact: data.mobile,
  },
  notes: {
    donation_type: data.donationType,
    is_organisation: data.isOrganisation.toString(),
    organisation_name: data.organisationName || "N/A",
  },
  theme: {
    color: "#456ff6",
  },
});

const handlePaymentSuccess = (
  receipt: DonateVerifyApiResponse,
  data: DonationFormPayload,
  paymentId: string,
) => {
  sessionStorage.setItem(
    "donationData",
    JSON.stringify({
      donationType: data.donationType,
      amount: data.amount,
      name: data.name,
      email: data.email,
      paymentId,
      invoiceNumber: receipt.invoice_number,
      invoicePdf: receipt.invoice_pdf,
    }),
  );

  const storeData = sessionStorage.getItem("donationData");
  if (storeData) {
    window.location.href = "/donate/success";
  } else {
    console.error("Failed to store donation data.");
    toast.error("Payment successful but unable to load receipt.");
  }
};

const handlePaymentError = (response: RazorpayErrorResponse) => {
  toast.error(response.error.description || "Payment failed. Please try again.");
  console.error("Payment failed:", response.error);
};

const loadRazorpayScript = async (): Promise<void> => {
  if (window.Razorpay) return;

  const script = document.createElement("script");
  script.src = "https://checkout.razorpay.com/v1/checkout.js";

  await new Promise<void>((resolve, reject) => {
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(
        new Error(
          "Could not load the payment window. Check your connection or ad blocker, then try again.",
        ),
      );
    };
    document.body.appendChild(script);
  });
};

const getRazorpayKey = (): string => {
  const razorpayKey = clientEnv.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  if (!razorpayKey) {
    toast.error("Payment configuration error. Please contact support.");
    console.error("NEXT_PUBLIC_RAZORPAY_KEY_ID is not configured");
    throw new Error("Razorpay key is missing");
  }
  return razorpayKey;
};

export const submitDonationForm = async (data: DonationFormPayload, events?: PaymentEvents) => {
  try {
    await loadRazorpayScript();

    const envelope = await publicGateway.post<ApiResponse<DonateOrderApiResponse>>(
      endpoints.donation.order,
      {
        amount: data.amount,
        currency: data.currency || "INR",
        name: data.name,
        donation_name: data.donationName,
        company: data.isOrganisation ? data.organisationName : undefined,
        email: data.email,
        phone_number: data.mobile,
        pan_number: data.pan,
        address: data.address,
        donation_type: data.donationType,
        is_organisation: data.isOrganisation,
      },
    );

    const paymentId = envelope.response.id;
    const paymentAmount = envelope.response.amount;
    const currency = envelope.response.currency;

    const razorpayKey = getRazorpayKey();
    const baseOptions = createBaseRazorpayOptions(data, razorpayKey);

    const options = {
      ...baseOptions,
      amount: paymentAmount,
      currency: currency,
      description: `Donation - ${data.donationType.charAt(0).toUpperCase() + data.donationType.slice(1)}`,
      order_id: paymentId,
      handler: (response: RazorpayOrderResponse) => {
        events?.onVerifying();
        publicGateway
          .post<ApiResponse<DonateVerifyApiResponse>>(endpoints.donation.verify, {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          })
          .then((res) => {
            toast.success(
              res.message?.general?.[0] || "Payment Successful! Thank you for your donation.",
            );
            handlePaymentSuccess(res.response, data, response.razorpay_payment_id);
          })
          .catch((error) => {
            console.error("Payment verification error:", error);
            events?.onVerifyFailed(response.razorpay_payment_id);
            toast.error(
              getApiResponseError(error, {
                fallback: "Error in validating payment. Please contact support.",
              }),
            );
          });
      },
      modal: {
        ondismiss: () => {
          toast.error("Payment cancelled");
          events?.onDismiss();
        },
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.on("payment.failed", handlePaymentError);

    rzp1.open();
  } catch (error: unknown) {
    console.error("Donation submission error:", error);
    toast.error(
      getApiResponseError(error, { fallback: "Error in processing donation. Please try again." }),
    );
    throw error;
  }
};

export const submitSubscription = async (data: DonationFormPayload, events?: PaymentEvents) => {
  try {
    await loadRazorpayScript();

    const envelope = await publicGateway.post<ApiResponse<DonateSubscriptionCreateApiResponse>>(
      endpoints.donation.subscription,
      {
        amount: data.amount,
        currency: data.currency || "INR",
        name: data.name,
        donation_name: data.donationName,
        company: data.isOrganisation ? data.organisationName : undefined,
        email: data.email,
        phone_number: data.mobile,
        pan_number: data.pan,
        address: data.address,
        donation_type: data.donationType,
        is_organisation: data.isOrganisation,
      },
    );

    const subscriptionId = envelope.response.subscription_id;
    const amount = envelope.response.amount;

    const razorpayKey = getRazorpayKey();
    const baseOptions = createBaseRazorpayOptions(data, razorpayKey);

    const options = {
      ...baseOptions,
      subscription_id: subscriptionId,
      description: `${data.donationType.charAt(0).toUpperCase() + data.donationType.slice(1)} Recurring Donation - ₹${(amount / 100).toLocaleString("en-IN")}`,
      handler: (response: RazorpaySubscriptionResponse) => {
        events?.onVerifying();
        publicGateway
          .post<ApiResponse<DonateVerifyApiResponse>>(endpoints.donation.subscriptionVerify, {
            razorpay_subscription_id: response.razorpay_subscription_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          })
          .then((res) => {
            toast.success(
              res.message?.general?.[0] ||
                "Subscription Successful! Thank you for your recurring donation.",
            );
            handlePaymentSuccess(res.response, data, response.razorpay_payment_id);
          })
          .catch((error) => {
            console.error("Subscription verification error:", error);
            events?.onVerifyFailed(response.razorpay_payment_id);
            toast.error(
              getApiResponseError(error, {
                fallback: "Error in validating subscription. Please contact support.",
              }),
            );
          });
      },
      modal: {
        ondismiss: () => {
          toast.error("Subscription cancelled");
          events?.onDismiss();
        },
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.on("payment.failed", handlePaymentError);

    rzp1.open();
  } catch (error: unknown) {
    console.error("Subscription submission error:", error);
    toast.error(
      getApiResponseError(error, {
        fallback: "Error in processing subscription. Please try again.",
      }),
    );
    throw error;
  }
};
