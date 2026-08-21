export interface TreatmentBlockData {
  name: string;
}

export interface TreatmentCategoryData {
  id: string;
  index: string;
  title: string;
  description: string;
  blocks: TreatmentBlockData[];
}

export const treatmentCategories: TreatmentCategoryData[] = [
  {
    id: 'tcm',
    index: '01',
    title: 'Traditional Chinese Medicine',
    description: 'Traditional approaches supporting internal balance and pigment recovery.',
    blocks: [
      { name: 'Concentrated Herbal Ointment & Chinese Patent Medicine' },
      { name: 'Herbal Fumigation & Herbal Bath' },
      { name: 'Acupoint Therapy' },
      { name: 'Photonic Drug Delivery' },
    ],
  },
  {
    id: 'modern',
    index: '02',
    title: 'Modern Medical Therapy',
    description: 'Advanced medical approaches targeting immune regulation and skin regeneration.',
    blocks: [
      { name: 'Nano Microneedle Injection' },
      { name: 'CGF Therapy' },
      { name: 'Immunomodulation Therapy' },
      { name: 'Medication Therapy' },
    ],
  },
  {
    id: 'surgical',
    index: '03',
    title: 'Surgical Treatment',
    description: 'Advanced transplantation techniques for stable vitiligo.',
    blocks: [
      { name: 'Suction Blister Epidermal Grafting' },
      { name: 'MyCell Cell Suspension Transplantation' },
      { name: 'PRP + Autologous Epidermal Grafting' },
    ],
  },
  {
    id: 'phototherapy',
    index: '04',
    title: 'Phototherapy',
    description: 'Light-based treatments promoting melanocyte activation and repigmentation.',
    blocks: [
      { name: '308nm Excimer Laser' },
      { name: 'NB-UVB Narrowband UVB' },
      { name: 'Wofmann 7001/7002 Full-body Phototherapy System' },
      { name: '236B Local Phototherapy' },
    ],
  },
  {
    id: 'laser',
    index: '05',
    title: 'Laser Therapy',
    description: 'Precision laser technology supporting skin regeneration.',
    blocks: [{ name: 'Fractional Laser' }],
  },
  {
    id: 'physical',
    index: '06',
    title: 'Physical Therapy',
    description: 'Energy-based approaches supporting circulation and cellular activity.',
    blocks: [
      { name: 'Electromagnetic Therapy' },
      { name: 'Red & Blue Light Therapy' },
      { name: 'Photonic Energy Therapy' },
      { name: 'Photonic Guided Therapy' },
    ],
  },
];
