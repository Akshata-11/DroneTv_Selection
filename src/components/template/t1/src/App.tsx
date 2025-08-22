import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import {
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import svgPaths from "./imports/svg-l9gffq0xm3";

import Hero1 from "./public/images/Hero/Hero1.jpg";
import Hero2 from "./public/images/Hero/Hero2.jpg";
import Hero3 from "./public/images/Hero/Hero3.jpg";
import HeroBackground from "./public/images/Hero/HeroBackground.jpg";

import BusinessInsider from "./public/images/logos/BusinessInsider.png";
import Forbes from "./public/images/logos/Forbes.png";
import TechCrunch from "./public/images/logos/TechCrunch.png";
import TheNewYorkTimes from "./public/images/logos/TheNewYorkTimes.png";
import USAToday from "./public/images/logos/USAToday.png";

import about from "./public/images/About/About.jpg";
import CTA from "./public/images/CTA/CTA.jpg";

import Product1 from "./public/images/Product/Product1.jpg";
import Product2 from "./public/images/Product/Product2.jpg";
import Product3 from "./public/images/Product/Product3.jpg";

import Service1 from "./public/images/ServicesImg/Service1.jpg";
import Service2 from "./public/images/ServicesImg/Service3.jpg";
import About from "../../t2/src/components/About";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
};

const slideInRight = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleOnHover = {
  whileHover: { scale: 1.05 },
  transition: { type: "spring", stiffness: 300 },
};

const useScrollAnimation = () => {
  const [ref, setRef] = useState<Element | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(ref);
    return () => observer.unobserve(ref);
  }, [ref]);

  return [setRef, isVisible] as const;
};

