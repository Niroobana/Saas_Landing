import React from "react"
import { motion } from "motion/react"

import person from "../assets/Person.png"
import chat1 from "../assets/ChatBubble2.png"
import chat2 from "../assets/ChatBubble3.png"
import chat3 from "../assets/ChatBubble1.png"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0f2f1e]">
      <div className="container mx-auto px-6 pt-24 pb-32">
        <div className="grid md:grid-cols-2 items-center gap-16">

          {/* LEFT CONTENT */}
          <div className="text-white">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Real-Time <br />
              Conversations, <br />
              Reimagined
            </h1>

            <p className="text-gray-300 max-w-md mb-8">
              Automate chats across WhatsApp, Instagram, and Facebook
              with AI-powered messaging that feels human.
            </p>

            <button className="bg-[#4ade80] text-[#0f2f1e] px-8 py-4 rounded-full font-medium hover:bg-[#3dd66f] transition">
              Get Started Free ⚡
            </button>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex items-center justify-center h-[520px]">

            {/* PERSON IMAGE */}
            <motion.img
              src={person}
              alt="Support Agent"
  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] rounded-xl object-cover"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* CHAT BUBBLE 1 */}
            <motion.img
              src={chat1}
              alt="Chat bubble"
              className="absolute top-40 left-0 w-56"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* CHAT BUBBLE 2 */}
            <motion.img
              src={chat2}
              alt="Chat bubble"
              className="absolute top-1/3 right-0 w-56"
              animate={{ y: [0, 14, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* CHAT BUBBLE 3 */}
            <motion.img
              src={chat3}
              alt="Chat bubble"
              className="absolute bottom-24 left-10 w-56"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
