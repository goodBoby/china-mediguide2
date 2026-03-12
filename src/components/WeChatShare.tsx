import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Copy, Check, QrCode, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WeChatShareProps {
  compact?: boolean;
  showTitle?: boolean;
}

const WeChatShare = ({ compact = false, showTitle = true }: WeChatShareProps) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const wechatId = t('wechat.wechatId');
  const wechatUrl = t('wechat.wechatUrl');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wechatId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = wechatId;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenWechat = () => {
    window.location.href = wechatUrl;
  };

  return (
    <div className="space-y-4">
      {showTitle && (
        <div className="flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-medical-blue" />
          <h3 className="font-semibold text-gray-900 dark:text-white">{t('wechat.title')}</h3>
        </div>
      )}

      {/* WeChat ID Display */}
      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <MessageSquare className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('wechat.wechatId')}</p>
            <p className="font-mono font-semibold text-gray-900 dark:text-white">{wechatId}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-3 py-2 bg-medical-blue text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span className="text-sm">{t('wechat.copied')}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span className="text-sm">{t('wechat.copy')}</span>
              </>
            )}
          </button>
          
          <button
            onClick={() => setShowQR(!showQR)}
            className="flex items-center space-x-1 px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            <QrCode className="h-4 w-4" />
            <span className="text-sm">{showQR ? 'Hide QR' : t('wechat.scan')}</span>
          </button>
        </div>
      </div>

      {/* QR Code Section */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center">
                  <div className="w-48 h-48 bg-gray-100 dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                    {/* QR Code Placeholder - Will be replaced with actual QR code */}
                    <div className="text-center">
                      <QrCode className="h-24 w-24 text-gray-400 dark:text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">QR Code Placeholder</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">(Install qrcode.react for actual QR)</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('wechat.scan')}</p>
                </div>
                
                <div className="flex-1 max-w-md">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{t('wechat.qrTitle')}</h4>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400">1</span>
                      </div>
                      <span>打开微信，点击右上角"+"号</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400">2</span>
                      </div>
                      <span>选择"扫一扫"，扫描上方二维码</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-5 h-5 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400">3</span>
                      </div>
                      <span>点击"添加到通讯录"完成添加</span>
                    </li>
                  </ul>
                  
                  <button
                    onClick={handleOpenWechat}
                    className="mt-4 w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{t('wechat.openWechat')}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact version for Footer */}
      {compact && (
        <div className="space-y-2">
          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-between px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Copy className="h-4 w-4 text-medical-blue" />
              <span className="text-gray-300">{t('wechat.copy')}</span>
            </div>
            {copied && (
              <span className="text-xs text-green-400">{t('wechat.copied')}</span>
            )}
          </button>
          
          <button
            onClick={() => setShowQR(!showQR)}
            className="w-full flex items-center justify-between px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-2">
              <QrCode className="h-4 w-4 text-medical-blue" />
              <span className="text-gray-300">{t('wechat.scan')}</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default WeChatShare;