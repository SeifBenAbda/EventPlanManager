import Header from "../design/organisms/Header";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useUser } from "../context/userContext";
import { useEffect, useState } from "react";
import { CreatedUser, useCreateUser, useDeleteUser, useUpdateUser, useUpdateUserPassword, useUsers } from '../hooks/useUsers';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { EditUserDialog } from "../design/organisms/EditUserDialog";
import { User } from "../models/user.model";
import { useToast } from "../hooks/use-toast";
import { Toaster } from "../components/ui/toaster";
import { AddUserDialog } from "@/design/organisms/AddUserDialog";
import { DeleteUserDialog } from "@/design/organisms/DeleteUserDialog";
import useAuth from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { UserSchedulesDialog } from "@/design/organisms/UserSchedulesDialog";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";



const GlobalInformations = () => {
    const { user } = useUser();
    const updateUserPasswordMutation = useUpdateUserPassword();
    const { toast } = useToast();

    // State for password fields
    const [newPassword, setNewPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const [error, setError] = useState("");

    // State for password visibility
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showRepeatPassword, setShowRepeatPassword] = useState(false);

    // Handle password update
    const handleUpdatePassword = async () => {
        if (newPassword !== repeatPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!newPassword || !repeatPassword) {
            setError("Please fill in both fields.");
            return;
        }

        try {
            // Call the mutation to update the password
            await updateUserPasswordMutation.mutateAsync({
                username: user?.username || "",
                password: newPassword,
                role: user?.role || "", 
                userId: user?._id || "", 
            });

            // Clear fields and error on success
            setNewPassword("");
            setRepeatPassword("");
            setError("");

            // Show success toast
            toast({
                variant: "success",
                title: "Password Updated",
                description: "Your password has been updated successfully.",
            });
        } catch (error) {
            // Show error toast
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was an error updating your password.",
            });
            console.error("Error updating password:", error);
        }
    };

    const informationStyle = "text-xl text-black font-source_sans font-normal";

    return (
        <div className="flex flex-col w-full p-2">
            <h1 className="text-2xl font-source_sans text-highBlue">My Informations</h1>
            <div className="flex flex-col w-full mt-4">
                <div className="flex flex-row w-full">
                    <div className="flex flex-col w-1/2">
                        <p className={informationStyle}>Username</p>
                        <p className={informationStyle}>Role</p>
                        <p className={informationStyle}>Date of Creation</p>
                    </div>
                    <div className="flex flex-col w-1/2">
                        <p className={informationStyle}>{user?.username}</p>
                        <p className={informationStyle}>{user?.role}</p>
                        <p className={informationStyle}>{user?.created_at.toDateString()}</p>
                    </div>
                </div>

                {/* Update Password Section */}
                <div className="mt-8">
                    <h2 className="text-xl font-source_sans text-highBlue mb-4">Update Password</h2>
                    <div className="flex flex-col space-y-4">
                        {/* Password Fields Row */}
                        <div className="flex flex-row space-x-4">
                            <div className="relative w-full">
                                <Input
                                    type={showNewPassword ? "text" : "password"}
                                    placeholder="New Password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full p-2 border border-normalGrey bg-normalGrey rounded-md font-source_sans font-normal pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                                >
                                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <div className="relative w-full">
                                <Input
                                    type={showRepeatPassword ? "text" : "password"}
                                    placeholder="Repeat New Password"
                                    value={repeatPassword}
                                    onChange={(e) => setRepeatPassword(e.target.value)}
                                    className="w-full p-2 border border-normalGrey bg-normalGrey rounded-md font-source_sans font-normal pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                                >
                                    {showRepeatPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Button and Error Message */}
                        <div className="flex flex-col space-y-2">
                            <Button
                                onClick={handleUpdatePassword}
                                disabled={updateUserPasswordMutation.isPending}
                                className="w-fit bg-customblue hover:bg-customblue text-whiteSecond font-source_sans font-normal p-2 rounded-md"
                            >
                                {updateUserPasswordMutation.isPending ? "Updating..." : "Update Password"}
                            </Button>
                            {error && <p className="text-red-500 text-sm">{error}</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}





function ManageUsers() {
    const { user: currentUser } = useUser(); // Get the current user
    const { data, isLoading, isError, error } = useUsers();
    const updateUserMutation = useUpdateUser();
    const addUserMutation = useCreateUser();
    const { toast } = useToast();
    const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);
    const [userToViewSchedules, setUserToViewSchedules] = useState<User | null>(null);
    const deleteUserMutation = useDeleteUser();
    const { handleLogout } = useAuth();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState("");

    if (isLoading) {
        return <div className="text-center py-4">Loading users...</div>;
    }

    if (isError) {
        return <div className="text-center py-4 text-red-500">Error: {error.message}</div>;
    }

    if (!data || data.users.length === 0) {
        return <div className="text-center py-4">No users found.</div>;
    }

    const filteredUsers = data.users.filter((user) =>
        user.username.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleEdit = (user: User) => {
        setUserToEdit(user);
    };

    const handleDelete = (user: User) => {
        setUserToDelete(user);
    };

    const handleAddUser = () => {
        setIsAddUserDialogOpen(true);
    };

    const handleViewSchedules = (user: User) => {
        setUserToViewSchedules(user);
    };

    const handleUpdateUser = async (updatedUser: User) => {
        try {
            await updateUserMutation.mutateAsync(updatedUser);
            setUserToEdit(null);

            if (updatedUser._id === currentUser?._id) {
                toast({
                    variant: "default",
                    title: "Changes Applied",
                    description: "You must log in again after applying changes.",
                    duration: 3000,
                });
                setTimeout(() => {
                    handleLogout(navigate);
                }, 3000);
            } else {
                toast({
                    variant: "success",
                    title: "User updated",
                    description: "The user information has been updated successfully.",
                });
            }
        } catch (error) {
            console.error("Error updating user:", error);
            toast({
                variant: "destructive",
                title: "Update failed",
                description: "There was an error updating the user information.",
            });
        }
    };

    const handleAddUserSubmit = async (newUser: CreatedUser) => {
        try {
            await addUserMutation.mutateAsync(newUser);
            setIsAddUserDialogOpen(false);
            toast({
                variant: "success",
                title: "User added",
                description: "The user has been added successfully.",
            });
        } catch (error) {
            console.error("Error adding user:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was an error adding the user.",
            });
        }
    };

    const handleDeleteUser = async (user: User) => {
        try {
            await deleteUserMutation.mutateAsync(user._id);
            setUserToDelete(null);
            toast({
                variant: "success",
                title: "User deleted",
                description: "The user has been deleted successfully.",
            });
        } catch (error) {
            console.error("Error deleting user:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was an error deleting the user.",
            });
        }
    };

    const tableHeaderStyle = "py-3 px-4 border-b text-whiteSecond text-center font-source_sans font-normal";
    const tableContentStyle = "py-3 px-4 border-b text-black text-center font-source_sans font-normal";
    const editUserBtnStyle = "font-source_sans text-base hover:bg-customblue text-whiteSecond hover:text-whiteSecond bg-customblue border border-customblue w-16";
    const deleteUserBtnStyle = "font-source_sans text-base hover:bg-red-500 text-whiteSecond hover:text-whiteSecond bg-red-500 border border-red-500 w-16";
    const addUserBtnStyle = "font-source_sans text-base hover:bg-green-500 text-whiteSecond hover:text-whiteSecond bg-green-500 border border-green-500";

    return (
        <div className="flex flex-col w-full p-2">
            <Toaster />
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-source_sans">Manage Users</h1>
                <Button
                    onClick={handleAddUser}
                    className={addUserBtnStyle}
                >
                    Add New User
                </Button>
            </div>

            {/* Search Field */}
            <div className="mb-4">
                <Input
                    type="text"
                    placeholder="Search user..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-52 p-2 border border-normalGrey bg-normalGrey text-base font-source_sans font-normal rounded-md"
                />
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto rounded-lg shadow-sm">
                <table className="min-w-full bg-whiteSecond border border-whiteSecond">
                    <thead>
                        <tr className="bg-customblue">
                            <th className={tableHeaderStyle}>Username</th>
                            <th className={tableHeaderStyle}>Role</th>
                            <th className={tableHeaderStyle}>Edit</th>
                            <th className={tableHeaderStyle}>Delete</th>
                            <th className={tableHeaderStyle}>Schedules</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map((user) => (
                            <tr key={user._id} className="hover:bg-lightBlue cursor-pointer">
                                <td className={tableContentStyle}>{user.username}</td>
                                <td className={tableContentStyle}>{user.role}</td>
                                <td className={tableContentStyle}>
                                    <Button
                                        onClick={() => handleEdit(user)}
                                        className={editUserBtnStyle}
                                    >
                                        Edit
                                    </Button>
                                </td>
                                <td className={tableContentStyle}>
                                    {user.username === currentUser?.username ? (
                                        <Button
                                            disabled
                                            className={`${deleteUserBtnStyle} opacity-50 cursor-not-allowed`}
                                        >
                                            Delete
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handleDelete(user)}
                                            className={deleteUserBtnStyle}
                                        >
                                            Delete
                                        </Button>
                                    )}
                                </td>
                                <td className={tableContentStyle}>
                                    <Button
                                        onClick={() => handleViewSchedules(user)}
                                        className="font-source_sans text-base hover:bg-whiteSecond 
                                        text-black hover:text-black bg-whiteSecond border border-black pl-2 pr-2"
                                    >
                                        View Schedules
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Edit User Dialog */}
            {userToEdit && (
                <EditUserDialog
                    user={userToEdit}
                    open={!!userToEdit}
                    onOpenChange={(isOpen) => {
                        if (!isOpen) {
                            setUserToEdit(null);
                        }
                    }}
                    onUpdateUser={handleUpdateUser}
                    isCurrentUser={userToEdit._id === currentUser?._id}
                />
            )}

            {/* Add User Dialog */}
            <AddUserDialog
                open={isAddUserDialogOpen}
                onOpenChange={setIsAddUserDialogOpen}
                onAddUser={handleAddUserSubmit}
            />

            {/* Delete User Dialog */}
            {userToDelete && (
                <DeleteUserDialog
                    user={userToDelete}
                    open={!!userToDelete}
                    onOpenChange={(isOpen) => {
                        if (!isOpen) {
                            setUserToDelete(null); // Close the dialog
                        }
                    }}
                    onDeleteUser={handleDeleteUser}
                />
            )}

            {/* User Schedules Dialog */}
            {userToViewSchedules && (
                <UserSchedulesDialog
                    user={userToViewSchedules}
                    open={!!userToViewSchedules}
                    onOpenChange={(isOpen) => {
                        if (!isOpen) {
                            setUserToViewSchedules(null); // Close the dialog
                        }
                    }}
                />
            )}
        </div>
    );
}



