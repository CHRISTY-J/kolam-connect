'use client';

import { useState } from 'react';
import { Calendar, MapPin, Phone, User, MessageSquare, Send } from 'lucide-react';

export default function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    eventType: '',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        location: '',
        eventType: '',
        date: '',
        message: '',
      });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const eventTypes = [
    'Wedding',
    'Festive Celebration',
    'Home Decoration',
    'Corporate Event',
    'Other',
  ];

  return (
    <section id="booking" className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-secondary">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Book Your Kolam Design
          </h2>
          <p className="text-lg text-muted-foreground">
            Fill out the form below and our team will connect you with a
            verified artist
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-card border border-border rounded-lg shadow-sm p-8 md:p-10">
          {submitted && (
            <div className="mb-6 p-4 bg-primary/10 border border-primary text-primary rounded-lg">
              Thank you! We&apos;ll contact you soon to confirm your booking.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="flex items-center text-sm font-semibold text-foreground mb-2"
              >
                <User className="w-4 h-4 mr-2 text-primary" />
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Phone Field */}
            <div>
              <label
                htmlFor="phone"
                className="flex items-center text-sm font-semibold text-foreground mb-2"
              >
                <Phone className="w-4 h-4 mr-2 text-primary" />
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Location Field */}
            <div>
              <label
                htmlFor="location"
                className="flex items-center text-sm font-semibold text-foreground mb-2"
              >
                <MapPin className="w-4 h-4 mr-2 text-primary" />
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, area, or address"
                required
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Event Type and Date - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Event Type */}
              <div>
                <label
                  htmlFor="eventType"
                  className="text-sm font-semibold text-foreground mb-2 block"
                >
                  Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer"
                >
                  <option value="">Select an event type</option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Field */}
              <div>
                <label
                  htmlFor="date"
                  className="flex items-center text-sm font-semibold text-foreground mb-2"
                >
                  <Calendar className="w-4 h-4 mr-2 text-primary" />
                  Event Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="flex items-center text-sm font-semibold text-foreground mb-2"
              >
                <MessageSquare className="w-4 h-4 mr-2 text-primary" />
                Additional Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any special requests, design preferences, or additional details..."
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                {isLoading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Booking Request
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Booking Info */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Design Booking Fee: <span className="font-semibold text-foreground">₹1,000</span> | Artist Work
              Charges paid on-site
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
