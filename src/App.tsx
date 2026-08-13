import { Stack } from "@chakra-ui/react"
import Navbar from "./components/navbar"
import Club from "./sections/club"
import Hero from "./sections/Hero"
import Training from "./sections/training"
import Course from "./sections/course"
import Events from "./sections/Events"
import Gallery from "./sections/Gallery"
import Pricing from "./sections/Pricing"
import Contact from "./sections/contact"
import FadeInWrapper from "./components/fade_in_wrapper"


function App() {
  return (
    <>
      <Navbar />
      <Stack as="main" gap={28}>
        <Hero />
        <FadeInWrapper>
          <Club />
        </FadeInWrapper>
        <FadeInWrapper>
          <Events />
        </FadeInWrapper>
        <FadeInWrapper>
          <Training />
        </FadeInWrapper>
        <FadeInWrapper>
          <Course />
        </FadeInWrapper>
        <FadeInWrapper>
          <Pricing />
        </FadeInWrapper>
        <FadeInWrapper>
          <Gallery />
        </FadeInWrapper>
        <FadeInWrapper>
          <Contact />
        </FadeInWrapper>
      </Stack>
    </>
  )
}

export default App
