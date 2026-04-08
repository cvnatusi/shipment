export interface LocationOption {
  id: string;
  name: string;
}

export const PROVINCES: LocationOption[] = [
  { id: '1', name: 'DKI Jakarta' },
  { id: '2', name: 'Jawa Barat' },
  { id: '3', name: 'Jawa Tengah' },
  { id: '4', name: 'Jawa Timur' },
  { id: '5', name: 'Banten' },
];

export const CITIES: Record<string, LocationOption[]> = {
  '1': [
    { id: '11', name: 'Jakarta Pusat' },
    { id: '12', name: 'Jakarta Selatan' },
    { id: '13', name: 'Jakarta Barat' },
    { id: '14', name: 'Jakarta Timur' },
    { id: '15', name: 'Jakarta Utara' },
  ],
  '2': [
    { id: '21', name: 'Bandung' },
    { id: '22', name: 'Bekasi' },
    { id: '23', name: 'Depok' },
    { id: '24', name: 'Bogor' },
  ],
  '3': [
    { id: '31', name: 'Semarang' },
    { id: '32', name: 'Surakarta' },
    { id: '33', name: 'Magelang' },
  ],
  '4': [
    { id: '41', name: 'Surabaya' },
    { id: '42', name: 'Malang' },
    { id: '43', name: 'Kediri' },
  ],
  '5': [
    { id: '51', name: 'Tangerang' },
    { id: '52', name: 'Serang' },
    { id: '53', name: 'Cilegon' },
  ],
};

export const DISTRICTS: Record<string, LocationOption[]> = {
  '11': [
    { id: '111', name: 'Gambir' },
    { id: '112', name: 'Tanah Abang' },
    { id: '113', name: 'Menteng' },
  ],
  '21': [
    { id: '211', name: 'Sumur Bandung' },
    { id: '212', name: 'Coblong' },
    { id: '213', name: 'Lengkong' },
  ],
  // Add more as needed for demo
};

export const VILLAGES: Record<string, LocationOption[]> = {
  '111': [
    { id: '1111', name: 'Gambir' },
    { id: '1112', name: 'Kebon Kelapa' },
    { id: '1113', name: 'Petojo Selatan' },
  ],
  '211': [
    { id: '2111', name: 'Braga' },
    { id: '2112', name: 'Kebon Pisang' },
    { id: '2113', name: 'Merdeka' },
  ],
};
