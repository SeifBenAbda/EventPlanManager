import Header from "../design/organisms/Header";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { useUser } from "../context/userContext";
import { useEffect, useState } from "react";
import { useUsers } from '../hooks/useUsers'; // Import your custom hook
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";



const GlobalInformations = () => {
    const { user } = useUser();
    const informationStyle = "text-xl text-black font-oswald font-normal"
    return (
        <div className="flex flex-col w-full p-2">
            <h1 className="text-2xl font-oswald text-highBlue">My Informations</h1>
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
            </div>
        </div>
    );
}




function ManageUsers() {
    // Use the useUsers hook to fetch data
    const { data, isLoading, isError, error } = useUsers();

    // Handle loading state
    if (isLoading) {
        return <div className="text-center py-4">Loading users...</div>;
    }

    // Handle error state
    if (isError) {
        return <div className="text-center py-4 text-red-500">Error: {error.message}</div>;
    }

    // Handle empty data state
    if (!data || data.users.length === 0) {
        return <div className="text-center py-4">No users found.</div>;
    }

    // Handle edit action
    const handleEdit = (userId: string) => {
        console.log('Edit user with ID:', userId);
        // Add your edit logic here (e.g., open a modal or navigate to an edit page)
    };

    // Handle delete action
    const handleDelete = (userId: string) => {
        console.log('Delete user with ID:', userId);
        // Add your delete logic here (e.g., confirm deletion and call an API)
    };

    const tableHeaderStyle = "py-3 px-4 border-b text-whiteSecond text-center font-oswald font-normal"; // Increased padding
    const tableContentStyle = "py-3 px-4 border-b text-black text-center font-oswald font-normal"; // Increased padding
    const editUserBtnStyle = "font-oswald text-base hover:bg-customblue text-whiteSecond hover:text-whiteSecond bg-customblue border border-customblue w-16"; // Added width
    const deleteUserBtnStyle = "font-oswald text-base hover:bg-red-500 text-whiteSecond hover:text-whiteSecond bg-red-500 border border-red-500 w-16"; // Added width

    return (
        <div className="flex flex-col w-full p-2">
            <h1 className="text-2xl font-oswald mb-4">Manage Users</h1>
            <div className="overflow-x-auto rounded-lg shadow-sm">
                <table className="min-w-full bg-whiteSecond border border-whiteSecond">
                    <thead>
                        <tr className="bg-customblue">
                            <th className={tableHeaderStyle}>Username</th>
                            <th className={tableHeaderStyle}>Role</th>
                            <th className={tableHeaderStyle}>Edit</th>
                            <th className={tableHeaderStyle}>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.users.map((user) => (
                            <tr key={user._id} className="hover:bg-lightBlue cursor-pointer">
                                <td className={tableContentStyle}>{user.username}</td>
                                <td className={tableContentStyle}>{user.role}</td>
                                <td className={tableContentStyle}>
                                    <Button
                                        onClick={() => handleEdit(user._id)}
                                        className={editUserBtnStyle}
                                    >
                                        Edit
                                    </Button>
                                </td>
                                <td className={tableContentStyle}>
                                    <Button
                                        onClick={() => handleDelete(user._id)}
                                        className={deleteUserBtnStyle}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}



export function ProfilePage() {
    const [activeStep, setActiveStep] = useState(0);
    const { user } = useUser();
    const queryClient = new QueryClient();

    // Define steps based on user group
    const adminSteps = ["My Informations", "Manage Users"];
    const userSteps = ["My Informations"];

    const isAdmin = user?.role == "admin";

    // Use appropriate steps array based on user group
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

    // Ensure activeStep stays within bounds when switching user types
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
                    <h1 className="text-4xl text-customblue font-oswald mb-4">Profil</h1>

                    <div className="flex justify-start w-full">
                        <Card className="w-11/12 bg-whiteSecond border-whiteSecond">
                            <div className="flex flex-row">
                                <CardContent className="flex flex-col w-1/5 text-start items-start pt-3">
                                    {steps.map((step, index) => (
                                        <Button
                                            key={index}
                                            onClick={() => setActiveStep(index)}
                                            className={`mt-2 mb-2 w-full font-oswald ${activeStep === index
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