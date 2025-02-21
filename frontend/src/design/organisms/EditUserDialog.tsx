import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "@/models/user.model";
import { useState, useEffect } from "react";
import UserRoleSelect from "../molecules/UserRoleDropDown";

interface EditUserDialogProps {
    user: User;
    open: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onUpdateUser: (updatedUser: User) => void;
    isCurrentUser: boolean; // Add this prop to check if the user is the current user
}

export const EditUserDialog: React.FC<EditUserDialogProps> = ({
    user,
    open,
    onOpenChange,
    onUpdateUser,
    isCurrentUser, // Pass this prop from the parent component
}) => {
    const [username, setUsername] = useState(user.username);
    const [role, setRole] = useState(user.role);

    // Effect to ensure no text is selected when dialog opens
    useEffect(() => {
        if (open) {
            // Small delay to ensure DOM is ready
            setTimeout(() => {
                // Deselect any text that might be selected
                window.getSelection()?.removeAllRanges();
            }, 0);
        }
    }, [open]);

    const handleSubmit = async () => {
        const updatedUser: User = {
            ...user,
            username,
            role,
        };

        onUpdateUser(updatedUser);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-oswald">Edit User</DialogTitle>
                    <DialogDescription>
                        Update the user's information below. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {/* Show a warning if editing the current user */}
                    {isCurrentUser && (
                        <div className="text-yellow-600 bg-yellow-100 p-2 rounded-md text-sm">
                            You must log in again after applying changes.
                        </div>
                    )}

                    {/* Username Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right font-oswald">
                            Username
                        </Label>
                        <Input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="col-span-3 bg-normalGrey text-black font-oswald"
                            autoFocus={false}
                        />
                    </div>

                    {/* Role Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right col-span-1 font-oswald">
                            Role
                        </Label>
                        <div className="col-span-3">
                            <UserRoleSelect
                                value={role}
                                onChange={(value) => {
                                    console.log("New Role:", value);
                                    setRole(value);
                                }}
                            />
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="submit" onClick={handleSubmit} className="font-oswald">
                            Save Changes
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};