"use client";
import { memo } from "react";
import {
  Timeline as Root,
  TimelineTime,
  TimelineTitle,
  TimelineDescription,
  TimelineMarker,
  TimelineConnector,
  TimelineItem,
} from "@ui-sdk/react/timeline";

type TimelineProps = Readonly<{
  label: string;
  events: readonly {
    id: string;
    title: string;
    time: string;
    dateTime?: string;
    description?: string;
  }[];
}>;
export const Timeline = memo(function Timeline({ label, events }: TimelineProps) {
  return (
    <Root aria-label={label}>
      {events.map((event) => (
        <TimelineItem className="relative ps-7 pb-6 last:pb-0" key={event.id}>
          <TimelineMarker className="absolute inset-s-0 top-2 size-3 rounded-full bg-primary" />
          <TimelineConnector className="absolute inset-s-1.5 top-6 bottom-0 w-px bg-border" />
          <TimelineTime className="typography-caption" dateTime={event.dateTime}>
            {event.time}
          </TimelineTime>
          <TimelineTitle className="typography-subsection-title">{event.title}</TimelineTitle>
          {event.description ? (
            <TimelineDescription className="typography-body">
              {event.description}
            </TimelineDescription>
          ) : null}
        </TimelineItem>
      ))}
    </Root>
  );
});
