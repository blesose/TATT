export const getDaysLeft = (deadline) => {
  if (!deadline) return null;
  const now = new Date();
  const end = new Date(deadline);
  if (isNaN(end)) return null;
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  return diff;
};

