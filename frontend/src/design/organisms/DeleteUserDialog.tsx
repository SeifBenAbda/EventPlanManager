import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { User } from "@/models/user.model";

interface DeleteUserDialogProps {
    user: User;
    open: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onDeleteUser: (user: User) => void;
}

export const DeleteUserDialog: React.FC<DeleteUserDialogProps> = ({
    user,
    open,
    onOpenChange,
    onDeleteUser,
}) => {
    const handleDelete = async () => {
        onDeleteUser(user);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-source_sans text-red-500">Delete User</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to delete user "{user.username}"? This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                
                <DialogFooter className="gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="font-source_sans"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                        className="font-source_sans bg-red-500 hover:bg-red-600"
                    >
                        Delete User
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};