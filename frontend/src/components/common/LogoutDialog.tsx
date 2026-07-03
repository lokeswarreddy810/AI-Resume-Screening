import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button
} from "@mui/material";

interface LogoutDialogProps {

    open: boolean;

    onClose: () => void;

    onConfirm: () => void;

}

export default function LogoutDialog({

    open,

    onClose,

    onConfirm

}: LogoutDialogProps) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
        >

            <DialogTitle>

                Logout

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    Are you sure you want to logout?

                </DialogContentText>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >

                    Cancel

                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={onConfirm}
                >

                    Logout

                </Button>

            </DialogActions>

        </Dialog>

    );

}