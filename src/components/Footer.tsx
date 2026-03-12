import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Stethoscope, Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import WeChatShare from './WeChatShare';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-medical-blue p-2 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">China MediGuide</span>
            </div>
            <p className="text-sm text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/hospitals" className="hover:text-medical-blue transition-colors">
                  {t('nav.hospitals')}
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-medical-blue transition-colors">
                  {t('nav.doctors')}
                </Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-medical-blue transition-colors">
                  {t('nav.guide')}
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-medical-blue transition-colors">
                  {t('nav.process')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/hospitals" className="hover:text-medical-blue transition-colors">
                  Hospital Search
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-medical-blue transition-colors">
                  Doctor Consultation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-medical-blue transition-colors">
                  Appointment Booking
                </Link>
              </li>
              <li>
                <Link to="/costs" className="hover:text-medical-blue transition-colors">
                  Cost Estimation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('contact.info.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-medical-blue" />
                <span>info@chinamediguide.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-medical-blue" />
                <span>+86 400-888-9999</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-medical-blue" />
                <span>Shanghai, China</span>
              </li>
               <li className="flex items-center space-x-2">
                 <Clock className="h-4 w-4 text-medical-blue" />
                 <span>{t('contact.info.hours')}: 24/7</span>
               </li>
               <li className="flex items-center space-x-2">
                 <MessageSquare className="h-4 w-4 text-medical-blue" />
                 <div className="flex flex-col">
                   <span className="text-gray-300">WeChat: {t('wechat.wechatId')}</span>
                   <div className="flex space-x-2 mt-1">
                     <button
                       onClick={() => {
                         navigator.clipboard.writeText(t('wechat.wechatId')).then(() => {
                           alert(t('wechat.copied'));
                         });
                       }}
                       className="text-xs px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded transition-colors"
                     >
                       {t('wechat.copy')}
                     </button>
                     <button
                       onClick={() => window.location.href = t('wechat.wechatUrl')}
                       className="text-xs px-2 py-1 bg-medical-blue hover:bg-blue-700 rounded transition-colors"
                     >
                       {t('wechat.openWechat')}
                     </button>
                   </div>
                 </div>
               </li>
             </ul>
             
             {/* WeChat QR Code Section */}
             <div className="mt-4 pt-4 border-t border-gray-800">
               <WeChatShare compact={true} showTitle={false} />
             </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-500 hover:text-white">
                {t('footer.privacy')}
              </Link>
              <Link to="/terms" className="text-gray-500 hover:text-white">
                {t('footer.terms')}
              </Link>
              <Link to="/disclaimer" className="text-gray-500 hover:text-white">
                {t('footer.disclaimer')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
