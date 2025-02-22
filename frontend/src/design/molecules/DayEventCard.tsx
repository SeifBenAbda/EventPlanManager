import React from "react";
import { Schedule } from "../../models/schedule.model";
import { format, differenceInMinutes } from "date-fns";
import Text from "../atoms/Text";

interface DayEventCardProps {
  event: Schedule;
  events: Schedule[];
}

const PIXELS_PER_HOUR = 64;
const PIXELS_PER_MINUTE = PIXELS_PER_HOUR / 60;
const MIN_HEIGHT_FOR_TEXT = 40;

const DayEventCard: React.FC<DayEventCardProps> = ({ event, events }) => {
  const startDate = new Date(event.start_time);
  const endDate = new Date(event.end_time);
  const durationMinutes = differenceInMinutes(endDate, startDate);

  // Calculate top position based on minutes from midnight
  const startMinutes = differenceInMinutes(startDate, new Date(startDate).setHours(0, 0, 0, 0));
  const topPosition = startMinutes * PIXELS_PER_MINUTE;

  // Calculate height based on duration
  const height = durationMinutes * PIXELS_PER_MINUTE;

  // Handle overlapping events
  const overlappingEvents = events.filter(e =>
    new Date(e.start_time) < endDate && new Date(e.end_time) > startDate
  );
  const overlapIndex = overlappingEvents.findIndex(e => e._id === event._id);
  const width = 100 / overlappingEvents.length;
  const leftPosition = overlapIndex * width;

  return (
    <div
      className="absolute bg-blue-500 text-white p-2 rounded-lg shadow-md hover:bg-blue-600 select-none"
      style={{
        top: `${topPosition}px`,  // Use px instead of %
        height: `${height}px`,    // Use px instead of %
        width: `${width}%`,
        left: `${leftPosition}%`,
      }}
    >
      {height >= MIN_HEIGHT_FOR_TEXT ? (
        <>
          <Text className="text-sm font-semibold">{event.title}</Text>
          <Text className="text-xs">{format(startDate, "HH:mm")} - {format(endDate, "HH:mm")}</Text>
        </>
      ) : (
        <div className="w-full h-full flex items-center text-xs text-white">
          <Text className="text-sm font-semibold">{event.title}</Text>
        </div>
      )}
    </div>
  );
};

export default DayEventCard;
