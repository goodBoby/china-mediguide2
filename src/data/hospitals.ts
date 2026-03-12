import { Hospital } from '../types';

export const hospitals: Hospital[] = [
  {
    id: 'huashan',
    name: 'Huashan Hospital',
    nameZh: '华山医院',
    city: 'Shanghai',
    cityZh: '上海',
    address: '12 Wulumuqi Middle Road, Jing\'an District',
    addressZh: '上海市静安区乌鲁木齐中路12号',
    phone: '+86 21 5288 9999',
    email: 'international@huashan.org',
    website: 'https://www.huashan.org.cn',
    description: 'Leading neurology and neurosurgery center in China with world-class international patient services.',
    descriptionZh: '中国领先的神经外科中心，拥有世界级的国际患者服务。',
    image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800',
    specialties: ['Neurology', 'Neurosurgery', 'Oncology', 'Cardiology'],
    specialtiesZh: ['神经内科', '神经外科', '肿瘤科', '心脏病学'],
    rating: 4.8,
    internationalDepartment: true,
    accreditations: ['JCI', 'CAP', 'ISO9001'],
    facilities: ['International Lounge', 'Translation Services', 'Visa Assistance', 'Airport Pickup'],
    facilitiesZh: ['国际患者休息室', '翻译服务', '签证协助', '机场接机']
  },
  {
    id: 'pekunion',
    name: 'Beijing Union Medical College Hospital',
    nameZh: '北京协和医院',
    city: 'Beijing',
    cityZh: '北京',
    address: '1 Shuaifuyuan, Dongcheng District',
    addressZh: '北京市东城区帅府园一号',
    phone: '+86 10 6915 5614',
    email: 'international@pumch.cn',
    website: 'https://www.pumch.cn',
    description: 'Top-ranked comprehensive hospital in China, known for excellence in various specialties.',
    descriptionZh: '中国顶级综合医院，多个专科领域卓越。',
    image: 'https://images.unsplash.com/photo-1569974507005-6dc61f97fb5c?w=800',
    specialties: ['Internal Medicine', 'Surgery', 'Gynecology', 'Pediatrics'],
    specialtiesZh: ['内科', '外科', '妇科', '儿科'],
    rating: 4.9,
    internationalDepartment: true,
    accreditations: ['JCI', 'ISO9001'],
    facilities: ['VIP Rooms', 'Language Support', 'Concierge Services'],
    facilitiesZh: ['VIP病房', '语言支持', '礼宾服务']
  },
  {
    id: 'richen',
    name: 'Shanghai United Family Hospital',
    nameZh: '上海和睦家医院',
    city: 'Shanghai',
    cityZh: '上海',
    address: '699 Pingtang Road, Changning District',
    addressZh: '上海市长宁区平塘路699号',
    phone: '+86 21 2216 3900',
    email: 'info@shanghaiunitedfamily.com',
    website: 'https://shanghaiunitedfamily.com',
    description: 'Premium international-standard hospital with comprehensive medical services.',
    descriptionZh: '符合国际标准的高端医院，提供全面的医疗服务。',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800',
    specialties: ['Family Medicine', 'Emergency', 'Surgery', 'Pediatrics'],
    specialtiesZh: ['家庭医学', '急诊', '外科', '儿科'],
    rating: 4.7,
    internationalDepartment: true,
    accreditations: ['JCI', 'CAP'],
    facilities: ['24/7 Emergency', 'International Pharmacy', 'Lab Services'],
    facilitiesZh: ['24小时急诊', '国际药房', '检验服务']
  },
  {
    id: 'tongji',
    name: 'Tongji Hospital',
    nameZh: '同济医院',
    city: 'Wuhan',
    cityZh: '武汉',
    address: '1095 Liberation Avenue, Qingshan District',
    addressZh: '武汉市青山区解放大道1095号',
    phone: '+86 27 8366 2888',
    email: 'international@tjh.tjmu.edu.cn',
    website: 'https://www.tjh.tjmu.edu.cn',
    description: 'Major tertiary hospital with strong research and clinical capabilities.',
    descriptionZh: '大型三级医院，拥有强大的研究和临床能力。',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    specialties: ['Orthopedics', 'Cardiology', 'Respiratory', 'Transplantation'],
    specialtiesZh: ['骨科', '心脏病学', '呼吸内科', '器官移植'],
    rating: 4.6,
    internationalDepartment: true,
    accreditations: ['JCI', 'ISO9001'],
    facilities: ['Research Center', 'International Clinic', 'Rehabilitation Center'],
    facilitiesZh: ['研究中心', '国际诊所', '康复中心']
  },
  {
    id: 'zhejiang',
    name: 'Zhejiang University School of Medicine',
    nameZh: '浙江大学医学院附属医院',
    city: 'Hangzhou',
    cityZh: '杭州',
    address: '79 Qingchun Road, Shangcheng District',
    addressZh: '杭州市上城区庆春路79号',
    phone: '+86 571 8723 6666',
    email: 'international@zju.edu.cn',
    website: 'https://www.zju.edu.cn',
    description: 'Leading medical institution in eastern China with comprehensive services.',
    descriptionZh: '中国东部领先的医疗机构，提供全面的医疗服务。',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
    specialties: ['Oncology', 'Nephrology', 'Urology', 'Vascular Surgery'],
    specialtiesZh: ['肿瘤科', '肾内科', '泌尿外科', '血管外科'],
    rating: 4.7,
    internationalDepartment: true,
    accreditations: ['JCI', 'CAP'],
    facilities: ['Cancer Center', 'Dialysis Center', 'Telemedicine'],
    facilitiesZh: ['透析中心', '癌症中心', '远程医疗']
  },
  {
    id: 'guangdong',
    name: 'Guangdong General Hospital',
    nameZh: '广东省人民医院',
    city: 'Guangzhou',
    cityZh: '广州',
    address: '123 Yingfu Avenue, Yuexiu District',
    addressZh: '广州市越秀区英福路123号',
    phone: '+86 20 8382 7812',
    email: 'international@gdgh.org.cn',
    website: 'https://www.gdgh.org.cn',
    description: 'Premier healthcare provider in southern China with advanced medical technology.',
    descriptionZh: '中国南部顶级医疗机构，拥有先进的医疗技术。',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800',
    specialties: ['Cardiology', 'Cardiac Surgery', 'Neurology', 'Transplantation'],
    specialtiesZh: ['心脏内科', '心脏外科', '神经内科', '器官移植'],
    rating: 4.8,
    internationalDepartment: true,
    accreditations: ['JCI', 'ISO9001', 'CAP'],
    facilities: ['Heart Center', 'Stroke Center', 'Organ Transplant Center'],
    facilitiesZh: ['心脏中心', '中风中心', '器官移植中心']
  }
];

