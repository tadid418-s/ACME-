import type { Metadata } from "next";
import { BookPageClient } from "./book-client";

export const metadata: Metadata = {
  title: "Book Your Detail | FUDI Car Detailing",
  description: "Choose a service, pick a time, and book your FUDI car detailing appointment in under 2 minutes.",
};

export default function BookPage() {
  return <BookPageClient />;
}
