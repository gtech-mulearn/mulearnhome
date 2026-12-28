import { MotionDiv } from "@/components/layouts";
import type { Event } from "@/features/events";
import { EventCard } from "./event-card";

interface Props {
  events: Event[];
  featured?: boolean;
}

export function Grid({ events }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event, i) => {
        return (
          <MotionDiv
            key={`${event.title}-${event.date || i}`}
            initial={i === 0 ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <EventCard event={event} preload={i === 0} />
          </MotionDiv>
        );
      })}
    </div>
  );
}
