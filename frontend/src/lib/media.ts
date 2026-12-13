/** public/media altındaki dosyanın yayın kökünü (VITE_BASE) hesaba katan adresi */
export const media = (p: string) => `${import.meta.env.BASE_URL}media/${p}`
