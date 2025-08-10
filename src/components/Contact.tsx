import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaPaperPlane, FaCheckCircle, FaExclamationTriangle, FaClock, FaRocket, FaHandshake, FaLightbulb } from 'react-icons/fa';
import { ContactFormData } from '../types';
import { socialLinks } from '../data/portfolio';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const iconMap: { [key: string]: React.ComponentType<{ size?: number }> } = {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaEnvelope,
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real application, you would send the data to your backend
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      setFormData({ fullName: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Ready to bring your ideas to life? I'm passionate about creating exceptional digital experiences 
            and would love to collaborate on your next project.
          </p>
          
          {/* Value propositions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            <div className="text-center">
              <div className="bg-white dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <FaRocket className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Fast Delivery</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quick turnaround times</p>
            </div>
            <div className="text-center">
              <div className="bg-white dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <FaLightbulb className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Creative Solutions</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Innovative approaches</p>
            </div>
            <div className="text-center">
              <div className="bg-white dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <FaHandshake className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Collaborative</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Partnership focused</p>
            </div>
            <div className="text-center">
              <div className="bg-white dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <FaClock className="text-orange-600 dark:text-orange-400" size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">24h Response</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quick communication</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 dark:border-gray-700/20">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Let's Connect</h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-center group">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <FaEnvelope className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Email</p>
                    <a href="mailto:whitneybeatrice3@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      whitneybeatrice3@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center group">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <FaPhone className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Phone</p>
                    <a href="tel:+254112955879" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                      +254112955879
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center group">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <FaMapMarkerAlt className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Location</p>
                    <p className="text-gray-600 dark:text-gray-400">Kirinyaga, Kenya</p>
                  </div>
                </div>
              </div>
            
              {/* Availability Status */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-8">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                  <div>
                    <p className="font-semibold text-green-800 dark:text-green-300">Available for Projects</p>
                    <p className="text-sm text-green-600 dark:text-green-400">Currently accepting new opportunities</p>
                  </div>
                </div>
              </div>
              
              {/* Response Time */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-8">
                <div className="flex items-center">
                  <FaClock className="text-blue-600 dark:text-blue-400 mr-3" size={16} />
                  <div>
                    <p className="font-semibold text-blue-800 dark:text-blue-300">Quick Response</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">Usually respond within 24 hours</p>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Follow Me</h4>
                <div className="flex space-x-3">
                  {socialLinks.map((link) => {
                    const IconComponent = iconMap[link.icon];
                    return (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white dark:bg-gray-700 p-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 group"
                      >
                        {IconComponent && <IconComponent size={20} />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 dark:border-gray-700/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Send a Message</h3>
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Free Consultation
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Have a project in mind? I'd love to hear about it. Send me a message and let's discuss how we can bring your vision to life.
              </p>
              
              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/50 dark:to-emerald-900/50 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-200 rounded-xl flex items-center shadow-lg">
                  <FaCheckCircle className="mr-2" />
                  <div>
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm">I'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/50 dark:to-pink-900/50 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-200 rounded-xl flex items-center shadow-lg">
                  <FaExclamationTriangle className="mr-2" />
                  <div>
                    <p className="font-semibold">Something went wrong</p>
                    <p className="text-sm">Please try again or contact me directly via email.</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-700/50 dark:border-gray-600 dark:text-white backdrop-blur-sm ${
                      errors.fullName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-700/50 dark:border-gray-600 dark:text-white backdrop-blur-sm ${
                      errors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical dark:bg-gray-700/50 dark:border-gray-600 dark:text-white backdrop-blur-sm ${
                      errors.message ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50'
                    }`}
                    placeholder="Tell me about your project, timeline, budget, or any specific requirements..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center shadow-lg ${
                    isSubmitting 
                      ? 'opacity-70 cursor-not-allowed' 
                      : 'hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Sending...
                    </div>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-3" />
                      Send Message
                    </>
                  )}
                </button>
                
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                  By sending this message, you agree to discuss your project requirements. 
                  <br />
                  All consultations are confidential and free of charge.
                </p>
              </div>
            </form>
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Quick answers to common questions about working together
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 dark:border-gray-700/20">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">What's your typical project timeline?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Most projects take 2-8 weeks depending on complexity. I'll provide a detailed timeline after our initial consultation.
              </p>
            </div>
            
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 dark:border-gray-700/20">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Do you work with international clients?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Absolutely! I work with clients worldwide and am flexible with different time zones for meetings and communication.
              </p>
            </div>
            
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 dark:border-gray-700/20">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">What information should I include in my message?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Please describe your project goals, timeline, budget range, and any specific requirements or preferences you have.
              </p>
            </div>
            
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 dark:border-gray-700/20">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Do you provide ongoing support?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Yes! I offer maintenance packages and ongoing support to ensure your project continues to perform optimally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;