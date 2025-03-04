import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar1, ChevronLeft, ChevronRight } from "lucide-react";
import { subDays, addDays, addMonths, startOfMonth, subMonths } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import ExportPDFButton from "../atoms/ExportPDFButton";
import { MonthPicker } from "@/components/ui/monthpicker";
import { Link } from "react-router-dom"; // Import Link for navigation

interface GridHeaderProps {
  startDate: Date;
  setStartDate: (date: Date) => void;
  openPopover: boolean;
  setOpenPopover: (open: boolean) => void;
  handleDateChange: (date: Date | undefined) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schedules: any[]; // Adjust the type if you have a Schedule model
  viewType?: "daily" | "weekly" | "monthly"; // New prop to control the picker type
  handleTodayClick: () => void;
}

const GridHeader: React.FC<GridHeaderProps> = ({
  startDate,
  setStartDate,
  openPopover,
  setOpenPopover,
  handleDateChange,
  schedules,
  handleTodayClick,
  viewType = "daily",
}) => {

  return (
    <div className="flex justify-between items-center p-4 border-b bg-white shadow-sm rounded-t-xl sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={handleTodayClick}>
          <Calendar1 className="text-gray-600" /> Today
        </Button>
        <Button
          onClick={() => {
            if (viewType === "monthly") {
              setStartDate(subMonths(startDate, 1));
            } else if (viewType === "daily") {
              setStartDate(subDays(startDate, 1));
            } else {
              setStartDate(subDays(startDate, 7));
            }
          }}
          variant="ghost"
        >
          <ChevronLeft className="h-5 w-5 text-gray-600" />
        </Button>

        <Button
          onClick={() => {
            if (viewType === "monthly") {
              setStartDate(addMonths(startDate, 1));
            } else if (viewType === "daily") {
              setStartDate(addDays(startDate, 1));
            } else {
              setStartDate(addDays(startDate, 7));
            }
          }}
          variant="ghost"
        >
          <ChevronRight className="h-5 w-5 text-gray-600" />
        </Button>
        <Popover open={openPopover} onOpenChange={setOpenPopover}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="text-lg font-source_sans font-semibold text-gray-700 cursor-pointer hover:text-blue-500 hover:bg-transparent"
            >
              {viewType === "daily" ? (
                startDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              ) : (
                `${startDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            {viewType === "monthly" ? (
              <MonthPicker selectedMonth={startDate} onMonthSelect={handleDateChange} />
            ) : (
              <Calendar
                selected={startDate}
                onSelect={handleDateChange}
                className="rounded-md border shadow-md"
                mode="single"
              />
            )}
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex items-center gap-2">
      <Link to="/subscribe">
          <Button variant="outline">Subscribe</Button>
        </Link>
        <ExportPDFButton schedules={schedules} />
      </div>
    </div>
  );
};

export default GridHeader;
