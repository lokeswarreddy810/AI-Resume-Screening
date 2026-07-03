import {
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";

interface Upload {

    candidate: string;

    uploaded_by: string;

    uploaded_at: string;

}

interface Props {

    uploads: Upload[];

}

export default function RecentUploadsTable({

    uploads

}: Props) {

    return (

        <Paper
            sx={{
                p: 3,
                borderRadius: 3
            }}
        >

            <Typography
                variant="h6"
                fontWeight={700}
                mb={2}
            >

                Recent Candidate Uploads

            </Typography>

            <TableContainer>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>
                                <b>Candidate</b>
                            </TableCell>

                            <TableCell>
                                <b>Uploaded By</b>
                            </TableCell>

                            <TableCell>
                                <b>Date</b>
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            uploads.length === 0 ?

                                (

                                    <TableRow>

                                        <TableCell
                                            colSpan={3}
                                            align="center"
                                        >

                                            No uploads found.

                                        </TableCell>

                                    </TableRow>

                                )

                                :

                                uploads.map((upload, index) => (

                                    <TableRow
                                        key={index}
                                    >

                                        <TableCell>

                                            {upload.candidate}

                                        </TableCell>

                                        <TableCell>

                                            {upload.uploaded_by}

                                        </TableCell>

                                        <TableCell>

                                            {

                                                new Date(

                                                    upload.uploaded_at

                                                ).toLocaleString()

                                            }

                                        </TableCell>

                                    </TableRow>

                                ))

                        }

                    </TableBody>

                </Table>

            </TableContainer>

        </Paper>

    );

}