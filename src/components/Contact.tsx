import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { socialLinks } from '../data/portfolio';
import emailjs from 'emailjs-com';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
 const [isLoading, setIsLoading] = useState(false);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateID =   import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const userID =  import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    emailjs.send(serviceID, templateID, formData, userID)
      .then(() => {
        toast.success('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        toast.error('Failed to send message. Please try again.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section id="contact" className="section text-center min-h-screen flex flex-col items-center justify-center">
      <p className="m-0 mb-6" style={{ color: 'var(--muted)' }}>contact</p>
      <a href="mailto:yashdhanawde2000@gmail.com" className="contact-email reveal">yashdhanawde2000@gmail.com</a>
      <p className="mt-8 mb-0 max-w-[44ch]" style={{ color: 'var(--muted)' }}>
        open to game development roles and collaborations in vr, webgl and web3 games. based in mumbai.
      </p>
      <div className="flex flex-wrap gap-8 justify-center mt-10">
        {socialLinks.map((social) => (
          <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="contact-link">
            {social.platform.toLowerCase()}
          </a>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5 text-left w-full max-w-xl mt-20 reveal">
        <h3 className="text-xl font-bold m-0 flex items-center gap-2"><Send size={18} /> or drop a message</h3>
        <input className="field" type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Your name" aria-label="Name" />
        <input className="field" type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="you@example.com" aria-label="Email" />
        <textarea className="field resize-none" name="message" rows={5} value={formData.message} onChange={handleInputChange} required placeholder="Tell me about your project or just say hello..." aria-label="Message" />
        <button type="submit" className="button self-start" disabled={isLoading}>
          {isLoading ? 'Sending...' : 'Send message'}
        </button>
      </form>
      <ToastContainer theme="dark" />
    </section>
  );
};

export default Contact;