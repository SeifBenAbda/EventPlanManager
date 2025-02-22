import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ticket } from "@/models/ticket.model";
import { useUser } from "@/context/userContext";

interface TicketCardProps {
    ticket: Ticket;
    onAssign: (ticketId: string) => void;
}

export const TicketCard = ({ ticket, onAssign }: TicketCardProps) => {
    const user = useUser();

    const getStatusDecoration = (status: string) => {
        if (status === "open") {
            return "bg-green-500 border-green-500 rounded-md p-1 text-whiteSecond w-24 text-center font-oswald font-normal";
        } else {
            return "bg-red-500 border-red-500 rounded-md p-1 text-whiteSecond w-24 text-center font-oswald font-normal";
        }
    };

    const assignStyle = "bg-whiteSecond text-customblue hover:bg-customblue hover:text-whiteSecond border border-whiteSecond rounded-md font-oswald text-sm p-1 pl-2 pr-2";
    const assignMySelfStyle = "bg-lightBlue text-customblue hover:bg-lightBlue hover:text-customblue border border-lightBlue rounded-md font-oswald text-sm p-1 pl-2 pr-2";

    return (
        <Card className="w-64 hover:shadow-md transition-shadow bg-customblue border-customblue rounded-lg">
            <CardHeader className="p-3">
                <CardTitle className="text-md truncate text-whiteSecond font-oswald font-normal">{ticket.title}</CardTitle>
                <CardDescription className="text-xs truncate text-whiteSecond">{ticket.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <div className="flex flex-row justify-around items-center">
                    <div className={`${getStatusDecoration(ticket.status)} text-sm font-semibold`}>
                        {ticket.status.toUpperCase()}
                    </div>
                    {user.user?.role === "admin" && ticket.assigned_at === null && (
                        <Button
                            size="sm"
                            onClick={(e) => {
                                e.preventDefault();
                                onAssign(ticket._id);
                            }}
                            className={assignMySelfStyle}
                        >
                            Assign to yourself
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