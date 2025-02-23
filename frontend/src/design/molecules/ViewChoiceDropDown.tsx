import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select";

interface ViewSelectTypes {
    value?: string;
    onChange: (value: string) => void;
}

const ViewSelect = ({ value, onChange }: ViewSelectTypes) => {
    const optionStyle = "text-black cursor-pointer font-source_sans font-normal select-none";
    const selectedOptionStyle = "text-black cursor-pointer font-source_sans";

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-52 border border-normalGrey bg-normalGrey text-black font-source_sans focus:border-normalGrey select-none">
                <SelectValue
                    className={selectedOptionStyle}
                    placeholder={value}
                />
            </SelectTrigger>
            <SelectContent className="border-normal Grey bg-normalGrey cursor-pointer select-none">
                <SelectItem className={optionStyle} value="daily">Daily View</SelectItem>
                <SelectItem className={optionStyle} value="weekly">Weekly View</SelectItem>
                <SelectItem className={optionStyle} value="monthly">Monthly View</SelectItem>
            </SelectContent>
        </Select>
    );
};

export default ViewSelect;

