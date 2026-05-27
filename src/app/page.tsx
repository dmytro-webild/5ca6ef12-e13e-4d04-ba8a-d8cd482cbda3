"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Shop",
          id: "#products",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Fashion City"
      button={{
        text: "Visit Us",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Fashion That Stands Out"
      description="Discover trendy mens and womens clothing at Fashion City in Fresno. Premium styles, affordable prices, unforgettable service."
      tagAnimation="none"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      buttonAnimation="none"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-posing_1153-2075.jpg",
          imageAlt: "Men and women in contemporary streetwear, showcasing fashion",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-joyful-teenage-girls-sunglasses-drinking_171337-7076.jpg",
          imageAlt: "Second fashion scene with trendy models in streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-couple-embracing_1153-2073.jpg",
          imageAlt: "Third fashion scene with modern clothing style",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/gen-z-person-exploring-absurdist-fashion-beauty_23-2151104064.jpg",
          imageAlt: "Fourth fashion scene with urban apparel",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-shopping-mall_23-2150585908.jpg",
          imageAlt: "Fifth fashion scene with luxury streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-jeans-wear-glasses-against-large-graffiti-wall_627829-7743.jpg",
          imageAlt: "Sixth fashion scene with stylish individuals",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Your Premier Local Clothing Destination"
      description="Fashion City is a premier local clothing destination bringing contemporary style to Fresno. We curate trendy, high-quality mens and womens collections that blend streetwear culture with accessible luxury. From bold basics to statement pieces, our mission is to help you express your unique style while delivering exceptional customer service and an inviting instore experience. Located in the heart of Fresno, we're committed to being your go-to source for the latest fashion trends."
      tagAnimation="none"
      buttonAnimation="none"
      imageSrc="http://img.b2bpic.net/free-photo/middle-eastern-customer-explores-latest-fashion-collection-mall-store_482257-118183.jpg"
      imageAlt="Interior of Fashion City boutique, showcasing a modern retail space"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "quality",
          label: "Premium Quality",
          title: "Crafted for Durability & Style",
          items: [
            "High-quality fabrics and materials",
            "Expert tailoring and finishing",
            "Garments designed to last",
          ],
        },
        {
          id: "style",
          label: "Curated Styles",
          title: "Stay Ahead of Trends",
          items: [
            "Exclusive streetwear collections",
            "Latest fashion-forward designs",
            "Unique pieces for every wardrobe",
          ],
        },
        {
          id: "service",
          label: "Exceptional Service",
          title: "Personalized Shopping Experience",
          items: [
            "Friendly and knowledgeable staff",
            "Tailored fashion advice",
            "Inviting in-store atmosphere",
          ],
        },
      ]}
      title="Why Choose Fashion City?"
      description="Experience the difference of curated style and dedicated service."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p-1",
          name: "Luxury Black Hoodie",
          price: "$120.00",
          variant: "Men's Streetwear",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-posing_23-2148415928.jpg",
          imageAlt: "Men's Luxury Black Hoodie",
        },
        {
          id: "p-2",
          name: "Trendy Leather Jacket",
          price: "$250.00",
          variant: "Women's Outerwear",
          imageSrc: "http://img.b2bpic.net/free-photo/full-view-business-woman-orange-sunglasses_197531-33056.jpg",
          imageAlt: "Women's Trendy Leather Jacket",
        },
        {
          id: "p-3",
          name: "Distressed Slim Jeans",
          price: "$95.00",
          variant: "Men's Denim",
          imageSrc: "http://img.b2bpic.net/free-photo/man-coat-standing-holding-bag_23-2147652274.jpg",
          imageAlt: "Men's Distressed Slim Jeans",
        },
        {
          id: "p-4",
          name: "Elegant Mini Dress",
          price: "$180.00",
          variant: "Women's Collection",
          imageSrc: "http://img.b2bpic.net/free-photo/two-young-beautiful-brunette-girls-nice-trendy-summer-shiny-dress_158538-15220.jpg",
          imageAlt: "Women's Elegant Mini Dress",
        },
        {
          id: "p-5",
          name: "Urban High-Top Sneakers",
          price: "$150.00",
          variant: "Unisex Footwear",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-haired-lady-white-suit-holding-coffee-phone-charming-woman-linen-pants-beige-blouse-chatting-cellphone-drinking-tea_197531-27474.jpg",
          imageAlt: "Unisex Urban High-Top Sneakers",
        },
        {
          id: "p-6",
          name: "Graphic Street Tee",
          price: "$60.00",
          variant: "Men's Apparel",
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-model-with-long-hair_158595-2375.jpg",
          imageAlt: "Men's Graphic Street Tee",
        },
      ]}
      title="Our Latest Collections"
      description="Discover the newest arrivals in men's and women's streetwear."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t-1",
          title: "Absolutely Love My New Look!",
          quote: "Fashion City transformed my wardrobe! The quality is amazing, and I always find unique pieces that make me stand out. The staff are incredibly helpful and have a great eye for style.",
          name: "Sarah J.",
          role: "Fashion Enthusiast",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-portrait-slender-blonde-with-long-hair-light-blue-dress-corduroy-shirt_343596-3370.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "t-2",
          title: "Best Streetwear in Fresno",
          quote: "I'm a huge fan of streetwear, and Fashion City never disappoints. Their collections are always fresh and on-trend, and the luxury feel is unmatched for the price.",
          name: "Michael C.",
          role: "Urban Style Seeker",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-wearing-bucket-hat-city_23-2149228124.jpg",
          imageAlt: "Michael C.",
        },
        {
          id: "t-3",
          title: "Personalized Service is Key",
          quote: "The team at Fashion City goes above and beyond. They helped me find the perfect outfit for an event, and their attention to detail made me feel truly valued. Highly recommend!",
          name: "Emily R.",
          role: "Professional Stylist",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-young-girl-posing-studio_176474-80009.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "t-4",
          title: "My Go-To for Trendy Apparel",
          quote: "Whether I'm looking for a statement piece or everyday basics, Fashion City has it all. The quality is consistent, and I always get compliments when wearing their clothes.",
          name: "David K.",
          role: "Frequent Shopper",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-fun-with-smartphones_1301-3946.jpg",
          imageAlt: "David K.",
        },
        {
          id: "t-5",
          title: "A True Gem in Fresno!",
          quote: "Finding high-quality, fashionable streetwear locally used to be a challenge until I discovered Fashion City. It's a game-changer for anyone who loves unique style.",
          name: "Jessica L.",
          role: "Local Fashionista",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-tanned-brunette-shorthaired-woman-floral-vneck-dress-chatting-phone-sits-desk-poses-cozy-fashion-designer-office_197531-29849.jpg",
          imageAlt: "Jessica L.",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from our happy clients about their Fashion City experience."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Vogue",
        "GQ",
        "Hypebeast",
        "Elle",
        "Complex",
        "Highsnobiety",
        "Harper's Bazaar",
      ]}
      title="Featured In"
      description="Recognized by leading fashion and lifestyle publications."
      speed={40}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What kind of clothing do you offer?",
          content: "Fashion City specializes in premium men's and women's streetwear, blending contemporary style with accessible luxury. Our collections include everything from bold basics to unique statement pieces.",
        },
        {
          id: "q2",
          title: "Do you offer online shopping?",
          content: "Yes, we offer a seamless online shopping experience with secure payment options and worldwide shipping. You can browse our full collections and make purchases directly from our website.",
        },
        {
          id: "q3",
          title: "Where is your physical store located?",
          content: "Our flagship boutique is located in the heart of Fresno, California. We invite you to visit us for a personalized shopping experience and to explore our collections in person.",
        },
        {
          id: "q4",
          title: "What is your return policy?",
          content: "We offer a hassle-free return policy within 30 days of purchase, provided items are unworn, unwashed, and with original tags. Please see our dedicated Returns page for full details.",
        },
        {
          id: "q5",
          title: "Do you offer styling advice?",
          content: "Absolutely! Our knowledgeable staff are passionate about fashion and are happy to provide personalized styling advice to help you find pieces that express your unique style.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about shopping at Fashion City."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Visit Our Fresno Boutique"
      description="Have questions or want to experience our collections firsthand? Visit us in-store or reach out below."
      tagAnimation="none"
      inputPlaceholder="Enter your email for updates"
      buttonText="Subscribe"
      termsText="By subscribing, you agree to receive promotional emails from Fashion City."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Fashion City"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Men's",
              href: "/shop#mens",
            },
            {
              label: "Women's",
              href: "/shop#womens",
            },
            {
              label: "New Arrivals",
              href: "/shop#new",
            },
            {
              label: "Sale",
              href: "/shop#sale",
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
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Store Location",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Shipping",
              href: "#",
            },
            {
              label: "Returns",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Fashion City. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
