
import { useUser } from "@/context/userContext";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select";

interface TicketStatusSelectTypes {
    value?: string;
    onChange: (value: string) => void;
}

const TicketStatusSelect = ({ value, onChange }: TicketStatusSelectTypes) => {
    // const optionStyle = "text-black cursor-pointer font-source_sans font-normal";
    const selectedOptionStyle = "text-black cursor-pointer font-source_sans";

     const user = useUser();

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-52 border border-normalGrey bg-normalGrey text-black font-source_sans focus:border-normalGrey">
                <SelectValue
                    className={selectedOptionStyle}
                    placeholder={value}
                />
            </SelectTrigger>
            <SelectContent className="border-normalGrey bg-normalGrey cursor-pointer">
            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="open">Open</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                            {user.user?.role === "admin" && (
                                <SelectItem value="assigned">Assigned to you</SelectItem>
                            )}
            </SelectContent>
        </Select>
    );
};

export default TicketStatusSelect;

