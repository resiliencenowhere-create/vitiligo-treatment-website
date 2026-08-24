import tcmTreatmentProcessImg from '../assets/treatments/tcm-treatment-process.jpg';
import tcmHerbalFumigationImg from '../assets/treatments/tcm-herbal-fumigation.jpg';
import tcmAcupointTherapyImg from '../assets/treatments/tcm-acupoint-therapy.jpg';
import tcmPhotonicDrugDeliveryImg from '../assets/treatments/tcm-photonic-drug-delivery.jpg';
import modernNanoMicroneedleImg from '../assets/treatments/modern-nano-microneedle.jpg';
import modernCgfTherapyImg from '../assets/treatments/modern-cgf-therapy.png';
import modernImmunomodulationTherapyImg from '../assets/treatments/modern-immunomodulation-therapy.png';
import modernMedicationTherapyImg from '../assets/treatments/modern-medication-therapy.png';
import surgicalSbetImg from '../assets/treatments/surgical-sbet.png';
import surgicalMycellImg from '../assets/treatments/surgical-mycell.png';
import surgicalPrpGraftingImg from '../assets/treatments/surgical-prp-grafting.jpg';
import surgicalAutologousEpidermalGraftingImg from '../assets/treatments/surgical-autologous-epidermal-grafting.png';
import phototherapy308nmExcimerImg from '../assets/treatments/phototherapy-308nm-excimer.jpg';
import phototherapyNbUvbImg from '../assets/treatments/phototherapy-nb-uvb.jpg';
import phototherapyWoffmannImg from '../assets/treatments/phototherapy-woffmann.jpg';
import phototherapy236bLocalImg from '../assets/treatments/phototherapy-236b-local.jpg';
import laserFractionalImg from '../assets/treatments/laser-fractional.jpg';
import physicalElectromagneticTherapyImg from '../assets/treatments/physical-electromagnetic-therapy.jpg';
import physicalRedBlueLightImg from '../assets/treatments/physical-red-blue-light.jpg';
import physicalPhotonicEnergyImg from '../assets/treatments/physical-photonic-energy.png';
import physicalPhotonicGuidedImg from '../assets/treatments/physical-photonic-guided.png';

export interface TreatmentBlockData {
  name: string;
  /** Optional medical illustration asset (JPG/PNG) shown in the block's illustration frame. */
  image?: string;
  /** Optional detail page path opened when the block is clicked. */
  href?: string;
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
      {
        name: 'Concentrated Herbal Extracts & Oral Medicine',
        image: tcmTreatmentProcessImg,
        href: '/treatments/concentrated-herbal-extracts',
      },
      {
        name: 'Herbal Fumigation & Herbal Bath',
        image: tcmHerbalFumigationImg,
        href: '/treatments/herbal-fumigation',
      },
      {
        name: 'Acupoint Therapy',
        image: tcmAcupointTherapyImg,
        href: '/treatments/acupoint-therapy',
      },
      {
        name: 'Photonic Drug Delivery',
        image: tcmPhotonicDrugDeliveryImg,
        href: '/treatments/photonic-drug-delivery',
      },
    ],
  },
  {
    id: 'modern',
    index: '02',
    title: 'Modern Medical Therapy',
    description: 'Advanced medical approaches targeting immune regulation and skin regeneration.',
    blocks: [
      {
        name: 'Nano Microneedle Injection',
        image: modernNanoMicroneedleImg,
        href: '/treatments/nano-microneedle-injection',
      },
      {
        name: 'CGF Therapy',
        image: modernCgfTherapyImg,
        href: '/treatments/cgf-therapy',
      },
      {
        name: 'Immunomodulation Therapy',
        image: modernImmunomodulationTherapyImg,
        href: '/treatments/immunomodulation-therapy',
      },
      {
        name: 'Medication Therapy',
        image: modernMedicationTherapyImg,
        href: '/treatments/medication-therapy',
      },
    ],
  },
  {
    id: 'surgical',
    index: '03',
    title: 'Surgical Treatment',
    description: 'Advanced transplantation techniques for stable vitiligo.',
    blocks: [
      {
        name: 'Suction Blister Epidermal Transplantation',
        image: surgicalSbetImg,
        href: '/treatments/suction-blister-epidermal-grafting',
      },
      {
        name: 'MyCell Cell Suspension Transplantation',
        image: surgicalMycellImg,
        href: '/treatments/mycell-cell-suspension',
      },
      {
        name: 'PRP + Autologous Epidermal Grafting',
        image: surgicalPrpGraftingImg,
        href: '/treatments/prp-autologous-epidermal-grafting',
      },
      {
        name: 'Split-Thickness Skin Graft (STSG)',
        image: surgicalAutologousEpidermalGraftingImg,
        href: '/treatments/split-thickness-skin-graft',
      },
    ],
  },
  {
    id: 'phototherapy',
    index: '04',
    title: 'Phototherapy',
    description: 'Light-based treatments promoting melanocyte activation and repigmentation.',
    blocks: [
      {
        name: '308nm Excimer Laser',
        image: phototherapy308nmExcimerImg,
        href: '/treatments/308nm-excimer-laser',
      },
      {
        name: 'NB-UVB Narrowband UVB',
        image: phototherapyNbUvbImg,
        href: '/treatments/nb-uvb',
      },
      {
        name: 'Wofmann 7001/7002 Full-body Phototherapy System',
        image: phototherapyWoffmannImg,
        href: '/treatments/wofmann-phototherapy',
      },
      {
        name: '236B Local Phototherapy',
        image: phototherapy236bLocalImg,
        href: '/treatments/236b-local-phototherapy',
      },
    ],
  },
  {
    id: 'laser',
    index: '05',
    title: 'Laser Therapy',
    description: 'Precision laser technology supporting skin regeneration.',
    blocks: [
      {
        name: 'Fractional Laser',
        image: laserFractionalImg,
        href: '/treatments/fractional-laser',
      },
    ],
  },
  {
    id: 'physical',
    index: '06',
    title: 'Physical Therapy',
    description: 'Energy-based approaches supporting circulation and cellular activity.',
    blocks: [
      {
        name: 'ELF-EMF Therapy',
        image: physicalElectromagneticTherapyImg,
        href: '/treatments/electromagnetic-therapy',
      },
      {
        name: 'Red & Blue Light Therapy',
        image: physicalRedBlueLightImg,
        href: '/treatments/red-blue-light-therapy',
      },
      {
        name: 'Photonic Energy Therapy',
        image: physicalPhotonicEnergyImg,
        href: '/treatments/photonic-energy-therapy',
      },
      {
        name: 'Photonic Guided Therapy',
        image: physicalPhotonicGuidedImg,
        href: '/treatments/photonic-guided-therapy',
      },
    ],
  },
];
