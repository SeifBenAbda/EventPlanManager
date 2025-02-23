import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select";

interface UserSelectTypes {
    value?: string;
    onChange: (value: string) => void;
}

const UserRoleSelect = ({ value, onChange }: UserSelectTypes) => {
    const optionStyle = "text-black cursor-pointer font-source_sans font-normal";
    const selectedOptionStyle = "text-black cursor-pointer font-source_sans";

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-full border border-normalGrey bg-normalGrey text-black font-source_sans">
                <SelectValue
                    className={selectedOptionStyle}
                    placeholder={value}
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