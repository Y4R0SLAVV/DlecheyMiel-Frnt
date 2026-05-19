import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { CheckCircle, Phone, MessageCircle, Calendar, MapPin, User, Building } from 'lucide-react';
import { useCart } from '../context/CartContext';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';

export function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const state = location.state as any;

  useEffect(() => {
    if (!state) {
      navigate('/productos');
      return;
    }

    clearCart();

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C161E4', '#E3B7F3', '#FFFFFF'],
    });
  }, []);

  if (!state) {
    return null;
  }

  const { reservationNumber, organization, date, fullName, phone, address, reference, cart, total } = state;

  const handleCall = () => {
    window.location.href = 'tel:+51999999999';
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hola! Tengo una reserva con el número ${reservationNumber}. Me gustaría confirmar mi pedido.`
    );
    window.open(`https://wa.me/51999999999?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFBF7] via-[#FFF5EE] to-[#FFE4D6] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6"
          >
            <CheckCircle className="h-16 w-16 text-green-600" />
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#c87de4] mb-4">
            ¡Reserva Confirmada!
          </h1>
          <p className="text-xl text-[#6D524A] max-w-2xl mx-auto">
            Tu pedido ha sido registrado exitosamente. Nos pondremos en contacto contigo pronto.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8"
        >
          <div className="text-center mb-8">
            <div className="inline-block bg-[#f9f0fc]/10 px-6 py-3 rounded-full mb-4">
              <span className="text-sm text-[#6D524A]">Número de Reserva</span>
            </div>
            <div className="text-4xl font-bold text-[#c87de4] mb-2">
              {reservationNumber}
            </div>
            <p className="text-sm text-[#6D524A]">
              Guarda este número para futuras consultas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-[#f9f0fc] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Building className="h-6 w-6 text-[#E4835D]" />
                <h3 className="font-semibold text-[#3E2723]">Organización</h3>
              </div>
              <p className="text-lg text-[#6D524A]">{organization}</p>
            </div>

            <div className="bg-[#f9f0fc] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-6 w-6 text-[#E4835D]" />
                <h3 className="font-semibold text-[#3E2723]">Fecha de Entrega</h3>
              </div>
              <p className="text-lg text-[#6D524A]">
                {new Date(date).toLocaleDateString('es-PE', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              <p className="text-sm text-[#6D524A] mt-1">12:00 PM - 6:00 PM</p>
            </div>

            <div className="bg-[#f9f0fc] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="h-6 w-6 text-[#E4835D]" />
                <h3 className="font-semibold text-[#3E2723]">Nombre</h3>
              </div>
              <p className="text-lg text-[#6D524A]">{fullName}</p>
            </div>

            <div className="bg-[#f9f0fc] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-6 w-6 text-[#E4835D]" />
                <h3 className="font-semibold text-[#3E2723]">Teléfono</h3>
              </div>
              <p className="text-lg text-[#6D524A]">{phone}</p>
            </div>

            <div className="bg-[#f9f0fc] rounded-2xl p-6 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-6 w-6 text-[#E4835D]" />
                <h3 className="font-semibold text-[#3E2723]">Dirección de Entrega</h3>
              </div>
              <p className="text-lg text-[#6D524A] mb-2">{address}</p>
              <p className="text-sm text-[#6D524A]">Referencia: {reference}</p>
            </div>
          </div>

          <div className="border-t border-[#E4835D]/20 pt-6">
            <h3 className="font-semibold text-[#3E2723] mb-4">Resumen del Pedido</h3>
            <div className="space-y-3 mb-4">
              {cart.map((item: any) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-medium text-[#3E2723]">{item.name}</p>
                      <p className="text-sm text-[#6D524A]">Cantidad: {item.cartQuantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-[#3E2723]">
                    S/. {(item.price * item.cartQuantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#E4835D]/10 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-[#c69ad7]">Total:</span>
                <span className="text-3xl font-bold text-[#bc86d1]">
                  S/. {total.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4835D]/20">
              <button
                onClick={() => {
                  const doc = new jsPDF();
                  
                  // Título
                  doc.setFontSize(22);
                  doc.setTextColor(193, 97, 228); // #C161E4
                  doc.text('LECHE Y MIEL', 105, 20, { align: 'center' });
                  
                  doc.setFontSize(14);
                  doc.setTextColor(48, 20, 56); // Dark purple (#301438) for contrast instead of blue
                  doc.text('Recibo de Reserva', 105, 30, { align: 'center' });
                  
                  // Línea separadora
                  doc.setDrawColor(227, 183, 243); // #E3B7F3
                  doc.line(20, 35, 190, 35);
                  
                  doc.setFontSize(12);
                  doc.setTextColor(50, 50, 50);
                  
                  // Detalles de la reserva
                  doc.text(`Reserva N°: ${reservationNumber}`, 20, 45);
                  doc.text(`Fecha de Entrega: ${new Date(date).toLocaleDateString('es-PE')}`, 20, 52);
                  
                  // Datos del Cliente
                  doc.setFontSize(14);
                  doc.setTextColor(193, 97, 228);
                  doc.text('Datos del Cliente', 20, 65);
                  
                  doc.setFontSize(12);
                  doc.setTextColor(50, 50, 50);
                  doc.text(`Nombre: ${fullName}`, 20, 75);
                  doc.text(`Teléfono: ${phone}`, 20, 82);
                  doc.text(`Dirección: ${address}`, 20, 89);
                  doc.text(`Referencia: ${reference}`, 20, 96);
                  doc.text(`Organización: ${organization}`, 20, 103);
                  
                  // Detalle del Pedido
                  doc.setFontSize(14);
                  doc.setTextColor(193, 97, 228);
                  doc.text('Detalle del Pedido', 20, 116);
                  
                  doc.setFontSize(12);
                  doc.setTextColor(50, 50, 50);
                  
                  let yPos = 126;
                  cart.forEach((item: any) => {
                    const itemText = `${item.cartQuantity}x ${item.name}`;
                    const priceText = `S/. ${(item.price * item.cartQuantity).toFixed(2)}`;
                    
                    doc.text(itemText, 20, yPos);
                    doc.text(priceText, 170, yPos, { align: 'right' });
                    yPos += 7;
                  });
                  
                  // Línea separadora
                  doc.line(20, yPos + 5, 190, yPos + 5);
                  
                  // Total
                  yPos += 15;
                  doc.setFontSize(14);
                  doc.setFont('helvetica', 'bold');
                  doc.text('TOTAL PAGADO:', 120, yPos);
                  doc.text(`S/. ${total.toFixed(2)}`, 170, yPos, { align: 'right' });
                  
                  // Agradecimiento
                  doc.setFontSize(12);
                  doc.setFont('helvetica', 'normal');
                  doc.setTextColor(193, 97, 228); // #C161E4
                  doc.text('¡Gracias por tu compra!', 105, yPos + 20, { align: 'center' });
                  
                  // Guardar PDF
                  doc.save(`recibo-${reservationNumber}.pdf`);
                }}
                className="w-full bg-white text-[#E4835D] py-4 rounded-xl flex items-center justify-center gap-2 border-2 border-[#E4835D] hover:bg-[#E4835D] hover:text-white transition-colors font-semibold shadow-sm"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Descargar Recibo PDF
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-[#3E2723] text-center mb-6">
            ¿Necesitas ayuda con tu pedido?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCall}
              className="bg-[#b5d7f2] text-white p-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#6D524A] transition-colors shadow-lg"
            >
              <Phone className="h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold text-lg">¡Llámanos!</div>
                <div className="text-sm opacity-90">+51 999 999 999</div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsApp}
              className="bg-green-500 text-white p-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-green-600 transition-colors shadow-lg"
            >
              <MessageCircle className="h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold text-lg">¡Comunícate con nosotros!</div>
                <div className="text-sm opacity-90">WhatsApp</div>
              </div>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="text-[#E4835D] hover:text-[#6D524A] font-semibold transition-colors"
          >
            Volver al Inicio
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
