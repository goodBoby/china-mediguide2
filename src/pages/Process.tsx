import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Building2, Plane, Stethoscope, ArrowRight, CheckCircle } from 'lucide-react';

const Process = () => {
  const { t } = useTranslation();

  const steps = [
    {
      icon: Search,
      title: t('process.step1.title'),
      titleZh: '提交咨询',
      description: t('process.step1.desc'),
      descriptionZh: '告诉我们您的医疗需求和偏好',
      details: [
        'Fill out our inquiry form',
        'Provide medical history and reports',
        'Specify preferred hospitals/doctors',
        'Indicate desired treatment dates',
      ],
    },
    {
      icon: Building2,
      title: t('process.step2.title'),
      titleZh: '匹配医院',
      description: t('process.step2.desc'),
      descriptionZh: '我们为您匹配合适的医院和医生',
      details: [
        'Receive hospital and doctor recommendations',
        'Review treatment plans and costs',
        'Compare options and ask questions',
        'Select your preferred option',
      ],
    },
    {
      icon: Plane,
      title: t('process.step3.title'),
      titleZh: '安排行程',
      description: t('process.step3.desc'),
      descriptionZh: '我们帮助安排行程、签证和住宿',
      details: [
        'Assist with medical visa application',
        'Book flights and accommodation',
        'Arrange airport transfer',
        'Provide travel itinerary',
      ],
    },
    {
      icon: Stethoscope,
      title: t('process.step4.title'),
      titleZh: '接受治疗',
      description: t('process.step4.desc'),
      descriptionZh: '在中国世界级医院接受治疗',
      details: [
        'Receive dedicated care coordinator',
        'Get treatment at world-class facility',
        'Enjoy multilingual support',
        'Follow-up care coordination',
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-800 via-blue-700 to-teal-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('process.title')}
            </h1>
            <p className="text-xl text-blue-100">
              Your journey to quality healthcare in China in 4 simple steps
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-teal-200 to-blue-200 -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-center">
                    <span className="inline-block w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold flex items-center justify-center mb-4 mx-auto">
                      {index + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                  <div className="mt-6 pt-6 border-t">
                    <ul className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start text-xs text-gray-600">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What to Expect
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We guide you through every step of your medical journey to ensure a smooth and comfortable experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Dedicated Coordinator',
                desc: 'Your personal care coordinator will assist you throughout the entire process, from initial inquiry to post-treatment follow-up.',
              },
              {
                title: 'Transparent Pricing',
                desc: 'All costs are clearly communicated upfront with detailed breakdowns. No hidden fees or surprise charges.',
              },
              {
                title: 'Language Support',
                desc: 'Professional medical interpreters available to ensure clear communication between you and your healthcare team.',
              },
              {
                title: 'Quality Assurance',
                desc: 'Partner only with JCI-accredited hospitals and internationally trained doctors.',
              },
              {
                title: 'Travel Assistance',
                desc: 'Complete travel support including visa assistance, flight booking, and accommodation arrangements.',
              },
              {
                title: 'Continuity of Care',
                desc: 'We coordinate follow-up care and ensure seamless communication even after you return home.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 border border-gray-200 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/90 mb-8">
            Contact us today and let us help you find the best medical care in China.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Process;
