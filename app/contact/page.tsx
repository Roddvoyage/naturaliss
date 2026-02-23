"use client";

import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import FancyButton2 from "../../src/components/FancyButton2";
import { useMemo, useRef, useState } from "react";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement | null>(null);

  const namePattern = useMemo(() => "^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$", []);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [topic, setTopic] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("PT");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);

  function sanitizeName(value: string) {
    return value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, "");
  }

  function sanitizeDigits(value: string) {
    return value.replace(/\D/g, "");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!formRef.current?.reportValidity()) return;

    console.log({
      firstName,
      lastName,
      topic,
      email,
      phone: phone ? `+${country} ${phone}` : "",
      message,
      agree,
    });

  }

  return (
    <div className="relative isolate bg-white px-6 py-20 sm:py-24 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h1 className="[font-family:var(--font-jost)] text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Contact Naturaliss
          </h1>
          <p className="[font-family:var(--font-quicksand)] mt-3 text-base leading-7 text-black/70">
            Questions about your order, shipping, or product recommendations? Send us a message and our support team will
            reply within 24–48 hours (business days).
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Contact info */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-8">
              <h2 className="[font-family:var(--font-jost)] text-2xl font-semibold text-black">Support & information</h2>
              <p className="[font-family:var(--font-quicksand)] mt-2 text-sm leading-6 text-black/70">
                For faster support, include your order number in your message.
              </p>

              <div className="mt-8 space-y-6 [font-family:var(--font-quicksand)]">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-black/50">EMAIL</p>
                  <a className="mt-2 inline-block text-black hover:opacity-80" href="mailto:support@naturaliss.pt">
                    support@naturaliss.pt
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest text-black/50">PHONE</p>
                  <a className="mt-2 inline-block text-black hover:opacity-80" href="tel:+351210000000">
                    +351 210 000 000
                  </a>
                  <p className="mt-1 text-sm text-black/60">Mon–Fri, 9:00–18:00 (Lisbon time)</p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest text-black/50">ADDRESS</p>
                  <p className="mt-2 text-sm leading-6 text-black/70">
                    Naturaliss — Soluções Naturais
                    <br />
                    Rua Verde 12, 3º Andar
                    <br />
                    1100-000 Lisboa, Portugal
                  </p>
                </div>

                <div className="rounded-xl border border-black/10 bg-black/[0.02] p-5">
                  <p className="text-sm text-black/70">
                    Partnerships & press:{" "}
                    <a className="font-semibold text-[#0F6D40] hover:opacity-80" href="mailto:hello@naturaliss.pt">
                      hello@naturaliss.pt
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-8">
              <h2 className="[font-family:var(--font-jost)] text-2xl font-semibold text-black">Send us a message</h2>
              <p className="[font-family:var(--font-quicksand)] mt-2 text-sm leading-6 text-black/70">
                We’ll get back to you by email.
              </p>

              <form ref={formRef} onSubmit={onSubmit} className="mt-8" noValidate>
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 [font-family:var(--font-quicksand)]">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-semibold text-black">
                      First name
                    </label>
                    <div className="mt-2.5">
                      <input
                        id="first-name"
                        name="first-name"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(sanitizeName(e.target.value))}
                        pattern={namePattern}
                        title="Please use letters only."
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40]"
                        placeholder="João"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="last-name" className="block text-sm font-semibold text-black">
                      Last name
                    </label>
                    <div className="mt-2.5">
                      <input
                        id="last-name"
                        name="last-name"
                        type="text"
                        autoComplete="family-name"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(sanitizeName(e.target.value))}
                        pattern={namePattern}
                        title="Please use letters only."
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40]"
                        placeholder="Rodrigues"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="topic" className="block text-sm font-semibold text-black">
                      Topic
                    </label>
                    <div className="mt-2.5">
                      <input
                        id="topic"
                        name="topic"
                        type="text"
                        required
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40]"
                        placeholder="Order status / Shipping / Product question"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-black">
                      Email
                    </label>
                    <div className="mt-2.5">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40]"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="phone-number" className="block text-sm font-semibold text-black">
                      Phone number (optional)
                    </label>
                    <div className="mt-2.5">
                      <div className="flex rounded-md bg-white outline-1 -outline-offset-1 outline-black/10 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-[#0F6D40]">
                        <div className="grid shrink-0 grid-cols-1 focus-within:relative">
                          <select
                            id="country"
                            name="country"
                            autoComplete="country"
                            aria-label="Country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-transparent py-2 pr-7 pl-3.5 text-base text-black/60 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40] sm:text-sm"
                          >
                            <option value="351">PT</option>
                            <option value="34">ES</option>
                            <option value="EU">EU</option>
                          </select>
                          <ChevronDownIcon
                            aria-hidden="true"
                            className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-black/40 sm:size-4"
                          />
                        </div>

                        <input
                          id="phone-number"
                          name="phone-number"
                          type="tel"
                          inputMode="numeric"
                          pattern="^\d*$"
                          title="Digits only."
                          value={phone}
                          onChange={(e) => setPhone(sanitizeDigits(e.target.value))}
                          placeholder="912 345 678"
                          className="block min-w-0 grow bg-transparent py-1.5 pr-3 pl-1 text-base text-black placeholder:text-black/40 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold text-black">
                      Message
                    </label>
                    <div className="mt-2.5">
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-black outline-1 -outline-offset-1 outline-black/10 placeholder:text-black/40 focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F6D40]"
                        placeholder="Write your message here..."
                      />
                    </div>
                  </div>

                  <div className="flex gap-x-4 sm:col-span-2">
                    <div className="flex h-6 items-center">
                      <div className="group relative inline-flex w-8 shrink-0 rounded-full bg-black/10 p-px outline-offset-2 outline-[#0F6D40] transition-colors duration-200 ease-in-out has-checked:bg-[#0F6D40] has-focus-visible:outline-2">
                        <span className="size-4 rounded-full bg-white shadow-sm ring-1 ring-black/10 transition-transform duration-200 ease-in-out group-has-checked:translate-x-3.5" />
                        <input
                          id="agree-to-policies"
                          name="agree-to-policies"
                          type="checkbox"
                          required
                          checked={agree}
                          onChange={(e) => setAgree(e.target.checked)}
                          aria-label="Agree to policies"
                          className="absolute inset-0 size-full appearance-none focus:outline-none"
                        />
                      </div>
                    </div>

                    <label htmlFor="agree-to-policies" className="text-sm text-black/60">
                      By selecting this, you agree to our{" "}
                      <a href="/legal/privacy" className="font-semibold whitespace-nowrap text-[#0F6D40] hover:opacity-80">
                        privacy policy
                      </a>
                      .
                    </label>
                  </div>
                </div>

                <div className="mt-8">
                  <FancyButton2
                    className="w-full h-[38px] mt-0 !py-0"
                    hoverIcon={<EnvelopeIcon className="h-[10px] w-[10px]" />}
                    type="submit"
                  >
                    send message
                  </FancyButton2>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="h-2" />
      </div>
    </div>
  );
}
