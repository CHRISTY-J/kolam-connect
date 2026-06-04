'use client';

import { useState } from 'react';
import { ArrowLeft, Upload, X } from 'lucide-react';

interface JoinAsArtistFormProps {
  onBack: () => void;
}

export default function JoinAsArtistForm({ onBack }: JoinAsArtistFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    location: '',
    kolamTypes: [] as string[],
    availableTime: [] as string[],
    ageGroup: '',
    photos: [] as File[],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  const kolamTypeOptions = ['Simple', 'Festival', 'Wedding', '3D'];
  const timeOptions = ['Morning', 'Evening', 'Weekends'];
  const ageGroups = ['18-30', '30-40', '40+'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof formData].includes(value)
        ? (prev[field as keyof typeof formData] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof formData] as string[]), value]
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...newFiles]
      }));
    }
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullName || !formData.phone || !formData.location || !formData.ageGroup || formData.kolamTypes.length === 0 || formData.availableTime.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Artist Registration:', formData);
      setIsSubmitting(false);
      setSuccessMessage(true);

      // Reset form after success
      setTimeout(() => {
        setFormData({
          fullName: '',
          phone: '',
          location: '',
          kolamTypes: [],
          availableTime: [],
          ageGroup: '',
          photos: [],
        });
        setSuccessMessage(false);
        onBack();
      }, 2000);
    }, 1500);
  };

  return (
    <section className="min-h-screen bg-background py-8 px-4 md:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-primary hover:text-opacity-90 transition font-medium"
          >
            <ArrowLeft size={20} />
            Back
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Join as an Artist</h1>
            <p className="text-muted-foreground text-lg">
              Turn your Kolam skills into a sustainable income. Tell us about yourself and start your creative journey with Kolam Connect.
            </p>
          </div>

          {successMessage ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xl">✓</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to Kolam Connect!</h2>
              <p className="text-muted-foreground">
                Your registration has been submitted. Our team will review your profile and contact you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-foreground font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground"
                  required
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-foreground font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-foreground font-semibold mb-2">Location (Area) *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter your area or locality"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground"
                  required
                />
              </div>

              {/* Types of Kolam */}
              <div>
                <label className="block text-foreground font-semibold mb-4">Types of Kolam You Create *</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {kolamTypeOptions.map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.kolamTypes.includes(type)}
                        onChange={() => handleCheckboxChange('kolamTypes', type)}
                        className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                      />
                      <span className="text-foreground">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Available Time */}
              <div>
                <label className="block text-foreground font-semibold mb-4">Available Time *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {timeOptions.map(time => (
                    <label key={time} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.availableTime.includes(time)}
                        onChange={() => handleCheckboxChange('availableTime', time)}
                        className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                      />
                      <span className="text-foreground">{time}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Group */}
              <div>
                <label className="block text-foreground font-semibold mb-2">Age Group *</label>
                <select
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                  required
                >
                  <option value="">Select your age group</option>
                  {ageGroups.map(age => (
                    <option key={age} value={age}>{age}</option>
                  ))}
                </select>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-foreground font-semibold mb-2">Upload Kolam Photos (Optional)</label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer flex flex-col items-center gap-2">
                    <Upload size={32} className="text-muted-foreground" />
                    <span className="text-foreground font-medium">Click to upload or drag and drop</span>
                    <span className="text-sm text-muted-foreground">JPG, PNG up to 10MB each</span>
                  </label>
                </div>

                {/* Display uploaded photos */}
                {formData.photos.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(photo)}
                          alt={`Uploaded ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-border"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-2 right-2 bg-destructive rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                        >
                          <X size={16} className="text-destructive-foreground" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  'Join Now'
                )}
              </button>

              <p className="text-sm text-muted-foreground text-center">
                * Required fields
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