export default function App() {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [productsRef, productsVisible] = useScrollAnimation();
  const [testimonialRef, testimonialVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const [selectedBlog, setSelectedBlog] = useState<(typeof blogs)[0] | null>(
    null
  );

  const [selectedServiceCategory, setSelectedServiceCategory] = useState("All");
  const [selectedProductCategory, setSelectedProductCategory] = useState("All");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);
  const [isProductsHovered, setIsProductsHovered] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const navigationItems = [
    "Home",
    "About",
    "Product",
    "Services",
    "Testimonials",
  ];

  const serviceCategories = [
    "All",
    "Consulting",
    "Technology",
    "Innovation",
    "Strategy",
  ];
  const productCategories = [
    "All",
    "Platform",
    "Analytics",
    "Collaboration",
    "Automation",
  ];

  const testimonials = [
    {
      id: 1,
      company: "BrightWave Solutions",
      testimonial:
        "Working with Innovative Labs has been a game-changer for our business. Their team delivered innovative solutions on time and with exceptional quality. We've seen real growth since partnering with them.",
      author: "Aarav Mehta",
      position: "CEO",
      avatar: Product1,
    },
    {
      id: 2,
      company: "TechForward Inc.",
      testimonial:
        "The level of expertise and innovation that Innovative Labs brings is unmatched. They transformed our digital infrastructure and helped us achieve 300% growth in just 18 months.",
      author: "Sarah Chen",
      position: "CTO",
      avatar: Product2,
    },
    {
      id: 3,
      company: "NextGen Enterprises",
      testimonial:
        "Innovative Labs doesn't just provide solutions; they provide strategic partnership. Their consulting services have been instrumental in our market expansion and operational efficiency.",
      author: "Michael Rodriguez",
      position: "VP of Operations",
      avatar: Product3,
    },
    {
      id: 4,
      company: "Future Dynamics",
      testimonial:
        "The innovation platform developed by Innovative Labs has revolutionized how we manage our projects. The ROI has been exceptional, and the team's support is outstanding.",
      author: "Emily Johnson",
      position: "Director of Innovation",
      avatar: Service1,
    },
  ];

  const allServices = [
    {
      image: Service1,
      title: "Digital Innovation",
      description:
        "Transform your business with cutting-edge digital solutions that drive growth and efficiency.",
      category: "Innovation",
    },
    {
      image: Service2,
      title: "Strategic Consulting",
      description:
        "Expert guidance to navigate complex challenges and unlock new opportunities for your organization.",
      category: "Consulting",
    },
    {
      image: Service1,
      title: "Technology Solutions",
      description:
        "Custom technology implementations that streamline operations and enhance productivity.",
      category: "Technology",
    },
    {
      image: Service2,
      title: "Business Strategy",
      description:
        "Comprehensive strategic planning to accelerate your business growth and market positioning.",
      category: "Strategy",
    },
    {
      image: Service1,
      title: "Innovation Labs",
      description:
        "Dedicated innovation workshops to foster creativity and breakthrough thinking in your organization.",
      category: "Innovation",
    },
    {
      image: Service2,
      title: "Tech Consulting",
      description:
        "Technical expertise and guidance for complex technology implementations and digital transformations.",
      category: "Consulting",
    },
  ];

  const allProducts = [
    {
      image: Product1,
      title: "Innovation Platform",
      description: "Comprehensive platform for managing innovation workflows",
      category: "Platform",
    },
    {
      image: Product2,
      title: "Analytics Suite",
      description: "Advanced analytics tools for data-driven decisions",
      category: "Analytics",
    },
    {
      image: Product3,
      title: "Collaboration Hub",
      description: "Seamless collaboration tools for modern teams",
      category: "Collaboration",
    },
    {
      image: Product3,
      title: "Data Dashboard",
      description: "Real-time business intelligence and reporting platform",
      category: "Analytics",
    },
    {
      image: Product3,
      title: "Workflow Engine",
      description: "Automated workflow management and process optimization",
      category: "Automation",
    },
    {
      image: Product3,
      title: "Team Connect",
      description: "Enhanced team communication and project management",
      category: "Collaboration",
    },
    {
      image: Product3,
      title: "Smart Automation",
      description: "AI-powered automation tools for business processes",
      category: "Automation",
    },
    {
      image: Product3,
      title: "Enterprise Platform",
      description: "Complete enterprise solution for large organizations",
      category: "Platform",
    },
    {
      image: Product3,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services",
      category: "Platform",
    },
    {
      image: Product3,
      title: "AI Assistant",
      description: "Intelligent virtual assistant for business operations",
      category: "Automation",
    },
  ];

  const blogs = [
    {
      id: 1,
      title: "The Future of AI in Business",
      excerpt:
        "AI is transforming industries across the globe. Here’s how it can reshape your business operations...",
      content:
        "Artificial Intelligence (AI) is no longer the future — it's the present. From predictive analytics to intelligent automation, AI is revolutionizing business processes. In this blog, we’ll explore use cases, benefits, and practical strategies for integrating AI into your organization...",
      image: Hero1,
      category: "Technology",
      date: "Aug 20, 2025",
    },
    {
      id: 2,
      title: "Innovation Trends to Watch",
      excerpt:
        "Staying ahead means staying innovative. These are the top innovation trends redefining the industry...",
      content:
        "Innovation continues to be the driving force behind market leaders. Key trends include AI-powered personalization, sustainability-driven solutions, and the adoption of immersive technologies like AR/VR...",
      image: Hero2,
      category: "Innovation",
      date: "Aug 18, 2025",
    },
    {
      id: 3,
      title: "Building Resilient Tech Strategies",
      excerpt:
        "In today’s fast-paced environment, resilience is the key. Learn how to future-proof your technology stack...",
      content:
        "Resilience in technology strategies is critical for business continuity. Companies should invest in cloud infrastructure, adopt modular architectures, and embrace DevOps practices to stay ahead...",
      image: Hero3,
      category: "Strategy",
      date: "Aug 15, 2025",
    },
  ];

  const filteredServices =
    selectedServiceCategory === "All"
      ? allServices
      : allServices.filter(
          (service) => service.category === selectedServiceCategory
        );

  const filteredProducts =
    selectedProductCategory === "All"
      ? allProducts
      : allProducts.filter(
          (product) => product.category === selectedProductCategory
        );

  // Create duplicated products for infinite scroll effect
  const duplicatedProducts = [...filteredProducts, ...filteredProducts];

  const companies = [
    { image: BusinessInsider, name: "Company 1" },
    { image: Forbes, name: "Company 2" },
    { image: TheNewYorkTimes, name: "Company 3" },
    { image: USAToday, name: "Company 4" },
  ];

  const scrollProducts = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320; // Width of one card plus gap
      const currentScroll = scrollRef.current.scrollLeft;
      const targetScroll =
        direction === "left"
          ? currentScroll - scrollAmount
          : currentScroll + scrollAmount;

      scrollRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  // Auto-play testimonials
  useEffect(() => {
    if (!isTestimonialHovered) {
      const interval = setInterval(nextTestimonial, 5000); // Change every 5 seconds
      return () => clearInterval(interval);
    }
  }, [isTestimonialHovered]);

  // Auto-scroll products
  useEffect(() => {
    if (!isProductsHovered && productsVisible && scrollRef.current) {
      const interval = setInterval(() => {
        if (scrollRef.current) {
          const maxScroll =
            scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
          const currentScroll = scrollRef.current.scrollLeft;

          if (currentScroll >= maxScroll / 2) {
            // Reset to beginning when halfway through duplicated content
            scrollRef.current.scrollLeft = 0;
          } else {
            scrollRef.current.scrollLeft += 1; // Smooth continuous scroll
          }
        }
      }, 20); // Smooth animation frame rate

      return () => clearInterval(interval);
    }
  }, [isProductsHovered, productsVisible, selectedProductCategory]);

  return (
    <div className='min-h-screen bg-white'>
      {/* <style>
        {`
          .header-fixed {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            z-index: 99999 !important;
          }
        `}
      </style> */}
      {/* Header */}
      <motion.header
        className='fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50'
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className='max-w-7xl mx-auto px-6 py-4'>
          <div className='flex items-center justify-between'>
            <motion.div
              className='text-2xl font-bold text-red-500'
              whileHover={{ scale: 1.05 }}
            >
              Innovative Labs
            </motion.div>

            <nav className='hidden md:flex space-x-8'>
              <a
                href='#home'
                className='text-gray-800 hover:text-indigo-600 font-medium'
              >
                Home
              </a>
              <a
                href='#about'
                className='text-gray-800 hover:text-indigo-600 font-medium'
              >
                About
              </a>
              <a
                href='#product'
                className='text-gray-800 hover:text-indigo-600 font-medium'
              >
                Product
              </a>
              <a
                href='#services'
                className='text-gray-800 hover:text-indigo-600 font-medium'
              >
                Services
              </a>
              <a
                href='#testimonials'
                className='text-gray-800 hover:text-indigo-600 font-medium'
              >
                Testimonials
              </a>
            </nav>

            <motion.button
              className='bg-yellow-400 text-red-500 hover:bg-yellow-500 px-6 py-2 rounded-full font-medium'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign Up
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className='relative overflow-hidden p-4 items-center'
        style={{
          backgroundImage: `url('${HeroBackground}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* <div className='absolute inset-0 bg-black/40'></div> */}

        {/* Floating decoration
        <motion.div
          className='absolute top-20 left-16 w-32 h-16 bg-[#ffeb3b] rounded-full opacity-80'
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        /> */}

        <div className='relative z-10 max-w-7xl mx-auto my-16 px-6 pt-32 pb-20'>
          <div className='grid lg:grid-cols-2 gap-24 items-center'>
            <motion.div
              variants={staggerContainer}
              initial='initial'
              animate={heroVisible ? "animate" : "initial"}
              className='space-y-6'
            >
              <motion.h1
                variants={fadeInUp}
                className='text-5xl lg:text-6xl font-bold text-white leading-tight py-4 my-4'
              >
                Shaping Tomorrow with Innovation Today
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className='text-xl text-gray-200 leading-relaxed py-8 my-8'
              >
                At Innovative Labs, we turn bold ideas into cutting-edge
                solutions — blending creativity, technology, and strategy to
                accelerate your growth.
              </motion.p>

              <motion.div variants={fadeInUp} className='flex flex-wrap gap-4'>
                <Button
                  size='lg'
                  className='bg-[#ffeb3b] text-gray-900 hover:bg-[#ffeb3b]/90 rounded-full px-8 py-3'
                  {...scaleOnHover}
                >
                  Get Started
                </Button>
                <Button
                  size='lg'
                  variant='outline'
                  className='border-white text-white hover:bg-white hover:text-gray-900 rounded-full px-8 py-3'
                  {...scaleOnHover}
                >
                  Learn More
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className='relative'
              initial={{ opacity: 0, x: 100 }}
              animate={heroVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <div className='grid grid-cols-2 gap-4'>
                <motion.img
                  src={Hero2}
                  alt='Innovation'
                  className='absolute -top-50 left-1 rounded-3xl shadow-2xl w-md h-md'
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <motion.img
                  src={Hero1}
                  alt='Technology'
                  className='absolute top-5  left-50  rounded-3xl shadow-2xl mt-8 w-md'
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Used By Section */}
      <section className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-6'>
          <motion.p
            className='text-center text-gray-400 text-lg mb-8'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            USED BY
          </motion.p>

          <motion.div
            className='grid grid-cols-2 md:grid-cols-4 gap-8 items-center'
            variants={staggerContainer}
            initial='initial'
            whileInView='animate'
          >
            {companies.map((company, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className='flex justify-center'
              >
                <img
                  src={company.image}
                  alt={company.name}
                  className='h-12 opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0'
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className='py-20 bg-[#edf2ff]'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={aboutVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Badge className='bg-[#ffeb3b] text-gray-900 mb-4'>
                About Company
              </Badge>
              <h2 className='text-4xl font-bold text-indigo-600 mb-6'>
                About Company
              </h2>

              <div className='space-y-4 text-gray-700'>
                <div className='grid grid-cols-2 gap-4 text-sm'>
                  <div>
                    <strong>Company:</strong> Innovative Labs
                  </div>
                  <div>
                    <strong>Industry:</strong> Technology & Innovation
                  </div>
                  <div>
                    <strong>Established:</strong> 2015
                  </div>
                  <div>
                    <strong>Headquarters:</strong> Silicon Valley
                  </div>
                </div>

                <p className='text-gray-600 leading-relaxed'>
                  Our company offers innovative solutions designed to meet your
                  unique business needs. With a team of experts, we ensure
                  quality, reliability, and on-time delivery in every project.
                  From planning to execution, we provide end-to-end services
                  that drive sustainable growth.
                </p>

                <div className='space-y-2'>
                  <p>
                    <strong>Mission:</strong> To create cutting-edge solutions
                    that empower businesses through innovation and technology.
                  </p>
                  <p>
                    <strong>Vision:</strong> To be a global leader in driving
                    innovation that shapes a smarter, sustainable future.
                  </p>
                </div>
              </div>

              <Button className='bg-[#ffeb3b] text-gray-900 hover:bg-[#ffeb3b]/90 rounded-full mt-6'>
                Learn More
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={aboutVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src={about}
                alt='About Company'
                className='rounded-2xl shadow-2xl w-full'
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-6'>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={servicesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold text-indigo-600 mb-4'>
              Services
            </h2>
            <p className='text-gray-600 max-w-2xl mx-auto mb-8'>
              We provide comprehensive services to help your business thrive in
              the digital age.
            </p>

            {/* Service Categories */}
            <motion.div
              className='flex flex-wrap justify-center gap-4 mb-8'
              variants={staggerContainer}
              initial='initial'
              animate={servicesVisible ? "animate" : "initial"}
            >
              {serviceCategories.map((category, index) => (
                <motion.button
                  key={category}
                  variants={fadeInUp}
                  onClick={() => setSelectedServiceCategory(category)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    selectedServiceCategory === category
                      ? "bg-[#ffeb3b] text-gray-900"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className='grid md:grid-cols-3 gap-8'
            variants={staggerContainer}
            initial='initial'
            animate={servicesVisible ? "animate" : "initial"}
            key={selectedServiceCategory}
          >
            {filteredServices.map((service, index) => (
              <motion.div key={`${service.title}-${index}`} variants={fadeInUp}>
                <Card className='group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300'>
                  <div className='relative overflow-hidden'>
                    <img
                      src={service.image}
                      alt={service.title}
                      className='w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500'
                    />
                    <div className='absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                    <Badge className='absolute top-4 left-4 bg-[#ffeb3b] text-gray-900'>
                      {service.category}
                    </Badge>
                  </div>
                  <CardContent className='p-6'>
                    <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                      {service.title}
                    </h3>
                    <p className='text-gray-600 mb-4'>{service.description}</p>
                    <Button
                      variant='ghost'
                      className='text-red-500 hover:text-red-600 p-0'
                    >
                      Learn More →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section ref={productsRef} className='py-20 bg-gray-50'>
        <div className='max-w-7xl mx-auto px-6'>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={productsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold text-indigo-600 mb-4'>
              Products
            </h2>
            <p className='text-gray-600 max-w-2xl mx-auto mb-8'>
              Discover our suite of innovative products designed to transform
              your business operations.
            </p>

            {/* Product Categories */}
            <motion.div
              className='flex flex-wrap justify-center gap-4 mb-8'
              variants={staggerContainer}
              initial='initial'
              animate={productsVisible ? "animate" : "initial"}
            >
              {productCategories.map((category, index) => (
                <motion.button
                  key={category}
                  variants={fadeInUp}
                  onClick={() => setSelectedProductCategory(category)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    selectedProductCategory === category
                      ? "bg-[#ffeb3b] text-gray-900"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Horizontal Scroll Container */}
          <motion.div
            className='relative'
            initial={{ opacity: 0 }}
            animate={productsVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={() => setIsProductsHovered(true)}
            onMouseLeave={() => setIsProductsHovered(false)}
          >
            {/* Navigation Arrows */}
            <motion.button
              onClick={() => scrollProducts("left")}
              className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:bg-white transition-all duration-300 hover:scale-110'
              style={{ marginLeft: "-20px" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className='w-6 h-6 text-gray-600' />
            </motion.button>

            <motion.button
              onClick={() => scrollProducts("right")}
              className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:bg-white transition-all duration-300 hover:scale-110'
              style={{ marginRight: "-20px" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className='w-6 h-6 text-gray-600' />
            </motion.button>

            {/* Auto-scroll indicator */}
            <motion.div
              className='absolute top-0 right-4 z-10 bg-indigo-600/10 backdrop-blur-sm rounded-full px-3 py-1 text-xs text-indigo-600'
              initial={{ opacity: 0 }}
              animate={{ opacity: isProductsHovered ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            >
              Auto-scrolling • Hover to pause
            </motion.div>

            {/* Scrollable Products */}
            <div
              ref={scrollRef}
              className='flex gap-6 overflow-x-auto scrollbar-hide pb-4'
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {duplicatedProducts.map((product, index) => (
                <motion.div
                  key={`${product.title}-${index}-${selectedProductCategory}`}
                  className='flex-none w-80'
                  variants={slideInRight}
                  initial='initial'
                  animate='animate'
                  transition={{
                    delay: (index % filteredProducts.length) * 0.1,
                  }}
                  whileHover={{
                    scale: 1.02,
                    y: -10,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                >
                  <Card className='group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full'>
                    <div className='relative overflow-hidden'>
                      <motion.img
                        src={product.image}
                        alt={product.title}
                        className='w-full h-64 object-cover transition-transform duration-700'
                        whileHover={{ scale: 1.1 }}
                      />
                      <motion.div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                      <Badge className='absolute top-4 left-4 bg-[#ffeb3b] text-gray-900 shadow-lg'>
                        {product.category}
                      </Badge>
                      <motion.div
                        className='absolute bottom-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300'
                        whileHover={{ scale: 1.2 }}
                      >
                        <ChevronRight className='w-4 h-4 text-indigo-600' />
                      </motion.div>
                    </div>
                    <CardContent className='p-6 text-center'>
                      <motion.h3 className='text-2xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-300'>
                        {product.title}
                      </motion.h3>
                      <p className='text-gray-600 leading-relaxed'>
                        {product.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Progress indicator */}
            {/* <div className='mt-6 w-full bg-gray-200 rounded-full h-1 overflow-hidden'>
              <motion.div
                className='h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full'
                animate={{
                  width: isProductsHovered ? "0%" : "100%",
                }}
                transition={{
                  duration: isProductsHovered ? 0.3 : 8,
                  repeat: isProductsHovered ? 0 : Infinity,
                  ease: "linear",
                }}
              />
            </div> */}
          </motion.div>
        </div>
      </section>
      {/* Blog Section */}
      <section className='py-20 bg-gray-50' id='blog'>
        <div className='max-w-7xl mx-auto px-6'>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold text-indigo-600 mb-4'>
              Latest Blogs
            </h2>
            <p className='text-gray-600 max-w-2xl mx-auto'>
              Stay updated with the latest insights, innovation trends, and
              strategies from our experts.
            </p>
          </motion.div>

          <div className='grid md:grid-cols-3 gap-8'>
            {blogs.map((blog) => (
              <Card
                key={blog.id}
                className='group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300'
              >
                <div className='relative overflow-hidden'>
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className='w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500'
                  />
                  <div className='absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>
                <CardContent className='p-6'>
                  <p className='text-sm text-gray-500 mb-2'>
                    {blog.date} • {blog.category}
                  </p>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                    {blog.title}
                  </h3>
                  <p className='text-gray-600 mb-4'>{blog.excerpt}</p>
                  <Button
                    variant='ghost'
                    className='text-red-500 hover:text-red-600 p-0'
                    onClick={() => setSelectedBlog(blog)}
                  >
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Blog Modal */}
      {selectedBlog && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className='bg-white rounded-2xl shadow-2xl max-w-3xl w-full mx-6 p-8 relative'
          >
            <button
              className='absolute top-4 right-4 text-gray-600 hover:text-red-500'
              onClick={() => setSelectedBlog(null)}
            >
              ✕
            </button>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className='w-full h-64 object-cover rounded-xl mb-6'
            />
            <p className='text-sm text-gray-500 mb-2'>
              {selectedBlog.date} • {selectedBlog.category}
            </p>
            <h2 className='text-3xl font-bold text-indigo-600 mb-4'>
              {selectedBlog.title}
            </h2>
            <p className='text-gray-700 leading-relaxed'>
              {selectedBlog.content}
            </p>
          </motion.div>
        </div>
      )}

      {/* Testimonial Carousel Section */}
      <section ref={testimonialRef} className='py-20 bg-[#edf2ff]'>
        <div className='max-w-6xl mx-auto px-6'>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={testimonialVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className='text-center mb-12'
          >
            <h2 className='text-4xl font-bold text-indigo-600 mb-4'>
              What Our Clients Say
            </h2>
            <p className='text-gray-600 max-w-2xl mx-auto'>
              Don't just take our word for it. Here's what our clients have to
              say about working with us.
            </p>
          </motion.div>

          <motion.div
            className='relative'
            initial={{ opacity: 0 }}
            animate={testimonialVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={() => setIsTestimonialHovered(true)}
            onMouseLeave={() => setIsTestimonialHovered(false)}
          >
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:bg-white transition-all duration-300'
              style={{ marginLeft: "-60px" }}
            >
              <ChevronLeft className='w-6 h-6 text-gray-600' />
            </button>

            <button
              onClick={nextTestimonial}
              className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:bg-white transition-all duration-300'
              style={{ marginRight: "-60px" }}
            >
              <ChevronRight className='w-6 h-6 text-gray-600' />
            </button>

            {/* Testimonial Cards */}
            <div className='relative overflow-hidden'>
              <motion.div
                className='flex transition-transform duration-500 ease-in-out'
                animate={{ x: `-${currentTestimonial * 100}%` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className='w-full flex-shrink-0 px-4'
                  >
                    <Card className='bg-white shadow-xl border-0 max-w-4xl mx-auto'>
                      <CardContent className='p-8 lg:p-12'>
                        <div className='text-center mb-8'>
                          <motion.div
                            className='w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden shadow-lg'
                            whileHover={{ scale: 1.1 }}
                          >
                            <img
                              src={Product1}
                              alt={Product1}
                              className='w-full h-full object-cover'
                            />
                          </motion.div>

                          <h3 className='text-2xl font-semibold text-indigo-600 mb-2'>
                            {testimonial.company}
                          </h3>

                          <blockquote className='text-xl lg:text-2xl text-gray-700 leading-relaxed italic mb-6'>
                            "{testimonial.testimonial}"
                          </blockquote>

                          <div className='flex items-center justify-center space-x-4'>
                            <div className='text-center'>
                              <p className='font-semibold text-indigo-600'>
                                {testimonial.author}
                              </p>
                              <p className='text-gray-500'>
                                {testimonial.position}, {testimonial.company}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Dot Indicators */}
            <div className='flex justify-center items-center space-x-3 mt-8'>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`transition-all duration-300 ${
                    index === currentTestimonial
                      ? "w-8 h-3 bg-indigo-600 rounded-full"
                      : "w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Progress Bar */}
            {/* <div className='w-full bg-gray-200 rounded-full h-1 mt-6 overflow-hidden'>
              <motion.div
                className='h-full bg-indigo-600 rounded-full'
                initial={{ width: 0 }}
                animate={{
                  width: `${
                    ((currentTestimonial + 1) / testimonials.length) * 100
                  }%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div> */}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid lg:grid-cols-2 gap-12'>
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={contactVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className='text-4xl font-bold text-indigo-600 mb-8'>
                Contact Us
              </h2>

              <div className='space-y-6'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Name
                  </label>
                  <Input
                    className='rounded-xl border-gray-200'
                    placeholder='Your name'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Email
                  </label>
                  <Input
                    type='email'
                    className='rounded-xl border-gray-200'
                    placeholder='your@email.com'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Phone
                  </label>
                  <Input
                    type='tel'
                    className='rounded-xl border-gray-200'
                    placeholder='Your phone number'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Message
                  </label>
                  <Textarea
                    className='rounded-xl border-gray-200'
                    rows={4}
                    placeholder='Tell us about your project...'
                  />
                </div>

                <Button
                  size='lg'
                  className='bg-[#ffeb3b] text-gray-900 hover:bg-[#ffeb3b]/90 rounded-full w-full'
                  {...scaleOnHover}
                >
                  Send Message
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={contactVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className='relative'
            >
              <img
                src={CTA}
                alt='Contact'
                className='rounded-2xl shadow-2xl w-full h-full object-cover'
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-[#0e0b4e] text-white py-16'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid md:grid-cols-4 gap-8 mb-8'>
            <div>
              <h3 className='text-xl font-bold mb-4'>Location</h3>
              <p className='text-gray-300'>Silicon Valley, CA</p>
              <p className='text-gray-300'>United States</p>
            </div>

            <div>
              <h3 className='text-xl font-bold mb-4'>Products</h3>
              <div className='space-y-2 text-gray-300'>
                <p>Innovation Platform</p>
                <p>Analytics Suite</p>
                <p>Collaboration Hub</p>
              </div>
            </div>

            <div>
              <h3 className='text-xl font-bold mb-4'>Services</h3>
              <div className='space-y-2 text-gray-300'>
                <p>Digital Innovation</p>
                <p>Strategic Consulting</p>
                <p>Technology Solutions</p>
              </div>
            </div>

            <div>
              <h3 className='text-xl font-bold mb-4'>Contact Us</h3>
              <div className='space-y-2 text-gray-300'>
                <p>hello@innovativelabs.com</p>
                <p>+1 (555) 123-4567</p>
                <div className='flex space-x-4 mt-4'>
                  <div className='w-8 h-8 bg-gray-600 rounded-full'></div>
                  <div className='w-8 h-8 bg-gray-600 rounded-full'></div>
                </div>
              </div>
            </div>
          </div>

          <div className='border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center'>
            <p className='text-gray-400'>
              © 2024 Innovative Labs. All rights reserved.
            </p>
            <div className='flex space-x-6 mt-4 md:mt-0'>
              <a
                href='#'
                className='text-gray-400 hover:text-white transition-colors'
              >
                Privacy Policy
              </a>
              <a
                href='#'
                className='text-gray-400 hover:text-white transition-colors'
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