export const cities: { id: string; name: string; nameZh: string; country: string; hospitals: number }[] = [
  { id: 'shanghai', name: 'Shanghai', nameZh: '上海', country: 'China', hospitals: 2 },
  { id: 'beijing', name: 'Beijing', nameZh: '北京', country: 'China', hospitals: 1 },
  { id: 'hangzhou', name: 'Hangzhou', nameZh: '杭州', country: 'China', hospitals: 1 },
  { id: 'guangzhou', name: 'Guangzhou', nameZh: '广州', country: 'China', hospitals: 1 },
  { id: 'wuhan', name: 'Wuhan', nameZh: '武汉', country: 'China', hospitals: 1 },
];

export const specialties: { id: string; name: string; nameZh: string; icon: string }[] = [
  { id: 'cardiology', name: 'Cardiology', nameZh: '心脏病学', icon: 'Heart' },
  { id: 'neurology', name: 'Neurology', nameZh: '神经内科', icon: 'Brain' },
  { id: 'neurosurgery', name: 'Neurosurgery', nameZh: '神经外科', icon: 'Brain' },
  { id: 'oncology', name: 'Oncology', nameZh: '肿瘤科', icon: 'Activity' },
  { id: 'orthopedics', name: 'Orthopedics', nameZh: '骨科', icon: 'Bone' },
  { id: 'pediatrics', name: 'Pediatrics', nameZh: '儿科', icon: 'Baby' },
  { id: 'gynecology', name: 'Gynecology', nameZh: '妇科', icon: 'Woman' },
  { id: 'dermatology', name: 'Dermatology', nameZh: '皮肤科', icon: 'Hand' },
  { id: 'ophthalmology', name: 'Ophthalmology', nameZh: '眼科', icon: 'Eye' },
  { id: 'dentistry', name: 'Dentistry', nameZh: '牙科', icon: 'Smile' },
  { id: 'psychiatry', name: 'Psychiatry', nameZh: '精神科', icon: 'Mind' },
  { id: 'traditional-chinese', name: 'Traditional Chinese Medicine', nameZh: '中医', icon: 'Leaf' },
];

export const getHospitalById = (id: string): Hospital | undefined => {
  return hospitals.find(h => h.id === id);
};

export const getHospitalsByCity = (city: string): Hospital[] => {
  return hospitals.filter(h => h.city === city);
};

export const getHospitalsBySpecialty = (specialty: string): Hospital[] => {
  return hospitals.filter(h => h.specialties.includes(specialty));
};
