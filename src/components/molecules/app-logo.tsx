import { Box, Typography } from "@mui/material"
import DashboardIcon from '@mui/icons-material/Dashboard';


const AppLogo = () => {
    return (
        <Box display='flex' alignItems='center' gap={1}>
            <DashboardIcon color="primary" />
            <Typography variant="h6" fontWeight={800}>AppLogo</Typography>
        </Box>
    )
}

export default AppLogo