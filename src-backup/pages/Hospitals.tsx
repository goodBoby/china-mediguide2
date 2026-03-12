import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Phone, Mail, Globe, Check } from 'lucide-react';
import { hospitals, cities, specialties } from '../data/hospitals';

const Hospitals = () => {
  const { t } = useTranslation();
  const [searchCity, setSearchCity] = useState('');
  const [searchSpecialty, setSearchSpecialty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchesCity = !searchCity || hospital.city === searchCity;
    const matchesSpecialty = !searchSpecialty || hospital.specialties.includes(searchSpecialty);
    const matchesSearch =
      !searchTerm ||
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.nameZh.includes(searchTerm);
    return matchesCity && matchesSpecialty && matchesSearch;
  });

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('hospitals.title')}
            </h1>
            <p className="text-xl text-blue-200">
              Find the best hospitals in China for your medical needs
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
                  placeholder="Search hospitals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                />
              </div>
            </div>
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue focus:border-transparent"
            >
              <option value="">{t('search.cities.all')}</option>
              {cities.map((city) => (
                <option key={city.id} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
            <select
              value={searchSpecialty}
              onChange={(e) => setSearchSpecialty(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue focus:border-transparent"
            >
              <option value="">{t('search.specialties.all')}</option>
              {specialties.map((spec) => (
                <option key={spec.id} value={spec.name}>
                  {spec.name}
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
            {filteredHospitals.map((hospital, index) => (
              <motion.div
                key={hospital.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-56 bg-gradient-to-br from-blue-500 to-teal-400 relative">
                  <img
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover"
                  />
                  {hospital.internationalDepartment && (
                    <span className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-medium text-blue-900">
                      {t('hospitals.international')}
                    </span>
                  )}
                  <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" fill="currentColor" />
                    {hospital.rating}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {hospital.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">{hospital.nameZh}</p>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    {hospital.city}
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {hospital.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {hospital.specialties.slice(0, 3).map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {hospital.facilities.slice(0, 3).map((facility) => (
                        <span
                          key={facility}
                          className="flex items-center text-xs text-gray-500"
                        >
                          <Check className="h-3 w-3 mr-1 text-green-500" />
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={`tel:${hospital.phone}`}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-medical-blue text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      {t('hospitals.contact')}
                    </a>
                    <a
                      href={`mailto:${hospital.email}`}
                      className="flex-1 flex items-center justify-center px-4 py-2 border border-medical-blue text-medical-blue rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredHospitals.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">{t('common.noResults')}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Hospitals;
