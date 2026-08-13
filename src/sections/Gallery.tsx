import { Box, Container, Image } from "@chakra-ui/react"
import RedHeading from "../components/redHeading"

const images = [
    { src: "galerie1.jpg", alt: "Boxeurs en tenue de combat sur le ring du club Cenvint Paris 13" },
    { src: "galerie2.jpg", alt: "Séance d'entraînement collective de boxe pieds-poings au club Cenvint" },
    { src: "club2.jpg", alt: "Groupe de boxeurs et leur entraîneur au club Cenvint Paris 13" },
    { src: "lundi.png", alt: "Salle d'entraînement du club Cenvint" },
    { src: "mardi.jpeg", alt: "Échauffement en salle au club Cenvint" },
    { src: "mercredi.jpeg", alt: "Cours de boxe pieds-poings au club Cenvint" },
    { src: "jeudi.jpeg", alt: "Ring de boxe du club Cenvint" },
    { src: "vendredi.png", alt: "Ring de boxe du club Cenvint Paris 13" },
    { src: "samedi.jpeg", alt: "Séance de boxe au club Cenvint" },
]

export default function Gallery() {
    return (
        <Container id="galerie" scrollMarginTop="100px" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }} py={{ base: 10, md: 16 }}>
            <RedHeading>Galerie</RedHeading>
            <Box className="gallery-masonry" mt={{ base: 8, md: 10 }}>
                {images.map(({ src, alt }) => (
                    <Image
                        key={src}
                        src={src}
                        alt={alt}
                        loading="lazy"
                        w="full"
                        display="block"
                        rounded="xl"
                        transition="transform 0.3s ease"
                        _hover={{ transform: "scale(1.02)" }}
                    />
                ))}
            </Box>
        </Container>
    )
}
