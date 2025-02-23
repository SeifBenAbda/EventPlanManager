import { useState, useEffect } from "react"; // Add useEffect
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSchedulesPerUser, useUpdateSchedule } from "@/hooks/useSchedule";
import { User } from "@/models/user.model";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component
import { Schedule } from "@/models/schedule.model";

interface UserSchedulesDialogProps {
    user: User;
    open: boolean;
    onOpenChange: (isOpen: boolean) => void;
}

export const UserSchedulesDialog: React.FC<UserSchedulesDialogProps> = ({
    user,
    open,
    onOpenChange,
}) => {
    const { data, isLoading, isError } = useSchedulesPerUser(user);
    const updateScheduleMutation = useUpdateSchedule();

    // State for pending kick
    const [pendingKick, setPendingKick] = useState<{ schedule: Schedule; timeoutId: NodeJS.Timeout } | null>(null);
    const [timeLeft, setTimeLeft] = useState(5); // 5-second countdown

    // Handle kicking the user after 5 seconds
    const handleKickUser = (schedule: Schedule) => {
        // Clear any existing pending kick
        if (pendingKick) {
            clearTimeout(pendingKick.timeoutId);
        }

        // Start a new 5-second timer
        const timeoutId = setTimeout(() => {
            const updatedParticipants = schedule.participants.filter(participant => participant !== user._id);
            const updatedSchedule = {
                ...schedule,
                participants: updatedParticipants,
            };
            updateScheduleMutation.mutate(updatedSchedule);
            setPendingKick(null); // Clear the pending kick
        }, 5000);

        // Set the pending kick state
        setPendingKick({ schedule, timeoutId });
        setTimeLeft(5); // Reset the countdown
    };

    // Handle undo action
    const handleUndo = () => {
        if (pendingKick) {
            clearTimeout(pendingKick.timeoutId); // Cancel the timeout
            setPendingKick(null); // Clear the pending kick
        }
    };

    // Update the countdown every second
    useEffect(() => {
        if (pendingKick) {
            const intervalId = setInterval(() => {
                setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
            }, 1000);

            return () => clearInterval(intervalId); // Cleanup interval
        }
    }, [pendingKick]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle className="font-source_sans font-normal text-xl">Schedules for {user.username}</DialogTitle>
                    <DialogDescription>
                        View all schedules assigned to this user.
                    </DialogDescription>
                </DialogHeader>

                {/* Undo Notification Bar */}
                {pendingKick && (
                    <div className="bg-yellow-100 p-3 rounded-md flex justify-between items-center mb-4">
                        <div className="flex items-center">
                            <div className="w-24 h-2 bg-gray-300 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-yellow-500"
                                    style={{ width: `${(timeLeft / 5) * 100}%`, transition: "width 1s linear" }}
                                ></div>
                            </div>
                            <span className="ml-2 text-sm text-yellow-800">
                                Kicking {user.username} in {timeLeft} seconds...
                            </span>
                        </div>
                        <Button
                            variant="ghost"
                            onClick={handleUndo}
                            className="text-yellow-800 hover:bg-yellow-200"
                        >
                            Undo
                        </Button>
                    </div>
                )}

                {/* Schedules List */}
                <div className="max-h-[400px] overflow-y-auto">
                    {isLoading ? (
                        <div className="text-center py-4">Loading schedules...</div>
                    ) : isError ? (
                        <div className="text-center py-4 text-red-500">Error loading schedules.</div>
                    ) : data && data.schedules.length > 0 ? (
                        <ul className="space-y-2">
                            {data.schedules.map((schedule) => (
                                <li key={schedule._id} className="p-2 border rounded-md flex justify-between items-center">
                                    <div>
                                        <div className="font-semibold">{schedule.title}</div>
                                        <div className="text-sm text-gray-600">{schedule.created_at.toLocaleDateString()}</div>
                                        <div className="text-sm text-gray-600">
                                            {schedule.start_time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {schedule.end_time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                    <Button
                                        variant="destructive"
                                        onClick={() => handleKickUser(schedule)}
                                        disabled={updateScheduleMutation.isPending || (pendingKick ? pendingKick.schedule._id === schedule._id : false)}
                                    >
                                        {updateScheduleMutation.isPending ? "Kicking..." : "Kick"}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-4">No schedules found.</div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};