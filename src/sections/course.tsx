import { Container, Stack, Tabs, TabsContent, Text, Timeline } from "@chakra-ui/react"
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

const Course = () => {
    return (
        <Container>
            <RedHeading>10 Cours par semaines - Multi-Boxe Enfants et Adulte</RedHeading>
            <Text>
                Cenvint Paris 13 compte 10 cours par semaines ouverts au loisir et compétiteurs adultes et deux cours enfants par chaques sections d'âge (5-10ans, 10-14ans, 14-18ans), toutes sections sportives confondues et continue de drainer des populations issues de tous milieux sociaux et de toutes origines, dès l’âge de 5 ans, garçons et filles, hommes et femmes.
            </Text>
            <Tabs.Root variant="plain" defaultValue="adult">
                <Tabs.List >
                    <Tabs.Trigger value="adult">
                        Adultes
                    </Tabs.Trigger>
                    <Tabs.Trigger value="teenager">
                        Adolescents
                    </Tabs.Trigger>
                    <Tabs.Trigger value="child">
                        Enfants
                    </Tabs.Trigger>
                    <Tabs.Indicator bgColor="brand.500" rounded="l2" />
                </Tabs.List>
                <Tabs.Content value="adult"><TimelineCourse courses={adultCourses} /></Tabs.Content>
                <Tabs.Content value="teenager"><TimelineCourse courses={teenagerCourses} /></Tabs.Content>
                <Tabs.Content value="child"><TimelineCourse courses={childCourses} /></Tabs.Content>
            </Tabs.Root>

        </Container>
    )
}

export default Course


const days: { key: keyof Courses, label: string }[] = [
    { key: "lundi", label: "Lundi" },
    { key: "mardi", label: "Mardi" },
    { key: "mercredi", label: "Mercredi" },
    { key: "jeudi", label: "Jeudi" },
    { key: "vendredi", label: "Vendredi" },
    { key: "samedi", label: "Samedi" },
]

const TimelineCourse: React.FC<{ courses: Courses }> = ({ courses }) => {
    return (
        <Timeline.Root size="sm" >
            {days.map(({ key, label }) => (
                <Timeline.Item key={key}>
                    <Timeline.Connector>
                        <Timeline.Separator borderColor="brand.500" />
                        <Timeline.Indicator border="4px solid" borderColor="darkTone" outline="none" bg="brand.500" />
                    </Timeline.Connector>
                    <Timeline.Content>
                        <Timeline.Title>{label}</Timeline.Title>
                        <Timeline.Description color="white">
                            {courses[key].map((c, i) => (
                                <Stack key={i}>
                                    {c.slots.map((s, y) => (
                                        <Text key={y}>{s.start}-{s.end} : {s.description}</Text>
                                    ))}
                                    <Text>{c.place}</Text>
                                </Stack>
                            ))}
                        </Timeline.Description>
                    </Timeline.Content>
                </Timeline.Item>
            ))}
        </Timeline.Root>
    )
}