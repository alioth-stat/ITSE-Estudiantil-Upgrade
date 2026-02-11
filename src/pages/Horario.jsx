import { motion } from 'framer-motion';
import { Clock, MapPin, User, Printer } from 'lucide-react';

const Horario = () => {
  const schedule = [
    {
      day: 'Lunes',
      classes: [
        { time: '8:00 - 10:00', course: 'Lenguaje de Programación para AI', room: 'Lab 301', professor: 'Dr. Axel Rodríguez' },
        { time: '10:15 - 12:15', course: 'Matemáticas para AI', room: 'Aula 205', professor: 'Prof. María González' },
      ],
    },
    {
      day: 'Martes',
      classes: [
        { time: '14:00 - 16:00', course: 'Machine Learning Básico', room: 'Lab 302', professor: 'Dr. Carlos Méndez' },
      ],
    },
    {
      day: 'Miércoles',
      classes: [
        { time: '8:00 - 10:00', course: 'Lenguaje de Programación para AI', room: 'Lab 301', professor: 'Dr. Axel Rodríguez' },
        { time: '10:15 - 12:15', course: 'Estadística Aplicada', room: 'Aula 103', professor: 'Prof. Ana López' },
      ],
    },
    {
      day: 'Jueves',
      classes: [
        { time: '14:00 - 16:00', course: 'Machine Learning Básico', room: 'Lab 302', professor: 'Dr. Carlos Méndez' },
      ],
    },
    {
      day: 'Viernes',
      classes: [
        { time: '8:00 - 11:00', course: 'Proyecto Integrador', room: 'Lab 303', professor: 'Prof. Roberto Díaz' },
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-itse-blue mb-2">Mi Horario</h1>
            <p className="text-gray-600">Semestre I-2026</p>
          </div>
          <motion.button
            className="flex items-center gap-2 px-4 py-2 bg-itse-yellow text-white rounded-lg hover:bg-itse-yellow-dark transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Printer className="w-4 h-4" />
            Imprimir Horario
          </motion.button>
        </div>

        {/* Schedule Grid */}
        <div className="space-y-6">
          {schedule.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              className="glass rounded-xl p-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * dayIndex }}
            >
              <h2 className="text-2xl font-bold text-itse-blue mb-4">{day.day}</h2>
              <div className="space-y-4">
                {day.classes.map((classItem, classIndex) => (
                  <motion.div
                    key={classIndex}
                    className="bg-white/50 rounded-lg p-4 border-l-4 border-itse-yellow"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * dayIndex + 0.1 * classIndex }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {classItem.course}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{classItem.time}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{classItem.room}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{classItem.professor}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Horario;
