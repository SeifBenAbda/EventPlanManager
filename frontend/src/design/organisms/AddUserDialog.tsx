import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import UserRoleSelect from "../molecules/UserRoleDropDown";
import { CreatedUser } from "@/hooks/useUsers";

interface AddUserDialogProps {
    open: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onAddUser: (newUser: CreatedUser) => void;
}

export const AddUserDialog: React.FC<AddUserDialogProps> = ({
    open,
    onOpenChange,
    onAddUser,
}) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    const [role, setRole] = useState('user'); // Default role
    const { toast } = useToast();

    const handleSubmit = async () => {
        // Validate inputs
        if (!username.trim()) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Username is required",
                duration: 3000, // Dismiss toast after 3 seconds
            });
            return;
        }

        if (!password.trim()) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Password is required",
                duration: 3000, // Dismiss toast after 3 seconds
            });
            return;
        }

        if (password !== repeatPassword) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Passwords do not match",
                duration: 3000, // Dismiss toast after 3 seconds
            });
            return;
        }

        if (!role) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please select a role",
                duration: 3000, // Dismiss toast after 3 seconds
            });
            return;
        }

        const newUser = {
            username: username.trim(),
            password: password.trim(), // Include the password in the new user object
            role,
        };

        onAddUser(newUser);

        // Reset form
        setUsername('');
        setPassword('');
        setRepeatPassword('');
        setRole('user');

        onOpenChange(false);
    };

    const handleClose = () => {
        // Reset form when dialog is closed
        setUsername('');
        setPassword('');
        setRepeatPassword('');
        setRole('user');
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-source_sans">Add New User</DialogTitle>
                    <DialogDescription>
                        Enter the new user's information below. Click create when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {/* Username Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right font-source_sans">
                            Username
                        </Label>
                        <Input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="col-span-3 bg-normalGrey text-black font-source_sans"
                            placeholder="Enter username"
                            autoFocus
                        />
                    </div>

                    {/* Password Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="password" className="text-right font-source_sans">
                            Password
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="col-span-3 bg-normalGrey text-black font-source_sans"
                            placeholder="Enter password"
                        />
                    </div>

                    {/* Repeat Password Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="repeatPassword" className="text-right font-source_sans">
                            Repeat Password
                        </Label>
                        <Input
                            id="repeatPassword"
                            type="password"
                            value={repeatPassword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                            className="col-span-3 bg-normalGrey text-black font-source_sans"
                            placeholder="Repeat password"
                        />
                    </div>

                    {/* Role Field */}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right col-span-1 font-source_sans">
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
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleClose}
                        className="font-source_sans"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        onClick={handleSubmit}
                        className="font-source_sans"
                    >
                        Create User
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};