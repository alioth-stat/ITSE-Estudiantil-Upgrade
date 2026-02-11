import { motion } from 'framer-motion';
import { Mail, GraduationCap, BookOpen, Award, User } from 'lucide-react';

const Dashboard = () => {
  const studentData = {
    name: 'Alejandro Polo Palacios',
    document: '8-1034-398',
    email: 'alejandro.polo@itse.ac.pa',
    career: 'Desarrollo de Software',
    semester: '4to Semestre',
    gpa: '3.85',
    creditsCompleted: 72,
    totalCredits: 120,
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Student Profile Header */}
      <motion.div
        className="glass rounded-3xl p-8 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Large Student Photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-itse-yellow to-itse-yellow-dark flex items-center justify-center shadow-2xl border-4 border-white">
              <User className="w-24 h-24 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-itse-blue text-white px-4 py-2 rounded-full shadow-lg">
              <span className="font-bold text-sm">Activo</span>
            </div>
          </motion.div>

          {/* Student Info */}
          <div className="flex-1 text-center md:text-left">
            <motion.h1
              className="text-4xl font-bold text-itse-blue mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {studentData.name}
            </motion.h1>
            <motion.p
              className="text-xl text-gray-600 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Documento: {studentData.document}
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3">
                <Mail className="w-5 h-5 text-itse-yellow-dark" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Email Institucional</p>
                  <p className="text-sm font-semibold text-gray-800">{studentData.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3">
                <BookOpen className="w-5 h-5 text-itse-yellow-dark" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Carrera</p>
                  <p className="text-sm font-semibold text-gray-800">{studentData.career}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Academic Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* GPA Card */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <Award className="w-10 h-10 text-itse-blue-dark" />
            <h3 className="text-lg font-bold text-gray-800">Índice Académico</h3>
          </div>
          <p className="text-5xl font-black text-itse-blue">{studentData.gpa}</p>
          <p className="text-sm text-gray-500 mt-2">De 4.00</p>
        </motion.div>

        {/* Semester Card */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <GraduationCap className="w-10 h-10 text-itse-blue-dark" />
            <h3 className="text-lg font-bold text-gray-800">Semestre Actual</h3>
          </div>
          <p className="text-4xl font-black text-itse-blue">{studentData.semester}</p>
          <p className="text-sm text-gray-500 mt-2">En curso</p>
        </motion.div>

        {/* Credits Progress Card */}
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <BookOpen className="w-10 h-10 text-itse-blue-dark" />
            <h3 className="text-lg font-bold text-gray-800">Créditos</h3>
          </div>
          <p className="text-4xl font-black text-itse-blue">{studentData.creditsCompleted}</p>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-itse-yellow to-itse-yellow-dark h-2.5 rounded-full"
                style={{ width: `${(studentData.creditsCompleted / studentData.totalCredits) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {studentData.creditsCompleted} de {studentData.totalCredits} completados
            </p>
          </div>
        </motion.div>
      </div>

      {/* Announcements */}
      <motion.div
        className="glass rounded-2xl p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <h2 className="text-2xl font-bold text-itse-blue mb-6">
          Anuncios Importantes
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-itse-yellow mt-2" />
            <p className="text-gray-700">
              El período de evaluación docente está activo hasta el 28 de febrero.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-itse-yellow mt-2" />
            <p className="text-gray-700">
              Recuerda revisar tu horario para el próximo semestre.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-itse-yellow mt-2" />
            <p className="text-gray-700">
              Las boletas de pago están disponibles en la sección "Mi Boleta".
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
