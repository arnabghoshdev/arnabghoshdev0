"use client";

import axios from "axios";
import { Loader, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import countryCodes from "@/CountryCodes.json";

export default function Contact1() {
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobileNo, setMobileNo] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.post("/api/sendMessage", {
        name,
        mobileNo: `${countryCode}${mobileNo}`,
        email,
        message,
      });
      toast({ title: "Message sent successfully", variant: "default" });
      setName("");
      setCountryCode("+91");
      setMobileNo("");
      setEmail("");
      setMessage("");
    } catch {
      toast({ title: "Failed to send message", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <label className="form-field">
        Your name
        <input
          type="text"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Name"
          required
        />
      </label>
      <div className="form-field">
        <label htmlFor="contact-phone">Phone number</label>
        <div className="phone-fields">
          <select
            aria-label="Country calling code"
            value={countryCode}
            onChange={(event) => setCountryCode(event.target.value)}
            required
          >
            {countryCodes.map((country) => (
              <option key={country.code} value={country.dial_code}>
                {country.code} ({country.dial_code})
              </option>
            ))}
          </select>
          <input
            id="contact-phone"
            type="tel"
            name="mobile"
            autoComplete="tel-national"
            value={mobileNo}
            onChange={(event) => setMobileNo(event.target.value)}
            placeholder="Phone number"
            required
          />
        </div>
      </div>
      <label className="form-field">
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
      </label>
      <label className="form-field">
        Message
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me about the role or project"
          required
        />
      </label>
      <button className="action-button action-button--green" type="submit" disabled={loading}>
        {loading ? <Loader className="spin-icon" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
        {loading ? "Sending…" : "Send a message"}
      </button>
    </form>
  );
}
