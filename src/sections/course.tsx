import { Card, Container, Grid, Heading, Image, Link, Stack, Tabs, Text } from "@chakra-ui/react"
import { FaMapMarkerAlt } from "react-icons/fa"
import RedHeading from "../components/redHeading"

interface Slot {
    start: string,
    end: string,
    description: string
}

interface Course {
    slots: Slot[],
    place: string
}

interface Courses {
    lundi: Course[]
    mardi: Course[]
    mercredi: Course[]
    jeudi: Course[]
    vendredi: Course[]
    samedi: Course[]
}

const adultCourses: Courses = {
    lundi: [{
        slots: [
            { start: "14h", end: "16h", description: "Tous niveaux" },
            { start: "19h", end: "20h30", description: "Assault/Confirmés + d'1 an de boxe" },
            { start: "20h30", end: "22h", description: "Débutant - Cours technique" }
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    mardi: [{
        slots: [{ start: "13h", end: "15h", description: "Tous niveaux" }],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }, {
        slots: [{ start: "20h30", end: "22h", description: "Tous niveaux" }],
        place: "66 Avenue d'Ivry, 75013 Paris"
    }],
    mercredi: [{
        slots: [
            { start: "18h30", end: "20h30", description: "Confirmés" },
        ],
        place: "9 Rue de la Croix Jarry, 75013 Paris"
    }],
    jeudi: [{
        slots: [
            { start: "20h", end: "22h", description: "Tous niveaux" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    vendredi: [{
        slots: [
            { start: "14h", end: "16h", description: "Tous niveaux" },
            { start: "18h", end: "20h", description: "Tous niveaux" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    samedi: [{
        slots: [
            { start: "12h", end: "14h", description: "Tous niveaux" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }]
}

const teenagerCourses: Courses = {
    lundi: [{
        slots: [
            { start: "14h", end: "16h", description: "Tous niveaux" },
            { start: "19h", end: "20h30", description: "Assaults : Confirmés" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    mardi: [{
        slots: [{ start: "13h", end: "15h", description: "Tous niveaux" }],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    mercredi: [{
        slots: [
            { start: "16h", end: "18h", description: "Tous niveaux" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    jeudi: [{
        slots: [
            { start: "19h", end: "20h15", description: "Tous niveaux" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    vendredi: [],
    samedi: []
}

const childCourses: Courses = {
    lundi: [],
    mardi: [],
    mercredi: [{
        slots: [
            { start: "13h30", end: "14h30", description: "5-10 ans" },
            { start: "14h30", end: "16h", description: "11-14 ans" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }],
    jeudi: [],
    vendredi: [],
    samedi: [{
        slots: [
            { start: "10h", end: "12h", description: "5-14 ans" },
        ],
        place: "5 Rue Eugène Oudiné, 75013 Paris"
    }]
}

const days: { key: keyof Courses, label: string, photo: string }[] = [
    { key: "lundi", label: "Lundi", photo: "/lundi.png" },
    { key: "mardi", label: "Mardi", photo: "/mardi.jpeg" },
    { key: "mercredi", label: "Mercredi", photo: "/mercredi.jpeg" },
    { key: "jeudi", label: "Jeudi", photo: "/jeudi.jpeg" },
    { key: "vendredi", label: "Vendredi", photo: "/vendredi.png" },
    { key: "samedi", label: "Samedi", photo: "/samedi.jpeg" },
]

const googleMapsUrl = (address: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

const Course = () => {
    return (
        <Container id="horaire" scrollMarginTop="100px" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
            <RedHeading>10 Cours par semaines - Multi-Boxe Enfants et Adulte</RedHeading>
            <Text>
                Cenvint Paris 13 compte 10 cours par semaines ouverts au loisir et compétiteurs adultes et deux cours enfants par chaques sections d'âge (5-10ans, 10-14ans, 14-18ans), toutes sections sportives confondues et continue de drainer des populations issues de tous milieux sociaux et de toutes origines, dès l’âge de 5 ans, garçons et filles, hommes et femmes.
            </Text>
            <Tabs.Root variant="plain" defaultValue="adult">
                <Tabs.List bg="bg.panel" p={1} rounded="full" gap={1} display="inline-flex" mt={4}>
                    <Tabs.Trigger value="adult" px={5} rounded="full" color="fg.muted" _selected={{ color: "white" }}>
                        Adultes
                    </Tabs.Trigger>
                    <Tabs.Trigger value="teenager" px={5} rounded="full" color="fg.muted" _selected={{ color: "white" }}>
                        Adolescents
                    </Tabs.Trigger>
                    <Tabs.Trigger value="child" px={5} rounded="full" color="fg.muted" _selected={{ color: "white" }}>
                        Enfants
                    </Tabs.Trigger>
                    <Tabs.Indicator bgColor="brand.500" rounded="full" />
                </Tabs.List>
                <Tabs.Content value="adult"><CourseGrid courses={adultCourses} /></Tabs.Content>
                <Tabs.Content value="teenager"><CourseGrid courses={teenagerCourses} /></Tabs.Content>
                <Tabs.Content value="child"><CourseGrid courses={childCourses} /></Tabs.Content>
            </Tabs.Root>

        </Container>
    )
}

export default Course

const CourseGrid: React.FC<{ courses: Courses }> = ({ courses }) => {
    const activeDays = days.filter(({ key }) => courses[key].length > 0)

    return (
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={4} mt={4}>
            {activeDays.map(({ key, label, photo }) => (
                <Card.Root key={key} variant="subtle" overflow="hidden">
                    <Image src={photo} alt={`Séance du ${label} au club Cenvint`} h={100} w="full" objectFit="cover" />
                    <Card.Body gap={2} p={4}>
                        <Heading size="sm" color="brand.500">{label}</Heading>
                        <Stack gap={2}>
                            {courses[key].map((c, i) => (
                                <Stack key={i} gap={1}>
                                    {c.slots.map((s, y) => (
                                        <Text key={y} fontSize="sm"><Text as="span" fontWeight="bold">{s.start}-{s.end}</Text> : {s.description}</Text>
                                    ))}
                                    <Link href={googleMapsUrl(c.place)} target="_blank" rel="noopener noreferrer" color="fg.muted" fontSize="xs" display="inline-flex" alignItems="center" gap={1}>
                                        <FaMapMarkerAlt /> {c.place}
                                    </Link>
                                </Stack>
                            ))}
                        </Stack>
                    </Card.Body>
                </Card.Root>
            ))}
        </Grid>
    )
}
