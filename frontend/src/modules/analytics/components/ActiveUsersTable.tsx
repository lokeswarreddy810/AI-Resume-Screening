import {

    Paper,

    Typography,

    Table,

    TableBody,

    TableCell,

    TableContainer,

    TableHead,

    TableRow,

    Chip

} from "@mui/material";

interface User {

    full_name: string;

    uploads: number;

}

interface Props {

    users: User[];

}

export default function ActiveUsersTable({

    users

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

                Most Active Users

            </Typography>

            <TableContainer>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>

                                <b>User</b>

                            </TableCell>

                            <TableCell>

                                <b>Total Uploads</b>

                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            users.length === 0 ?

                                (

                                    <TableRow>

                                        <TableCell
                                            colSpan={2}
                                            align="center"
                                        >

                                            No users found.

                                        </TableCell>

                                    </TableRow>

                                )

                                :

                                users.map((user, index) => (

                                    <TableRow
                                        key={index}
                                    >

                                        <TableCell>

                                            {user.full_name}

                                        </TableCell>

                                        <TableCell>

                                            <Chip

                                                color="primary"

                                                label={`${user.uploads} Uploads`}

                                            />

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