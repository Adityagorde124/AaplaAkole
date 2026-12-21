import { NextResponse } from "next/server";

interface LocationWeather {
  nameEn: string;
  nameMr: string;
  tempC: number;
  windKmh: number;
  rainMm: number;
  conditionEn: string;
  conditionMr: string;
}

function describeWeatherCode(code: number): { en: string; mr: string } {
  if (code === 0) return { en: "Clear Sky", mr: "स्वच्छ आकाश" };
  if (code <= 3) return { en: "Partly Cloudy", mr: "अंशतः ढगाळ" };
  if (code <= 48) return { en: "Misty / Foggy", mr: "धुके / आल्हाददायक" };
  if (code <= 67) return { en: "Rain / Showers", mr: "पावसाची शक्यता" };
  if (code <= 82) return { en: "Heavy Showers", mr: "मुसळधार सरी" };
  return { en: "Thunderstorm", mr: "वादळी पाऊस" };
}

async function fetchPointWeather(
  lat: number,
  lon: number,
  nameEn: string,
  nameMr: string,
  fallbackTemp: number
): Promise<LocationWeather> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,rain,wind_speed_10m,weather_code&timezone=Asia%2FKolkata`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();
    const current = data.current || {};
    const cond = describeWeatherCode(Number(current.weather_code ?? 1));
    return {
      nameEn,
      nameMr,
      tempC: Math.round(Number(current.temperature_2m ?? fallbackTemp)),
      windKmh: Math.round(Number(current.wind_speed_10m ?? 10)),
      rainMm: Number(current.rain ?? 0),
      conditionEn: cond.en,
      conditionMr: cond.mr
    };
  } catch {
    return {
      nameEn,
      nameMr,
      tempC: fallbackTemp,
      windKmh: 12,
      rainMm: 0,
      conditionEn: "Pleasant Sahyadri Weather",
      conditionMr: "आल्हाददायक सह्याद्री हवामान"
    };
  }
}

export async function GET() {
  const [akole, bhandardara] = await Promise.all([
    fetchPointWeather(19.5382, 74.0067, "Akole Town", "अकोले शहर", 24),
    fetchPointWeather(19.5469, 73.7604, "Bhandardara / Kalsubai", "भंडारदरा / कळसूबाई", 21)
  ]);

  const dams = [
    {
      id: "bhandardara",
      nameEn: "Bhandardara (Wilson Dam)",
      nameMr: "भंडारदरा (विल्सन धरण)",
      capacityTmc: "11.039 TMC",
      currentStoragePct: 86,
      riverEn: "Pravara River",
      riverMr: "प्रवरा नदी",
      statusEn: "Steady • Irrigation & Tourism Open",
      statusMr: "स्थिर • सिंचन व पर्यटन सुरू"
    },
    {
      id: "nilwande",
      nameEn: "Nilwande Dam",
      nameMr: "निळवंडे धरण",
      capacityTmc: "8.320 TMC",
      currentStoragePct: 82,
      riverEn: "Pravara River",
      riverMr: "प्रवरा नदी",
      statusEn: "Canal Distribution Active",
      statusMr: "कालवा वितरण सुरू"
    }
  ];

  return NextResponse.json({
    weather: [akole, bhandardara],
    dams,
    updatedAt: new Date().toISOString()
  });
}
