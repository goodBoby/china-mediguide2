import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Calendar, Globe, Briefcase } from 'lucide-react';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';

const Doctors = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHospital, setSearchHospital] = useState('');
  const [searchDepartment, setSearchDepartment] = useState('');

  const departments = [...new Set(doctors.map((d) => d.department))];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      !searchTerm ||
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.nameZh.includes(searchTerm) ||
      doctor.specialties.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesHospital = !searchHospital || doctor.hospitalId === searchHospital;
    const matchesDepartment = !searchDepartment || doctor.department === searchDepartment;
    return matchesSearch && matchesHospital && matchesDepartment;
  });

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-600 via-teal-500 to-blue-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('doctors.title')}
            </h1>
            <p className="text-xl text-teal-100">
              Meet our expert doctors from top Chinese hospitals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 bg-white shadow-lg -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search doctors by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>
            <select
              value={searchHospital}
              onChange={(e) => setSearchHospital(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="">All Hospitals</option>
              {hospitals.map((hospital) => (
                <option key={hospital.id} value={hospital.id}>
                  {hospital.name}
                </option>
              ))}
            </select>
            <select
              value={searchDepartment}
              onChange={(e) => setSearchDepartment(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                      <p className="text-sm text-teal-600">{doctor.title}</p>
                      <p className="text-xs text-gray-500">{doctor.hospitalName}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Briefcase className="h-4 w-4 mr-2 text-teal-500" />
                      {doctor.department}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-teal-500" />
                      {doctor.experience} {t('doctors.experience')}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Globe className="h-4 w-4 mr-2 text-teal-500" />
                      {doctor.languages.join(', ')}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-gray-600 line-clamp-2">{doctor.bio}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {doctor.specialties.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 bg-teal-50 text-teal-700 text-xs rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">¥{doctor.consultationFee}</span>
                      <span className="text-xs text-gray-500"> / consultation</span>
                    </div>
                    <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors text-sm font-medium">
                      {t('doctors.book')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">{t('common.noResults')}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Doctors;
