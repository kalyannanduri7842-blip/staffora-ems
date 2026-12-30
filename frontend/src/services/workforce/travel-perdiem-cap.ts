export function capTravelPerDiem(claimed: number, metroCity: boolean, tripDays: number) {
  if (claimed < 0 || tripDays <= 0) throw new Error('Invalid claim arguments');
  const maxAllowed = (metroCity ? 5500 : 3500) * tripDays;
  const approvedAmount = Number(Math.min(claimed, maxAllowed).toFixed(2));
  return { approvedAmount, outOfPocketOverflow: Number((claimed - approvedAmount).toFixed(2)) };
}
