/** Professional accent palette per service category */
export const categoryAccents: Record<string, { bg: string; text: string; border: string; light: string }> = {
  security: { bg: "#1E3A5F", text: "#1E40AF", border: "#BFDBFE", light: "#EFF6FF" },
  housekeeping: { bg: "#0D9488", text: "#0F766E", border: "#99F6E4", light: "#F0FDFA" },
  manpower: { bg: "#1D4ED8", text: "#1E40AF", border: "#BFDBFE", light: "#EFF6FF" },
  technical: { bg: "#B45309", text: "#92400E", border: "#FDE68A", light: "#FFFBEB" },
  facility: { bg: "#047857", text: "#065F46", border: "#A7F3D0", light: "#ECFDF5" },
  staffing: { bg: "#7C3AED", text: "#6D28D9", border: "#DDD6FE", light: "#F5F3FF" },
};

export function getCategoryAccent(id: string) {
  return categoryAccents[id] ?? categoryAccents.security;
}
