import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ticket } from "@/models/ticket.model";
import { useUser } from "@/context/userContext";
import { useState, useEffect } from "react";
import { getUserById } from "@/services/userService";
import { useNavigate } from "react-router-dom";

interface TicketCardProps {
    ticket: Ticket;
    onAssign: (ticketId: string) => Promise<void>; // onAssign now returns a Promise
    onTicketClick: (ticket: Ticket) => void; // New prop for handling ticket click
    isSelected: boolean; // New prop to indicate if the ticket is selected
}

export const TicketCard = ({ ticket, onAssign, onTicketClick, isSelected }: TicketCardProps) => {
    const user = useUser();
    const navigate = useNavigate();
    const [ticketCreator, setTicketCreator] = useState<{ username: string } | null>(null);
    const [isAssigning, setIsAssigning] = useState(false); // State to track assignment progress

    // Fetch ticket creator details
    const fetchTicketCreator = async (id: string) => {
        try {
            const user = await getUserById(id);
            setTicketCreator(user);
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch user: Unauthorized") {
                navigate("/login");
            }
        }
    };

    // Fetch ticket creator when the component mounts or when the ticket changes
    useEffect(() => {
        if (ticket.created_by) {
            fetchTicketCreator(ticket.created_by);
        }
    }, [ticket.created_by]);

    const getStatusDecoration = (status: string) => {
        if (status === "open") {
            return "bg-green-500 border-green-500 rounded-md p-1 text-whiteSecond w-24 text-center font-source_sans font-normal";
        } else {
            return "bg-red-500 border-red-500 rounded-md p-1 text-whiteSecond w-24 text-center font-source_sans font-normal";
        }
    };

    const assignStyle = "bg-whiteSecond text-customblue hover:bg-customblue hover:text-whiteSecond border border-whiteSecond rounded-md font-source_sans text-sm p-1 pl-2 pr-2";
    const assignMySelfStyle = "bg-yellow-300 text-customblue hover:bg-yellow-300 hover:text-customblue border border-yellow-300 rounded-md font-source_sans text-sm p-1 pl-2 pr-2";

    const selectedCardStyle = "bg-gray-500 border border-gray-500 text-whiteSecond";

    const handleAssignToSelf = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsAssigning(true);

        try {
            await onAssign(ticket._id).then(() => {
                onTicketClick(ticket); // Open the ticket details after assigning
            });
        } catch (error) {
            console.error("Failed to assign ticket:", error);
        } finally {
            setIsAssigning(false); // Re-enable the button
        }
    };

    const handleCardClick = () => {
        onTicketClick(ticket); // Call the onTicketClick function to open the ticket details
    };

    return (
        <Card
            className={`w-full hover:shadow-md transition-shadow rounded-lg cursor-pointer ${
                isSelected ? selectedCardStyle : "bg-customblue border-customblue"
            }`}
            onClick={handleCardClick} // Handle click on the entire card
        >
            <CardHeader className="p-3">
                <div className="flex flex-row justify-between w-full">
                    <div className="text-md text-whiteSecond font-source_sans font-semibold">
                        {ticket.title}
                    </div>
                    <div className={`${getStatusDecoration(ticket.status)} text-sm font-semibold`}>
                        {ticket.status.toUpperCase()}
                    </div>
                </div>
                {/* Ticket Description */}
                <CardDescription className="text-xs text-whiteSecond mt-1">
                    {ticket.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <div className="flex justify-between items-center">
                    {/* Ticket Created At and Created By */}
                    <div className="text-xs text-whiteSecond space-y-1">
                        <p>Created at: {new Date(ticket.created_at).toLocaleDateString()}</p>
                        <p>Created by: {ticketCreator ? ticketCreator.username : "Loading..."}</p>
                    </div>
                    {/* Assign Button or Assigned Div */}
                    {user.user?.role === "admin" && ticket.assigned_at === null && (
                        <Button
                            size="sm"
                            onClick={handleAssignToSelf}
                            className={assignMySelfStyle}
                            disabled={isAssigning} // Disable the button while assigning
                        >
                            {isAssigning ? "Assigning..." : "Assign to yourself"}
                        </Button>
                    )}
                    {ticket.assigned_at !== null && (
                        <div className={assignStyle}>Assigned</div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};