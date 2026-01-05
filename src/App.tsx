import { ThemeProvider } from "@mui/material"
import MainLayout from "./layout/main-layout"
import { theme } from "./layout/theme-config"

function App() {


  return (
    // Since this is a simple project we won't use router-dom for now.
    // Main layout will done job done.
    <ThemeProvider theme={theme}>

      <MainLayout />
    </ThemeProvider>
  )
}

export default App
