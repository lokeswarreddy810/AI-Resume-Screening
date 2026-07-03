import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography
} from "@mui/material";

interface DeleteCandidateDialogProps {

    open: boolean;

    candidateName: string;

    onClose: () => void;

    onConfirm: () => void;

}

export default function DeleteCandidateDialog({

    open,

    candidateName,

    onClose,

    onConfirm

}: DeleteCandidateDialogProps) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
        >

            <DialogTitle>

                Delete Candidate

            </DialogTitle>

            <DialogContent>

                <Typography>

                    Are you sure you want to delete

                    <strong> {candidateName}</strong>?

                </Typography>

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
                    Delete
                </Button>

            </DialogActions>

        </Dialog>

    );

}