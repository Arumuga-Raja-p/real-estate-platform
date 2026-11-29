"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TestimonialGlobe, type GlobeTestimonial } from "@/components/ui/testimonial-globe";
import { TESTIMONIAL_AVATARS } from "@/lib/images";

// Ordered east-to-west so autoplay turns the globe smoothly in the spin direction.
const GLOBE_REVIEWS: GlobeTestimonial[] = [
  {
    id: "singapore",
    quote:
      "Booked a family flat in Chennai from overseas without hiring a middleman. The owner shared live photos and finalized the rental directly.",
    name: "Karthik Subramanian",
    role: "Rented 3BHK Apartment",
    location: "T Nagar, Chennai",
    city: "Singapore",
    country: "SG",
    lat: 1.35,
    lng: 103.82,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    tone: 1,
  },
  {
    id: "chennai",
    quote:
      "As a first-time landlord, the platform made listing dead simple — photos, pricing, and direct tenant inquiries sorted in fifteen minutes.",
    name: "Lakshmi Iyer",
    role: "Rented out Villa",
    location: "Adyar, Chennai",
    city: "Chennai",
    country: "IN",
    lat: 13.08,
    lng: 80.27,
    image: TESTIMONIAL_AVATARS[2],
    rating: 5,
    tone: 3,
  },
  {
    id: "bangalore",
    quote:
      "I listed my apartment on a Saturday morning and had three genuine inquiries by Monday — all from verified buyers, zero broker calls.",
    name: "Priya Sharma",
    role: "Sold 2BHK Flat",
    location: "Indiranagar, Bangalore",
    city: "Bangalore",
    country: "IN",
    lat: 12.97,
    lng: 77.59,
    image: TESTIMONIAL_AVATARS[0],
    rating: 5,
    tone: 2,
  },
  {
    id: "delhi",
    quote:
      "Zero brokerage meant we saved nearly two lakhs on our new home. Scheduling visits directly with the owner made everything transparent.",
    name: "Arjun Mehta",
    role: "Bought Independent House",
    location: "South Extension, Delhi",
    city: "Delhi",
    country: "IN",
    lat: 28.61,
    lng: 77.21,
    image: TESTIMONIAL_AVATARS[1],
    rating: 5,
    tone: 4,
  },
  {
    id: "mumbai",
    quote:
      "Verified ownership checks gave us complete peace of mind. We inspected two Bandra flats over the weekend and closed the deal in 10 days.",
    name: "Ananya Deshmukh",
    role: "Bought Sea-view Flat",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    country: "IN",
    lat: 19.08,
    lng: 72.88,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    tone: 1,
  },
  {
    id: "dubai",
    quote:
      "Managing my Pune commercial unit from abroad used to require agents. Here I respond to buyer inquiries myself with zero commission.",
    name: "Rohan Kulkarni",
    role: "Listed Commercial Space",
    location: "Baner, Pune",
    city: "Dubai",
    country: "AE",
    lat: 25.2,
    lng: 55.27,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    tone: 3,
  },
  {
    id: "london",
    quote:
      "Shortlisted verified plots in Hyderabad for my parents and coordinated visit slots cleanly online — straightforward, honest, and broker-free.",
    name: "Meera Nair",
    role: "Purchased Residential Plot",
    location: "Jubilee Hills, Hyderabad",
    city: "London",
    country: "GB",
    lat: 51.51,
    lng: -0.13,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 4,
    tone: 2,
  },
  {
    id: "toronto",
    quote:
      "Clear pricing, genuine owner photos, and instant visit scheduling — easily the cleanest property experience we have used in India.",
    name: "Neha Kapoor",
    role: "Bought 3BHK Residence",
    location: "Whitefield, Bangalore",
    city: "Toronto",
    country: "CA",
    lat: 43.65,
    lng: -79.38,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    tone: 5,
  },
];

export function Testimonials() {
  return (
    <Reveal>
      <TestimonialGlobe
        items={GLOBE_REVIEWS}
        eyebrow="Verified owner & buyer reviews"
        heading="What our users say, from where they say it."
        action={
          <Link
            href="/properties"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-navy-hover"
          >
            Browse listings
            <ArrowRight size={15} />
          </Link>
        }
      />
    </Reveal>
  );
}
