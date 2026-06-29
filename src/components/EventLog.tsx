import type { EventLogEntry } from "../game/types";

type EventLogProps = {
  entries: EventLogEntry[];
};

function EventLog({ entries }: EventLogProps) {
  return (
    <section className="event-log" aria-labelledby="event-log-heading">
      <h2 id="event-log-heading">Event Log</h2>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id}>{entry.message}</li>
        ))}
      </ol>
    </section>
  );
}

export default EventLog;

