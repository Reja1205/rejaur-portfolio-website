"use client";

import { useState, type FormEvent } from "react";
import { Send, Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";

const apiBase =
  typeof process !== "undefined"
    ? process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? ""
    : "";

const fieldClass =
  "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-indigo-500/0 transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#0c101c] dark:text-slate-100 dark:focus:border-violet-500/50 dark:focus:ring-violet-500/20";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get("name") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      subject: String(fd.get("subject") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };
    if (!apiBase) {
      setStatus("err");
      setMsg(
        "Set NEXT_PUBLIC_API_URL to your Express server URL (see README)."
      );
      return;
    }
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        setStatus("err");
        setMsg(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("ok");
      setMsg("Thanks — your message was sent.");
      form.reset();
    } catch {
      setStatus("err");
      setMsg("Network error. Is the API running and CORS configured?");
    }
  }

  const card =
    "flex gap-4 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 dark:border-white/[0.08] dark:bg-white/[0.04]";
  const iconClass = "h-6 w-6 shrink-0 text-indigo-600 dark:text-violet-400";
  const labelClass = "text-xs text-slate-500 dark:text-slate-500";
  const valueClass = "text-sm font-medium text-slate-900 dark:text-white";

  return (
    <SectionShell id="contact" glow="none">
      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-indigo-800 dark:text-violet-200">
              Let&apos;s Connect
            </h2>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className={labelClass}>Your name</span>
                  <input
                    name="name"
                    required
                    className={fieldClass}
                    placeholder="Name"
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>Phone</span>
                  <input
                    name="phone"
                    className={fieldClass}
                    placeholder="Phone"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className={labelClass}>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    className={fieldClass}
                    placeholder="Email"
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>Subject</span>
                  <input
                    name="subject"
                    className={fieldClass}
                    placeholder="Subject"
                  />
                </label>
              </div>
              <label className="block">
                <span className={labelClass}>Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className={fieldClass}
                  placeholder="Message"
                />
              </label>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 disabled:opacity-60 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <Send className="h-4 w-4" />
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
              {msg ? (
                <p
                  className={
                    status === "ok"
                      ? "text-sm text-indigo-700 dark:text-violet-300"
                      : "text-sm text-red-600 dark:text-red-400"
                  }
                >
                  {msg}
                </p>
              ) : null}
            </form>
          </div>

          <div className="flex flex-col gap-4">
            {site.contact.phone ? (
              <div className={card}>
                <Phone className={iconClass} />
                <div>
                  <p className={labelClass}>Phone Number</p>
                  <p className={valueClass}>{site.contact.phone}</p>
                </div>
              </div>
            ) : null}
            <div className={card}>
              <Mail className={iconClass} />
              <div className="min-w-0">
                <p className={labelClass}>Email</p>
                <p className={`truncate ${valueClass}`}>{site.contact.email}</p>
              </div>
            </div>
            {site.contact.whatsapp ? (
              <div className={card}>
                <MessageCircle className={iconClass} />
                <div>
                  <p className={labelClass}>WhatsApp</p>
                  <p className={valueClass}>{site.contact.whatsapp}</p>
                </div>
              </div>
            ) : null}
            <div
              className={`${card} border-indigo-200/90 dark:border-violet-500/30`}
            >
              <MapPin className={iconClass} />
              <div>
                <p className={labelClass}>Address</p>
                <p className="text-sm font-medium text-indigo-700 dark:text-violet-300">
                  {site.contact.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
