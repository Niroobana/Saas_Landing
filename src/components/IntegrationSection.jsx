import React from "react"
import { motion } from "motion/react"
import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Music,
  Image
} from "lucide-react"

const float = {
  animate: {
    y: [0, -12, 0],
  },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
  },
}

export function IntegrationSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFF6EF] py-28">
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          Reach Your Audience Anytime,
          <br /> Anywhere
        </motion.h2>

        <p className="mt-4 text-gray-600 max-w-xl mx-auto text-sm md:text-base">
          No tech skills needed — just plug in and start engaging your audience today.
        </p>
      </div>

      {/* Floating Cards */}
      <div className="absolute inset-0 pointer-events-none">

        {/* Instagram */}
        <motion.div
          {...float}
          className="absolute top-24 left-[12%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<Instagram className="text-pink-500" />}
            title="Instagram"
            desc="Automate messages and comments"
          />
        </motion.div>

        {/* Facebook */}
        <motion.div
          {...float}
          transition={{ ...float.transition, delay: 1 }}
          className="absolute top-16 right-[14%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<Facebook className="text-blue-600" />}
            title="Facebook"
            desc="Smart page & inbox automation"
          />
        </motion.div>

        {/* LinkedIn */}
        <motion.div
          {...float}
          transition={{ ...float.transition, delay: 2 }}
          className="absolute bottom-24 right-[18%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<Linkedin className="text-blue-700" />}
            title="LinkedIn"
            desc="Engage leads professionally"
          />
        </motion.div>

        {/* WhatsApp */}
        <motion.div
          {...float}
          transition={{ ...float.transition, delay: 1.5 }}
          className="absolute bottom-28 left-[20%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<MessageCircle className="text-green-500" />}
            title="WhatsApp"
            desc="Automated chat flows"
          />
        </motion.div>

        {/* TikTok */}
        <motion.div
          {...float}
          transition={{ ...float.transition, delay: 2.5 }}
          className="absolute top-1/2 right-[6%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<Music className="text-black" />}
            title="TikTok"
            desc="Auto-reply & lead capture"
          />
        </motion.div>

        {/* Pinterest */}
        <motion.div
          {...float}
          transition={{ ...float.transition, delay: 3 }}
          className="absolute top-1/2 left-[6%] bg-white rounded-xl shadow-md px-4 py-3 w-56"
        >
          <Card
            icon={<Image className="text-red-500" />}
            title="Pinterest"
            desc="Drive traffic automatically"
          />
        </motion.div>
      </div>
    </section>
  )
}

/* Card Component */
function Card({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100">
        {icon}
      </div>
      <div className="text-left">
        <h4 className="font-semibold text-sm text-gray-900">{title}</h4>
        <p className="text-xs text-gray-500 leading-snug">{desc}</p>
      </div>
    </div>
  )
}
