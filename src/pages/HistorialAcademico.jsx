import { motion } from 'framer-motion';
import { Award, TrendingUp } from 'lucide-react';

const HistorialAcademico = () => {
  const semesters = [
    {
      name: 'Semestre I-2026',
      gpa: 3.8,
      courses: [
        { code: 'AI-101', name: 'Lenguaje de Programación para AI', credits: 4, grade: 'A' },
        { code: 'MAT-201', name: 'Matemáticas para AI', credits: 3, grade: 'A-' },
        { code: 'ML-101', name: 'Machine Learning Básico', credits: 4, grade: 'B+' },
        { code: 'EST-101', name: 'Estadística Aplicada', credits: 3, grade: 'A' },
        { code: 'PRY-101', name: 'Proyecto Integrador', credits: 2, grade: 'A' },
      ],
    },
    {
      name: 'Semestre II-2025',
      gpa: 3.6,
      courses: [
        { code: 'CS-101', name: 'Introducción a la Programación', credits: 4, grade: 'A-' },
        { code: 'MAT-101', name: 'Matemáticas Fundamentales', credits: 3, grade: 'B+' },
        { code: 'DB-101', name: 'Bases de Datos', credits: 4, grade: 'A' },
        { code: 'WEB-101', name: 'Desarrollo Web', credits: 3, grade: 'B+' },
      ],
    },
  ];

  const gradeColors = {
    'A': 'bg-green-100 text-green-700',
    'A-': 'bg-green-50 text-green-600',
    'B+': 'bg-blue-100 text-blue-700',
    'B': 'bg-blue-50 text-blue-600',
  };

  const totalCredits = semesters.reduce((sum, sem) =>
    sum + sem.courses.reduce((cSum, c) => cSum + c.credits, 0), 0
  );
  const overallGPA = (semesters.reduce((sum, sem) => sum + sem.gpa, 0) / semesters.length).toFixed(2);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <h1 className="text-4xl font-bold text-itse-blue mb-8">Historial Académico</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-4">
              <Award className="w-10 h-10 text-itse-blue-dark" />
              <div>
                <p className="text-sm text-gray-600">GPA General</p>
                <p className="text-3xl font-bold text-itse-blue">{overallGPA}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <TrendingUp className="w-10 h-10 text-itse-blue-dark" />
              <div>
                <p className="text-sm text-gray-600">Créditos Completados</p>
                <p className="text-3xl font-bold text-itse-blue">{totalCredits}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Semesters */}
        <div className="space-y-8">
          {semesters.map((semester, semIndex) => (
            <motion.div
              key={semester.name}
              className="glass rounded-xl p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + semIndex * 0.1 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-itse-blue">{semester.name}</h2>
                <div className="text-right">
                  <p className="text-sm text-gray-600">GPA del Semestre</p>
                  <p className="text-2xl font-bold text-itse-yellow">{semester.gpa.toFixed(1)}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-itse-blue/10">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Código</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Curso</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Créditos</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Calificación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {semester.courses.map((course, courseIndex) => (
                      <motion.tr
                        key={course.code}
                        className="border-b border-gray-200"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + semIndex * 0.1 + courseIndex * 0.05 }}
                      >
                        <td className="px-4 py-3 text-sm font-medium text-gray-700">{course.code}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{course.name}</td>
                        <td className="px-4 py-3 text-sm text-center text-gray-700">{course.credits}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${gradeColors[course.grade]}`}>
                            {course.grade}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HistorialAcademico;
