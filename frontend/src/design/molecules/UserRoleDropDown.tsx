import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select";

interface UserSelectTypes {
    value?: string; // The current value of the select
    onChange: (value: string) => void; // Callback to handle value changes
}

const UserRoleSelect = ({ value, onChange }: UserSelectTypes) => {
    const optionStyle = "text-black cursor-pointer font-oswald font-normal";
    const selectedOptionStyle = "text-black cursor-pointer font-oswald";

    console.log("Current Value:", value); // Debugging: Log the current value

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-full border border-normalGrey bg-normalGrey text-black font-oswald">
                <SelectValue
                    className={selectedOptionStyle}
                    placeholder={value} // Show the current value as placeholder
                />
            </SelectTrigger>
            <SelectContent className="border-normalGrey bg-normalGrey cursor-pointer">
                <SelectItem className={optionStyle} value="admin">
                    Admin
                </SelectItem>
                <SelectItem className={optionStyle} value="user">
                    Normal User
                </SelectItem>
            </SelectContent>
        </Select>
    );
};

export default UserRoleSelect;