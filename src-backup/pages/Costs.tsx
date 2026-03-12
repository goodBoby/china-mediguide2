import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { DollarSign, ArrowRight, Calculator } from 'lucide-react';

const Costs = () => {
  const { t } = useTranslation();
  const [currency, setCurrency] = useState<'CNY' | 'USD'>('USD');

  const procedures = [
    {
      name: 'Cardiac Bypass Surgery',
      nameZh: '心脏搭桥手术',
      china: 50000,
      usa: 150000,
      savings: '67%',
      duration: '2-3 weeks',
      durationZh: '2-3周',
    },
    {
      name: 'Hip Replacement',
      nameZh: '髋关节置换',
      china: 25000,
      usa: 75000,
      savings: '67%',
      duration: '2-3 weeks',
      durationZh: '2-3周',
    },
    {
      name: 'Knee Replacement',
      nameZh: '膝关节置换',
      china: 22000,
      usa: 65000,
      savings: '66%',
      duration: '2-3 weeks',
      durationZh: '2-3周',
    },
    {
      name: 'Spinal Fusion',
      nameZh: '脊柱融合手术',
      china: 35000,
      usa: 110000,
      savings: '68%',
      duration: '3-4 weeks',
      durationZh: '3-4周',
    },
    {
      name: 'Cataract Surgery',
      nameZh: '白内障手术',
      china: 3000,
      usa: 12000,
      savings: '75%',
      duration: '1 week',
      durationZh: '1周',
    },
    {
      name: 'MRI Scan',
      nameZh: '核磁共振检查',
      china: 500,
      usa: 2500,
      savings: '80%',
      duration: '1-2 days',
      durationZh: '1-2天',
    },
    {
      name: 'Full Health Check',
      nameZh: '全面体检',
      china: 1500,
      usa: 8000,
      savings: '81%',
      duration: '2-3 days',
      durationZh: '2-3天',
    },
    {
      name: 'Cancer Treatment (Chemotherapy cycle)',
      nameZh: '癌症治疗（化疗周期）',
      china: 8000,
      usa: 30000,
      savings: '73%',
      duration: '1-2 weeks',
      durationZh: '1-2周',
    },
    {
      name: 'Dental Implants',
      nameZh: '种植牙',
      china: 3500,
      usa: 15000,
      savings: '77%',
      duration: '1 week',
      durationZh: '1周',
    },
    {
      name: 'Plastic Surgery (Facelift)',
      nameZh: '整形手术（面部拉皮）',
      china: 8000,
      usa: 25000,
      savings: '68%',
      duration: '2 weeks',
      durationZh: '2周',
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('costs.title')}
            </h1>
            <p className="text-xl text-teal-100">{t('costs.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Currency Toggle */}
      <section className="py-8 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-4">
            <span className="text-gray-600">Show prices in:</span>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                currency === 'USD'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              USD ($)
            </button>
            <button
              onClick={() => setCurrency('CNY')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                currency === 'CNY'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              CNY (¥)
            </button>
          </div>
        </div>
      </section>

      {/* Cost Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">{t('costs.table.procedure')}</th>
                    <th className="px-6 py-4 text-center font-semibold">{t('costs.table.china')}</th>
                    <th className="px-6 py-4 text-center font-semibold">{t('costs.table.usa')}</th>
                    <th className="px-6 py-4 text-center font-semibold">{t('costs.table.savings')}</th>
                    <th className="px-6 py-4 text-center font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {procedures.map((proc, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{proc.name}</div>
                        <div className="text-sm text-gray-500">{proc.nameZh}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="font-semibold text-teal-600">
                          {currency === 'USD'
                            ? `$${(proc.china / 7.2).toLocaleString()}`
                            : `¥${proc.china.toLocaleString()}`}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="text-gray-600">
                          ${proc.usa.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                          {proc.savings}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600 text-sm">
                        {proc.duration}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-4">{t('costs.note')}</p>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What's Included in the Price
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our pricing is transparent and includes all major components of your medical journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Medical Treatment',
                items: [
                  'Doctor consultations',
                  'Surgery/procedure costs',
                  'Hospital stay',
                  'Medications',
                  'Follow-up care',
                ],
              },
              {
                title: 'Patient Support',
                items: [
                  'Medical interpreter',
                  'Care coordinator',
                  '24/7 hotline',
                  'Visa assistance',
                  'Travel coordination',
                ],
              },
              {
                title: 'Additional Costs to Consider',
                items: [
                  'Flights to China',
                  'Accommodation',
                  'Meals and transport',
                  'Travel insurance',
                  'Personal expenses',
                ],
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 border border-gray-200 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 text-green-500 mr-2" />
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
      <section className="py-16 bg-gradient-to-r from-teal-600 to-blue-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get a Personalized Cost Estimate
          </h2>
          <p className="text-white/90 mb-8">
            Contact us for a detailed treatment plan with exact costs based on your specific medical needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-teal-700 font-semibold rounded-xl hover:bg-teal-50 transition-colors"
          >
            <Calculator className="h-5 w-5 mr-2" />
            Get Free Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Costs;
