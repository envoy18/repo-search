
export const paginate = <T>(data: T[], currentPage: number, itemCount: number): T[] => {
  const startIndex = (currentPage - 1) * itemCount;
  const endIndex = startIndex + itemCount;
  return data.slice(startIndex, endIndex);
}