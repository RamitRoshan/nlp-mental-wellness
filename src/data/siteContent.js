import { FaRegCalendarAlt, FaWater, FaMountain, FaRegLightbulb, FaBrain } from 'react-icons/fa';

export const siteContent = {
  brandName: "NLP MENTAL WELLNESS",
  navLinks: [
    { name: "Home", href: "#" },
    { name: "About NLP", href: "#" },
    { name: "Services", href: "#" },
    { name: "Contact", href: "#" }
  ],
  ctaText: "Book Now",
  hero: {
    heading: "Unlock Your Peace and Reframe Your Life",
    subheading: "Expert NLP-based methods for managing anxiety, phobias, and personal growth.",
    cta: "Book Your Free 30-Minute Consultation",
    image: "/placeholder.svg"
  },
  services: [
    {
      id: 1,
      icon: FaRegCalendarAlt,
      title: "Book a Session",
      description: "Expert NLP-based methods for managing anxiety, personal growth.",
      buttonText: "[Schedule Now]",
      bgColor: "bg-card-cream"
    },
    {
      id: 2,
      icon: FaWater,
      title: "Anxiety",
      description: "Calm anxiety easily through practical NLP techniques.",
      buttonText: "[Schedule Now]",
      bgColor: "bg-card-mint"
    },
    {
      id: 3,
      icon: FaMountain,
      title: "Phobia",
      description: "Reduce fears and phobias using proven NLP approaches.",
      buttonText: "[Schedule Now]",
      bgColor: "bg-card-coral"
    },
    {
      id: 4,
      icon: FaRegLightbulb,
      title: "How We Help",
      description: "Helping individuals overcome challenges and improve wellbeing.",
      buttonText: "[Schedule Now]",
      bgColor: "bg-card-peach"
    },
    {
      id: 5,
      icon: FaBrain,
      title: "What is NLP?",
      description: "What NLP is and how it helps improve everyday life.",
      buttonText: "[Schedule Now]",
      bgColor: "bg-card-blue"
    }
  ],
  whatsappLink: "https://wa.me/",
  footerText: "© 2026 NLP Mental Wellness. All rights reserved."
};
