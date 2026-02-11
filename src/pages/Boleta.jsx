import { motion } from 'framer-motion';
import { Download, Printer } from 'lucide-react';

const Boleta = () => {
  const payments = [
    { id: 1, date: '2026-01-15', concept: 'Matrícula Semestre I-2026', amount: 350.00, status: 'Pagado' },
    { id: 2, date: '2026-02-01', concept: 'Cuota Mensual - Enero', amount: 150.00, status: 'Pagado' },
    { id: 3, date: '2026-03-01', concept: 'Cuota Mensual - Febrero', amount: 150.00, status: 'Pendiente' },
  ];

  const total = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const paid = payments.filter(p => p.status === 'Pagado').reduce((sum, p) => sum + p.amount, 0);
  const pending = total - paid;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-itse-blue">Mi Boleta</h1>
          <div className="flex gap-3">
            <motion.button
              className="flex items-center gap-2 px-4 py-2 bg-itse-yellow text-white rounded-lg hover:bg-itse-yellow-dark transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </motion.button>
            <motion.button
              className="flex items-center gap-2 px-4 py-2 bg-itse-blue text-white rounded-lg hover:bg-itse-blue-dark transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              Descargar PDF
            </motion.button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm text-gray-600 mb-2">Total</p>
            <p className="text-3xl font-bold text-itse-blue">${total.toFixed(2)}</p>
          </motion.div>
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-gray-600 mb-2">Pagado</p>
            <p className="text-3xl font-bold text-green-600">${paid.toFixed(2)}</p>
          </motion.div>
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-sm text-gray-600 mb-2">Pendiente</p>
            <p className="text-3xl font-bold text-orange-600">${pending.toFixed(2)}</p>
          </motion.div>
        </div>

        {/* Payment Table */}
        <motion.div
          className="glass rounded-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-itse-blue text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Fecha</th>
                  <th className="px-6 py-4 text-left">Concepto</th>
                  <th className="px-6 py-4 text-right">Monto</th>
                  <th className="px-6 py-4 text-center">Estado</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment, index) => (
                  <motion.tr
                    key={payment.id}
                    className="border-b border-gray-200 hover:bg-white/50 transition"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <td className="px-6 py-4 text-gray-700">{payment.date}</td>
                    <td className="px-6 py-4 text-gray-700">{payment.concept}</td>
                    <td className="px-6 py-4 text-right font-semibold text-gray-900">
                      ${payment.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          payment.status === 'Pagado'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Boleta;
