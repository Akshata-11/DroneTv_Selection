import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Lightbulb,
  Users,
  Zap,
  Target,
  Star,
  ArrowRight,
  Filter,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { useState, useMemo } from "react";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const services = [
    {
      icon: Lightbulb,
      title: "Strategy Consulting",
      category: "Business Strategy",
      image:
        "https://images.unsplash.com/photo-1565688527174-775059ac429c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5JTIwY29uc3VsdGluZyUyMG1lZXRpbmd8ZW58MXx8fHwxNzU1Njc3NjA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "Comprehensive business strategy development to drive growth and competitive advantage.",
      features: [
        "Market Analysis",
        "Strategic Planning",
        "Risk Assessment",
      ],
      isPopular: false,
      categoryColor: "bg-blue-100 text-blue-800",
    },
    {
      icon: Users,
      title: "Team Development",
      category: "Human Resources",
      image:
        "https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwZGV2ZWxvcG1lbnQlMjB0cmFpbmluZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc1NTYwNzA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "Expert training programs and leadership development for high-performing teams.",
      features: [
        "Leadership Training",
        "Skills Development",
        "Team Building",
      ],
      isPopular: true,
      categoryColor: "bg-green-100 text-green-800",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      category: "Technology",
      image:
        "https://images.unsplash.com/photo-1623578240928-9473b76272ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdHJhbnNmb3JtYXRpb24lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NTYxNDMxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "Modernize operations with cutting-edge technology and automation solutions.",
      features: [
        "Process Automation",
        "Cloud Migration",
        "Digital Strategy",
      ],
      isPopular: false,
      categoryColor: "bg-purple-100 text-purple-800",
    },
    {
      icon: Target,
      title: "Performance Optimization",
      category: "Analytics",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmb3JtYW5jZSUyMGFuYWx5dGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTU2Nzc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "Data-driven insights and KPI tracking to maximize business performance.",
      features: [
        "Analytics Setup",
        "KPI Tracking",
        "ROI Optimization",
      ],
      isPopular: false,
      categoryColor: "bg-orange-100 text-orange-800",
    },
  ];

  // Get all unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(services.map(service => service.category))];
    return ["All", ...uniqueCategories];
  }, [services]);

  // Filter services based on active category
  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return services;
    return services.filter(service => service.category === activeCategory);
  }, [activeCategory, services]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="services"
      className="py-20 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary mb-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-medium">Our Services</span>
          </motion.div>
          <motion.h2
            className="text-3xl md:text-4xl text-black mb-4"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Comprehensive Solutions for Your Business
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            We offer comprehensive solutions to help your
            business thrive in today's competitive landscape
            with our expert services and
            <motion.span
              className="text-red-accent font-semibold"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {" "}
              proven methodologies
            </motion.span>
            .
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full flex items-center justify-center mb-4">
            <Filter className="h-5 w-5 text-gray-500 mr-2" />
            <span className="text-sm font-medium text-gray-700">Filter by category:</span>
          </div>
          
          {categories.map((category) => (
            <motion.div
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={activeCategory === category ? "default" : "outline"}
                className={`rounded-full text-sm px-4 py-2 ${activeCategory === category ? "bg-primary text-white" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          key={activeCategory} // Re-animate when category changes
        >
          {filteredServices.length > 0 ? (
            filteredServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group h-full hover:shadow-xl transition-all duration-300 border-gray-200 hover:border-primary/30 relative overflow-hidden cursor-pointer">
                    {/* Image Header */}
                    <div className="relative h-32 overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        className="h-full"
                      >
                        <ImageWithFallback
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                      {/* Category Tag */}
                      <motion.div
                        className="absolute top-2 left-2"
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: index * 0.1 + 0.3,
                          duration: 0.4,
                        }}
                      >
                        <Badge
                          className={`${service.categoryColor} border-0 text-xs`}
                        >
                          {service.category}
                        </Badge>
                      </motion.div>

                      {/* Popular Badge */}
                      {service.isPopular && (
                        <motion.div
                          className="absolute top-2 right-2 bg-red-accent text-white px-2 py-1 rounded-full text-xs font-bold flex items-center"
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: index * 0.1 + 0.5,
                            duration: 0.4,
                            type: "spring",
                          }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Star className="w-2 h-2 mr-1" />
                          Popular
                        </motion.div>
                      )}

                      {/* Icon Overlay */}
                      <motion.div
                        className="absolute bottom-2 left-2"
                        whileHover={{
                          scale: 1.1,
                          rotate: 360,
                          transition: { duration: 0.5 },
                        }}
                      >
                        <div
                          className={`w-8 h-8 ${service.isPopular ? "bg-red-accent/90" : "bg-primary/90"} rounded-lg flex items-center justify-center backdrop-blur-sm`}
                        >
                          <IconComponent className="h-4 w-4 text-white" />
                        </div>
                      </motion.div>
                    </div>

                    <CardHeader className="pb-2">
                      <CardTitle
                        className={`text-black group-hover:${service.isPopular ? "text-red-accent" : "text-primary"} transition-colors duration-300 text-base`}
                      >
                        {service.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                      </p>

                      <motion.ul
                        className="space-y-1"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      >
                        {service.features.map(
                          (feature, featureIndex) => (
                            <motion.li
                              key={featureIndex}
                              className="text-xs text-gray-500 flex items-center"
                              initial={{ x: -10, opacity: 0 }}
                              whileInView={{ x: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                delay:
                                  index * 0.1 +
                                  featureIndex * 0.05 +
                                  0.6,
                              }}
                            >
                              <motion.div
                                className={`w-1 h-1 ${service.isPopular ? "bg-red-accent" : "bg-primary"} rounded-full mr-2 flex-shrink-0`}
                                whileHover={{ scale: 1.5 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                }}
                              />
                              {feature}
                            </motion.li>
                          ),
                        )}
                      </motion.ul>

                      {/* View Details Button */}
                      <div className="pt-3">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className={`w-full ${service.isPopular ? "border-red-accent text-red-accent hover:bg-red-accent hover:text-white" : "border-primary text-primary hover:bg-primary hover:text-black"} transition-all duration-300 group-hover:shadow-md text-xs`}
                          >
                            View Details
                            <motion.div
                              animate={{ x: [0, 3, 0] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                              }}
                            >
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </motion.div>
                          </Button>
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No services found in this category.</p>
            </div>
          )}
        </motion.div>

        {/* Service Benefits */}
        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            {
              icon: "24/7",
              color: "red-accent",
              title: "Round-the-Clock Support",
              desc: "Get assistance whenever you need it with our dedicated support team.",
            },
            {
              icon: "ROI",
              color: "primary",
              title: "Guaranteed Results",
              desc: "We're committed to delivering measurable outcomes for your investment.",
            },
            {
              icon: "+",
              color: "gradient",
              title: "Scalable Solutions",
              desc: "Our services grow with your business, adapting to your evolving needs.",
            },
          ].map((benefit, index) => (
            <motion.div
              key={index}
              className="text-center group cursor-pointer"
              variants={cardVariants}
              whileHover={{ y: -3 }}
            >
              <motion.div
                className={`w-10 h-10 ${benefit.color === "gradient" ? "bg-gradient-to-r from-primary to-red-accent" : `bg-${benefit.color}`} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span
                  className={`${benefit.color === "red-accent" ? "text-white" : "text-black"} font-bold text-sm`}
                >
                  {benefit.icon}
                </span>
              </motion.div>
              <h4 className="font-semibold text-black mb-2 text-sm">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed">
                {benefit.desc.includes(
                  "measurable outcomes",
                ) ? (
                  <>
                    We're committed to delivering{" "}
                    <span className="text-red-accent font-medium">
                      measurable outcomes
                    </span>{" "}
                    for your investment.
                  </>
                ) : (
                  benefit.desc
                )}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}