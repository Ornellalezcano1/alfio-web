"use client";

import { useState, type ChangeEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';

const initialFormData = {
  nombre: '',
  email: '',
  asunto: 'Invitación a Conferencia o Panel',
  mensaje: '',
  honeypot: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = event.target;
    setFormData((previous) => ({ ...previous, [id]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('idle');
    setStatusMessage('');

    if (formData.honeypot.trim()) {
      setStatus('success');
      setStatusMessage('Tu mensaje ha sido enviado correctamente. Muchas gracias.');
      return;
    }

    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      setStatus('error');
      setStatusMessage('Por favor completa todos los campos obligatorios (Nombre, Email y Mensaje).');
      return;
    }

    setIsSubmitting(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setStatus('error');
        setStatusMessage('El formulario todavía no está configurado. Por favor, contacta por correo electrónico.');
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          nombre: formData.nombre.trim(),
          email: formData.email.trim(),
          asunto: formData.asunto,
          mensaje: formData.mensaje.trim(),
        },
        { publicKey },
      );

      setStatus('success');
      setStatusMessage('Tu mensaje ha sido enviado correctamente. Muchas gracias.');
      setFormData({ ...initialFormData });
    } catch (error) {
      console.error('Error enviando formulario con EmailJS:', error);
      setStatus('error');
      setStatusMessage('No se pudo enviar el mensaje. Inténtalo nuevamente o escribe directamente al correo de contacto.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {status !== 'idle' && (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          aria-live={status === 'error' ? 'assertive' : 'polite'}
          className={`mb-6 p-5 rounded-2xl border text-sm leading-relaxed animate-in fade-in duration-300 ${
            status === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
          }`}
        >
          <p className="font-bold mb-1">
            {status === 'success' ? (
              <svg className="inline-block h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
            ) : (
              <svg className="inline-block h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            )}
            {status === 'success' ? '¡Mensaje enviado con éxito!' : 'Error en el envío'}
          </p>
          <p>{statusMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6">
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            id="honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={formData.honeypot}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Nombre Completo *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              autoComplete="name"
              required
              value={formData.nombre}
              onChange={handleChange}
              className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#6A3FA0]/80 focus:ring-1 focus:ring-[#6A3FA0]/50 transition-all font-light"
              placeholder="Tu nombre completo"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Correo Electrónico *</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#6A3FA0]/80 focus:ring-1 focus:ring-[#6A3FA0]/50 transition-all font-light"
              placeholder="correo@institucion.com"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="asunto" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Motivo de Contacto</label>
          <div className="relative">
            <select
              id="asunto"
              name="asunto"
              value={formData.asunto}
              onChange={handleChange}
              className="w-full bg-[#050508]/80 border border-white/10 rounded-2xl px-5 pr-12 md:pr-5 py-4 text-white focus:outline-none focus:border-[#6A3FA0]/80 focus:ring-1 focus:ring-[#6A3FA0]/50 transition-all appearance-none cursor-pointer font-light max-md:truncate"
            >
              <option className="bg-[#0A0A0E] text-white">Invitación a Conferencia o Panel</option>
              <option className="bg-[#0A0A0E] text-white">Propuesta Editorial / Entrevista</option>
              <option className="bg-[#0A0A0E] text-white">Consultoría en Gestión Pública</option>
              <option className="bg-[#0A0A0E] text-white">Otro Motivo</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-5 pointer-events-none text-white/50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="mensaje" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Mensaje *</label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={6}
            required
            value={formData.mensaje}
            onChange={handleChange}
            className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#6A3FA0]/80 focus:ring-1 focus:ring-[#6A3FA0]/50 transition-all resize-none font-light"
            placeholder="Escribe el detalle de tu solicitud aquí..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 md:mt-4 w-full px-4 py-3 md:py-5 rounded-full bg-[#6A3FA0] text-white hover:bg-[#552580] disabled:opacity-50 transition-all text-xs font-bold uppercase tracking-widest shadow-[0_0_25px_rgba(106,63,160,0.3)] focus:outline-none focus:ring-2 focus:ring-white"
        >
          {isSubmitting ? 'Enviando mensaje...' : 'Enviar Mensaje'}
        </button>
      </form>
    </>
  );
}
