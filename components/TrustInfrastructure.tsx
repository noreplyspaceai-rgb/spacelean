"use client";

import { useRef } from "react";
import { Server, Settings2, Headphones, Fingerprint } from "lucide-react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    id: "local-data-servers",
    icon: Server,
    heading: "Local Data Servers",
    description:
      "Customer data is locally hosted in KSA, UAE, USA, Singapore & India.",
  },
  {
    id: "on-premise-setup",
    icon: Settings2,
    heading: "On-premise Setup",
    description:
      "Take control of your data with enterprise on-premise setup.",
  },
  {
    id: "support-247",
    icon: Headphones,
    heading: "24/7 Support",
    description:
      "Get 24/7 localised support for any platform-related queries.",
  },
  {
    id: "top-notch-security",
    icon: Fingerprint,
    heading: "Top-notch Security",
    description:
      "SpaceLean.ai is audited and certified by industry-leading standards.",
  },
] as const;

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      id={feature.id}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center text-center px-4"
    >
      {/* Icon container */}
      <div className="mb-5 w-14 h-14 rounded-2xl bg-white border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-neutral-700" strokeWidth={1.5} />
      </div>

      {/* Heading — cyan brand accent matching SpaceLean theme */}
      <h3 className="text-base font-bold mb-2 text-cyan-500 leading-snug">
        {feature.heading}
      </h3>

      {/* Description */}
      <p className="text-sm text-neutral-500 leading-relaxed max-w-[200px]">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function TrustInfrastructure() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-40px" });

  return (
    <section
      ref={sectionRef}
      aria-label="Trust and infrastructure highlights"
      className="bg-white border-t border-black/[0.06] py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Four-column grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6"
        >
          {features.map((feature, idx) => (
            <FeatureCard key={feature.id} feature={feature} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
