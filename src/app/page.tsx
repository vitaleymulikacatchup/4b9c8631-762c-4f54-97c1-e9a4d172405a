"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitStacked from '@/components/sections/hero/HeroSplitStacked';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import ProductCardSix from '@/components/sections/product/ProductCardSix';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import SocialProofThree from '@/components/sections/socialProof/SocialProofThree';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Phone, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumSizeExtraSmallSpacing"
      background="grid"
      cardStyle="elevated-accent"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="minimal"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="PhoneHub"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Support", id: "contact" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{
            text: "Browse Phones",
            href: "products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitStacked
          title="Experience the Latest in Mobile Technology"
          description="Discover premium smartphones with cutting-edge features, stunning displays, and exceptional performance. Find the perfect phone for your lifestyle."
          tag="New Arrivals"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896729599-sd1i94m0.jpg",
              imageAlt: "Latest smartphone 2024"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896730607-51enkedg.jpg",
              imageAlt: "Premium mobile phone camera"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896731615-8zxigrpw.jpg",
              imageAlt: "Flagship smartphone display"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896732776-awxa7nsd.jpg",
              imageAlt: "Modern phone design"
            }
          ]}
          stackedVariant="card"
          imagePosition="right"
          buttons={[
            { text: "Shop Now", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="PhoneHub is your trusted destination for premium smartphones. We deliver authentic devices with expert support and competitive pricing."
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Explore Catalog", href: "products" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwelve
          title="Phone Categories"
          description="Compare our curated selection of mobile phones across different price points and performance levels"
          textboxLayout="default"
          animationType="slide-up"
          variant="border"
          useInvertedBackground="noInvert"
          features={[
            {
              id: "budget",
              label: "Budget",
              title: "Affordable smartphones for everyday use",
              items: [
                "Starting from $199",
                "6+ hour battery life",
                "HD displays",
                "5G capable models",
                "Essential features"
              ],
              buttons: [
                { text: "View Prices", href: "pricing" }
              ]
            },
            {
              id: "midrange",
              label: "Mid-Range",
              title: "Balanced performance and features",
              items: [
                "Starting from $399",
                "All-day battery performance",
                "FHD+ displays",
                "Premium processors",
                "Advanced cameras"
              ],
              buttons: [
                { text: "View Prices", href: "pricing" }
              ]
            },
            {
              id: "premium",
              label: "Premium",
              title: "Flagship technology and design",
              items: [
                "Starting from $899",
                "Multi-day battery endurance",
                "AMOLED displays",
                "Latest processors",
                "Professional camera systems"
              ],
              buttons: [
                { text: "View Prices", href: "pricing" }
              ]
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardSix
          title="Featured Phones"
          description="Browse our selection of premium smartphones from leading manufacturers"
          products={[
            {
              id: "1",
              name: "Budget Phone",
              price: "$199",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896733727-w27t2coo.jpg",
              imageAlt: "Affordable smartphone"
            },
            {
              id: "2",
              name: "Mid-Range Phone",
              price: "$399",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896735039-1okm9q8v.jpg",
              imageAlt: "Mid-range mobile phone"
            },
            {
              id: "3",
              name: "Premium Phone",
              price: "$899",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896736040-vopnmar0.jpg",
              imageAlt: "Premium flagship smartphone"
            },
            {
              id: "4",
              name: "Gaming Phone",
              price: "$799",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896736990-gfpa14v8.jpg",
              imageAlt: "Gaming mobile phone"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Pricing Plans"
          description="Choose the perfect phone category for your needs and budget"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          plans={[
            {
              id: "budget",
              badge: "Essential",
              price: "$199",
              subtitle: "Perfect for basic smartphone needs",
              buttons: [
                { text: "Buy Now", href: "products" },
                { text: "Learn More", href: "features" }
              ],
              features: [
                "6.1 inch display",
                "5000mAh battery",
                "128GB storage",
                "12MP camera",
                "1 year warranty"
              ]
            },
            {
              id: "midrange",
              badge: "Popular",
              badgeIcon: Sparkles,
              price: "$399",
              subtitle: "Best balance of performance and price",
              buttons: [
                { text: "Buy Now", href: "products" },
                { text: "Learn More", href: "features" }
              ],
              features: [
                "6.7 inch FHD+ display",
                "4500mAh battery",
                "256GB storage",
                "64MP dual camera",
                "2 year warranty"
              ]
            },
            {
              id: "premium",
              badge: "Ultimate",
              price: "$899",
              subtitle: "Top-tier technology and features",
              buttons: [
                { text: "Buy Now", href: "products" },
                { text: "Learn More", href: "features" }
              ],
              features: [
                "6.8 inch AMOLED display",
                "5000mAh battery",
                "512GB storage",
                "Triple camera system",
                "3 year warranty"
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="Our Success"
          description="Trusted by thousands of customers worldwide for quality phones and excellent service"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          metrics={[
            {
              id: "1",
              value: "50K+",
              title: "Happy Customers",
              description: "Satisfied customers across the globe",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896740237-r9iuqtqw.jpg",
              imageAlt: "Happy customer with smartphone"
            },
            {
              id: "2",
              value: "500+",
              title: "Devices Sold",
              description: "Premium phones delivered monthly",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896739211-o5uxjogl.jpg",
              imageAlt: "Mobile store retail commerce"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our phones and services"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "Are all phones authentic?",
              content: "Yes, we guarantee 100% authentic phones sourced directly from authorized manufacturers and distributors. Every device comes with official warranty documentation."
            },
            {
              id: "2",
              title: "What is the return policy?",
              content: "We offer a 30-day money-back guarantee if you're not completely satisfied with your purchase. Returns must include original packaging and accessories."
            },
            {
              id: "3",
              title: "Do you offer shipping?",
              content: "Yes, we ship to over 100 countries. Standard shipping takes 5-7 business days. Express and overnight options are available for an additional fee."
            },
            {
              id: "4",
              title: "What warranty is included?",
              content: "All phones come with the manufacturer's standard warranty (typically 1-2 years). Extended warranty plans are available for purchase at checkout."
            },
            {
              id: "5",
              title: "Can I trade in my old phone?",
              content: "Yes, we offer competitive trade-in values for used phones. Visit our trade-in page to get an instant quote on your current device."
            },
            {
              id: "6",
              title: "Do you offer financing options?",
              content: "We partner with major financing companies to offer flexible payment plans. Choose from 6, 12, or 24-month installment options at checkout."
            }
          ]}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofThree
          title="Trusted Partners"
          description="We work with the world's leading carriers and phone manufacturers"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896741374-wkkxwn20.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896742465-jvkw48oh.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896743624-jaraq4wu.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896744831-sbz9ajui.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896745853-e18wd12i.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896747159-02e311a9.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896748107-cim9q7cw.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_35vmIsFKiMtTSUSBP7nWGRgR0We/uploaded-1765896749328-7twzrsf6.jpg"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Get Expert Help"
          ctaDescription="Our phone specialists are ready to help you find the perfect device for your needs"
          ctaIcon={Phone}
          ctaButton={{
            text: "Contact Us",
            href: "mailto:support@phonehub.com"
          }}
          useInvertedBackground="noInvert"
          animationType="slide-up"
          faqs={[
            {
              id: "1",
              title: "Which phone should I buy?",
              content: "The best phone depends on your budget and needs. Our budget models start at $199, mid-range phones at $399, and premium flagships at $899+. Consider camera quality, battery life, and processing power for your use case."
            },
            {
              id: "2",
              title: "How do I know which specs matter?",
              content: "Key specs include processor (faster = better performance), RAM (more = multitasking), camera megapixels (balance with lens quality), and battery capacity (mAh). We provide detailed comparisons for each model."
            },
            {
              id: "3",
              title: "Can I customize my phone?",
              content: "Many phones offer color and storage options at checkout. We also provide premium cases, screen protectors, and accessories to customize your device."
            },
            {
              id: "4",
              title: "What payment methods do you accept?",
              content: "We accept all major credit cards, digital wallets (Apple Pay, Google Pay), and bank transfers. Installment plans are available through our financing partners."
            },
            {
              id: "5",
              title: "Is technical support included?",
              content: "Yes, all customers receive 1 year of email support. Extended support packages are available, and we partner with authorized service centers for repairs."
            },
            {
              id: "6",
              title: "How often do you get new models?",
              content: "We update our inventory with new models as they're released by manufacturers. Follow our newsletter for notifications about the latest arrivals."
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="PhoneHub"
          copyrightText="© 2025 PhoneHub. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}