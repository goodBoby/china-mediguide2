import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: 'dr-chen',
    name: 'Dr. Chen Wei',
    nameZh: '陈伟医生',
    title: 'Chief Physician',
    titleZh: '主任医师',
    hospitalId: 'huashan',
    hospitalName: 'Huashan Hospital',
    department: 'Neurology',
    departmentZh: '神经内科',
    specialties: ['Neurology', 'Movement Disorders', 'Parkinson\'s Disease'],
    specialtiesZh: ['神经内科', '运动障碍', '帕金森病'],
    education: 'MD, PhD - Harvard Medical School',
    educationZh: '医学博士 - 哈佛医学院',
    experience: 25,
    languages: ['English', 'Chinese', 'Japanese'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    bio: 'Leading expert in neurological disorders with extensive research experience in Parkinson\'s disease and movement disorders.',
    bioZh: '神经障碍领域的领先专家，在帕金森病和运动障碍方面拥有丰富的研究经验。',
    consultationFee: 800,
    available: true
  },
  {
    id: 'dr-li',
    name: 'Dr. Li Ming',
    nameZh: '李明医生',
    title: 'Professor',
    titleZh: '教授',
    hospitalId: 'pekunion',
    hospitalName: 'Beijing Union Medical College Hospital',
    department: 'Cardiology',
    departmentZh: '心脏内科',
    specialties: ['Interventional Cardiology', 'Heart Failure', 'Arrhythmia'],
    specialtiesZh: ['介入性心脏病学', '心力衰竭', '心律失常'],
    education: 'MD - Johns Hopkins University',
    educationZh: '医学博士 - 约翰霍普金斯大学',
    experience: 20,
    languages: ['English', 'Chinese'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    bio: 'World-renowned cardiologist specializing in complex coronary interventions and heart failure management.',
    bioZh: '世界知名的心脏病专家，专门从事复杂冠状动脉介入和心力衰竭管理。',
    consultationFee: 1200,
    available: true
  },
  {
    id: 'dr-zhang',
    name: 'Dr. Zhang Xiaomei',
    nameZh: '张晓梅医生',
    title: 'Chief Physician',
    titleZh: '主任医师',
    hospitalId: 'guangdong',
    hospitalName: 'Guangdong General Hospital',
    department: 'Oncology',
    departmentZh: '肿瘤科',
    specialties: ['Breast Cancer', 'Lung Cancer', 'Immunotherapy'],
    specialtiesZh: ['乳腺癌', '肺癌', '免疫治疗'],
    education: 'MD, PhD - Stanford University',
    educationZh: '医学博士 - 斯坦福大学',
    experience: 18,
    languages: ['English', 'Chinese', 'Cantonese'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
    bio: 'Pioneer in cancer immunotherapy and targeted therapy with numerous publications in top medical journals.',
    bioZh: '癌症免疫治疗和靶向治疗的先驱，在顶级医学期刊上发表大量文章。',
    consultationFee: 1000,
    available: true
  },
  {
    id: 'dr-wang',
    name: 'Dr. Wang Jun',
    nameZh: '王俊医生',
    title: 'Associate Chief Physician',
    titleZh: '副主任医师',
    hospitalId: 'tongji',
    hospitalName: 'Tongji Hospital',
    department: 'Orthopedics',
    departmentZh: '骨科',
    specialties: ['Joint Replacement', 'Sports Medicine', 'Arthroscopy'],
    specialtiesZh: ['关节置换', '运动医学', '关节镜'],
    education: 'MD - University of Munich',
    educationZh: '医学博士 - 慕尼黑大学',
    experience: 15,
    languages: ['English', 'Chinese', 'German'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f5da6031d?w=400',
    bio: 'Expert in minimally invasive orthopedic surgery with focus on sports injuries and joint preservation.',
    bioZh: '微创骨科手术专家，专注于运动损伤和关节保护。',
    consultationFee: 600,
    available: true
  },
  {
    id: 'dr-liu',
    name: 'Dr. Liu Yang',
    nameZh: '刘洋医生',
    title: 'Chief Physician',
    titleZh: '主任医师',
    hospitalId: 'richen',
    hospitalName: 'Shanghai United Family Hospital',
    department: 'Pediatrics',
    departmentZh: '儿科',
    specialties: ['General Pediatrics', 'Vaccination', 'Growth Development'],
    specialtiesZh: ['普通儿科', '疫苗接种', '生长发育'],
    education: 'MD - Columbia University',
    educationZh: '医学博士 - 哥伦比亚大学',
    experience: 12,
    languages: ['English', 'Chinese'],
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400',
    bio: 'Compassionate pediatrician providing comprehensive care for children from newborns to adolescents.',
    bioZh: '富有爱心的儿科医生，为从新生儿到青春期的儿童提供全面护理。',
    consultationFee: 500,
    available: true
  },
  {
    id: 'dr-zhao',
    name: 'Dr. Zhao Hong',
    nameZh: '赵红医生',
    title: 'Professor',
    titleZh: '教授',
    hospitalId: 'zhejiang',
    hospitalName: 'Zhejiang University School of Medicine',
    department: 'Traditional Chinese Medicine',
    departmentZh: '中医科',
    specialties: ['Acupuncture', 'Herbal Medicine', 'Integrative Medicine'],
    specialtiesZh: ['针灸', '中药', '中西医结合'],
    education: 'PhD - Beijing University of Chinese Medicine',
    educationZh: '博士 - 北京中医药大学',
    experience: 30,
    languages: ['English', 'Chinese'],
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400',
    bio: 'Master of traditional Chinese medicine with expertise in integrative approaches for chronic conditions.',
    bioZh: '中医大师，在慢性病中西医结合治疗方面拥有专业知识。',
    consultationFee: 400,
    available: true
  }
];

export const getDoctorById = (id: string): Doctor | undefined => {
  return doctors.find(d => d.id === id);
};

export const getDoctorsByHospital = (hospitalId: string): Doctor[] => {
  return doctors.filter(d => d.hospitalId === hospitalId);
};

export const getDoctorsByDepartment = (department: string): Doctor[] => {
  return doctors.filter(d => d.department === department);
};

export const searchDoctors = (query: string): Doctor[] => {
  const lowerQuery = query.toLowerCase();
  return doctors.filter(d => 
    d.name.toLowerCase().includes(lowerQuery) ||
    d.nameZh.includes(query) ||
    d.specialties.some(s => s.toLowerCase().includes(lowerQuery))
  );
};
