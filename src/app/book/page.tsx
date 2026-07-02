import { Suspense } from "react";
import BookingWizard from "./booking-wizard";

export default function BookPage() {
  return (
    <Suspense fallback={null}>
      <BookingWizard />
    </Suspense>
  );
}
