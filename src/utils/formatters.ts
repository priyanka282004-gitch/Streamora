export const formatDate = (dateString?: string | null): string => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'N/A';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  } catch {
    return 'N/A';
  }
};

export const formatYear = (dateString?: string | null): string => {
  if (!dateString) return 'N/A';
  const year = dateString.split('-')[0];
  return year && year.length === 4 ? year : 'N/A';
};

export const formatRating = (rating?: number | null): string => {
  if (rating === undefined || rating === null || isNaN(rating) || rating === 0) {
    return 'NR';
  }
  return rating.toFixed(1);
};

export const formatRuntime = (minutes?: number | null): string => {
  if (!minutes || minutes <= 0) return 'Runtime unavailable';
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${remainingMinutes}m`;
  if (remainingMinutes === 0) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
};

export const formatTVRuntime = (
  episodeRunTime?: number[] | null,
  fallbackRuntime?: number | null
): string => {
  if (episodeRunTime && Array.isArray(episodeRunTime) && episodeRunTime.length > 0) {
    const firstVal = episodeRunTime[0];
    if (typeof firstVal === 'number' && firstVal > 0) {
      return `${firstVal}m`;
    }
  }
  if (typeof fallbackRuntime === 'number' && fallbackRuntime > 0) {
    return `${fallbackRuntime}m`;
  }
  return 'Runtime unavailable';
};

export const formatCurrency = (amount?: number | null): string => {
  if (!amount || amount <= 0) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatLanguage = (langCode?: string | null): string => {
  if (!langCode) return 'English (EN)';
  const langMap: Record<string, string> = {
    en: 'English (EN)',
    ta: 'Tamil (தமிழ்)',
    hi: 'Hindi (हिन्दी)',
    te: 'Telugu (తెలుగు)',
    ml: 'Malayalam (മലയാളം)',
    kn: 'Kannada (ಕನ್ನಡ)',
    es: 'Spanish (ES)',
    fr: 'French (FR)',
    de: 'German (DE)',
    ja: 'Japanese (JA)',
    ko: 'Korean (KO)',
    it: 'Italian (IT)',
    zh: 'Chinese (ZH)',
  };
  return langMap[langCode.toLowerCase()] || langCode.toUpperCase();
};
