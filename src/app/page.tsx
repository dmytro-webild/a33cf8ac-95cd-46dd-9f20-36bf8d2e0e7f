"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Clock, Sparkles, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLarge"
        background="noiseDiagonalGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Fleet",
          id: "#fleet",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="UBs Car Rental"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Drive The Difference"
      description="Premium self-drive and chauffeur-driven car rentals in Indore. Clean, verified, and affordable vehicles for your next journey."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/family-enjoying-stop-their-road-trip_23-2149401851.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-young-man-looking-away_23-2147860917.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-jolly-car-dealership-agent-hired-respond-client-inquiries_482257-118268.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-choosimng-car-car-showroom_1303-26306.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/annoyed-young-bald-call-center-man-wearing-headset-sitting-desk-with-work-tools-looking-laptop-isolated-white_141793-76435.jpg",
          alt: "Customer",
        },
      ]}
      avatarText="Trusted by 500+ Happy Customers"
      buttons={[
        {
          text: "Book Your Ride Now",
          href: "https://wa.me/917974451501?text=Hi, I would like to book a car.",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: Sparkles,
          title: "Verified Vehicles",
          value: "100%",
        },
        {
          id: "m2",
          icon: Clock,
          title: "Quick Support",
          value: "24/7",
        },
        {
          id: "m3",
          icon: Wallet,
          title: "Affordable Pricing",
          value: "Best",
        },
      ]}
      title="Why Choose UBs"
      description="High standards and transparent service for every passenger."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Your Trusted Indore Travel Partner"
      description="UBs Car Rental was built on the core values of convenience, transparency, and quality. We provide clean, well-maintained vehicles to ensure your peace of mind on the road."
      bulletPoints={[
        {
          title: "Verified Quality",
          description: "Every car is thoroughly checked before every rental.",
        },
        {
          title: "Transparent Pricing",
          description: "No hidden costs, just simple, affordable rates.",
        },
        {
          title: "Local Expertise",
          description: "Serving Indore residents with dedicated local support.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-smiling-customer-holding-keys_1170-1476.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Self Drive Rental",
          description: "Total privacy for your local or long-distance trip.",
          buttonIcon: "Car",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-map-with-local-business-gps-pin-location_107791-15046.jpg",
          imageAlt: "map location marker pin",
        },
        {
          title: "Chauffeur Service",
          description: "Sit back and relax with our expert drivers.",
          buttonIcon: "User",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-business-man-by-white-car_1303-16424.jpg?_wi=1",
          imageAlt: "map location marker pin",
        },
        {
          title: "Local Trips",
          description: "Perfect for city runs and errands within Indore.",
          buttonIcon: "MapPin",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-customer-holding-keys_1170-1476.jpg?_wi=2",
          imageAlt: "map location marker pin",
        },
        {
          title: "Outstation Trips",
          description: "Comfortable, reliable cars for your long-distance travel.",
          buttonIcon: "Plane",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-station-wagon-highway-motion-toward-adventure_169016-69920.jpg?_wi=1",
          imageAlt: "map location marker pin",
        },
      ]}
      title="Our Services"
      description="Tailored rental solutions for every occasion."
    />
  </div>

  <div id="fleet" data-section="fleet">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "c1",
          name: "Economy Sedan",
          price: "₹1,200/day",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-station-wagon-highway-motion-toward-adventure_169016-69920.jpg?_wi=2",
        },
        {
          id: "c2",
          name: "Family SUV",
          price: "₹2,500/day",
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-choosing-car-car-show-room_1303-15114.jpg",
        },
        {
          id: "c3",
          name: "Premium Sedan",
          price: "₹3,000/day",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-car-parked-outside-elegant-modern-building-generative-ai_188544-8050.jpg",
        },
        {
          id: "c4",
          name: "Compact Hatch",
          price: "₹999/day",
          imageSrc: "http://img.b2bpic.net/free-photo/young-person-using-sustainable-mobility_23-2149290908.jpg",
        },
        {
          id: "c5",
          name: "Offroad SUV",
          price: "₹3,500/day",
          imageSrc: "http://img.b2bpic.net/free-photo/off-road-car-wilderness_23-2151482976.jpg",
        },
        {
          id: "c6",
          name: "Reliable Sedan",
          price: "₹1,500/day",
          imageSrc: "http://img.b2bpic.net/free-photo/person-preparing-get-driver-license_23-2150167543.jpg",
        },
      ]}
      title="Our Fleet"
      description="Check our current car availability for your next trip."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Daily",
          price: "₹1,200",
          subtitle: "Economy Sedan Plan",
          features: [
            "Hourly rate available",
            "Fuel excluded",
            "24/7 support",
          ],
          buttons: [
            {
              text: "Enquire Now",
              href: "https://wa.me/917974451501",
            },
          ],
        },
        {
          id: "p2",
          badge: "Premium",
          price: "₹2,500",
          subtitle: "SUV / Outstation Plan",
          features: [
            "Fixed daily rate",
            "Best for outstation",
            "Clean vehicles",
          ],
          buttons: [
            {
              text: "Enquire Now",
              href: "https://wa.me/917974451501",
            },
          ],
        },
      ]}
      title="Flexible Pricing Plans"
      description="Simple rates, no surprises."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="UBs Car Rental made my Indore trip extremely easy. The car was clean and the booking process was seamless via WhatsApp."
      rating={5}
      author="Rahul Verma"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-smiling_1187-3196.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-afro-hair-smile-broadly-dressed-beige-coat-strolls-city-sunny-autumn-day-uses-smartphone-with-delight-has-fun-texting-cellular-browses-web-pages_273609-55300.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-man-sitting-car-looking-back_23-2147873930.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-couple-buying-brand-new-car-local-vehicle-dealership_342744-709.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-family-buying-car_1303-13613.jpg",
          alt: "Customer",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What documents are required?",
          content: "You will need a valid original driving license and an original ID proof (Aadhar or Voter ID).",
        },
        {
          id: "q2",
          title: "Is fuel included?",
          content: "No, fuel is excluded from our rental prices.",
        },
        {
          id: "q3",
          title: "Can I go outstation?",
          content: "Yes, we allow outstation trips — please inform us in advance.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common questions about booking, policies, and vehicle rental."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get In Touch"
      description="Ready to hit the road? Contact us for bookings and queries."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your trip dates and needs...",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/location-symbol-with-landscape-background_23-2149906275.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/handsome-business-man-by-white-car_1303-16424.jpg?_wi=2"
      logoText="UBs Car Rental"
      columns={[
        {
          title: "Contact",
          items: [
            {
              label: "Call: 7974451501",
              href: "tel:+917974451501",
            },
            {
              label: "Call: 7000781762",
              href: "tel:+917000781762",
            },
            {
              label: "WhatsApp Us",
              href: "https://wa.me/917974451501",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Fleet",
              href: "#fleet",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
      ]}
      copyrightText="© 2025 UBs Car Rental, Indore. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
