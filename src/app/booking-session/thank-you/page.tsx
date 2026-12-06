import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Button, ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { ConfirmationPanel } from "@/components/sections/ConfirmationPanel";
import { BookingTracker } from "@/components/analytics/BookingTracker";
import { getBooking, isValidBookingId } from "@/lib/bookings";
import { designSession } from "@/lib/data/packages";
import { formatSessionDate, SESSION_TIMEZONE_LABEL } from "@/lib/bookingSchedule";

export const metadata: Metadata = {
  title: "Booking Confirmed | Jam Space",
  description: "Your Jam Space design session is booked and paid. We look forward to seeing you at your booked time.",
  robots: { index: false, follow: false },
};

export default async function BookingSessionThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { ref } = await searchParams;
  if (!isValidBookingId(ref)) redirect("/packages");

  // Only the payment callback sends people here, after SSLCommerz validation.
  // A booking we know failed or was cancelled goes to the cancellation page.
  const booking = await getBooking(ref);
  if (booking && (booking.status === "Failed" || booking.status === "Cancelled")) {
    redirect(`/booking-session/payment-cancelled?status=${booking.status.toLowerCase()}&ref=${ref}`);
  }

  const firstName = booking?.name.split(/\s+/)[0];
  const sessionDate = formatSessionDate(booking?.sessionDate);
  const sessionTime = booking?.sessionTime;

  return (
    <>
      <BookingTracker bookingId={ref} value={designSession.price} />

      <ConfirmationPanel
        reference={ref}
        title="Thank You."
        primaryAction={
          <a
            href={`/api/booking/invoice?ref=${ref}`}
            download
            className={buttonClasses("primary")}
          >
            Download Invoice
            <ButtonArrow />
          </a>
        }
        secondaryAction={
          <Button href="/" variant="outline">
            Back To Home
          </Button>
        }
      >
        {sessionDate && sessionTime ? (
          <>
            <p>
              {firstName ? `${firstName}, your` : "Your"} design session is
              confirmed and your payment of {designSession.priceLabel} has been
              received.
            </p>
            <div className="mx-auto mt-6 w-full max-w-sm border border-border text-left">
              <dl className="grid grid-cols-2">
                <div className="border-r border-border p-4">
                  <dt className="text-xs text-muted">Session Date</dt>
                  <dd className="mt-1 text-base text-foreground">{sessionDate}</dd>
                </div>
                <div className="p-4">
                  <dt className="text-xs text-muted">Session Time</dt>
                  <dd className="mt-1 text-base text-foreground">{sessionTime}</dd>
                </div>
              </dl>
              <p className="border-t border-border px-4 py-2 text-xs text-muted">
                {designSession.duration} · {SESSION_TIMEZONE_LABEL} (UTC+6)
              </p>
            </div>
            <p className="mt-6">
              A member of our design team will be in touch before your session
              to confirm the details.
            </p>
          </>
        ) : (
          <p>
            {firstName ? `${firstName}, your` : "Your"} design session is
            confirmed and your payment of {designSession.priceLabel} has been
            received. A member of our design team will contact you within one
            business day to schedule your session at a time that suits you.
          </p>
        )}
        <p className="mt-3 text-sm">
          A confirmation email with your invoice is on its way. Please keep your
          reference number for any future correspondence.
        </p>
      </ConfirmationPanel>

      <Faq />
    </>
  );
}
