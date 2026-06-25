"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { WardrobeType } from "./WardrobeSelector";

interface Props {
  wardrobe: WardrobeType;
  onWardrobeChange: (w: WardrobeType) => void;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  dressSize: string;
  wardrobe: WardrobeType;
  tier: string;
}

const TIERS = ["The Edit", "The Member", "The Muse"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-red-400/70 text-[11px] mt-2 font-sans"
    >
      {msg}
    </motion.p>
  );
}

export default function Reserve({ wardrobe, onWardrobeChange }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    dressSize: "",
    wardrobe,
    tier: "The Member",
  });

  useEffect(() => {
    setForm((f) => ({ ...f, wardrobe }));
  }, [wardrobe]);

  const update = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field === "wardrobe") onWardrobeChange(value as WardrobeType);
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!form.phone.trim() || !/^\+?[\d\s\-()]{8,}$/.test(form.phone))
      e.phone = "A valid phone number is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "A valid email address is required.";
    if (!form.dressSize) e.dressSize = "Please select a size.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = { ...form, submittedAt: new Date().toISOString() };
    console.log("[SYNQUE] Founding member reservation:", payload);
    try {
      const existing = JSON.parse(
        localStorage.getItem("synque_reservations") ?? "[]"
      );
      localStorage.setItem(
        "synque_reservations",
        JSON.stringify([...existing, payload])
      );
    } catch {
      // localStorage unavailable — not blocking
    }
    // TODO: wire to Razorpay + backend later
    setSubmitted(true);
  };

  return (
    <section
      id="reserve"
      className="py-36 px-6 border-t border-ivory/5"
    >
      <div className="max-w-xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-6">
            Founding memberships · Mumbai only · Limited slots
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,5vw,3rem)] text-ivory font-light text-center mb-16 tracking-tight">
            Reserve yours —{" "}
            <span className="text-gold/80 italic">fully refundable.</span>
          </h2>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="thankyou"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-center py-12"
            >
              <div className="w-px h-16 bg-gradient-to-b from-gold/50 to-transparent mx-auto mb-14" />
              <p className="eyebrow mb-8">Reserved.</p>
              <h3 className="font-serif text-ivory text-[1.75rem] md:text-3xl font-light mb-6 leading-snug">
                You are on the founding list.
              </h3>
              <p className="text-ivory/50 font-sans font-light text-sm leading-[1.9] max-w-xs mx-auto">
                Your stylist will reach out before launch. Thank you for being
                here first.
              </p>
              <div className="w-px h-16 bg-gradient-to-t from-gold/50 to-transparent mx-auto mt-14" />
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-8"
            >
              {/* Name */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-3 font-sans">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  autoComplete="name"
                  placeholder="Your full name"
                  className="w-full bg-transparent border-b border-ivory/15 focus:border-gold py-3 text-ivory font-sans font-light text-sm outline-none transition-colors duration-500 placeholder:text-ivory/18"
                />
                <FieldError msg={errors.name} />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-3 font-sans">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="w-full bg-transparent border-b border-ivory/15 focus:border-gold py-3 text-ivory font-sans font-light text-sm outline-none transition-colors duration-500 placeholder:text-ivory/18"
                />
                <FieldError msg={errors.phone} />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-3 font-sans">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  autoComplete="email"
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-ivory/15 focus:border-gold py-3 text-ivory font-sans font-light text-sm outline-none transition-colors duration-500 placeholder:text-ivory/18"
                />
                <FieldError msg={errors.email} />
              </div>

              {/* Dress size */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-4 font-sans">
                  Dress Size
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => update("dressSize", size)}
                      className={`text-[11px] px-4 py-2 border transition-all duration-500 font-sans ${
                        form.dressSize === size
                          ? "border-gold text-gold bg-gold/8"
                          : "border-ivory/15 text-ivory/45 hover:border-ivory/35 hover:text-ivory/70"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <FieldError msg={errors.dressSize} />
              </div>

              {/* Wardrobe */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-4 font-sans">
                  Wardrobe
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  {(["signature", "designer"] as WardrobeType[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => update("wardrobe", w)}
                      className={`flex-1 text-[11px] px-4 py-3 border transition-all duration-500 font-sans text-left ${
                        form.wardrobe === w
                          ? "border-gold text-gold bg-gold/8"
                          : "border-ivory/15 text-ivory/45 hover:border-ivory/35 hover:text-ivory/70"
                      }`}
                    >
                      {w === "signature" ? "Synque Signature" : "Designer Labels"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tier */}
              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-ivory/35 mb-4 font-sans">
                  Membership
                </label>
                <div className="flex flex-col gap-2.5">
                  {TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => update("tier", tier)}
                      className={`text-left text-[11px] px-4 py-3 border transition-all duration-500 font-sans ${
                        form.tier === tier
                          ? "border-gold text-gold bg-gold/8"
                          : "border-ivory/15 text-ivory/45 hover:border-ivory/35 hover:text-ivory/70"
                      }`}
                    >
                      {tier}
                      {tier === "The Member" && (
                        <span className="ml-2 text-[9px] tracking-[0.15em] text-gold/60 uppercase">
                          Most chosen
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-gold text-obsidian text-[11px] tracking-[0.25em] uppercase py-5 font-sans font-medium hover:bg-gold-glow transition-all duration-700"
                >
                  Reserve your slot — ₹500
                </button>
                <p className="text-ivory/25 text-[11px] font-sans text-center mt-5 leading-[1.85]">
                  A fully-refundable ₹500 holds your stylist slot.
                  <br />
                  Cancel anytime before launch.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