export function ProfilePage() {
    const [activeStep, setActiveStep] = useState(0);
    const { user } = useUser();
    const queryClient = new QueryClient();

    const adminSteps = ["My Informations", "Manage Users"];
    const userSteps = ["My Informations"];

    const isAdmin = user?.role == "admin";

    const steps = isAdmin ? adminSteps : userSteps;

    const renderStepContent = () => {
        switch (activeStep) {
            case 0:
                return <GlobalInformations />;
            case 1:
                return <ManageUsers />;
            default:
                return null;
        }
    };

    useEffect(() => {
        if (!isAdmin && activeStep >= userSteps.length) {
            setActiveStep(0);
        }
    }, [isAdmin, activeStep]);

    return (
        <QueryClientProvider client={queryClient}>
            <div className="relative">
                <Header />
                <div className="flex flex-col pl-24 w-full relative pt-16">
                    <h1 className="text-4xl text-customblue font-source_sans mb-4">Profile</h1>

                    <div className="flex justify-start w-full">
                        <Card className="w-11/12 bg-whiteSecond border-whiteSecond">
                            <div className="flex flex-row">
                                <CardContent className="flex flex-col w-1/5 text-start items-start pt-3">
                                    {steps.map((step, index) => (
                                        <Button
                                            key={index}
                                            onClick={() => setActiveStep(index)}
                                            className={`mt-2 mb-2 w-full font-source_sans ${activeStep === index
                                                ? "bg-customblue hover:bg-customblue text-whiteSecond"
                                                : "text-veryGrey"
                                                }`}
                                        >
                                            {step}
                                        </Button>
                                    ))}
                                </CardContent>

                                <CardContent className="mt-2 pl-24 w-full">
                                    {renderStepContent()}
                                </CardContent>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </QueryClientProvider>
    );
}