import { Stack } from "@chakra-ui/react"
import Navbar from "./components/navbar"
import Club from "./sections/club"
import Hero from "./sections/Hero"
import Training from "./sections/training"
import Course from "./sections/course"
import Events from "./sections/Events"
import Pricing from "./sections/Pricing"
import Contact from "./sections/contact"


function App() {
  return (
    <Stack gap={10}>
      <Navbar />
      <Hero />
      <Club />
      <Training />
      <Course />
      <Events />
      <Pricing />
      <Contact />
    </Stack>
  )
}

export default App
