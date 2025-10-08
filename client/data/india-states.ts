export type StateInfo = {
  code: string;
  name: string;
  capital: string;
  lat: number;
  lon: number;
  trainings?: number;
  participants?: number;
  completion?: number; // percentage
};

export const INDIA_STATES: StateInfo[] = [
  { code: "AP", name: "Andhra Pradesh", capital: "Amaravati", lat: 16.52, lon: 80.63 },
  { code: "AR", name: "Arunachal Pradesh", capital: "Itanagar", lat: 27.10, lon: 93.62 },
  { code: "AS", name: "Assam", capital: "Dispur", lat: 26.14, lon: 91.79 },
  { code: "BR", name: "Bihar", capital: "Patna", lat: 25.61, lon: 85.14 },
  { code: "CT", name: "Chhattisgarh", capital: "Raipur", lat: 21.25, lon: 81.63 },
  { code: "GA", name: "Goa", capital: "Panaji", lat: 15.49, lon: 73.82 },
  { code: "GJ", name: "Gujarat", capital: "Gandhinagar", lat: 23.22, lon: 72.65 },
  { code: "HR", name: "Haryana", capital: "Chandigarh", lat: 30.73, lon: 76.78 },
  { code: "HP", name: "Himachal Pradesh", capital: "Shimla", lat: 31.10, lon: 77.17 },
  { code: "JH", name: "Jharkhand", capital: "Ranchi", lat: 23.36, lon: 85.33 },
  { code: "KA", name: "Karnataka", capital: "Bengaluru", lat: 12.97, lon: 77.59 },
  { code: "KL", name: "Kerala", capital: "Thiruvananthapuram", lat: 8.52, lon: 76.93 },
  { code: "MP", name: "Madhya Pradesh", capital: "Bhopal", lat: 23.26, lon: 77.41 },
  { code: "MH", name: "Maharashtra", capital: "Mumbai", lat: 19.07, lon: 72.88 },
  { code: "MN", name: "Manipur", capital: "Imphal", lat: 24.81, lon: 93.94 },
  { code: "ML", name: "Meghalaya", capital: "Shillong", lat: 25.57, lon: 91.88 },
  { code: "MZ", name: "Mizoram", capital: "Aizawl", lat: 23.73, lon: 92.72 },
  { code: "NL", name: "Nagaland", capital: "Kohima", lat: 25.67, lon: 94.11 },
  { code: "OR", name: "Odisha", capital: "Bhubaneswar", lat: 20.27, lon: 85.84 },
  { code: "PB", name: "Punjab", capital: "Chandigarh", lat: 30.73, lon: 76.78 },
  { code: "RJ", name: "Rajasthan", capital: "Jaipur", lat: 26.91, lon: 75.79 },
  { code: "SK", name: "Sikkim", capital: "Gangtok", lat: 27.33, lon: 88.62 },
  { code: "TN", name: "Tamil Nadu", capital: "Chennai", lat: 13.08, lon: 80.27 },
  { code: "TS", name: "Telangana", capital: "Hyderabad", lat: 17.38, lon: 78.48 },
  { code: "TR", name: "Tripura", capital: "Agartala", lat: 23.83, lon: 91.28 },
  { code: "UP", name: "Uttar Pradesh", capital: "Lucknow", lat: 26.85, lon: 80.95 },
  { code: "UK", name: "Uttarakhand", capital: "Dehradun", lat: 30.32, lon: 78.03 },
  { code: "WB", name: "West Bengal", capital: "Kolkata", lat: 22.57, lon: 88.36 },
  { code: "JK", name: "Jammu & Kashmir", capital: "Srinagar", lat: 34.08, lon: 74.79 },
];

// Seed simple demo metrics deterministically
for (const s of INDIA_STATES) {
  const seed = s.lat + s.lon;
  s.trainings = Math.round(((seed % 1) + 0.5) * 20);
  s.participants = Math.round(((seed % 1) + 0.5) * 800 + 200);
  s.completion = Math.min(98, Math.round(((seed % 1) + 0.6) * 100));
}
