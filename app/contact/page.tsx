import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us | 911 Stores',
  description: 'Contact 911 Stores for football jerseys & accessories. WhatsApp support available. Delivery to Kaduna & Abuja.',
};

export default function ContactPage() {
  return <ContactClient />;
}