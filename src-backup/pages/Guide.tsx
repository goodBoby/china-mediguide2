import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Stethoscope, Plane, Shield, Calendar, CreditCard } from 'lucide-react';

const Guide = () => {
  const { t } = useTranslation();

  const guides = [
    {
      icon: BookOpen,
      title: 'Understanding Chinese Healthcare',
      titleZh: '了解中国医疗体系',
      items: [
        'Hospital ranking system (Grade 3A, 3B, 2A, etc.)',
        'International patient departments',
        'Quality certifications (JCI, ISO)',
        'Medical insurance coverage',
      ],
    },
    {
      icon: Stethoscope,
      title: 'Finding the Right Doctor',
      titleZh: '寻找合适的医生',
      items: [
        'Specialty and department selection',
        'Doctor qualifications and experience',
        'Language capabilities',
        'Consultation process',
      ],
    },
    {
      icon: Plane,
      title: 'Travel Arrangements',
      titleZh: '出行安排',
      items: [
        'Visa requirements (Medical visa M)',
        'Flight booking tips',
        'Accommodation options',
        'Airport transfer services',
      ],
    },
    {
      icon: Shield,
      title: 'Safety & Quality',
      titleZh: '安全与质量',
      items: [
        'Hospital accreditation',
        'Patient rights protection',
        'Medical dispute resolution',
        'Travel insurance recommendations',
      ],
    },
    {
      icon: Calendar,
      title: 'Appointment Process',
      titleZh: '预约流程',
      items: [
        'Online booking system',
        'Required documents',
        'Preparation before arrival',
        'Follow-up care',
      ],
    },
    {
      icon: CreditCard,
      title: 'Costs & Payments',
      titleZh: '费用与支付',
      items: [
        'Treatment cost estimates',
        'Payment methods accepted',
        'Insurance reimbursement',
        'Financial transparency',
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('nav.guide')}
            </h1>
            <p className="text-xl text-teal-100">
              Everything you need to know about medical treatment in China
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                  <guide.icon className="h-7 w-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{guide.title}</h3>
                <ul className="space-y-3">
                  {guide.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Have More Questions?
          </h2>
          <p className="text-gray-600 mb-8">
            Our team is here to help you with any questions about medical treatment in China.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-medical-blue text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default Guide;
