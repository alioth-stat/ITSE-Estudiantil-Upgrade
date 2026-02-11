import { motion } from 'framer-motion';
import { ClipboardCheck, AlertCircle } from 'lucide-react';

const EvaluacionDocente = () => {
  const evaluations = [
    {
      id: 1,
      course: 'Lenguaje de Programación para AI',
      professor: 'Dr. Axel Rodríguez',
      status: 'Completada',
      date: '2026-02-05',
    },
    {
      id: 2,
      course: 'Machine Learning Básico',
      professor: 'Dr. Carlos Méndez',
      status: 'Pendiente',
      deadline: '2026-02-28',
    },
  ];

  const activeEvaluations = evaluations.filter(e => e.status === 'Pendiente');
  const completedEvaluations = evaluations.filter(e => e.status === 'Completada');

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <h1 className="text-4xl font-bold text-itse-blue mb-2">Evaluación Docente</h1>
        <p className="text-gray-600 mb-8">Periodo: Semestre I-2026</p>

        {/* Alert for pending evaluations */}
        {activeEvaluations.length > 0 && (
          <motion.div
            className="glass rounded-xl p-6 mb-8 border-l-4 border-orange-500"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tienes {activeEvaluations.length} evaluación(es) pendiente(s)
                </h3>
                <p className="text-gray-600">
                  Por favor, completa tus evaluaciones antes del 28 de febrero de 2026.
                  Tu opinión es muy importante para mejorar la calidad educativa.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Active Evaluations */}
        {activeEvaluations.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-itse-blue mb-4">
              Evaluaciones Activas
            </h2>
            <div className="space-y-4">
              {activeEvaluations.map((evaluation, index) => (
                <motion.div
                  key={evaluation.id}
                  className="glass rounded-xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {evaluation.course}
                      </h3>
                      <p className="text-gray-600 mb-2">{evaluation.professor}</p>
                      <p className="text-sm text-orange-600 font-medium">
                        Fecha límite: {evaluation.deadline}
                      </p>
                    </div>
                    <motion.button
                      className="px-6 py-3 bg-itse-yellow text-white rounded-lg font-medium hover:bg-itse-yellow-dark transition whitespace-nowrap"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Completar Evaluación
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Evaluations */}
        {completedEvaluations.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-itse-blue mb-4">
              Evaluaciones Completadas
            </h2>
            <div className="space-y-4">
              {completedEvaluations.map((evaluation, index) => (
                <motion.div
                  key={evaluation.id}
                  className="glass rounded-xl p-6 opacity-75"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.75, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {evaluation.course}
                      </h3>
                      <p className="text-gray-600 mb-2">{evaluation.professor}</p>
                      <p className="text-sm text-green-600 font-medium">
                        Completada el {evaluation.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <ClipboardCheck className="w-6 h-6" />
                      <span className="font-medium">Completada</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* No evaluations message */}
        {evaluations.length === 0 && (
          <motion.div
            className="glass rounded-xl p-12 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <ClipboardCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No hay evaluaciones activas
            </h3>
            <p className="text-gray-500">
              Actualmente no tienes evaluaciones docentes disponibles.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default EvaluacionDocente;
