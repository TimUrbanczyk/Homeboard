export type Departure = {
  stop: string;
  destination: string;
  plannedTime: Date;
  estimatedTime: Date;
  delayed: boolean;
};

type StopDto = {
  stopEvents: {
    location?: { name?: string };
    departureTimePlanned: string;
    departureTimeEstimated?: string;
    transportation?: { destination?: { name?: string } };
  }[];
};

export async function fetchDepartures(signal?: AbortSignal): Promise<Departure[]> {
  const res = await fetch("/stop", { signal });
  if (!res.ok) throw new Error(`Abfahrten nicht verfügbar (${res.status})`);
  const dto: StopDto = await res.json();

  return (dto.stopEvents ?? []).map((event) => {
    const plannedTime = new Date(event.departureTimePlanned);
    const estimatedTime = new Date(event.departureTimeEstimated ?? event.departureTimePlanned);
    return {
      stop: event.location?.name ?? "",
      destination: event.transportation?.destination?.name ?? "",
      plannedTime,
      estimatedTime,
      delayed: estimatedTime.getTime() > plannedTime.getTime(),
    };
  });
}
