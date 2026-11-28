import { redirect } from "next/navigation";
import { jkbfLinks } from "@/lib/event-config";

export default function TicketPage() {
  redirect(jkbfLinks.ticketsArtatix);
}
