import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Bookings, Consultations & Interview Requests",
  description: "Request a ministry booking, leadership consultation, or radio and television interview with New Season Divine Ministries.",
  alternates: { canonical: "/bookings" },
};

const requests = [
  {
    title: "Bookings",
    description: "Invite Apostle Dr. Sctonda Kelly Gordon or Senior Pastor Dr. Heldin C. Gordon for speaking engagements, worship services, conferences, and special events.",
    href: "/contact?topic=booking",
    action: "Request a booking",
  },
  {
    title: "Consultations",
    description: "Inquire about ministry leadership, theological education, chaplaincy training, and organizational development consultations.",
    href: "/contact?topic=consultation",
    action: "Request a consultation",
  },
  {
    title: "Interview Requests",
    description: "Request an interview or media appearance, including inquiries related to The Sctonda Kelly Gordon Show, WNRR Gospel, and WBPI-TV 49.",
    href: "/contact?topic=interview",
    action: "Request an interview",
  },
];

export default function BookingsPage() {
  return (
    <>
      <PageHead eyebrow="Connect with us" title="Bookings, Consultations & Interview Requests" lead="We welcome opportunities to connect, collaborate, and serve. Select the type of request below to send your inquiry." />
      <section className="bg-paper pt-12 md:pt-20" aria-labelledby="featured-booking">
        <div className="wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <img src="/images/dr-sctonda-booking-2027.webp" alt="Booking graphic for Apostle Dr. Sctonda Kelly Gordon, President and Chancellor, featuring her ministry, media and professional accomplishments." width={1218} height={1292} className="mx-auto h-auto w-full max-w-[700px] rounded-xl shadow-lg" />
          <div>
            <h2 id="featured-booking" className="display text-3xl text-crimson md:text-4xl">Book Apostle Dr. Sctonda Kelly Gordon</h2>
            <p className="mt-3 font-semibold text-ink/85">President &amp; Chancellor · Award-winning Gospel Radio &amp; Television Host</p>
            <p className="mt-5 leading-relaxed text-ink/85">Available for conferences, convocations, keynote addresses, seminars, workshops, revivals, lectures, media interviews and leadership training.</p>
            <p className="mt-5 leading-relaxed text-ink/85">2021 Stellar Gospel Music Awards Gospel Announcer of the Year, Avidity Gospel Music Hall of Fame inductee and Spin Award winner.</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/contact?topic=booking" className="btn btn-crimson">Request a booking</Link>
              <a href="mailto:Sctondakellygordon@gmail.com" className="font-semibold text-crimson underline break-all">Sctondakellygordon@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper py-16 md:py-24">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          {requests.map((request) => (
            <article key={request.title} className="card flex flex-col p-7 md:p-9">
              <h2 className="display text-3xl text-crimson">{request.title}</h2>
              <p className="mt-5 flex-1 text-[1.06rem] leading-relaxed text-ink/85">{request.description}</p>
              <Link href={request.href} className="btn btn-crimson mt-8 self-start">{request.action}</Link>
            </article>
          ))}
        </div>
        <p className="wrap mt-10 text-center text-ink/75">Please include your preferred date, location or format, organization, and details of your request. Submission does not confirm availability.</p>
      </section>
    </>
  );
}