// Images live in public/images. BASE_URL keeps the path right on any host.
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;
